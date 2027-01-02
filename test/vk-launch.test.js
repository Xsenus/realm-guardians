import test from 'node:test'
import assert from 'node:assert/strict'
import { createHmac, randomBytes } from 'node:crypto'
import { authenticate, callbackShape, configuration, openSession, vkPrices, okPrices } from '../server/auth.js'
import { publicDetails } from '../server/web.js'

test('only public contacts are exposed and public login needs both labels', () => {
  const env = { RG_PUBLIC_CONTACT: 'help@example.org', VK_APP_SECRET: 'unused' }
  assert.deepEqual(publicDetails({}, false), {})
  assert.deepEqual(publicDetails(env, false), { contact: 'help@example.org' })
  assert.throws(() => publicDetails(env, true))
  assert.throws(() => publicDetails({ RG_PUBLIC_CONTACT: 'bad' }, false))
  assert.deepEqual(publicDetails({ ...env, RG_PUBLIC_OPERATOR: ' Example ' }, true),
    { operator: 'Example', contact: 'help@example.org' })
})

const config = configuration({ VK_APP_ID: '3', VK_APP_SECRET: randomBytes(32).toString('hex') })

test('callback diagnostics redact request fields and values and stop outside test mode', () => {
  const probe = 'app_id=3&user_id=123456&order_id=0&sig=private&site=private&private=secret&product_code=private'
  assert.equal(callbackShape(config,probe),'')
  const sandbox = {...config,mode:'test'}
  for (const payment of [false,true]) {
    assert.doesNotMatch(callbackShape(sandbox,probe,payment), /private|secret|123456|sig/)
  }
  assert.match(callbackShape(sandbox,probe), /site=other .*receiver=missing order=zero/)
  assert.equal(callbackShape(sandbox,probe+'&sig=duplicate'),'malformed')
})

function signed(client, timestamp, overrides = {}) {
  const params = new URLSearchParams({
    vk_app_id: config.app, vk_user_id: '1234', vk_client: client, vk_ts: String(timestamp),
    ...(client === 'ok' ? { vk_ok_user_id: '440000000001', vk_ok_app_id: '120000000000',
      vk_platform: 'mobile_android_ok' } : { vk_platform: 'desktop_web' }),
    ...overrides,
  })
  params.sort()
  params.set('sign', createHmac('sha256', config.secret).update(params.toString()).digest('base64url'))
  return params.toString()
}

test('OK launches in seconds and milliseconds resume the same profile, separate from VK', () => {
  const now = Date.now()
  const seconds = Math.floor(now / 1000)
  const vk = openSession(config, signed('vk', seconds))
  const ok = openSession(config, signed('ok', seconds))
  const mobile = openSession(config, signed('ok', now))
  assert.equal(vk.user.player, '3:vk:1234:live')
  assert.equal(ok.user.player, '3:ok:1234:live')
  assert.deepEqual(mobile.user, ok.user)
  assert.deepEqual(authenticate(config, 'Bearer ' + mobile.token), ok.user)
  assert.deepEqual(mobile.user.catalog, {})
})

test('VK sales are opt-in and isolated from OK and the administrator test profile', () => {
  const env = { VK_APP_ID: config.app, VK_APP_SECRET: config.secret, VK_PRICES_VK: JSON.stringify(vkPrices) }
  const sandbox = configuration({ ...env, VK_PAYMENTS_MODE: 'test', VK_TESTERS: 'vk:1234' })
  const live = configuration({ ...env, VK_PAYMENTS_MODE: 'live' })
  const user = (c, client, id = '1234') =>
    openSession(c, signed(client, Math.floor(Date.now()/1000), { vk_user_id: id })).user
  assert.equal(user(sandbox,'vk').player, '3:vk:1234:test')
  assert.deepEqual(user(sandbox,'vk').catalog, vkPrices)
  assert.deepEqual(user(sandbox,'vk','999').catalog, {})
  assert.deepEqual(user(sandbox,'ok').catalog, {})
  assert.deepEqual(user(live,'ok').catalog, {})
  assert.deepEqual(user(live,'vk').catalog, vkPrices)
  assert.equal(user(live,'vk').player, user(config,'vk').player)
  assert.equal(Object.keys(vkPrices).length, 8)
  for (const price of [0, -1, 86.5, '86', null]) {
    assert.throws(() => configuration({ ...env, VK_PAYMENTS_MODE: 'live',
      VK_PRICES_VK: JSON.stringify({ ...vkPrices, tower_pass: price }) }))
  }
})

test('OK store requires signed linked identities and a dedicated tester', () => {
  const env = { VK_APP_ID: config.app, VK_APP_SECRET: config.secret, OK_APP_ID: '120000000000',
    VK_PAYMENTS_MODE:'test', VK_TESTERS:'ok:1234,vk:1234' }
  assert.throws(() => configuration(env))
  const settings = configuration({...env, OK_USE_VK_SECRET:'1'})
  const ok = openSession(settings,signed('ok',Date.now()))
  assert.equal(ok.user.player,'3:ok:1234:test')
  assert.deepEqual(ok.user.catalog,okPrices)
  assert.deepEqual(authenticate(settings,'Bearer '+ok.token),ok.user)
  for (const fields of [{vk_ok_user_id:''},{vk_user_id:'456'},{vk_ok_app_id:'12345'}]) {
    const ordinary = openSession(settings,signed('ok',Date.now(),fields))
    assert.equal(ordinary.user.sandbox,false)
    assert.deepEqual(ordinary.user.catalog,{})
  }
  assert.deepEqual(openSession(settings,signed('vk',Math.floor(Date.now()/1000))).user.catalog,vkPrices)
})

test('millisecond timestamps require signed OK parameters and the same ten-minute window', () => {
  const now = Date.now()
  const valid = signed('ok', now)
  for (const launch of [
    signed('vk', now), signed('ok', now - 601_000), signed('ok', now + 601_000),
    signed('ok', Math.floor(now / 1000) - 601), signed('ok', String(now).slice(0, 12)),
    signed('ok', now + '.0'), signed('ok', now, { vk_app_id: '4' }), signed('ok', now, { vk_user_id: '0' }),
    valid.replace('vk_client=ok', 'vk_client=vk'), valid.replace('vk_ts=' + now, 'vk_ts=' + (now - 1)),
    valid.replace('vk_ok_app_id=1', 'vk_ok_app_id=2'),
  ]) assert.throws(() => openSession(config, launch), { status: 401 })
})

async function okShop(order, check) {
  const { VKAccount } = await import('../src/vk-account.js')
  const account = new VKAccount({}, 'ok:3:20', 'fixture', order)
  const state = { network: 'ok', sandbox: true, reserve: 0, owned: [], catalog: { reserve_100: 7 }, paid: false }
  account.player = {}
  account.token = 'fixture'
  account.apply(state)
  account.request = async (method, body) => {
    if (method === 'checkout') {
      assert.deepEqual(body, { sku: 'reserve_100', price: 7 })
      return { item: 'test-order' }
    }
    assert.equal(method, 'state')
    assert.equal(body.item, 'test-order')
    return { ...state, ...check() }
  }
  return account
}

test('OK reconciles a delayed callback without a success status or another payment', async () => {
  let polls = 0
  const a = await okShop(async () => ({}), () => ++polls === 1 ? {} : { paid: true, reserve: 100 })
  assert.equal(await a.buy('reserve_100'), 'ok')
  assert.equal(polls, 2)
  assert.equal(a.pending, false)
  assert.equal(a.reserve, 100)
})

test('OK lost dialog and offline state keep the original item until restore', async () => {
  let online = false
  const a = await okShop(async () => { throw Error('timeout') }, () => {
    if (!online) throw Error('offline')
    return { paid: true, reserve: 100 }
  })
  assert.equal(await a.buy('reserve_100'), 'pending')
  assert.equal(a.pending, true)
  assert.equal(await a.buy('reserve_100'), 'unavailable')
  assert.equal(a.reserve, 0)
  online = true
  assert.equal(await a.refresh(), true)
  assert.equal(a.reserve, 100)
  assert.equal(a.pendingItem, null)
})

test('OK cancellation releases the item and a different network cannot supply its balance', async () => {
  const a = await okShop(async () => ({ status: 'cancel' }), () => ({}))
  assert.equal(await a.buy('reserve_100'), 'cancelled')
  assert.equal(a.pending, false)
  assert.throws(() => a.apply({network:'vk', paid:true, reserve:100}), /network/)
  assert.equal(a.reserve, 0)
})

test('VK and OK ignore a delayed balance or network error after a newer restore', async () => {
  for (const network of ['vk','ok']) {
    for (const lost of [false,true]) {
      const { VKAccount } = await import('../src/vk-account.js')
      const a = new VKAccount({},network+':3:20','fixture',async()=>({}))
      a.token = 'fixture'
      const previous = Promise.withResolvers()
      const state = {network,owned:[],catalog:{reserve_100:1},awaiting:[],reserve:100}
      a.request = () => previous.promise
      const stale = a.refresh()
      a.request = async () => state
      await a.refresh()
      if (lost) previous.reject(Error('offline'))
      else previous.resolve({...state,reserve:0,awaiting:['reserve_100']})
      await stale
      assert.equal(a.reserve,100)
      assert.equal(a.available,true)
      assert.equal(a.awaiting.size,0)
    }
  }
})

test('VK keeps the order when both the dialog and server reply are lost', async () => {
  const { VKAccount } = await import('../src/vk-account.js')
  const a = new VKAccount({},'vk:3:20','fixture',async()=>{ throw Error('offline') })
  const state = {network:'vk',owned:[],catalog:{reserve_100:1},awaiting:[],reserve:0}
  a.token = 'fixture'
  a.player = {}
  a.apply(state)
  a.request = async method => {
    if (method === 'checkout') return {item:'first'}
    throw Error('offline')
  }
  assert.equal(await a.buy('reserve_100'),'pending')
  assert.equal(await a.buy('reserve_100'),'unavailable')
  a.request = async (method,body) => {
    assert.equal(method,'state')
    assert.equal(body.item,'first')
    return {...state,paid:true,reserve:100}
  }
  assert.equal(await a.refresh(),true)
  assert.equal(a.reserve,100)
  assert.equal(a.pending,false)
})
