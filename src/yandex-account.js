import { Account, bounded } from './account.js'
import { productIds, quantity } from './products.js'

// Dedicated full-store build. The SDK supplies signed objects, the server owns
// the reserve and progress revision. No fallback to a client-written balance.
export class YandexAccount extends Account {
  constructor(sdk, origin, request = (...args) => fetch(...args)) {
    super(sdk, true, { yandex:false })
    this.origin = origin
    this.request = request
    this.serverProfile = true
    this.storageKey = 'yg-local-guest'
  }

  async post(action, data = {}) {
    if (!this.active || this.conflict) throw Error('Player unavailable')
    if (!this.proof || Date.now() >= this.renewAt) {
      this.proof = (await bounded(this.sdk.getPlayer({signed:true}))).signature
      if (!this.active || !this.proof) throw Error('Player unavailable')
      this.renewAt = Date.now() + 240_000
    }
    const response = await this.request(this.origin + '/api/yandex/' + action, {
      method:'POST', credentials:'omit', referrerPolicy:'no-referrer', redirect:'error',
      headers:{'Content-Type':'application/json'}, cache:'no-store',
      signal:AbortSignal.timeout(6000), body:JSON.stringify({...data,player:this.proof,key:this.key}),
    })
    if (!response.ok) {
      if (response.status === 401) this.proof = null
      if (response.status === 409 || response.status === 403) {
        this.available = false
        this.conflict = true
        this.syncError = true
        this.catalog = []
      }
      throw Error('Server unavailable')
    }
    const result = await response.json()
    if (!this.active) throw Error('Player changed')
    return result
  }

  async open() {
    if (!this.sdk) return null
    try {
      const state = await this.post('open')
      if (!state.key || !Number.isSafeInteger(state.revision)) throw Error('Missing profile')
      this.key = state.key
      this.storageKey = 'yg-server-' + this.key
      this.revision = state.revision
      this.reserve = state.reserve
      this.remote = state.profile
      this.player = {setData: async ({guardiansProgress:profile}) => {
        if (this.conflict || this.retryDebit) throw Error('Reload required')
        const next = await this.post('save', {revision:this.revision,profile})
        this.revision = next.revision
      }}
    } catch {
      this.syncError = true
      return null
    }
    await this.refresh()
    return this.remote
  }

  schedule(profile, urgent) {
    if (!this.conflict) super.schedule(profile, urgent)
  }

  async fulfill(action, receipt, sku) {
    if (!receipt?.signature) throw Error('Missing signed purchase')
    const result = await this.enqueue(() => this.post(action, {receipt:receipt.signature,sku}))
    if (!Number.isSafeInteger(result.reserve) || result.reserve < 0 ||
        !Array.isArray(result.owned) || !result.owned.every(id => productIds.includes(id) && !quantity(id)) ||
        !Array.isArray(result.consume) || !result.consume.every(t => typeof t === 'string' && t.length) ||
        new Set(result.consume).size !== result.consume.length) throw Error('Invalid inventory')
    if (action === 'purchase' && (quantity(sku)
      ? result.consume.length !== 1 || result.owned.length !== 0
      : result.consume.length !== 0 || result.owned.length !== 1 || result.owned[0] !== sku))
      throw Error('Order not confirmed')
    this.reserve = result.reserve
    if (action === 'restore') this.owned = new Set(result.owned)
    else for (const id of result.owned) this.owned.add(id)
    this.adSafe = true
    this.pending = false
    for (const token of result.consume) {
      if (!this.active) throw Error('Player changed')
      try { await bounded(this.payments.consumePurchase(token)) }
      catch { this.pending = true }
    }
  }

  async refresh() {
    if (!this.player || !this.active || this.busy || this.retryDebit || this.conflict) return
    this.busy = true
    try {
      this.payments ??= await bounded(this.sdk.getPayments({signed:true}))
      await this.fulfill('restore', await bounded(this.payments.getPurchases()))
      const catalog = await bounded(this.payments.getCatalog())
      this.catalog = catalog.filter(p => productIds.includes(p.id) && p.priceCurrencyCode &&
        String(p.priceValue).match(/\d/) && typeof p.getPriceCurrencyImage === 'function')
      this.available = true
    } catch {
      this.available = false
      this.catalog = []
    } finally { this.busy = false }
  }

  async buy(id) {
    const listed = this.catalog.find(p => p.id === id)
    if (!listed || this.busy || !this.active || !this.available || this.retryDebit ||
        this.conflict || this.owned.has(id) || this.pending) return 'unavailable'
    this.busy = true
    try {
      const current = (await bounded(this.payments.getCatalog())).find(p => p.id === id)
      if (!current || current.priceValue !== listed.priceValue || current.priceCurrencyCode !== listed.priceCurrencyCode) {
        this.available = false
        this.catalog = []
        return 'repriced'
      }
      if (!this.active || this.conflict) return 'unavailable'
      try {
        // A lost SDK reply can follow an actual payment. Reconcile signed
        // inventory before offering another purchase, even after a rejection.
        const receipt = await this.payments.purchase({id,developerPayload:'rg1.' + this.key})
        await this.fulfill('purchase', receipt, id)
        return this.pending ? 'pending' : 'ok'
      } catch {
        if (id === 'no_ads') this.adSafe = false
        this.available = false
        this.catalog = []
        this.pending = true
        return 'pending'
      }
    } catch { return 'unavailable' }
    finally { this.busy = false }
  }

  async withdraw(profile) {
    if (!this.player || !this.active || this.busy || this.conflict || this.retryDebit ||
        !profile.battle || this.reserve < 100) return false
    this.withdrawing = this.busy = true
    clearTimeout(this.timer)
    this.timer = this.queued = null
    try {
      return await this.enqueue(async () => {
        if (this.conflict) return false
        this.retryDebit = {reloadOnly:true}
        const result = await this.post('withdraw', {revision:this.revision,profile,requestId:crypto.randomUUID()})
        this.revision = result.revision
        this.reserve = result.reserve
        this.retryDebit = null
        return true
      })
    } finally { this.withdrawing = this.busy = false }
  }
}
