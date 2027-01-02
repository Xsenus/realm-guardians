import { Account, bounded } from './account.js'
import { androidRubles, socialProducts, quantity } from './products.js'
import { decorate } from './android-market.js'

const prefix = 'https://strazhi-rubezha.ru/api/rustore/'
const valid = code => /^[a-f0-9]{32}$/.test(code || '')
const fresh = () => ({ owned:[], reserve:0, pending:[] })
const codeForShop = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), n => n.toString(16).padStart(2,'0')).join('')

export function nativeAds(bridge, consent) {
  async function play(video, { callbacks }) {
    if (!consent()) return callbacks.onClose(false)
    try {
      // Native loading has a nine-second deadline. A playing video can be much longer.
      callbacks.onOpen()
      const result = await bridge.show({ rewarded:video, consent:true })
      if (video && result.shown && result.rewarded) callbacks.onRewarded()
      callbacks.onClose(result.shown)
    } catch {
      callbacks.onError()
    }
  }
  return {
    showRewardedVideo: options => play(true, options),
    showFullscreenAdv: options => play(false, options),
  }
}

export class AndroidShop extends Account {
  constructor(channel, bridge, request, storage) {
    super(null,true)
    if (!['demo','test','store'].includes(channel)) throw Error('Android channel missing')
    this.android = true
    this.decorate = decorate
    this.channel = channel
    this.demo = channel === 'demo'
    this.sandbox = channel !== 'store'
    this.bridge = bridge
    this.request = request
    this.storage = storage
    this.keyPrefix = 'rg-android-'+channel+'-'
    this.sdk = {adv:nativeAds(bridge,() => this.consent && this.adSafe && !this.owned.has('no_ads'))}
    this.consent = false
    this.adSafe = false
    this.unusedCode = false
  }
  get canRecover() {
    return this.unusedCode && !this.busy && !this.retryDebit && !this.pending && !this.owned.size && !this.reserve
  }

  read(key) {
    return JSON.parse(this.storage.getItem(this.keyPrefix+key) || 'null')
  }
  write(key,value) {
    this.storage.setItem(this.keyPrefix+key,JSON.stringify(value))
  }
  finishTransfer() {
    // The battle already contains the credit. If storage stops responding,
    // preserve its receipt until the next launch instead of offering a retry.
    this.retryDebit = null
    try {
      this.storage.removeItem(this.keyPrefix+'transfer')
    } catch {
      try { this.write('transfer',null) }
      catch { this.conflict = true }
    }
  }
  async open() {
    try {
      this.consent = this.read('ads-1') === true
      this.code = this.read('code')
      if (!this.demo && this.code != null && !valid(this.code)) throw Error('Invalid purchase code')
      if (!this.demo && !this.code) {
        this.code = codeForShop()
        this.write('code',this.code)
      }
      this.retryDebit = this.read('transfer')
      if (this.retryDebit && JSON.parse(this.storage.getItem('realm-battle-v1') || 'null')?.androidTransfer === this.retryDebit) {
        this.finishTransfer()
      }
      this.owned = new Set((this.read('permanent') || []).filter(id => socialProducts.includes(id) && !quantity(id)))
      if (this.demo || this.read('linked')) await this.refresh(false)
      else {
        this.unusedCode = true
        this.adSafe = true
      }
    } catch { this.available = false }
    return null
  }
  async remote(action, fields = {}, code = this.code) {
    if (this.demo || !valid(code)) throw Error('No shop profile')
    const response = await bounded(this.request({
      url:prefix+action, headers:{ 'Content-Type':'application/json', Authorization:'Bearer '+code },
      data:{ ...fields, channel:this.sandbox ? 'test':'live' },
      connectTimeout:action === 'state' && !fields.restore ? 1700 : 4000,
      readTimeout:action === 'state' && !fields.restore ? 2000 : 9000, disableRedirects:true,
    }), 15000)
    if (response.status !== 200 || !response.data || typeof response.data !== 'object')
      throw Object.assign(Error('Check the order'),{ status:response.status })
    return response.data
  }
  apply(info, code = this.code) {
    if (!Number.isSafeInteger(info.reserve) || info.reserve < 0 || !Array.isArray(info.owned) ||
      !Array.isArray(info.pending) || info.test !== this.sandbox) throw Error('Bad inventory')
    if (code !== this.code) {
      this.write('code',code)
      this.code = code
    }
    this.unusedCode = info.known === false
    this.owned = new Set(info.owned.filter(id => socialProducts.includes(id) && !quantity(id)))
    this.write('permanent',[...this.owned])
    this.reserve = info.reserve
    this.refundReview = info.refundReview
    this.orders = new Set(info.pending)
    if (!this.demo) {
      for (const id of socialProducts) {
        if (!this.orders.has(id) && this.read('order-'+id)) this.write('order-'+id,null)
      }
    }
    this.pending = !!this.orders.size
    this.info = info
    this.catalog = socialProducts.filter(id => Number.isSafeInteger(info.prices?.[id]) && info.prices[id] > 0)
      .map(id => ({id,priceValue:info.prices[id],priceCurrencyCode:'₽'}))
    this.available = true
    this.adSafe = true
  }
  demoState() {
    return { ...(this.read('demo') || fresh()), prices:androidRubles, test:true, accepting:true, provider:'demo' }
  }
  async refresh(restore = true, code = this.code) {
    try {
      if (code !== this.code && !this.canRecover) return false
      const state = this.demo ? this.demoState() : await this.remote('state',{restore},code)
      if (code !== this.code && (state.known !== true || !this.canRecover)) return false
      this.apply(state,code)
      this.write('linked',true)
      return true
    } catch {
      this.available = false
      this.catalog = []
      this.adSafe = false
      return false
    }
  }
  async buy(id, fields) {
    const item = this.catalog.find(p => p.id === id)
    if (!this.available || !this.info.accepting || this.busy || !item || this.owned.has(id) ||
        (quantity(id) && this.refundReview) || this.retryDebit || !fields?.confirmed) return 'unavailable'
    if (fields.rubles !== item.priceValue) return 'repriced'
    this.busy = true
    try {
      if (this.demo) {
        const state = this.demoState()
        if (quantity(id)) state.reserve += quantity(id)
        else state.owned.push(id)
        this.write('demo',state)
        this.apply(state)
        return 'ok'
      }
      if (!fields.savedCode || !fields.email || this.read('code') !== this.code) return 'unavailable'
      const before = this.reserve
      const pending = this.read('order-'+id) || crypto.randomUUID()
      this.write('order-'+id,pending)
      // A lost checkout reply may still have created an order for this code.
      this.unusedCode = false
      const result = await this.remote('checkout',{
        requestId:pending, sku:id, provider:this.info.provider, test:this.sandbox,
        rubles:fields.rubles, email:fields.email, terms:'rustore-1', savedCode:true,
      })
      if (result.url) {
        this.pending = true
        this.orders.add(id)
        await this.bridge.browser({url:result.url})
        return 'pending'
      }
      await this.refresh()
      if (result.status === 'paid' && (this.owned.has(id) || this.reserve > before)) {
        this.write('order-'+id,null)
        return 'ok'
      }
      return 'unknown'
    } finally { this.busy = false }
  }
  async withdraw({battle}) {
    if (!battle || this.conflict || this.busy || (!this.retryDebit && (!this.available || this.reserve < 100))) return false
    const id = this.retryDebit || crypto.randomUUID()
    this.write('transfer',id)
    this.retryDebit = id
    try {
      if (this.demo) {
        const state = this.demoState()
        if (state.lastTransfer !== id) {
          state.reserve -= 100
          state.lastTransfer = id
          this.write('demo',state)
        }
        this.apply(state)
      } else this.apply(await this.remote('withdraw',{requestId:id}))
      this.storage.setItem('realm-battle-v1',JSON.stringify({ ...battle, gold:battle.gold+100,
        reinforcements:(battle.reinforcements || 0)+100, androidTransfer:id }))
      this.finishTransfer()
      return true
    } catch (e) {
      if (e.status === 409) {
        this.write('transfer',null)
        this.retryDebit = null
        await this.refresh()
      }
      throw e
    }
  }
}

export async function connectShop() {
  const { registerPlugin, CapacitorHttp } = await import('@capacitor/core')
  const bridge = registerPlugin('RuStoreGame')
  const {channel} = await bridge.channel()
  const account = new AndroidShop(channel,bridge,options => CapacitorHttp.post(options),localStorage)
  return { ...account.sdk, createAccount:() => account }
}
