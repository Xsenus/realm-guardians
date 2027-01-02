import { documentPlayers } from './yandex-document.js'
import { quantity, productIds as ids } from './products.js'
import { mergeStars, mergeRecords } from './progress.js'
// Progress and balance are separate logical keys. The Yandex adapter retains
// the full document, including the wallet, during a regular autosave.
const PROFILE = 'guardiansProgress'
const WALLET = 'guardiansWallet'
const delayLimit = 6500
const hasToken = entry => typeof entry?.purchaseToken === 'string' && entry.purchaseToken.trim().length > 0
// The same cloud store is shared by both ZIPs. Reserve room for up to
// 1800 receipt hashes even in the ads-only client that never reads a wallet.
const byteLimit = { [PROFILE]: 79_000, [WALLET]: 121_000 }

function takeSlot(calls, limit) {
  const now = Date.now()
  while (calls.length && now - calls[0] >= 300_000) calls.shift()
  if (calls.length >= limit) throw new Error('SDK request limit')
  calls.push(now)
}

export async function bounded(request, limit = delayLimit) {
  let timer
  try {
    return await Promise.race([
      request,
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error('SDK timeout')), limit)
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

export function mergeProfiles(local, remote, revision) {
  // A new session that could not read the cloud must not replace an
  // existing battle there with a new map on the following launch.
  const localTime = local?.unverified ? local.baseTime || 0 : local?.time
  let latest = localTime > (remote?.time ?? 0) ? local : remote || local
  if (remote && local && local.serverRevision < revision) {
    // A newer local action can be queued while the previous reply is lost.
    // Only resume that chain if the remote save is exactly its predecessor.
    const successor = !local.unverified && local.serverRevision + 1 === revision &&
      remote.saveId && local.afterSave === remote.saveId
    latest = successor ? local : remote
  }
  const stars = mergeStars(local?.stars, remote?.stars)
  return {
    time: latest?.time || 0,
    stars,
    records: mergeRecords(local?.records, remote?.records),
    battle: latest?.battle ?? null,
  }
}

// PostgreSQL jsonb reorders keys. Opening an unchanged battle should not
// advance its revision and invalidate a second device.
export function checkpoint({ stars,records,battle,nickname = '' }) {
  return JSON.stringify([stars,records,battle,nickname],(_,value) => {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return value
    return Object.fromEntries(Object.keys(value).sort().map(key => [key,value[key]]))
  })
}

// Both Yandex adapters must reject ambiguous SKUs and unusable prices.
export function sdkCatalog(items) {
  if (!Array.isArray(items)) throw Error('Missing catalog')
  return ids.flatMap(id => {
    const matches = items.filter(p => p?.id === id)
    if (matches.length !== 1) return []
    const [p] = matches
    if (!['number','string'].includes(typeof p.priceValue)) return []
    const price = String(p.priceValue).trim().replace(',', '.')
    return /^\d+(?:\.\d+)?$/.test(price) && Number.isFinite(+price) && +price > 0 &&
      typeof p.priceCurrencyCode === 'string' && p.priceCurrencyCode.trim() &&
      typeof p.getPriceCurrencyImage === 'function' ? [p] : []
  })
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
      const player = await bounded(
        import.meta.env?.MODE === 'yandex' || import.meta.env?.MODE === 'yandex-ads'
          ? (this.openDocument ??= documentPlayers(this.sdk, 'guardians', {
              timeout: 6000, active: () => this.active, progressKey: PROFILE,
            }))()
          : this.sdk.getPlayer(),
      )
      const uid = player.getUniqueID()
      if (!uid) throw new Error('No player ID')
      this.storageKey = 'guardians-profile-' + (await digest(uid))
      const data = await this.readPlayerData(player, this.commerce ? [PROFILE, WALLET] : [PROFILE])
      if (this.commerce) this.reserve = wallet(data[WALLET]).gold
      this.player = player
      this.remote = data[PROFILE]
      if (this.remote && Number.isSafeInteger(this.revision)) this.committed = checkpoint(this.remote)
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

  acknowledgeSave(result) {
    if (!Number.isSafeInteger(result?.revision) || result.revision !== this.revision + 1)
      throw Error('Unconfirmed save revision')
    this.revision = result.revision
  }

  get conflict() { return this.saveConflict }
  set conflict(value) {
    this.saveConflict = value
    if (!value) return
    clearTimeout(this.timer)
    this.timer = this.queued = this.pendingSave = null
    this.priority = false
  }

  schedule(profile, urgent = false) {
    if (this.conflict || !this.player || !this.active || this.withdrawing || this.retryDebit) return
    if (this.player.writable === false) {
      this.syncError = true
      return
    }
    this.queued = profile
    this.priority ||= urgent
    if (urgent || Date.now() >= this.nextWrite) return this.flush()
    this.timer ??= setTimeout(() => this.flush(), this.nextWrite - Date.now())
  }

  flush() {
    clearTimeout(this.timer)
    this.timer = null
    if (!this.queued || this.saving || !this.active || this.conflict) return
    // Resolve a possibly committed write at its original revision first.
    // Keep the newest successor queued separately while its predecessor retries.
    if (this.pendingSave && this.pendingSave.revision !== this.revision) this.pendingSave = null
    const retry = this.pendingSave
    const data = retry?.source ?? this.queued
    if (data === this.queued) this.queued = null
    if (!retry && Number.isSafeInteger(this.revision)) {
      this.pendingSave = {
        revision: this.revision, source: data, profile: { ...data, saveId: crypto.randomUUID() },
      }
    }
    this.priority = false
    this.saving = true
    this.nextWrite = Date.now() + 6500
    this.enqueue(async () => {
      if (this.ownsSlot && !this.ownsSlot()) this.conflict = true
      if (this.conflict) throw Error('Profile changed')
      if (!Number.isSafeInteger(this.revision)) return this.write({ [PROFILE]: data })
      const snapshot = checkpoint(data)
      if (retry || snapshot !== this.committed)
        await this.write({ [PROFILE]: this.pendingSave.profile })
      this.committed = snapshot
      this.pendingSave = null
      if (retry && this.queued) this.priority = true
    })
      .then(() => {
        if (this.conflict || !this.active) return
        this.syncError = false
        this.syncedAt = Date.now()
      })
      .catch(() => {
        this.syncError = true
        if (this.active && !this.conflict && !this.withdrawing && !this.retryDebit) this.queued ??= data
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
      if (!this.active || !Array.isArray(purchases) || purchases.some(p => !hasToken(p))) {
        this.adSafe = false
        throw new Error('Unconfirmed inventory')
      }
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
      this.catalog = sdkCatalog(catalog)
      this.available = true
    } catch {
      this.available = false
      this.catalog = []
    }
  }

  async settle(purchase) {
    if (!this.player || this.player.writable === false || !quantity(purchase.productID) || !hasToken(purchase))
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
      (quantity(id) && (this.pending || this.player.writable === false))
    )
      return 'unavailable'
    this.busy = true
    try {
      let receipt
      try {
        const listed = this.catalog.find((p) => p.id === id)
        let catalog
        try { catalog = sdkCatalog(await bounded(this.payments.getCatalog())) }
        catch {
          this.available = false
          this.catalog = []
          return 'unavailable'
        }
        const live = catalog.find(p => p.id === id)
        if (!live || live.priceValue !== listed.priceValue || live.priceCurrencyCode !== listed.priceCurrencyCode) {
          this.catalog = catalog
          return 'repriced'
        }
        // The SDK can switch players while the price request is in flight.
        if (!this.active || !this.player || (quantity(id) && this.player.writable === false)) return 'unavailable'
        receipt = await this.payments.purchase({ id })
      } catch {
        return 'cancelled'
      }
      if (!this.active || receipt?.productID !== id || !hasToken(receipt)) return 'unknown'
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
    if (!this.commerce || !this.player || this.player.writable === false || !this.active || this.busy || this.retryDebit || this.reserve < 100 || !profile.battle)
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
        const data = await this.readPlayerData(this.player, [WALLET])
        const next = wallet(data[WALLET])
        this.reserve = next.gold
        if (next.gold < 100 || this.player.writable === false) return false
        next.gold -= 100
        const battle = {
          ...profile.battle,
          gold: profile.battle.gold + 100,
          reinforcements: (profile.battle.reinforcements ?? 0) + 100,
        }
        // A failed flush leaves the SDK cache ambiguous. Never replay a wallet
        // snapshot in this session, even if getData returns that same snapshot.
        this.retryDebit = { reloadOnly: true }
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
