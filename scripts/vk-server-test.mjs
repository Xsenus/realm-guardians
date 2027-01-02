// Integration suite for an existing, dedicated local TEST database only.
import { randomBytes, randomInt, randomUUID, createHash, createHmac } from 'node:crypto'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { readdirSync,readFileSync } from 'node:fs'
import pg from 'pg'
import { configuration } from '../server/auth.js'
import { testWeb } from './web-integration.mjs'
import { testAndroid } from './rustore-test.mjs'
import { gameServer } from '../server/http.js'
import { launchBrowser } from './browser.mjs'
import { click, mockBridge, ready, acceptVK } from './vk-fixture.mjs'

const { PGHOST, PGPORT, PGDATABASE, PGUSER } = process.env
assert.ok(PGHOST === '127.0.0.1' && PGPORT === '5433' && PGDATABASE === 'realm_guardians_vk_test' &&
  PGUSER === 'realm_guardians_vk_test_app', 'Only the dedicated test database is supported')
const app = String(randomInt(100000000, 999999999))
const uid = '111'
const secret = randomBytes(32).toString('hex')
const okSecret = randomBytes(32).toString('hex')
const okApp = String(randomInt(100000000,999999999))
const okEnv = { OK_APP_ID:okApp, OK_APP_KEY:'EXAMPLEPUBLICKEY', OK_APP_SECRET:okSecret }
const config = configuration({ VK_APP_ID: app, VK_APP_SECRET: secret, VK_PAYMENTS_MODE: 'test',
  VK_TESTERS: 'vk:111,ok:111,vk:222,vk:333,ok:333,vk:444', OK_APP_ID:okApp, OK_USE_VK_SECRET:'1' })
const pool = new pg.Pool({ connectionTimeoutMillis: 3000, statement_timeout: 5000, password: process.env.PGPASSWORD })
delete process.env.PGPASSWORD
config.publisher = { operator:'Example',contact:'help@example.org' }
const server = gameServer(pool, config)
let origin
function launch(network = 'vk', user = uid, offset = 0, platform = 'mobile_android') {
  const ok = network === 'ok'
  const params = new URLSearchParams({ vk_app_id: app, vk_client: network,
    ...(ok ? { vk_ok_app_id: okApp, vk_ok_user_id: '440000000001' } : {}),
    // Both sandbox clients use the same Android WebView capability gate.
    // vk_client identifies OK independently of the platform.
    vk_platform: platform,
    vk_ts: String(ok ? Date.now() + offset * 1000 : Math.floor(Date.now()/1000) + offset), vk_user_id: user })
  params.set('sign', createHmac('sha256', secret).update(params.toString()).digest('base64url'))
  return params.toString()
}
async function api(name, data = {}, token, expected = 200) {
  const form = name === 'callback'
  const headers = { 'Content-Type': form ? 'application/x-www-form-urlencoded' : 'application/json' }
  if (token) headers.Authorization = 'Bearer ' + token
  const response = await fetch(origin + '/api/vk/' + name,
    { method: 'POST', headers, body: form ? data : JSON.stringify(data) })
  assert.equal(response.status, expected, name)
  return response.json()
}
function notify(values, valid = true) {
  const params = new URLSearchParams(values)
  params.sort()
  const sorted = [...params].map(([key, value]) => key + '=' + value).join('')
  params.set('sig', valid ? createHash('md5').update(sorted + secret).digest('hex') : 'invalid')
  return api('callback', params.toString())
}
function orderData(item, order, user = uid) {
  return { item, app_id: app, user_id: user, receiver_id: user, order_id: String(order),
    notification_type: 'get_item_test', lang: 'ru_RU' }
}
function okData(item,price,id) {
  return { transaction_id:String(id),transaction_time:'2026-12-14 14:02:03',product_code:item,
    method:'callbacks.payment',application_key:okEnv.OK_APP_KEY,uid:'440000000001',
    amount:String(price),call_id:'1797228200000',extra_attributes:'' }
}
async function okNotify(values,fail=0,key=config.ok.secret) {
  const params = new URLSearchParams(values)
  const input = Object.keys(values).sort().map(k => k+'='+values[k]).join('')
  params.set('sig',createHash('md5').update(input+key).digest('hex'))
  const result = await fetch(origin+'/api/ok/callback?'+params)
  assert.equal(result.status,200)
  const body = await result.json()
  assert.equal(result.headers.get('Invocation-error'),fail ? String(fail) : null)
  if (fail) assert.equal(body.error_code,fail)
  else assert.equal(body,true)
}
async function checkOK(session,live=false) {
  const {state,token} = await session('ok')
  const vk = (await session('vk')).state
  assert.equal(state.sandbox,!live)
  assert.deepEqual(state.catalog,{campaign_pass:999,tower_pass:599,no_ads:105,royal_treasury:70,
    reserve_100:7,reserve_500:28,reserve_1500:63,reserve_4000:140})
  assert.deepEqual(state.owned,[])
  assert.equal(state.reserve,0)
  const owned = []
  let reserve = 0
  for (const [index,[sku,price]] of Object.entries(state.catalog).entries()) {
    const {item} = await api('checkout',{sku,price},token)
    const duplicate = index === 0 ? await api('checkout',{sku,price},token) : null
    const info = {...orderData(item,index+100),site:'OK',notification_type:live ? 'get_item' : 'get_item_test'}
    const data = okData(item,price,1000+index)
    await okNotify(data,1001)
    assert.ok((await notify({...info,site:'VK'})).error.critical)
    assert.ok((await notify({...info,notification_type:live ? 'get_item_test' : 'get_item'})).error.critical)
    const native = {app_id:okApp,user_id:data.uid,receiver_id:data.uid,site:'OK',version:'5.132',
      item,lang:'ru_RU',notification_type:'get_item'}
    if (!live && index === 2) native.notification_type = 'get_item_test'
    assert.equal((await notify(native,false)).error.error_code,10)
    for (const change of [{app_id:app}, {site:'VK'}, {site:''}, {app_id:'1'}, {order_id:'0'},
      {user_id:'111',receiver_id:'111'}, {user_id:'444',receiver_id:'444'}, {receiver_id:'111'},
      {notification_type:'order_status_change'}, {vk_client:'vk'}]) {
      assert.ok((await notify({...native,...change})).error.critical)
    }
    if (live) assert.ok((await notify({...native,notification_type:'get_item_test'})).error.critical)
    await okNotify(data,1001)
    const {response} = await notify(native)
    assert.deepEqual((await notify(native)).response,response)
    assert.ok((await notify(info)).error.critical)
    assert.equal((await api('state',{item},token)).paid,false)
    assert.equal(response.price,price)
    assert.equal(response.item_id,item)
    if (duplicate) {
      assert.deepEqual((await session('ok')).state.awaiting,[sku])
      await api('checkout',{sku,price},token,423)
      assert.ok((await notify({...native,item:duplicate.item})).error.critical)
    }
    assert.ok((await notify({...vkChange(info,response),notification_type:live ? 'order_status_change' : 'order_status_change_test'})).error)
    await okNotify(data,104,live ? secret : okSecret)
    if (live) await okNotify({...data,application_key:'OTHERAPPLICATION'},1001)
    for (const invalid of [{uid:'111'}, {amount:'1'}, {application_key:''},
      {product_code:'tower_pass'}, {currency:'RUR'}, {method:'other'}, {extra_attributes:'{"action":"reg_subscription"}'}]) {
      await okNotify({...data,...invalid},1001)
    }
    if (index) await okNotify({...data,transaction_id:'1000'},1001)
    assert.equal((await api('state',{item},token)).paid,false)
    await Promise.all([okNotify(data),okNotify(data),okNotify(data)])
    await okNotify({...data,transaction_id:'9999999'},1001)
    if (sku.startsWith('reserve_')) reserve+=Number(sku.slice(8))
    else {
      owned.push(sku)
      await api('checkout',{sku,price},token,422)
    }
    const resumed = (await session('ok')).state
    assert.deepEqual(resumed.awaiting,[])
    assert.equal(resumed.reserve,reserve)
    assert.deepEqual(resumed.owned.sort(),owned.slice().sort())
    assert.deepEqual((await session('vk')).state,vk)
  }
  console.log('OK loopback',live ? 'regular' : 'sandbox','8 products, two endpoints, signature, price, replay, restore and isolation OK')
}
const change = (data, sku, price) => ({ ...data, item_id: sku, item_price: String(price), status: 'chargeable',
  notification_type: 'order_status_change_test' })
// VK can repeat the checkout token in both fields, even if get_item returned the SKU.
function vkChange({ lang, ...info }, response) {
  assert.equal(lang, 'ru_RU')
  return { ...change(info, info.item, response.price), date: String(Math.floor(Date.now()/1000)),
    item_photo_url: '', item_title: response.title }
}
async function run() {
  const result = await pool.query("SELECT current_database() AS db, current_user AS role, host(inet_server_addr()) AS host, " +
    "inet_server_port() AS port, current_setting('server_version_num')::int AS version, " +
    "has_schema_privilege('guardians','CREATE') AS ddl")
  const [identity] = result.rows
  assert.deepEqual([identity.db,identity.role,identity.host,identity.port,identity.ddl],
    [PGDATABASE,PGUSER,PGHOST,5433,false])
  assert.equal(Math.trunc(identity.version / 10000), 17)
  console.log('Verified PostgreSQL test identity and restricted role', identity)
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  origin = 'http://127.0.0.1:' + server.address().port
  const assets = readdirSync('build/vk',{recursive:true,withFileTypes:true}).filter(entry => entry.isFile())
  for (const file of assets) {
    const path = (file.parentPath + '/' + file.name).replaceAll('\\','/')
    const response = await fetch(origin + '/' + path.slice('build/vk/'.length))
    assert.equal(response.status,200,file.name)
    if (file.name.endsWith('.png')) assert.equal(response.headers.get('content-type'),'image/png')
    assert.ok(Buffer.from(await response.arrayBuffer()).equals(readFileSync(path)),file.name)
  }
  console.log('VK HTTP assets including menu cover and product images OK',assets.length)
  for (const path of ['/server/start.js','/.env','/package.json','/src/products.js']) {
    assert.equal((await fetch(origin + path)).status, 404)
  }
  await api('session', { launch: launch() + '&vk_user_id=444' }, null, 400)
  await api('session', { launch: launch().replace('111&sign', '123&sign') }, null, 401)
  await api('session', { launch: launch('vk', uid, -1000) }, null, 401)
  await api('session', { launch: launch('ok', uid, -1000) }, null, 401)
  await api('state', {}, 'invalid', 401)
  const { version:consent } = await (await fetch(origin+'/api/vk/notice')).json()
  for (const name of ['terms','privacy']) {
    const response = await fetch(origin+'/api/vk/'+name)
    assert.equal(response.status,200)
    assert.ok((await response.text()).includes(consent))
  }
  await api('session',{ launch:launch() },null,428)
  await api('session',{ launch:launch(),consent:'expired' },null,428)
  const session = async (network, user) => api('session', { launch: launch(network, user),consent })
  const labels = await session('vk')
  assert.equal(labels.contact,config.publisher.contact)
  assert.ok(!Object.hasOwn(labels,'operator'))
  const { token, state } = await session()
  assert.deepEqual(state.catalog, { campaign_pass: 143, tower_pass: 86, no_ads: 15, royal_treasury: 10,
    reserve_100: 1, reserve_500: 4, reserve_1500: 9, reserve_4000: 20 })
  const guest = await session('vk', '999')
  assert.deepEqual(guest.state.catalog, {})
  const product = { sku: 'reserve_500', price: 4 }
  const apple = await api('session',{ launch:launch('vk',uid,0,'mobile_iphone'),consent })
  assert.deepEqual(apple.state.catalog,{})
  assert.deepEqual((await api('state',{},apple.token)).catalog,{})
  await api('checkout',product,apple.token,403)
  const status = () => api('state', {}, token)
  await api('checkout', product, guest.token, 403)
  await api('checkout', { ...product, price: 1 }, token, 409)
  const { item } = await api('checkout', product, token)
  const secondTab = await api('checkout', product, token)
  const info = orderData(item, 1)
  const charge = change(info, product.sku, product.price)
  assert.ok((await notify({...info,order_id:''})).error.critical)
  assert.ok((await notify({...info,app_id:okApp,site:'OK',order_id:'',notification_type:'get_item'})).error.critical)
  assert.equal((await notify(info, false)).error.error_code, 10)
  for (const invalid of [{ ...info, notification_type:'get_item' },{ ...info, user_id:'222', receiver_id:'222' },
    { ...info, receiver_id:'222' }, { ...info, app_id: '1' }, { ...info, vk_client:'ok' }, charge]) {
    assert.ok((await notify(invalid)).error.critical)
  }
  assert.equal((await notify(info)).response.price, 4)
  assert.deepEqual((await session()).state.awaiting, [product.sku])
  assert.ok((await notify(orderData(secondTab.item, 19))).error.critical)
  await api('checkout', product, token, 423)
  assert.equal((await notify(info)).response.price, 4)
  for (const invalid of [{ ...charge, item_price:'1' }, { ...charge, item_id:'no_ads' },
    { ...charge, order_id:'9' }, { ...charge, status:'paid' }, { ...charge, notification_type:'order_status_change' }]) {
    assert.ok((await notify(invalid)).error)
  }
  assert.equal((await status()).reserve, 0)
  const results = await Promise.all(Array.from({ length: 8 }, () => notify(charge)))
  assert.equal(new Set(results.map((r) => r.response.app_order_id)).size, 1)
  assert.equal((await status()).reserve, 500)
  assert.equal((await session('ok')).state.reserve, 0)
  assert.equal((await session('vk', '222')).state.reserve, 0)
  console.log('Signed launch, eligibility, app, recipient, network, mode, price, eight concurrent callbacks OK')
  const profile = { time: 100, stars: [], records: {}, battle: { gold: 250, reinforcements: 0 }, reserve: 99999, owned:['no_ads'] }
  const save = { revision: 0, profile }
  await api('save', save, token)
  await api('save', save, token, 409)
  assert.equal((await status()).reserve, 500)
  assert.deepEqual((await status()).owned, [])
  const debit = { revision: 1, requestId: randomUUID(), profile }
  await Promise.all([api('withdraw', debit, token), api('withdraw', debit, token)])
  await api('withdraw', { ...debit, requestId: randomUUID() }, token, 409)
  const after = await session()
  assert.equal(after.revision, 2)
  assert.equal(after.profile.battle.gold, 350)
  assert.equal(after.profile.battle.reinforcements, 100)
  assert.equal(after.state.reserve, 400)
  assert.equal(after.profile.reserve, undefined)
  const refund = { ...charge, status: 'refunded' }
  await Promise.all([notify(refund), notify(refund)])
  assert.equal((await status()).reserve, -100)
  assert.ok((await notify(charge)).error)
  await api('withdraw', { ...debit, requestId:randomUUID(), revision:2 }, token, 422)
  const permanent = { sku: 'no_ads', price: 15 }
  const adFree = orderData((await api('checkout', permanent, token)).item, 2)
  await notify(adFree)
  const paid = change(adFree, permanent.sku, permanent.price)
  assert.ok((await notify(paid)).response)
  assert.deepEqual((await status()).owned, ['no_ads'])
  await api('checkout', permanent, token, 422)
  assert.ok((await notify({ ...paid, status:'refunded' })).response)
  assert.deepEqual((await status()).owned, [])
  console.log('Optimistic saves, atomic transfer, refunded balance, permanent ownership and revocation OK')
  const pass = { sku: 'campaign_pass', price: state.catalog.campaign_pass }
  const infoPass = orderData((await api('checkout', pass, token)).item, 3)
  await notify(infoPass)
  const grantPass = change(infoPass, pass.sku, pass.price)
  assert.ok((await notify(grantPass)).response)
  await api('checkout', pass, token, 422)
  assert.deepEqual((await status()).owned, ['campaign_pass'])
  assert.ok((await notify({ ...grantPass, status: 'refunded' })).response)
  assert.deepEqual((await status()).owned, [])
  const separate = await session('vk', '222')
  const other = await session('ok')
  await api('checkout', {sku:'tower_pass', price:86}, other.token, 409)
  for (const [index,[sku,price]] of Object.entries(state.catalog).entries()) {
    const purchase = { sku, price }
    const again = () => api('state', {}, separate.token)
    const before = await again()
    await api('checkout', {sku,price:price+1}, separate.token, 409)
    const { item } = await api('checkout', purchase, separate.token)
    const info = {...orderData(item, 100+index, '222'),site:'VK',version:'5.132'}
    assert.ok((await notify({...info,site:'OK'})).error.critical)
    assert.ok((await notify({...info,notification_type:'get_item'})).error.critical)
    const { response } = await notify(info)
    assert.equal(response.price,price)
    assert.equal(response.item_id,sku)
    assert.ok(response.title)
    const charge = vkChange(info,response)
    if (sku === 'tower_pass') {
      // Only a bound order may finish during VK's confirmation retry period.
      await pool.query("UPDATE guardians.orders SET created_at=now()-interval '45 minutes' WHERE app=$1 AND item=$2", [app,item])
      assert.ok((await notify(info)).error.critical)
    }
    assert.equal((await notify(charge,false)).error.error_code,10)
    assert.ok((await notify({...charge,item_id:'rg_' + randomBytes(16).toString('hex')})).error.critical)
    assert.ok((await notify({...charge,item_id:''})).error.critical)
    assert.ok((await notify({...charge,order_id:'1'})).error.critical)
    assert.ok((await notify({...charge,user_id:uid,receiver_id:uid})).error.critical)
    assert.ok((await notify({...charge,notification_type:'order_status_change'})).error.critical)
    assert.ok((await notify({...charge,item_price:String(price+1)})).error.critical)
    assert.deepEqual(await again(),{...before,awaiting:[sku]})
    const replies = await Promise.all([notify(charge),notify(charge)])
    assert.equal(replies[0].response?.order_id,100+index)
    assert.ok(Number.isSafeInteger(replies[0].response.app_order_id))
    assert.deepEqual(replies[1],replies[0])
    const restored = (await session('vk','222')).state
    if (sku.startsWith('reserve_')) assert.equal(restored.reserve,before.reserve+Number(sku.slice(8)))
    else {
      assert.deepEqual(restored.owned,[sku])
      await api('checkout',purchase,separate.token,422)
    }
    assert.deepEqual((await session('ok')).state,other.state)
    const refund = {...charge,status:'refunded'}
    assert.ok((await notify({...refund,site:'OK'})).error.critical)
    assert.deepEqual(await again(),restored)
    assert.ok((await notify(refund)).response)
    assert.ok((await notify(refund)).response)
    assert.ok((await notify(charge)).error.critical)
    assert.deepEqual(await again(),before)
  }
  console.log('VK 5.132 all eight products: price, site, callback mode, fulfillment, deduplication, restore and refunds OK')
  const stale = orderData((await api('checkout',product,separate.token)).item, 120, '222')
  const bound = await notify(stale)
  await pool.query("UPDATE guardians.orders SET created_at=now()-interval '91 minutes' WHERE app=$1 AND item=$2", [app,stale.item])
  assert.ok((await notify(vkChange(stale,bound.response))).error.critical)
  assert.equal((await session('vk','222')).state.reserve,0)
  const key = app + ':vk:444:test'
  await pool.query('INSERT INTO guardians.players(player,profile,revision) VALUES ($1,$2,1)',[key,profile])
  const legacy = await session('vk','444')
  assert.equal(legacy.migrateLocal,true)
  assert.equal(legacy.profile.time,100)
  const duplicate = await session('vk','444')
  assert.equal(duplicate.migrateLocal,true)
  assert.equal(duplicate.storageEpoch,legacy.storageEpoch)
  assert.equal(legacy.epoch,duplicate.epoch)
  const remove = { confirm:legacy.epoch }
  const neighbor = await session('ok','444')
  await api('erase',remove,neighbor.token,403)
  await api('erase',remove,separate.token,403)
  const bill = orderData((await api('checkout',product,legacy.token)).item, 240, '444')
  const price = await notify(bill)
  await api('erase',remove,legacy.token,409)
  const accepted = vkChange(bill,price.response)
  const receipt = await notify(accepted)
  assert.ok(receipt.response)
  await api('withdraw',{ revision:1,profile,requestId:randomUUID() },legacy.token)
  assert.deepEqual(await api('erase',remove,legacy.token),{removed:true})
  for (const table of ['players','transfers','orders']) {
    assert.equal((await pool.query('SELECT 1 FROM guardians.'+table+' WHERE player=$1',[key])).rowCount,0)
  }
  await api('state',{},duplicate.token,401)
  const fresh = await session('vk','444')
  assert.notEqual(fresh.epoch,legacy.epoch)
  assert.equal(fresh.migrateLocal,false)
  assert.notEqual(fresh.storageEpoch,legacy.storageEpoch)
  assert.equal(fresh.profile,null)
  assert.equal(fresh.state.reserve,0)
  await api('save',save,legacy.token,401)
  await api('erase',remove,legacy.token,401)
  assert.deepEqual(await notify(accepted),receipt)
  assert.ok((await notify({...accepted,status:'refunded'})).response)
  assert.deepEqual(await api('state',{},fresh.token),fresh.state)
  assert.deepEqual(await api('state',{},neighbor.token),neighbor.state)
  assert.equal((await session('vk','222')).epoch,separate.epoch)
  // Re-acceptance must keep local data while revoking pre-renewal sessions.
  await pool.query("UPDATE guardians.players SET vk_consent='previous' WHERE player=$1",[key])
  await api('state',{},fresh.token,401)
  const renewed = await session('vk','444')
  assert.notEqual(renewed.epoch,fresh.epoch)
  assert.equal(renewed.storageEpoch,fresh.storageEpoch)
  assert.equal(renewed.migrateLocal,false)
  await api('state',{},fresh.token,401)
  assert.deepEqual(await api('state',{},renewed.token),fresh.state)
  console.log('VK consent renewal, stable local generation and migration on multiple devices OK')
  console.log('VK consent, legacy save, signed iOS restriction, erasure, pending payment, old sessions, detached refunds and isolation OK')
  await checkOK(session)
  await testAndroid(pool)
  await testWeb(pool)
  await browserTest(session)
  // Simulate the eventual mode switch using only the loopback server, random
  // app/secret and dedicated local test database. No platform requests.
  const sandbox = await session('vk','333')
  assert.ok(sandbox.state.owned.includes('tower_pass'))
  Object.assign(config, configuration({ VK_APP_ID: app, VK_APP_SECRET: secret,
    VK_PAYMENTS_MODE: 'live', VK_PRICES_VK: JSON.stringify(state.catalog) }))
  await api('state', {}, sandbox.token, 401)
  const regular = await session('vk','333')
  assert.equal(regular.state.sandbox,false)
  assert.deepEqual(regular.state.catalog,state.catalog)
  assert.deepEqual(regular.state.owned,[])
  assert.equal(regular.state.reserve,0)
  assert.deepEqual((await session('ok','333')).state.catalog,{})
  for (const [index,[sku,price]] of Object.entries(state.catalog).entries()) {
    const { item } = await api('checkout', {sku,price}, regular.token)
    const request = orderData(item, 100+index, '333')
    assert.ok((await notify(request)).error.critical)
    const { response } = await notify({...request,notification_type:'get_item'})
    assert.equal(response.price,price)
    const testCharge = vkChange(request,response)
    assert.ok((await notify(testCharge)).error.critical)
    const charge = {...testCharge,notification_type:'order_status_change'}
    const receipt = await notify(charge)
    assert.equal(receipt.response.order_id,100+index)
    assert.deepEqual(await notify(charge),receipt)
    const restored = (await session('vk','333')).state
    if (sku.startsWith('reserve_')) assert.equal(restored.reserve,Number(sku.slice(8)))
    else assert.deepEqual(restored.owned,[sku])
    assert.ok((await notify({...charge,status:'refunded'})).response)
    assert.deepEqual((await session('vk','333')).state,regular.state)
  }
  console.log('Loopback only: isolated mode switch and all eight signed non-test notification formats OK')
  Object.assign(config,configuration({...okEnv,VK_APP_ID:app,VK_APP_SECRET:secret,VK_PAYMENTS_MODE:'live',
    VK_PRICES_OK:JSON.stringify(other.state.catalog),VK_PRICES_VK:JSON.stringify(state.catalog)}))
  await checkOK(session,true)
}
async function concurrentPlay(browser,session) {
  const open = () => session('vk','666')
  const phone = await browser.newPage({ viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce' })
  const pc = await browser.newPage({ viewport:{width:1440,height:900} })
  const errors = []
  const saves = []
  for (const page of [phone,pc]) {
    page.setDefaultTimeout(12000)
    page.on('pageerror',e => errors.push(e.message))
    page.on('response',r => {
      if (r.url().endsWith('/api/vk/save')) saves.push(r.status())
    })
    await mockBridge(page)
    await page.goto(origin + '/?' + launch('vk','666',0,page === phone ? 'mobile_android' : 'desktop_web'))
    const saved = page === phone && page.waitForResponse(r => r.url().endsWith('/api/vk/save') && r.ok())
    await acceptVK(page)
    await ready(page)
    if (saved) await saved
    await page.waitForFunction(() => document.querySelector('#homeSave').textContent.includes('В облаке'))
  }
  assert.equal((await open()).revision,1,'opening the same save on PC must not invalidate the phone')
  await click(pc,'.home .primary')
  const stored = pc.waitForResponse(r => r.url().endsWith('/api/vk/save') && r.ok())
  // Pause before the first animation frame so slower renderers cannot
  // produce a legitimate extra checkpoint between clicks.
  await pc.evaluate(() => {
    document.querySelector('#launch').click()
    document.querySelector('#pause').click()
    window.emitVK('VKWebAppViewHide')
  })
  await stored
  const current = await open()
  assert.equal(current.profile.battle.wave,1)
  await click(phone,'.home .primary')
  await phone.touchscreen.tap(229,198)
  await phone.locator('.card').first().click()
  await phone.evaluate(() => window.emitVK('VKWebAppViewHide'))
  await phone.evaluate(() => window.emitVK('VKWebAppViewRestore'))
  await phone.locator('#vkReopen').waitFor()
  assert.match(await phone.textContent('.vkData h2'),/Бой изменился/)
  assert.match(await phone.textContent('.vkData'),/Копия боя сохранена/)
  await phone.setViewportSize({width:320,height:568})
  await phone.keyboard.press('Escape')
  await phone.keyboard.press('Tab')
  assert.ok(await phone.locator('#vkReopen').evaluate(el=>el===document.activeElement && el.clientWidth>=el.scrollWidth))
  await phone.screenshot({path:'test-results/vk-conflict.png'})
  await phone.keyboard.press('Enter')
  await acceptVK(phone)
  await ready(phone)
  assert.match(await phone.textContent('.home .primary'),/Продолжить бой/)
  assert.deepEqual((await open()).profile,current.profile)
  const profile = async () => {
    await phone.locator('.home').getByRole('button',{name:'Профиль',exact:true}).click()
    await click(phone,'#vkData')
  }
  await profile()
  await click(phone,'#vkCompare')
  assert.match(await phone.textContent('.vkData'),/до первой волны\s+Монет 180 · башен 3/)
  assert.ok(await phone.locator('#vkKeep').evaluate(el => el === document.activeElement))
  await phone.screenshot({path:'test-results/vk-choose.png'})
  await click(phone,'#vkKeep')
  assert.deepEqual((await open()).profile,current.profile)
  for (const gold of [180,current.profile.battle.gold]) {
    await click(phone,'#vkCompare')
    await click(phone,'#vkSwap')
    await acceptVK(phone)
    await ready(phone)
    const next = await open()
    assert.equal(next.profile.battle.gold,gold)
    assert.equal(next.state.reserve,current.state.reserve)
    assert.equal(next.profile.battle.wave,gold===180 ? 0 : 1)
    await profile()
  }
  await click(phone,'#vkDelete')
  await phone.locator('#vkAgree').check()
  await click(phone,'#vkErase')
  await phone.getByText('Профиль удалён',{exact:true}).waitFor()
  assert.deepEqual(await phone.evaluate(() => Object.keys(localStorage).filter(k => k.includes('guardians-profile-'))),[])
  await pc.evaluate(() => window.emitVK('VKWebAppViewRestore'))
  await click(pc,'.pause .primary')
  await pc.locator('#vkReopen').waitFor()
  assert.match(await pc.textContent('.vkData h2'),/Нужен новый вход/)
  await pc.screenshot({path:'test-results/vk-expired.png'})
  await pc.waitForTimeout(6800)
  assert.deepEqual(saves,[200,200,409,200,200,401])
  assert.deepEqual(errors,[])
  for (const page of [phone,pc]) await page.close()
  console.log('VK concurrent devices: unchanged menu, 409 pause, keyboard reload, cancel, swap both ways, 401 after deletion, no retries OK')
}
async function browserTest(session) {
  const browser = await launchBrowser(['--enable-unsafe-swiftshader'])
  try {
    await concurrentPlay(browser,session)
    const context = await browser.newContext({ viewport:{ width:320,height:568 } })
    const first = await context.newPage()
    const second = await context.newPage()
    for (const page of [first,second]) {
      await mockBridge(page)
      await page.goto(origin + '/?' + launch('vk','555'))
      await acceptVK(page)
      await ready(page)
    }
    await first.locator('.home').getByRole('button',{name:'Профиль',exact:true}).click()
    await first.fill('#nick','Заря')
    await click(first,'#rename button')
    await click(first,'#vkData')
    await click(first,'#vkDelete')
    assert.ok(await first.isDisabled('#vkErase'))
    await click(first,'#vkCancel')
    await click(first,'#vkDelete')
    await first.locator('#vkAgree').check()
    await click(first,'#vkErase')
    for (const page of [first,second]) {
      await page.getByText('Профиль удалён',{exact:true}).waitFor()
      assert.deepEqual(await page.evaluate(() => Object.keys(localStorage).filter(key => key.includes('guardians-profile-'))),[])
    }
    await context.close()
    console.log('VK browser two tabs: cancel, confirm, erase, local cleanup and revocation OK')
    const web = await browser.newPage({ viewport: { width: 390, height: 844 } })
    web.setDefaultTimeout(14000)
    await web.goto(origin)
    await ready(web)
    await web.screenshot({ path:'test-results/web-mobile.png' })
    await click(web, '.home .primary')
    await click(web, '#playerBtn')
    assert.equal(await web.locator('.signins').count(),0)
    await web.fill('#nick', 'Искра 42')
    await click(web, '#rename button')
    await web.screenshot({ path: 'test-results/web-profile.png' })
    await Promise.all([web.waitForEvent('load'), click(web, '#enableCloud')])
    await ready(web)
    await web.waitForSelector('#copyKey')
    assert.match(await web.textContent('#feedback'),/Скопируйте код/)
    assert.equal(await web.inputValue('#nick'), 'Искра 42')
    await click(web,'.purchaseHistory summary')
    await web.waitForSelector('.purchaseHistory div:has-text("пока нет заказов")')
    await web.evaluate(() => {
      const key = localStorage.getItem('realm-web-key')
      localStorage.clear()
      sessionStorage.setItem('restore-test', key)
    })
    await web.reload()
    await ready(web)
    await click(web, '.home .primary')
    await click(web, '#playerBtn')
    await click(web, 'summary')
    await web.fill('#loginCode','12345678')
    await click(web,'#login')
    assert.match(await web.textContent('#codeNotice'),/32/)
    await web.evaluate(() => { document.querySelector('#loginCode').value = '  ' + sessionStorage.getItem('restore-test') + ' ' })
    await Promise.all([web.waitForEvent('load'), web.press('#loginCode','Enter')])
    await ready(web)
    await web.waitForSelector('#copyKey')
    assert.match(await web.textContent('#feedback'),/Вход выполнен/)
    assert.equal(await web.inputValue('#nick'), 'Искра 42')
    await click(web, '#profileShop')
    assert.match(await web.textContent('.passPreview:not(.towerPreview)'), /999/)
    assert.match(await web.textContent('.towerPreview'), /599/)
    assert.equal(await web.locator('#towerBuy,#webBuy').count(),0)
    assert.equal(await web.locator('[data-buy]').count(), 0)
    await web.screenshot({ path: 'test-results/web-market.png' })
    await click(web, '.market .x')
    await web.setViewportSize({ width: 1366, height: 768 })
    await web.screenshot({ path: 'test-results/web-desktop.png' })
    await web.close()
    console.log('Web guest, cloud opt-in, code recovery and shop preview OK')
    for (const network of ['vk','ok']) {
      const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
      const errors = []
      page.on('pageerror', (e) => errors.push(e.message))
      await page.route('**/*', (r) => new URL(r.request().url()).origin === origin ? r.continue() : r.abort())
      await mockBridge(page)
      let sequence = 30
      let waiting
      await page.exposeFunction('order', async ({ item }) => {
        const request = {...orderData(item, ++sequence, '333'),version:'5.132',site:network.toUpperCase()}
        const { response } = await notify(request)
        const grant = network === 'vk' ? async () => assert.ok((await notify(vkChange(request,response))).response)
          : () => okNotify(okData(response.item_id,response.price,request.order_id))
        if (sequence === 31) waiting = grant
        else await grant()
        return { status: 'success', order_id: request.order_id }
      })
      await page.goto(origin + '/?' + launch(network, '333'))
      if (network === 'vk') await acceptVK(page)
      await ready(page)
      await click(page, '.home .primary')
      const gold = async () => Number(await page.textContent('#gold'))
      const start = await gold()
      await click(page, '#marketBtn')
      await page.locator('.sandbox').waitFor()
      await page.waitForTimeout(300)
      await page.screenshot({ path: 'test-results/' + network + '-full.png' })
      assert.equal(await page.locator('[data-buy]').count(),8)
      assert.equal(await page.textContent('[data-buy=tower_pass]'),network === 'vk' ? '86 голосов' : '599 ОК')
      assert.equal(await page.textContent('[data-buy=campaign_pass]'),network === 'vk' ? '143 голоса' : '999 ОК')
      assert.ok(await page.locator('.card.locked').count() > 0)
      await click(page, '[data-buy=reserve_500]')
      assert.equal(await page.textContent('#reserve'), '0')
      {
        await page.reload()
        if (network === 'vk') await acceptVK(page)
        await ready(page)
        await click(page, '.home .primary')
        await click(page, '#marketBtn')
        assert.equal(await page.locator('[data-buy=reserve_500]').count(),0)
        assert.match(await page.textContent('.notice'), /Ожидаем подтверждение/)
      }
      await waiting()
      await click(page, '#restore')
      assert.equal(await page.textContent('#reserve'), '500')
      await click(page, '#withdraw')
      assert.equal(await gold(), start + 100)
      await click(page, '[data-buy=royal_treasury]')
      assert.equal(await gold(), start + 200)
      await click(page, '[data-buy=no_ads]')
      assert.equal(await page.locator('.purchased').count(), 2)
      await click(page, '[data-buy=campaign_pass]')
      assert.equal(await page.locator('.purchased').count(), 3)
      {
        await click(page, '[data-buy=tower_pass]')
        assert.equal(await page.locator('.purchased').count(), 4)
        assert.equal(await page.locator('.card.locked').count(), 0)
        assert.match(await page.textContent('.notice'), /20 башен/)
        assert.equal(await gold(), start + 200)
      }
      await page.waitForTimeout(450)
      await page.evaluate(() => localStorage.clear())
      await page.reload()
      if (network === 'vk') await acceptVK(page)
      await ready(page)
      await click(page, '.home .primary')
      await click(page, '#marketBtn')
      assert.equal(await page.textContent('#reserve'), '400')
      assert.equal(await page.locator('.purchased').count(), 4)
      assert.equal(await page.locator('.card:not(.locked)').count(), 20)
      await click(page, '.market .x')
      await click(page, '#level')
      await click(page, '#chapter')
      await click(page, '[data-chapter="9"]')
      assert.equal(await page.locator('[data-lvl]:enabled').count(), 10)
      await click(page, '.campaign .x')
      await click(page, '#marketBtn')
      assert.equal(await gold(), start + 200)
      await click(page, '#reward')
      assert.equal(await gold(), start + 260)
      assert.equal(await page.evaluate(() => window.calls.includes('VKWebAppShowNativeAds')), false)
      if (network === 'vk') {
        // A stale reserve request must preserve the battle before any credit.
        await page.route('**/api/vk/withdraw',r=>r.fulfill({status:409,json:{}}))
        await page.evaluate(() => {
          const late = Date.now() + 660000
          Date.now = () => late
        })
        await click(page,'#withdraw')
        await page.locator('.vkData h2').waitFor()
        assert.match(await page.textContent('.vkData'),/Копия боя сохранена/)
        assert.match(await page.textContent('.vkData'),/откройте её заново через ВКонтакте/)
        assert.equal(await page.locator('#vkReopen').count(),0)
        const coins = await page.evaluate(() => {
          const key = Object.keys(localStorage).find(k=>k.startsWith('vk-spare-'))
          return JSON.parse(localStorage.getItem(key)).other.battle.gold
        })
        assert.equal(coins,start+260)
        console.log('VK reserve conflict saved the uncredited battle and asked for a new launch OK')
      }
      assert.deepEqual(errors, [])
      await page.close()
      console.log(network, 'Browser + HTTP + PostgreSQL: delayed confirmation, benefits, reserve, restore OK')
    }
  } finally { await browser.close() }
}
try { await run() } finally {
  server.close()
  await pool.end()
}
