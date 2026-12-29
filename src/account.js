import { quantity, productIds as ids } from './products.js'
import { mergeStars, mergeRecords } from './progress.js'
// Progress and the purchased balance use separate SDK keys. A regular autosave
// never overwrites the wallet. A withdrawal updates both keys in one request.
const PROFILE = 'guardiansProgress'
const WALLET = 'guardiansWallet'
const delayLimit = 6500
// The same cloud store is shared by both ZIPs. Reserve room for up to
// 1800 receipt hashes even in the ads-only client that never reads a wallet.
const byteLimit = { [PROFILE]: 79_000, [WALLET]: 121_000 }

function takeSlot(calls, limit) {
  const now = Date.now()
  while (calls.length && now - calls[0] >= 300_000) calls.shift()
  if (calls.length >= limit) throw new Error('SDK request limit')
  calls.push(now)
}

async function bounded(request) {
  let timer
  try {
    return await Promise.race([
      request,
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error('SDK timeout')), delayLimit)
      }),
    ])
  } finally {
    clearTimeout(timer)
  }
}

async function digest(token) {
  const data = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(token))
  return Array.from(new Uint8Array(data), (b) => b.toString(16).padStart(2, '0')).join('')
}

function wallet(value) {
  if (value == null) return { gold: 0, receipts: [] }
  if (
    !Number.isSafeInteger(value.gold) ||
    value.gold < 0 ||
    !Array.isArray(value.receipts) ||
    !value.receipts.every((id) => typeof id === 'string' && /^[a-f0-9]{64}$/.test(id))
  )
    throw new Error('Invalid wallet')
  return { gold: value.gold, receipts: [...value.receipts] }
}

export function mergeProfiles(local, remote) {
  // A new session that could not read the cloud must not replace an
  // existing battle there with a new map on the following launch.
  const localTime = local?.unverified ? local.baseTime || 0 : local?.time
  const latest = localTime > (remote?.time ?? 0) ? local : remote || local
  const stars = mergeStars(local?.stars, remote?.stars)
  return {
    time: latest?.time || 0,
    stars,
    records: mergeRecords(local?.records, remote?.records),
    battle: latest?.battle ?? null,
  }
}

export class Account {
  constructor(sdk, commerce, { yandex = true } = {}) {
    this.sdk = sdk
    this.commerce = commerce
    this.owned = new Set()
    this.catalog = []
    this.reserve = 0
    this.adSafe = !commerce || !sdk
    this.sequence = Promise.resolve()
    this.nextWrite = 0
    this.yandexQuota = yandex && sdk ? { reads: [] } : null
    this.writes = []
    this.active = true
    this.storageKey = null
    this.available = false
    this.pending = false
    this.withdrawing = false
    this.retryDebit = null
  }

  async open() {
    if (!this.sdk) return null
    try {
      const player = await bounded(this.sdk.getPlayer())
      const uid = player.getUniqueID()
      if (!uid) throw new Error('No player ID')
      this.storageKey = 'guardians-profile-' + (await digest(uid))
      const data = await this.readPlayerData(player, this.commerce ? [PROFILE, WALLET] : [PROFILE])
      if (this.commerce) this.reserve = wallet(data[WALLET]).gold
      this.player = player
      this.remote = data[PROFILE]
    } catch {
      // Do not replace unverified server data with a new empty save.
      this.player = null
    }
    if (this.commerce) await this.refresh()
    return this.remote
  }

  // Serialize cloud writes, including payouts and any outstanding autosave.
  enqueue(fn) {
    const next = this.sequence.then(async () => {
      if (!this.active) throw new Error('Player changed')
      return fn()
    })
    this.sequence = next.catch(() => {})
    return next
  }

  async readPlayerData(player, keys) {
    if (!this.active) throw new Error('Player changed')
    if (this.yandexQuota) takeSlot(this.yandexQuota.reads, 100)
    return bounded(player.getData(keys))
  }

  async write(data) {
    if (!this.active || !this.player) throw new Error('Unavailable')
    if (this.yandexQuota) {
      for (const [key, value] of Object.entries(data)) {
        const bytes = new TextEncoder().encode(JSON.stringify({ [key]: value })).length
        if (bytes > byteLimit[key]) throw new Error('Cloud save too large')
      }
    }
    takeSlot(this.writes, data[WALLET] ? 95 : 76)
    await bounded(this.player.setData(data, true))
  }

  schedule(profile, urgent = false) {
    if (!this.player || !this.active || this.withdrawing || this.retryDebit) return
    this.queued = profile
    this.priority ||= urgent
    if (urgent || Date.now() >= this.nextWrite) return this.flush()
    this.timer ??= setTimeout(() => this.flush(), this.nextWrite - Date.now())
  }

  flush() {
    clearTimeout(this.timer)
    this.timer = null
    if (!this.queued || this.saving || !this.active) return
    const data = this.queued
    this.queued = null
    this.priority = false
    this.saving = true
    this.nextWrite = Date.now() + 6500
    this.enqueue(() => this.write({ [PROFILE]: data }))
      .then(() => {
        this.syncError = false
        this.syncedAt = Date.now()
      })
      .catch(() => {
        this.syncError = true
        if (this.active && !this.withdrawing && !this.retryDebit) this.queued ??= data
      })
      .finally(() => {
        this.saving = false
        if (this.queued && this.active) this.schedule(this.queued, this.priority)
      })
  }

  async refresh() {
    if (!this.commerce || !this.sdk || !this.active || this.retryDebit) return
    try {
      const api =
        this.payments ?? (await bounded(this.sdk.getPayments ? this.sdk.getPayments() : this.sdk.payments))
      this.payments = api
      const purchases = await bounded(api.getPurchases())
      if (!Array.isArray(purchases)) throw new Error('Unavailable')
      this.owned = new Set(purchases.map((p) => p.productID).filter((k) => ids.includes(k) && !quantity(k)))
      this.adSafe = true
      this.pending = false
      for (const purchase of purchases) {
        if (!quantity(purchase.productID)) continue
        try {
          await this.settle(purchase)
        } catch {
          this.pending = true
        }
      }
      if (!this.player) return
      const catalog = await bounded(api.getCatalog())
      this.catalog = ids
        .map((k) => catalog.find((p) => p.id === k))
        .filter(
          (p) =>
            p &&
            String(p.priceValue).match(/\d/) &&
            p.priceCurrencyCode &&
            typeof p.getPriceCurrencyImage === 'function',
        )
      this.available = true
    } catch {
      this.available = false
      this.catalog = []
    }
  }

  async settle(purchase) {
    if (!this.player || !quantity(purchase.productID) || !purchase.purchaseToken)
      throw new Error('Unverified purchase')
    const token = purchase.purchaseToken
    const key = await digest(token)
    return this.enqueue(async () => {
      const data = await this.readPlayerData(this.player, [WALLET])
      const next = wallet(data[WALLET])
      if (!next.receipts.includes(key)) {
        next.gold += quantity(purchase.productID)
        next.receipts.push(key)
      }
      // Even a previous failed flush can be visible in the SDK cache. Require
      // a confirmed write before every consume attempt, including retries.
      if (next.receipts.length > 1800) throw new Error('Pending purchase limit')
      await this.write({ [WALLET]: next })
      this.reserve = next.gold
      if (!this.active) throw new Error('Player changed')
      await bounded(this.payments.consumePurchase(token))
      // Keep a bounded history of settled receipts. Never prune on failure.
      if (next.receipts.length > 256) {
        const live = new Set()
        for (const p of await bounded(this.payments.getPurchases()))
          if (quantity(p.productID)) live.add(await digest(p.purchaseToken))
        next.receipts = next.receipts.filter((v, i, a) => live.has(v) || i >= a.length - 128)
        await this.write({ [WALLET]: next })
      }
    })
  }

  async buy(id) {
    if (
      !this.player ||
      !this.active ||
      !this.available ||
      this.busy ||
      this.retryDebit ||
      this.owned.has(id) ||
      !this.catalog.some((p) => p.id === id) ||
      (quantity(id) && this.pending)
    )
      return 'unavailable'
    this.busy = true
    try {
      let receipt
      try {
        const listed = this.catalog.find((p) => p.id === id)
        if (listed.priceCurrencyCode === 'YAN') {
          const live = (await bounded(this.payments.getCatalog())).find((p) => p.id === id)
          if (
            !live ||
            live.priceValue !== listed.priceValue ||
            live.priceCurrencyCode !== listed.priceCurrencyCode
          ) {
            await this.refresh()
            return 'repriced'
          }
        }
        // The SDK can switch players while the price request is in flight.
        if (!this.active) return 'unavailable'
        receipt = await this.payments.purchase({ id })
      } catch {
        return 'cancelled'
      }
      if (!this.active || receipt?.productID !== id || !receipt.purchaseToken) return 'unknown'
      if (quantity(id)) {
        try {
          await this.settle(receipt)
        } catch {
          this.pending = true
          return 'pending'
        }
      } else {
        // Permanent entitlements stay in getPurchases(). Never consume them.
        this.owned.add(id)
      }
      return 'ok'
    } finally {
      this.busy = false
    }
  }

  async withdraw(profile) {
    if (!this.commerce || !this.player || !this.active || this.busy || this.reserve < 100 || !profile.battle)
      return false
    this.busy = true
    this.withdrawing = true
    try {
      // Prevent a stale delayed autosave from undoing the credit.
      clearTimeout(this.timer)
      this.timer = null
      this.queued = null
      this.priority = false
      return await this.enqueue(async () => {
        // After a failed flush, getData() can still expose a locally
        // debited wallet. Retry that exact balance, never subtract twice.
        if (!this.retryDebit) {
          const data = await this.readPlayerData(this.player, [WALLET])
          const next = wallet(data[WALLET])
          this.reserve = next.gold
          if (next.gold < 100) return false
          next.gold -= 100
          this.retryDebit = next
        }
        const next = this.retryDebit
        const battle = {
          ...profile.battle,
          gold: profile.battle.gold + 100,
          reinforcements: (profile.battle.reinforcements ?? 0) + 100,
        }
        await this.write({ [WALLET]: next, [PROFILE]: { ...profile, battle } })
        this.retryDebit = null
        this.reserve = next.gold
        return true
      })
    } finally {
      this.withdrawing = false
      this.busy = false
    }
  }
}
