import { webOffers, showOrder, submitRobokassa } from './web-market.js'
import { loginControls } from './web-login.js'
import { passRubles, towerRubles } from './products.js'
import { Account, checkpoint, mergeProfiles } from './account.js'
import { archiveKeys, restore, snapshot } from './save.js'
import { accessible } from './progress.js'
import { beginVK, profileData, removed, reopenProfile, resumeVK, webProfileChanged } from './vk-privacy.js'
import { socialProducts as productIds, quantity } from './products.js'

async function post(method, body, token, network = 'vk', scope) {
  const headers = { 'Content-Type': 'application/json' }
  if (network === 'web' && scope) headers['X-RG-Profile'] = scope
  if (token && token !== 'session') headers.Authorization = 'Bearer ' + token
  const response = await fetch('/api/' + network + '/' + method, {
    method: 'POST', headers, body: JSON.stringify(body), signal: AbortSignal.timeout(5500),
    credentials: network === 'web' ? 'same-origin' : 'omit', referrerPolicy: network === 'web' ? 'same-origin' : 'no-referrer', redirect: 'error',
  })
  if (!response.ok) throw Object.assign(Error('Service unavailable'), { status: response.status })
  return response.json()
}

function votes(n) {
  if (n % 100 >= 11 && n % 100 <= 14) return 'голосов'
  if (n % 10 === 1) return 'голос'
  return n % 10 >= 2 && n % 10 <= 4 ? 'голоса' : 'голосов'
}

const webKey = 'realm-web-key'
const profileNotice = 'realm-web-notice'
const cloud = (method, data, token, scope) => post(method, data, token, 'web', scope)

export class WebAccount extends Account {
  constructor(sdk) {
    super(sdk, false, { yandex: false })
    this.web = true
    this.webOffers = webOffers
    this.showOrder = showOrder
    this.secure = window.isSecureContext && ['https:', 'http:'].includes(location.protocol)
    if (this.secure) {
      try {
        const storage = localStorage
        this.key = storage.getItem(webKey)
        window.addEventListener?.('storage', e => {
          if (e.storageArea === storage && (e.key === webKey || e.key === null)) this.stop()
        })
        window.addEventListener?.('pageshow', e => { if (e.persisted) this.current() })
      } catch {}
    }
    this.sdk.getPlayer = async () => {
      this.result = location.hash.match(/^#identity-(success|error|conflict|cancelled)$/)?.[1]
      this.cancelled = location.hash === '#web-cancel'
      this.returning = location.hash === '#web-purchase' || this.cancelled
      if (this.result || this.returning) history.replaceState(null, '', location.pathname + location.search)
      const options = this.secure ? cloud('options', {}).catch(() => null) : null
      const token = this.key || (this.secure && this.result === 'success' ? 'session' : null)
      let session
      try {
        if (token) session = await cloud('session', {}, token)
      } catch (err) {
        if (!this.current()) throw err
        if (token === 'session' && err.status === 401) {
          this.result = 'expired'
          this.key = null
          try { localStorage.removeItem(webKey) } catch {}
        } else if (this.result) this.result = 'error'
      }
      if (!this.current()) throw Error('Player changed')
      if (token === 'session' && session) {
        this.key = token
        try { localStorage.setItem(webKey,token) } catch {}
      }
      this.options = await options
      try {
        const notice = sessionStorage.getItem(profileNotice)
        sessionStorage.removeItem(profileNotice)
        if (session && !this.result && !this.returning && ['created','restored'].includes(notice)) this.result = notice
      } catch {}
      this.providers = this.options?.providers || []
      this.linked = session?.linked || []
      this.scope = session?.scope
      this.id = session?.id
      this.checkout = Boolean(session?.checkout)
      this.robo = (session?.provider ?? this.options?.provider) === 'robokassa'
      this.live = Boolean(session?.live ?? this.options?.live)
      this.accepting = Boolean(session?.accepting)
      this.owned = new Set(session?.owned)
      this.loginControls = loginControls
      return {
        // Preserve the original guest slot on the public VK build. A signed-in
        // cloud player and an offline guest never overwrite one another.
        getUniqueID: () => this.key === 'session' ? (this.scope ? 'web:session:' + this.scope : 'vk:preview:guest:live') :
          this.key ? 'web:' + token : 'vk:preview:guest:live',
        getData: async () => {
          if (!session) throw Error('Local only')
          this.revision = session.revision
          this.nickname = session.profile?.nickname
          return { guardiansProgress: session.profile }
        },
        setData: async ({ guardiansProgress: profile }) => {
          try {
            if (!this.current()) throw Error('Player changed')
            const result = await cloud('save', { revision: this.revision, profile }, token, this.scope)
            this.acknowledgeSave(result)
          } catch (e) {
            if (e.status === 409) this.conflict = true
            throw e
          }
        },
      }
    }
  }
  stop() {
    if (!this.active) return
    this.active = false
    this.conflict = true
    this.sdk.closeProfile?.()
    webProfileChanged()
  }
  current() {
    // Storage events may still be queued when an older request resolves.
    if (!this.active || this.key === undefined) return this.active
    let key
    try { key = localStorage.getItem(webKey) } catch { return this.active }
    if (key !== this.key) this.stop()
    return this.active
  }
  async connect(profile, code) {
    if (!this.secure) throw Error('HTTPS required')
    localStorage.setItem('realm-storage-test', '1')
    localStorage.removeItem('realm-storage-test')
    const notice = code ? 'restored' : 'created'
    if (code) await cloud('session', {}, code)
    else code = (await cloud('create', { profile })).token
    if (!this.current()) return
    localStorage.setItem(webKey, code)
    try { sessionStorage.setItem(profileNotice,notice) } catch {}
    this.active = false
    location.reload()
  }
  rank() {
    return cloud('rank', {}, this.key, this.scope)
  }
  async purchaseHistory() {
    if (!this.player || !this.scope || !this.active) throw Error('Unavailable')
    const history = await cloud('purchases',{ history:true },this.key,this.scope)
    if (history.test !== (this.checkout && !this.live)) throw Error('Store changed')
    return history.items
  }
  async identify(provider, profile) {
    const mode = this.player ? 'link' : 'login'
    const { url } = await cloud('start', { provider, mode, profile, consent:'web-2026-12-13' }, this.key, this.scope)
    if (this.current()) location.assign(url)
  }
  async webOrder(id, receipt) {
    if (!this.checkout || !this.player) throw Error('Unavailable')
    if (id === 'webBuy' || id === 'towerBuy') {
      const tower = id === 'towerBuy'
      const needsEmail = this.live || this.robo
      if (needsEmail && (!receipt?.email || receipt.terms !== (this.robo ? 'web-rk-1' : 'web-sale-1'))) throw Error('Missing receipt')
      const result = await cloud('checkout', { sku:tower ? 'tower_pass' : 'campaign_pass',
        rubles:tower ? towerRubles : passRubles,test:!this.live,
        ...(needsEmail ? {email:receipt.email,terms:receipt.terms} : {}) },this.key,this.scope)
      if (this.robo) {
        submitRobokassa(result.robokassa,this.live)
        return this.live ? 'Переходим в Robokassa…' : 'Открываем тестовую форму Robokassa…'
      }
      if (result.url) {
        location.assign(result.url)
        return this.live ? 'Переходим в ЮKassa…' : 'Открываем тестовую форму…'
      }
    }
    const state = await cloud('purchases',{},this.key,this.scope)
    if (this.live !== Boolean(state.live) || this.robo !== (state.provider === 'robokassa'))
      return 'Магазин обновился. Перезагрузите игру.'
    this.accepting = Boolean(state.accepting)
    this.owned = new Set(state.owned)
    if (this.cancelled) {
      this.cancelled = false
      if (state.status === 'pending') return 'Оплата не подтверждена. Если деньги списались, нажмите «Проверить покупки».'
    }
    return ['pending','creating'].includes(state.status) ? 'Ждём подтверждения. Повторите проверку позже.' :
      this.owned.size ? (this.live ? 'Покупки проверены. Доступ открыт.' : 'Тестовые покупки проверены.') : 'Подтверждённой покупки нет.'
  }
  async signOut() {
    if (!this.current()) return
    if (this.key === 'session' || this.linked?.length) await cloud('logout', {}, this.key, this.scope)
    if (!this.current()) return
    localStorage.removeItem(webKey)
    this.active = false
    location.reload()
  }
}

export class VKAccount extends Account {
  constructor(sdk, uid, launch, order) {
    super(sdk, false, { yandex: false })
    this.order = order
    this.client = uid.startsWith('ok:') ? 'ok' : 'vk'
    this.network = this.client === 'ok' ? 'Одноклассники' : 'ВКонтакте'
    this.adSafe = !launch
    if (sdk.vkEmbedded) {
      this.launchedAt = Number(new URLSearchParams(launch).get('vk_ts')) * 1000
      this.prepare = () => beginVK(consent => launch ? post('session',{ launch,consent }) : null)
    }
    this.sdk.getPlayer = async () => {
      const session = this.prepare ? this.initial : launch ? await post('session', { launch }).catch(() => null) : null
      // Never derive a live cache key just from unverified launch parameters.
      if (!session?.token || session.state?.network !== this.client ||
          !Number.isSafeInteger(session.revision) || session.revision < 0) throw Error('Unavailable profile')
      return {
        getUniqueID: () => uid + (session.state.sandbox ? ':test' : ':live'),
        getData: async () => {
          this.token = session.token
          this.contact = session.contact
          this.revision = session.revision
          this.apply(session.state)
          return { guardiansProgress: session.profile }
        },
        setData: async ({ guardiansProgress: profile }) => {
          const result = await this.request('save', { revision: this.revision, profile })
          this.acknowledgeSave(result)
        },
      }
    }
  }

  async open() {
    if (this.prepare) {
      const { data,session,demo } = await this.prepare()
      this.notice = data
      if (data) {
        this.contact = data.contact
        this.openPrivacy = current => profileData(this,current)
      }
      if (demo) {
        this.demo = true
        this.adSafe = false
        this.storageKey = 'demo-' + crypto.randomUUID()
        this.id = 'ДЕМО'
        return null
      }
      this.initial = session
    }
    const profile = await super.open()
    if (!this.player || !this.storageKey) throw Error('Не удалось открыть профиль')
    if (this.initial) {
      this.epoch = this.initial.epoch
      this.legacy = this.storageKey
      this.storageEpoch = this.initial.storageEpoch || this.epoch
      this.storageKey += '-' + this.storageEpoch
      this.spareKey = 'vk-spare-' + this.storageKey
      if (this.initial.migrateLocal) {
        try {
          for (const prefix of ['', 'realm-nick-', 'realm-tutorial-']) {
            const old = localStorage.getItem(prefix + this.legacy)
            if (!old || localStorage.getItem(prefix + this.storageKey)) continue
            let copy = old
            if (!prefix && profile) {
              const other = JSON.parse(old)
              if (other?.battle && checkpoint(other) !== this.committed) {
                if (localStorage.getItem(this.spareKey)) continue
                localStorage.setItem(this.spareKey,JSON.stringify({other}))
              }
              // Old clients had no revision. Preserve their battle for manual
              // recovery but never use device time to replace the server winner.
              if (other && !Number.isSafeInteger(other.serverRevision))
                copy = JSON.stringify({...other,unverified:true,baseTime:0})
            }
            localStorage.setItem(prefix + this.storageKey,copy)
            if (localStorage.getItem(prefix + this.storageKey) === copy) localStorage.removeItem(prefix + this.legacy)
          }
        } catch { this.localError = true }
      }
      this.initial = null
      window.addEventListener('storage',event => {
        if (event.key === 'vk-erased' && event.newValue === this.storageEpoch) {
          this.forget()
          removed()
        }
      })
    }
    this.commerce = Boolean(this.catalog.length || this.reserve || this.owned.size || this.awaiting?.size)
    return profile
  }

  spare() {
    try {
      const slot = JSON.parse(localStorage.getItem(this.spareKey))
      if (!slot?.other) return null
      // If the response was lost after a successful swap, the new cloud
      // profile identifies which of the two copies to offer next.
      const copy = slot.previous && checkpoint(slot.other) === this.committed ? slot.previous : slot.other
      return restore(copy.battle) ? copy : null
    } catch { return null }
  }

  async swap(current,other) {
    if (!current.battle || !this.active || !this.token || this.busy || this.pending || this.retryDebit || this.syncError ||
        this.queued || this.saving || JSON.stringify(this.spare()) !== JSON.stringify(other)) {
      this.flush()
      throw Error('Save not ready')
    }
    const profile = mergeProfiles(current,other)
    const game = restore(other.battle)
    if (!game || !(accessible(profile.stars,game.level.index) || this.owned.has('campaign_pass')))
      throw Error('Unavailable battle')
    profile.battle = snapshot(game)
    profile.time = Date.now()
    // Stage both copies before the conditional save. Never write to the wallet.
    localStorage.setItem(this.spareKey,JSON.stringify({other:profile,previous:current}))
    this.swapping = this.busy = true
    try {
      await this.enqueue(() => this.request('save',{ revision:this.revision,profile }))
      if (!this.active) return
      this.stop()
      try { localStorage.setItem(this.spareKey,JSON.stringify({other:current})) } catch { /* Both copies staged. */ }
      resumeVK(this.launchedAt,true)
    } finally { this.swapping = this.busy = false }
  }

  schedule(profile,urgent) {
    if (!this.swapping) super.schedule(profile,urgent)
  }

  async request(method,body) {
    if (!this.active || !this.token) throw Error('Inactive profile')
    try {
      return await post(method,body,this.token)
    } catch (error) {
      const conflict = error.status === 409 && (method === 'save' || method === 'withdraw')
      if (conflict && !this.epoch) this.conflict = true
      if (this.active && this.epoch && (conflict || error.status === 401)) {
        let stored = false
        if (conflict && !this.swapping) {
          const other = this.queued ?? body.profile
          if (other.battle) try {
            localStorage.setItem(this.spareKey,JSON.stringify({other}))
            stored = true
          } catch { this.localError = true }
        }
        this.stop()
        reopenProfile(conflict,stored,this.launchedAt)
      }
      throw error
    }
  }

  stop() {
    this.active = false
    clearTimeout(this.timer)
    this.token = this.queued = this.pendingSave = this.player = this.remote = null
    this.sdk.closeProfile?.()
  }

  forget() {
    this.stop()
    try { localStorage.removeItem(this.spareKey) } catch { this.localError = true }
    for (const key of [this.storageKey,this.legacy]) {
      try {
        localStorage.removeItem(key)
        localStorage.removeItem('realm-nick-' + key)
        localStorage.removeItem('realm-tutorial-' + key)
        for (const copy of archiveKeys(localStorage, key)) localStorage.removeItem(copy)
      } catch { this.localError = true }
    }
  }

  async erase() {
    if (!this.active || !this.token || this.busy || this.retryDebit || this.pending)
      throw Object.assign(Error('Pending operation'),{ status:409 })
    await this.enqueue(async () => {
      const result = await this.request('erase',{ confirm:this.epoch })
      if (!result.removed) throw Error('Deletion not confirmed')
      this.forget()
      try {
        localStorage.setItem('vk-erased',this.storageEpoch)
        localStorage.removeItem('vk-erased')
      } catch { this.localError = true }
    })
  }

  apply(state) {
    if (state.network !== this.client) throw Error('Unexpected game network')
    this.sandbox = state.sandbox
    this.refundReview = state.reserve < 0
    this.reserve = Math.max(0, state.reserve)
    this.owned = new Set(state.owned)
    this.adSafe = true
    this.available = true
    this.awaiting = new Set(state.awaiting ?? [])
    this.pending = Boolean(this.pendingItem && state.paid !== true)
    if (Array.isArray(state.awaiting) && !this.busy) {
      // After an explicit refresh use the server's active quotes, including
      // expiration and transactions completed in another game window.
      this.pending = false
      this.pendingItem = null
    }
    if (state.paid === true) this.pendingItem = null
    // A price list alone does not confirm the OK game payment route.
    const orders = this.order && (this.client !== 'ok' || state.sandbox === true)
    this.catalog = !orders ? [] : productIds
      .filter((id) => Number.isSafeInteger(state.catalog[id]) && state.catalog[id] > 0 &&
        (state.reserve >= 0 || !quantity(id)))
      .map((id) => ({
        id, priceValue: state.catalog[id], priceCurrencyCode: state.network === 'ok' ? 'ОК' : votes(state.catalog[id]),
      }))
  }

  async refresh() {
    if (!this.token || !this.active || this.retryDebit) return false
    const item = this.pendingItem
    const check = Symbol()
    this.lastCheck = check
    try {
      const data = await this.request('state', { item })
      if (!this.active || this.lastCheck !== check || this.pendingItem !== item) return false
      this.apply(data)
      return data.paid === true
    } catch {
      if (!this.active || this.lastCheck !== check || this.pendingItem !== item) return false
      this.available = false
      this.catalog = []
      return false
    }
  }

  async buy(id) {
    const product = this.catalog.find((p) => p.id === id)
    if (!product || this.awaiting?.has(id) || !this.active || !this.player || !this.available || this.owned.has(id) ||
        this.busy || this.retryDebit || this.pending) return 'unavailable'
    this.busy = true
    try {
      let item
      try {
        const data = await this.request('checkout', { sku: id, price: product.priceValue })
        item = data.item
      } catch (error) {
        await this.refresh()
        if (error.status === 423) return 'pending'
        return error.status === 409 ? 'repriced' : 'unavailable'
      }
      if (!this.active) return 'unavailable'
      let receipt
      try {
        receipt = await this.order(item)
      } catch { /* The callback may still arrive after the dialog is closed. */ }
      // OK can close the dialog without a VK-style success status. Only
      // confirmation for this item on our server proves delivery.
      const uncertainOK = this.client === 'ok' && receipt?.status !== 'cancel'
      this.pendingItem = item
      for (let attempt = 0; attempt < 4; attempt++) {
        if (attempt) await new Promise((resolve) => setTimeout(resolve, 650 * attempt))
        if (!this.active) return 'unknown'
        if (await this.refresh()) return 'ok'
        if ((!uncertainOK && receipt?.status !== 'success') || !this.available) break
      }
      if (!this.available) {
        this.pending = true
        return 'pending'
      }
      if (this.awaiting.has(id)) {
        this.pendingItem = null
        this.pending = false
        return 'pending'
      }
      if (!uncertainOK && receipt?.status !== 'success') {
        this.pendingItem = null
        this.pending = false
        return receipt ? 'cancelled' : 'unknown'
      }
      this.pending = true
      return 'pending'
    } finally {
      this.busy = false
    }
  }

  async withdraw(profile) {
    if (!this.token || this.busy || !this.active || !profile.battle || this.reserve < 100) return false
    this.withdrawing = this.busy = true
    clearTimeout(this.timer)
    this.timer = this.queued = null
    this.priority = false
    try {
      return await this.enqueue(async () => {
        this.retryDebit ??= { revision: this.revision, requestId: crypto.randomUUID(), profile }
        try {
          const data = await this.request('withdraw', this.retryDebit)
          this.committed = null
          this.reserve = data.reserve
          this.revision = data.revision
          this.retryDebit = null
          return true
        } catch (error) {
          if (error.status !== 422) throw error
          this.retryDebit = null
          await this.refresh()
          return false
        }
      })
    } finally {
      this.withdrawing = this.busy = false
    }
  }
}
