import test from 'node:test'
import assert from 'node:assert/strict'
import { setImmediate as drain } from 'node:timers/promises'
import { Account, mergeProfiles } from '../src/account.js'
import { Game } from '../src/game.js'
import { snapshot, restore } from '../src/save.js'

const profileKey = 'guardiansProgress'
const walletKey = 'guardiansWallet'
const pack = 'reserve_500'
const profile = (time) => ({ time, stars: [2, 1], battle: snapshot(new Game(0)) })
const product = (id) => ({
  id,
  priceValue: '19',
  priceCurrencyCode: 'YNS',
  getPriceCurrencyImage: () => 'coin.svg',
})
const receipt = (productID, purchaseToken) => ({ productID, purchaseToken })

// Server state survives a reload. An SDK session can expose its cached changes
// even when flushing those changes to the server has just failed.
function shop(uid = 'player-one') {
  const server = {}
  const calls = { payments: 0, orders: [], consumes: [], writes: [] }
  const purchases = []
  const api = {
    async getPurchases() {
      return structuredClone(purchases)
    },
    async getCatalog() {
      return ['no_ads', 'royal_treasury', pack].map(product)
    },
    async purchase({ id }) {
      calls.orders.push(id)
      const result = receipt(id, 'purchase-' + calls.orders.length)
      purchases.push(result)
      return structuredClone(result)
    },
    async consumePurchase(token) {
      calls.consumes.push(token)
      const index = purchases.findIndex((p) => p.purchaseToken === token)
      if (index === -1) throw new Error('Already consumed')
      purchases.splice(index, 1)
    },
  }
  const state = { api, calls, purchases, server }
  state.open = async (commerce = true) => {
    const cache = structuredClone(server)
    const player = {
      getUniqueID: () => uid,
      async getData(keys) {
        return Object.fromEntries(keys.map((key) => [key, structuredClone(cache[key])]))
      },
      async setData(data, flush) {
        calls.writes.push({ data: structuredClone(data), flush })
        Object.assign(cache, structuredClone(data))
        await state.beforeCommit?.(data)
        Object.assign(server, structuredClone(data))
      },
    }
    const account = new Account(
      {
        async getPlayer() {
          return player
        },
        async getPayments() {
          calls.payments++
          return api
        },
      },
      commerce,
    )
    await account.open()
    return account
  }
  return state
}

test('a read-only session keeps rights, reserve and unfulfilled orders without checkout or debit', async () => {
  const s = shop()
  s.server[walletKey] = { gold: 100, receipts: [] }
  const account = await s.open()
  account.player.writable = false
  assert.equal(await account.buy(pack), 'unavailable')
  assert.equal(await account.withdraw(profile(1)), false)
  assert.equal(account.retryDebit, null)
  s.purchases.push(receipt(pack, 'pending'), receipt('no_ads', 'owned'))
  await account.refresh()
  assert.equal(account.pending, true)
  assert.ok(account.owned.has('no_ads'))
  assert.equal(account.reserve, 100)
  assert.deepEqual(s.calls.orders, [])
  assert.deepEqual(s.calls.writes, [])
  assert.deepEqual(s.calls.consumes, [])
  const writable = await s.open()
  assert.equal(writable.reserve, 600)
  assert.deepEqual(s.calls.consumes, ['pending'])
})

test('losing write access during repricing prevents checkout', async () => {
  const s = shop()
  const account = await s.open()
  s.api.getCatalog = async () => {
    account.player.writable = false
    return [product(pack)]
  }
  assert.equal(await account.buy(pack), 'unavailable')
  assert.deepEqual(s.calls.orders, [])
})

test('permanent purchases are restored, never consumed or sold twice', async () => {
  const s = shop()
  const first = await s.open()
  for (const id of ['no_ads', 'royal_treasury']) {
    assert.equal(await first.buy(id), 'ok')
    assert.ok(first.owned.has(id))
    assert.equal(await first.buy(id), 'unavailable')
  }
  const reloaded = await s.open()
  assert.deepEqual(reloaded.owned, new Set(['no_ads', 'royal_treasury']))
  assert.equal(await reloaded.buy('no_ads'), 'unavailable')
  assert.deepEqual(s.calls.orders, ['no_ads', 'royal_treasury'])
  assert.deepEqual(s.calls.consumes, [])
  assert.equal(s.server[walletKey], undefined)
})

test('partial catalog exposes only supported products with usable prices', async () => {
  const s = shop()
  s.api.getCatalog = async () => [
    product('other'),
    { ...product('no_ads'), priceValue: '' },
    { ...product('royal_treasury'), getPriceCurrencyImage: undefined },
    product(pack),
  ]
  const a = await s.open()
  assert.deepEqual(
    a.catalog.map((p) => p.id),
    [pack],
  )
  assert.equal(await a.buy('no_ads'), 'unavailable')
  assert.equal(await a.buy('other'), 'unavailable')
  assert.equal(await a.buy(pack), 'ok')
  assert.deepEqual(s.calls.orders, [pack])
})

test('unavailable purchase history gates ads and payments, catalog failure preserves known entitlements', async () => {
  const s = shop()
  s.purchases.push(receipt('no_ads', 'permanent'))
  const history = s.api.getPurchases
  s.api.getPurchases = async () => {
    throw new Error('Offline')
  }
  const a = await s.open()
  assert.equal(a.adSafe, false)
  assert.equal(await a.buy(pack), 'unavailable')
  s.api.getPurchases = history
  s.api.getCatalog = async () => {
    throw new Error('Unavailable')
  }
  await a.refresh()
  assert.ok(a.owned.has('no_ads'))
  assert.equal(await a.buy(pack), 'unavailable')
  assert.deepEqual(s.calls.consumes, [])
})

test('cancelled, unverified, or overlapping checkouts cannot grant gold or ownership', async () => {
  const s = shop()
  const a = await s.open()
  const request = Promise.withResolvers()
  const purchase = s.api.purchase
  s.api.purchase = () => request.promise
  const buying = a.buy(pack)
  assert.equal(await a.buy('no_ads'), 'unavailable')
  request.reject(new Error('User cancelled'))
  assert.equal(await buying, 'cancelled')
  for (const bad of [null, receipt('no_ads', 'unexpected'), receipt(pack, '')]) {
    s.api.purchase = async () => bad
    assert.equal(await a.buy(pack), 'unknown')
  }
  assert.equal(a.reserve, 0)
  assert.equal(a.owned.size, 0)
  assert.deepEqual(s.calls.writes, [])
  assert.deepEqual(s.calls.consumes, [])
  s.api.purchase = purchase
  assert.equal(await a.buy(pack), 'ok')
})

test('each gold pack is flushed once before consumption and receipts contain no raw tokens', async () => {
  const s = shop()
  const a = await s.open()
  const consume = s.api.consumePurchase
  const balances = []
  s.api.consumePurchase = async (token) => {
    balances.push(s.server[walletKey]?.gold)
    return consume(token)
  }
  assert.equal(await a.buy(pack), 'ok')
  assert.equal(await a.buy(pack), 'ok')
  assert.deepEqual(balances, [500, 1000])
  assert.deepEqual(s.calls.consumes, ['purchase-1', 'purchase-2'])
  assert.ok(s.calls.writes.every((w) => w.flush === true))
  const { receipts } = s.server[walletKey]
  assert.equal(new Set(receipts).size, 2)
  for (const id of receipts) assert.match(id, /^[a-f0-9]{64}$/)
  assert.equal((await s.open()).reserve, 1000)
})

test('failed flush leaves the purchase pending until a confirmed write, even with a warm SDK cache', async () => {
  const s = shop()
  const a = await s.open()
  s.beforeCommit = () => {
    throw new Error('Server unavailable')
  }
  assert.equal(await a.buy(pack), 'pending')
  assert.equal(a.pending, true)
  assert.equal(a.reserve, 0)
  assert.equal(await a.buy(pack), 'unavailable')
  await a.refresh()
  assert.equal(a.pending, true)
  assert.deepEqual(s.calls.consumes, [])
  assert.equal(s.server[walletKey], undefined)
  delete s.beforeCommit
  await a.refresh()
  assert.equal(a.pending, false)
  assert.equal(a.reserve, 500)
  assert.equal(s.server[walletKey].gold, 500)
  assert.deepEqual(s.calls.consumes, ['purchase-1'])
  assert.deepEqual(s.calls.orders, [pack])
})

test('a failed consume is retried after reload without crediting the same token twice', async () => {
  const s = shop()
  const a = await s.open()
  const consume = s.api.consumePurchase
  s.api.consumePurchase = async () => {
    throw new Error('Payment service offline')
  }
  assert.equal(await a.buy(pack), 'pending')
  assert.equal(a.reserve, 500)
  const pending = await s.open()
  assert.equal(pending.pending, true)
  assert.equal(await pending.buy(pack), 'unavailable')
  assert.equal(s.server[walletKey].gold, 500)
  s.api.consumePurchase = consume
  const restored = await s.open()
  assert.equal(restored.pending, false)
  assert.equal(restored.reserve, 500)
  assert.deepEqual(s.calls.consumes, ['purchase-1'])
  assert.equal(s.server[walletKey].receipts.length, 1)
  assert.deepEqual(s.purchases, [])
})

test('malformed wallet cannot be overwritten or used to consume an outstanding pack', async () => {
  const s = shop()
  s.server[walletKey] = { gold: 500, receipts: ['invalid receipt'] }
  s.purchases.push(receipt(pack, 'outstanding'))
  const a = await s.open()
  assert.equal(a.reserve, 0)
  assert.equal(await a.buy(pack), 'unavailable')
  assert.equal(await a.withdraw(profile(5)), false)
  assert.deepEqual(s.calls.consumes, [])
  assert.deepEqual(s.calls.writes, [])
})

test('withdrawal saves a resumable battle and the debited wallet in a single flushed write', async () => {
  const s = shop()
  s.server[walletKey] = { gold: 100, receipts: [] }
  const a = await s.open()
  const p = profile(8)
  const before = p.battle.gold
  assert.equal(await a.withdraw({ ...p, battle: null }), false)
  assert.equal(await a.withdraw(p), true)
  assert.equal(a.reserve, 0)
  assert.equal(await a.withdraw(p), false)
  assert.equal(s.calls.writes.length, 1)
  assert.equal(s.calls.writes[0].flush, true)
  assert.equal(s.server[walletKey].gold, 0)
  const loaded = await s.open()
  assert.equal(loaded.reserve, 0)
  assert.equal(restore(loaded.remote.battle).gold, before + 100)
  assert.deepEqual(loaded.remote.stars, p.stars)
  assert.equal(p.battle.gold, before)
})

test('autosaves coalesce to the latest battle without modifying the wallet', async (t) => {
  const s = shop()
  s.server[walletKey] = { gold: 500, receipts: [] }
  const a = await s.open()
  t.mock.timers.enable({ apis: ['Date', 'setTimeout'], now: 1000 })
  a.schedule(profile(1))
  await drain()
  a.schedule(profile(2))
  a.schedule(profile(3))
  t.mock.timers.tick(10000)
  await drain()
  assert.deepEqual(
    s.calls.writes.map((w) => Object.keys(w.data)),
    [[profileKey], [profileKey]],
  )
  assert.equal(s.server[profileKey].time, 3)
  assert.equal(s.server[walletKey].gold, 500)
})

for (const scenario of ['delayed', 'failed in flight', 'urgent during withdrawal']) {
  test('withdrawal survives a stale autosave: ' + scenario, async (t) => {
    const s = shop()
    s.server[walletKey] = { gold: 500, receipts: [] }
    const a = await s.open()
    t.mock.timers.enable({ apis: ['Date', 'setTimeout'], now: 1000 })
    const pending = Promise.withResolvers()
    if (scenario === 'failed in flight') s.beforeCommit = () => pending.promise
    a.schedule(profile(1))
    await drain()
    if (scenario === 'delayed') a.schedule(profile(2))
    const current = profile(3)
    const result = a.withdraw(current)
    if (scenario === 'failed in flight') {
      delete s.beforeCommit
      pending.reject(new Error('Lost connection'))
    }
    if (scenario === 'urgent during withdrawal') a.schedule(current, true)
    assert.equal(await result, true)
    await drain()
    t.mock.timers.tick(15000)
    await drain()
    assert.equal(s.server[profileKey].time, 3)
    assert.equal(s.server[profileKey].battle.gold, current.battle.gold + 100)
    assert.equal(s.server[walletKey].gold, 400)
  })
}

test('merge picks the latest battle including a cleared battle and the best valid stars independently', () => {
  const first = { ...profile(1), stars: [3, 2, 1, -1, 42, '3'] }
  const second = { ...profile(2), stars: [1, 3, 2, 1, null, 0, 2, 1, 0, 3, 2] }
  first.battle.gold = 120
  const stars = [3, 3, 2, 1, 0, 0, 2, 1, 0, 3, 2, ...Array(89).fill(0)]
  for (const merged of [mergeProfiles(first, second), mergeProfiles(second, first)]) {
    assert.deepEqual(merged, { time: 2, stars, records: {}, battle: second.battle })
  }
  assert.deepEqual(mergeProfiles(mergeProfiles(first, second), { time: 3, battle: null }), {
    time: 3,
    records: {},
    stars,
    battle: null,
  })
  assert.deepEqual(mergeProfiles(null, null), {
    time: 0,
    stars: Array(100).fill(0),
    records: {},
    battle: null,
  })
})

test('ads-only builds keep profile sync without ever contacting payments', async () => {
  const s = shop()
  const a = await s.open(false)
  a.schedule(profile(8), true)
  await drain()
  await a.refresh()
  assert.equal(await a.buy(pack), 'unavailable')
  assert.equal(a.adSafe, true)
  assert.equal(s.calls.payments, 0)
  assert.equal(s.server[profileKey].time, 8)
})

test('switching accounts isolates storage and blocks a late receipt or save from the prior player', async () => {
  const first = shop('player-one')
  const second = shop('player-two')
  const a = await first.open()
  const checkout = Promise.withResolvers()
  first.api.purchase = () => checkout.promise
  const delayed = a.buy(pack)
  await drain() // Let the fresh catalog resolve before switching during checkout.
  a.active = false
  const b = await second.open()
  assert.notEqual(b.storageKey, a.storageKey)
  assert.equal((await first.open()).storageKey, a.storageKey)
  assert.ok(!a.storageKey.includes('player-one'))
  checkout.resolve(receipt(pack, 'late'))
  assert.equal(await delayed, 'unknown')
  a.schedule(profile(3), true)
  await drain()
  assert.deepEqual(first.calls.writes, [])
  assert.deepEqual(first.calls.consumes, [])
  assert.deepEqual(second.calls.writes, [])
  assert.equal(b.reserve, 0)
})

test('a failed debit cached by the SDK cannot turn a retry into a double charge', async () => {
  const s = shop()
  const p = profile(4)
  s.server[profileKey] = profile(3)
  s.server[walletKey] = { gold: 500, receipts: [] }
  const account = await s.open()
  s.beforeCommit = () => {
    throw new Error('Flush failed but the SDK still sees this write in its session cache')
  }
  const first = await account.withdraw(p).catch(() => false)
  assert.equal(first, false)
  assert.equal(s.server[walletKey].gold, 500)
  assert.equal(s.server[profileKey].battle.gold, p.battle.gold)
  delete s.beforeCommit
  const retry = await account.withdraw(p).catch(() => false)
  // A client can either replay the single transaction or insist on a fresh session.
  if (!retry) {
    const fresh = await s.open()
    assert.equal(await fresh.withdraw(p), true)
  }
  assert.equal(s.server[walletKey].gold, 400)
  assert.equal(s.server[profileKey].battle.gold, p.battle.gold + 100)
})

test('a transient autosave failure does not discard newer progress', async (t) => {
  const s = shop()
  const a = await s.open()
  t.mock.timers.enable({ apis: ['Date', 'setTimeout'], now: 1000 })
  const pending = Promise.withResolvers()
  s.beforeCommit = () => pending.promise
  a.schedule(profile(1))
  await drain()
  a.schedule(profile(2))
  delete s.beforeCommit
  pending.reject(new Error('Lost connection'))
  await drain()
  t.mock.timers.tick(15000)
  await drain()
  assert.deepEqual(s.server[profileKey], profile(2))
  assert.ok(!a.syncError)
})

test('a missing player ID prevents purchases and saves even when payments are online', async () => {
  const s = shop('')
  s.purchases.push(receipt(pack, 'unclaimed'))
  const a = await s.open()
  assert.equal(a.storageKey, null)
  a.schedule(profile(2), true)
  await drain()
  assert.equal(await a.buy(pack), 'unavailable')
  assert.deepEqual(s.calls.writes, [])
  assert.deepEqual(s.calls.consumes, [])
})

test('offline first launch does not replace an unread cloud save with a new map', () => {
  const offline = { ...profile(3), unverified: true, baseTime: 0 }
  const existing = profile(2)
  existing.battle.index = 7
  assert.equal(mergeProfiles(offline, existing).battle.index, 7)
  assert.equal(mergeProfiles(offline, undefined).battle.index, 0)
})

test('an urgent reward is sent directly after the previous save completes', async (t) => {
  const s = shop()
  const a = await s.open()
  t.mock.timers.enable({ apis: ['Date', 'setTimeout'], now: 1000 })
  const deferred = Promise.withResolvers()
  s.beforeCommit = () => deferred.promise
  a.schedule(profile(1))
  await drain()
  const award = profile(2)
  award.battle.bonusWave = 0
  award.battle.treasury = true
  award.battle.gold += 160
  a.schedule(award, true)
  delete s.beforeCommit
  deferred.resolve()
  await drain()
  const restored = restore(s.server[profileKey].battle)
  assert.equal(restored.gold, 410)
  assert.equal(restored.treasury, true)
  assert.equal(restored.bonusWave, 0)
})

test('three new gold tiers recover once each and coexist with a previously owned reserve', async () => {
  const s = shop()
  s.server[walletKey] = { gold: 200, receipts: [] }
  const sizes = [100, 500, 1500, 4000]
  s.api.getCatalog = async () => sizes.map((n) => product('reserve_' + n))
  const a = await s.open()
  let gold = 200
  for (const n of sizes) {
    assert.equal(await a.buy('reserve_' + n), 'ok')
    assert.equal(a.reserve, (gold += n))
    s.purchases.push(receipt('reserve_' + n, s.calls.consumes.at(-1)))
    await a.refresh()
    assert.equal(a.reserve, gold)
  }
  assert.equal((await s.open()).reserve, 6300)
})

test('switching players while checking a YAN price never opens checkout for the new player', async () => {
  const s = shop()
  const item = { ...product(pack), priceCurrencyCode: 'YAN' }
  s.api.getCatalog = async () => [item]
  const a = await s.open()
  const gate = Promise.withResolvers()
  s.api.getCatalog = () => gate.promise
  const order = a.buy(pack)
  a.active = false
  gate.resolve([item])
  const status = await order
  assert.deepEqual(s.calls.orders, [])
  assert.equal(status, 'unavailable')
  assert.deepEqual(s.calls.writes, [])
  assert.deepEqual(s.calls.consumes, [])
  assert.equal(a.busy, false)
})

test('cloud quotas count reads and writes separately and free slots after five minutes', async (t) => {
  const s = shop()
  const a = await s.open()
  t.mock.timers.enable({ apis: ['Date'], now: Date.now() })
  // open() already read the profile once. Repeated empty withdrawals read the wallet.
  let reads = 0
  const get = a.player.getData
  a.player.getData = keys => {
    reads++
    return get(keys)
  }
  for (let i = 0; i < 99; i++) {
    a.reserve = 100
    assert.equal(await a.withdraw(profile(i)), false)
  }
  a.reserve = 100
  await assert.rejects(a.withdraw(profile(99)), /request limit/)
  assert.equal(reads, 99)
  for (let i = 0; i < 76; i++) await a.write({ [profileKey]: profile(i) })
  await assert.rejects(a.write({ [profileKey]: profile(76) }), /request limit/)
  for (let i = 0; i < 19; i++) await a.write({ [walletKey]: { gold: 0, receipts: [] } })
  await assert.rejects(a.write({ [walletKey]: { gold: 0, receipts: [] } }), /request limit/)
  assert.equal(s.calls.writes.length, 95)
  t.mock.timers.tick(300000)
  assert.equal(await a.withdraw(profile(100)), false)
  assert.equal(reads, 100)
  await a.write({ [profileKey]: profile(101) })
  assert.equal(s.server[profileKey].time, 101)
})

test('Yandex ZIPs share the 200 KB cloud allowance, measured in UTF-8 bytes', async () => {
  const s = shop()
  const a = await s.open()
  const wallet = { gold: Number.MAX_SAFE_INTEGER, receipts: Array(1800).fill('a'.repeat(64)) }
  const maxProfile = { ...profile(1), padding: 'ф'.repeat(38000) }
  const data = { [walletKey]: wallet, [profileKey]: maxProfile }
  assert.ok(Buffer.byteLength(JSON.stringify(data)) <= 200000)
  await a.write(data)
  const lite = await s.open(false)
  await assert.rejects(lite.write({ [profileKey]: { padding: 'ф'.repeat(40000) } }), /too large/)
  await assert.rejects(a.write({ [walletKey]: { ...wallet, padding: 'x'.repeat(1000) } }), /too large/)
  assert.deepEqual(s.server, data)
  assert.equal(s.calls.writes.length, 1)
})

test('the server-backed adapter skips the Yandex cloud quotas', async () => {
  const a = new Account({}, false, { yandex: false })
  let saved
  a.player = {
    getData: async () => ({}),
    setData: async data => { saved = data },
  }
  for (let i = 0; i < 101; i++) await a.readPlayerData(a.player, [profileKey])
  const data = { [profileKey]: { padding: 'x'.repeat(80000) } }
  await a.write(data)
  assert.equal(saved, data)
})

for (const committed of [false, true]) test('ambiguous withdrawal cannot erase a second device purchase, committed=' + committed, async () => {
  const s = shop()
  s.server[walletKey] = { gold: 100, receipts: [] }
  const first = await s.open()
  const p = profile(4)
  s.beforeCommit = data => {
    if (committed) Object.assign(s.server, structuredClone(data))
    throw Error('Lost response')
  }
  await assert.rejects(first.withdraw(p), /Lost response/)
  delete s.beforeCommit
  const second = await s.open()
  assert.equal(await second.buy(pack), 'ok')
  const afterPurchase = structuredClone(s.server)
  assert.equal(await first.withdraw(p), false)
  first.schedule(profile(10), true)
  await drain()
  assert.deepEqual(s.server, afterPurchase)
  assert.equal(first.retryDebit.reloadOnly, true)
  const fresh = await s.open()
  assert.equal(fresh.reserve, committed ? 500 : 600)
  if (!committed) assert.equal(await fresh.withdraw(p), true)
  assert.equal(s.server[walletKey].gold, 500)
  assert.equal(s.server[walletKey].receipts.length, 1)
  assert.equal(s.server[profileKey].battle.gold, p.battle.gold + 100)
})

test('uncertain Yandex balance offers reload only, without retry or another order', async () => {
  const { drawMarket } = await import('../src/market.js')
  const button = {}
  const element = {querySelector(selector) {
    assert.equal(selector, '#resync')
    return button
  }}
  const actions = []
  drawMarket(element, {retryDebit: {reloadOnly:true}}, {}, '', action => actions.push(action))
  assert.doesNotMatch(element.innerHTML, /withdraw|data-buy/)
  assert.match(element.innerHTML, /role="alert"/)
  button.onclick()
  assert.deepEqual(actions, ['resync'])
})

test('a removed SKU cannot open the SDK even outside YAN', async () => {
  const s = shop()
  const a = await s.open()
  s.api.getCatalog = async () => [product('no_ads')]
  assert.equal(await a.buy(pack), 'repriced')
  assert.deepEqual(s.calls.orders, [])
  assert.ok(!a.catalog.some(p => p.id === pack))
})

test('unusable prices, blank currency and duplicate offers stay out of the shop', async () => {
  const s = shop()
  s.api.getCatalog = async () => [
    { ...product('no_ads'), priceValue: 'broken19' },
    { ...product('royal_treasury'), priceCurrencyCode: ' ' },
    product(pack), { ...product(pack), priceValue: 22 },
  ]
  assert.deepEqual((await s.open()).catalog, [])
})

test('an incomplete history cannot grant a permanent right or debit a pack', async () => {
  const s = shop()
  s.purchases.push(receipt('no_ads',''),receipt(pack,{}))
  const a = await s.open()
  assert.equal(a.owned.size,0)
  assert.equal(a.adSafe,false)
  assert.equal(a.available,false)
  assert.deepEqual(s.calls.writes,[])
  assert.deepEqual(s.calls.consumes,[])
  s.purchases.splice(0,2,receipt('no_ads','restored'))
  await a.refresh()
  assert.ok(a.owned.has('no_ads'))
  assert.deepEqual(s.calls.orders,[])
})

test('a failed price refresh removes the old buy action before checkout', async () => {
  const s = shop()
  const a = await s.open()
  s.api.getCatalog = async () => { throw Error('Unavailable') }
  assert.equal(await a.buy(pack),'unavailable')
  assert.equal(a.available,false)
  assert.deepEqual(a.catalog,[])
  assert.deepEqual(s.calls.orders,[])
})

test('restart after checkout before delivery restores one pack and a permanent right', async () => {
  const s = shop()
  const first = await s.open()
  const lost = s.api.purchase
  s.api.purchase = async args => {
    await lost(args) // Provider accepted it, client terminated before receiving its receipt.
    first.active = false
    throw Error('Lost reply')
  }
  await first.buy(pack)
  assert.equal(s.calls.writes.length,0)
  assert.equal(s.calls.consumes.length,0)
  s.purchases.push(receipt('no_ads','earlier'))
  const second = await s.open()
  assert.equal(second.reserve,500)
  assert.ok(second.owned.has('no_ads'))
  await second.refresh()
  const third = await s.open()
  assert.equal(third.reserve,500)
  assert.equal(await third.buy('no_ads'),'unavailable')
  assert.deepEqual(s.calls.orders,[pack])
  assert.deepEqual(s.calls.consumes,['purchase-1'])
  assert.equal(s.server[walletKey].receipts.length,1)
})
