// Imported only after vk-server-test has checked the local database identity.
import { Game } from '../src/game.js'
import { restore, snapshot } from '../src/save.js'
import assert from 'node:assert/strict'
import { createHash, randomBytes, randomUUID, randomInt } from 'node:crypto'
import { once } from 'node:events'
import { testWebsiteOrders } from './web-orders-test.mjs'
import { testRobokassa } from './robokassa-test.mjs'
import { gameServer } from '../server/http.js'
import { identityConfig } from '../server/identity.js'
import { paymentConfig } from '../server/checkout.js'
import { launchBrowser } from './browser.mjs'
import { click, ready } from './vk-fixture.mjs'

export async function testWeb(pool) {
  assert.equal((await pool.query("SELECT current_database() AS db")).rows[0].db,'realm_guardians_vk_test')
  const providers = identityConfig({ RG_YANDEX_CLIENT_ID:randomBytes(16).toString('hex'),
    RG_VKID_CLIENT_ID:String(randomInt(1000000,9999999)) })
  assert.deepEqual(identityConfig({}),{})
  assert.equal(paymentConfig({}),null)
  const shop = '123456'
  const payment = paymentConfig({RG_YK_TEST_SHOP:shop, RG_YK_TEST_KEY:'test_example_only', RG_YK_TEST_PROFILE:'a'.repeat(64)})
  assert.throws(() => paymentConfig({RG_YK_TEST_SHOP:shop,RG_YK_TEST_KEY:'live_example_only',RG_YK_TEST_PROFILE:'a'.repeat(64)}))
  const providerOrders = new Map()
  let challenge, charge, invalidApp = false, vkSubject = 222
  async function request(url,options) {
    assert.equal(options.redirect,'error')
    if (url === 'https://login.yandex.ru/info?format=json') {
      assert.equal(options.headers.Authorization,'OAuth local-only')
      return Response.json({id:'1234567',client_id:invalidApp ? 'unknown' : providers.yandex})
    }
    if (url === 'https://oauth.yandex.ru/token' || url === 'https://id.vk.ru/oauth2/auth') {
      const body = options.body
      assert.equal(createHash('sha256').update(body.get('code_verifier')).digest('base64url'),challenge)
      if (url.includes('vk.ru')) assert.equal(body.get('device_id'),'local-only')
      return Response.json({ access_token:'local-only', user_id:vkSubject, state:body.get('state') })
    }
    assert.ok(url.startsWith('https://api.yookassa.ru/v3/payments'))
    if (options.method === 'POST') {
      const body = JSON.parse(options.body)
      const key = options.headers['Idempotence-Key']
      assert.equal(key,body.metadata.order_id)
      assert.equal(body.confirmation.return_url,'https://strazhi-rubezha.ru/#web-purchase')
      if (!providerOrders.has(key)) providerOrders.set(key, { id:randomUUID(),status:'pending',paid:false,
        metadata:body.metadata,amount:body.amount,recipient:{account_id:shop},test:true,
        confirmation:{type:'redirect',confirmation_url:'https://yoomoney.ru/test-only'} })
      charge = providerOrders.get(key)
    } else {
      const found = [...providerOrders.values()].find(p=>url==='https://api.yookassa.ru/v3/payments/'+p.id)
      assert.ok(found)
      return Response.json(found)
    }
    return Response.json(charge)
  }
  const publisher = { operator:'Example',contact:'help@example.org' }
  const server = gameServer(pool,{providers,payment,request,publisher})
  server.listen(0,'127.0.0.1')
  await once(server,'listening')
  const origin = 'http://127.0.0.1:' + server.address().port
  const profile = {stars:[3,2],nickname:'Лилия',time:Date.now(),records:[],battle:{wave:4}}
  const consent = 'web-2026-12-13'
  const order = {sku:'campaign_pass',rubles:999,test:true}
  async function post(path,body = {},cookie = '',status = 200,headers = {}) {
    const r = await fetch(origin + '/api/web/' + path, {method:'POST',body:JSON.stringify(body),
      headers:{ Origin:origin, Cookie:cookie,'Content-Type':'application/json',...headers }})
    assert.equal(r.status,status,path)
    return { ...await r.json(),cookie:r.headers.get('set-cookie')?.split(';')[0] }
  }
  function redirect(url) {
    const p = new URL(url).searchParams
    challenge = p.get('code_challenge')
    assert.equal(p.get('code_challenge_method'),'S256')
    return p.get('redirect_uri') + '?code=local-only&state=' + p.get('state') + '&device_id=local-only'
  }
  const get = (url,cookie) => fetch(url,{headers:{cookie},redirect:'manual'})
  async function enter(provider,cookie = '',outcome = 'success',headers = {}) {
    const start = await post('start',{ consent,profile,provider,mode:cookie || headers.Authorization ? 'link':'login' },cookie,200,headers)
    if (provider === 'ok') assert.equal(new URL(start.url).searchParams.get('provider'),'ok_ru')
    const url = redirect(start.url)
    const pair = [cookie,start.cookie].filter(Boolean).join('; ')
    assert.equal((await get(url,'')).headers.get('location'),'/#identity-error')
    const res = await get(url,pair)
    assert.equal(res.headers.get('location'),'/#identity-' + outcome)
    assert.equal((await get(url,pair)).headers.get('location'),'/#identity-error')
    if (outcome === 'success') {
      const session = res.headers.getSetCookie().find(c => c.startsWith('__Host-rg-login='))
      assert.match(session,/Secure; HttpOnly; SameSite=Lax/)
      return session.split(';')[0]
    }
    assert.equal(res.headers.getSetCookie().length,1)
  }
  let browser
  try {
    const options = await post('options')
    assert.equal(options.operator, publisher.operator)
    assert.equal(options.contact, publisher.contact)
    await post('start',{profile,provider:'yandex',mode:'login'},'',400)
    await post('start',{profile,consent,provider:'ok',mode:'login'},'',403,{Origin:'https://example.org'})
    invalidApp = true
    await enter('yandex','','error')
    invalidApp = false
    const y = await enter('yandex')
    const session = await post('session',{},y)
    assert.equal(session.profile.rating,500)
    assert.deepEqual(session.linked,['yandex'])
    await post('save',{revision:0,profile:{...profile,stars:[3,3],battle:{wave:7}}},y)
    await post('save',{revision:0,profile},y,409)
    await post('rank',{},y,409,{'X-RG-Profile':'incorrect'})
    await post('checkout',order,y,403)
    const vk = await enter('ok',y)
    assert.equal((await post('session',{},vk)).scope,session.scope)
    // Separate first-time shopper with no suspended battle. The original
    // profile deliberately contains an incomplete checkpoint for the API test.
    const token = (await post('create',{profile:{...profile,battle:null}})).token
    await enter('yandex','','conflict',{Authorization:'Bearer ' + token})
    const other = await post('session',{},'',200,{Authorization:'Bearer ' + token})
    assert.deepEqual(other.linked,[])
    assert.notEqual(other.scope,session.scope)
    payment.tester = 'web:' + session.scope
    await post('checkout',{...order,rubles:1},vk,409)
    const begun = await Promise.all([post('checkout',order,vk),post('checkout',order,y)])
    assert.equal(providerOrders.size,1)
    assert.equal(begun[0].url,'https://yoomoney.ru/test-only')
    const notice = {type:'notification',event:'payment.succeeded',object:{id:charge.id,paid:true}}
    await post('notify',notice)
    assert.deepEqual((await post('session',{},vk)).owned,[])
    charge.status = 'succeeded'
    charge.paid = true
    charge.amount.value = '1.00'
    await post('notify',notice,'',502)
    charge.amount.value = '999.00'
    charge.test = false
    await post('notify',notice,'',502)
    charge.test = true
    await Promise.all([post('notify',notice),post('notify',notice)])
    await post('checkout',order,y,409)
    await post('logout',{},y)
    await post('session',{},y,401)
    const again = await enter('vk')
    const restored = await post('session',{},again)
    assert.equal(restored.profile.battle.wave,7)
    assert.equal(restored.profile.rating,600)
    assert.equal(restored.scope,session.scope)
    assert.deepEqual(restored.owned,['campaign_pass'])
    await post('purchases',{history:true},again,409,{'X-RG-Profile':other.scope})
    const otherOrders = await post('purchases',{history:true},'',200,{Authorization:'Bearer '+token,'X-RG-Profile':other.scope})
    assert.deepEqual(otherOrders.items,[])
    // Two different VK ID subjects must never inherit each other's orders,
    // even with identical guest data or a different sign-in button.
    vkSubject = 333
    await enter('ok',again,'conflict')
    const byCode = await enter('vk','','success',{Authorization:'Bearer '+token,'X-RG-Profile':other.scope})
    const byOK = await enter('ok')
    for (const cookie of [byCode,byOK]) {
      const isolated = await post('session',{},cookie)
      assert.equal(isolated.scope,other.scope)
      assert.deepEqual(isolated.owned,[])
    }
    vkSubject = 222
    assert.deepEqual((await post('session',{},again)).owned,['campaign_pass'])
    assert.deepEqual((await post('session',{},'',200,{Authorization:'Bearer ' + token})).owned,[])
    console.log('Web OAuth fixtures: PKCE, consent, conflicts, recovery, VK ID/OK, Yandex, replay, logout OK')
    // The API roundtrip above deliberately stores a partial object. A real
    // login must see a playable checkpoint, or it correctly offers recovery.
    const game = new Game(0)
    game.start()
    const battle = snapshot(game)
    assert.equal(restore(battle)?.wave, 1)
    const checkpoint = await post('session',{},again)
    await post('save',{revision:checkpoint.revision,profile:{...checkpoint.profile,battle}},again)
    const verified = await post('session',{},again)
    assert.equal(verified.revision,checkpoint.revision + 1)
    assert.equal(restore(verified.profile.battle)?.wave,1)
    assert.deepEqual(verified.owned,checkpoint.owned)
    assert.equal(verified.profile.rating,600)
    browser = await launchBrowser(['--enable-unsafe-swiftshader'])
    const page = await browser.newPage({viewport:{width:390,height:844}})
    page.setDefaultTimeout(15000)
    await page.route('**/*', async route => {
      const url = route.request().url()
      if (url.startsWith(origin+'/')) return route.continue()
      if (url.startsWith('https://oauth.yandex.ru/authorize?'))
        return route.fulfill({status:302,headers:{location:redirect(url)}})
      return route.abort()
    })
    await page.goto(origin)
    await ready(page)
    await click(page,'.home .primary')
    await click(page,'#playerBtn')
    assert.equal(await page.locator('.signins button').count(),3)
    assert.equal(await page.locator('.signins input').isChecked(),false)
    await page.locator('.signins input').check()
    await page.locator('.signins').scrollIntoViewIfNeeded()
    await page.screenshot({path:'test-results/web-login.png'})
    await Promise.all([page.waitForEvent('load'),page.locator('.signins button[value=yandex]').click()])
    await ready(page)
    await page.waitForSelector('#signOut')
    assert.equal(await page.inputValue('#nick'),'Лилия')
    assert.equal(await page.locator('#copyKey').count(),0)
    await click(page,'.purchaseHistory summary')
    await page.waitForSelector('.purchaseHistory article')
    assert.match(await page.textContent('.purchaseHistory'),/тестовых покупок.*Все главы.*999 ₽.*Оплачено/)
    await page.locator('.purchaseHistory').scrollIntoViewIfNeeded()
    await page.screenshot({path:'test-results/web-history.png'})
    await click(page,'.purchaseHistory button')
    await page.waitForSelector('.purchaseHistory article')
    assert.equal(await page.locator('.purchaseHistory article').count(),1)
    await click(page,'#profileShop')
    await page.waitForSelector('#webRestore')
    assert.equal(await page.locator('#webBuy').count(),0)
    const maps = charge
    const towers = {sku:'tower_pass',rubles:599,test:true}
    await post('checkout',{...towers,rubles:999},again,409)
    await post('checkout',{...order,rubles:599},again,409)
    await post('checkout',{...towers,test:false},again,409)
    await Promise.all([post('checkout',towers,again),post('checkout',towers,again)])
    assert.equal(providerOrders.size,2)
    assert.equal(charge.amount.value,'599.00')
    assert.equal(charge.metadata.sku,'tower_pass')
    charge.status='succeeded'
    charge.paid=true
    charge.metadata.sku='campaign_pass'
    await post('purchases',{},again,502)
    charge.metadata.sku='tower_pass'
    assert.deepEqual((await post('purchases',{},again)).owned,['campaign_pass','tower_pass'])
    await post('checkout',towers,again,409)
    await click(page,'#webRestore')
    await page.waitForSelector('#towerBuy',{state:'detached'})
    await page.waitForSelector('.card[data-type="void"]:not(.locked)',{state:'attached'})
    maps.refunded_amount = {value:'999.00',currency:'RUB'}
    await post('notify',{type:'notification',event:'refund.succeeded',object:{payment_id:maps.id}})
    await click(page,'#webRestore')
    await page.waitForSelector('#webBuy')
    assert.deepEqual((await post('purchases',{},again)).owned,['tower_pass'])
    charge.refunded_amount = {value:'599.00',currency:'RUB'}
    await post('notify',{type:'notification',event:'refund.succeeded',object:{payment_id:charge.id}})
    await click(page,'#webRestore')
    await page.waitForSelector('#towerBuy')
    await page.waitForSelector('.card[data-type="void"].locked',{state:'attached'})
    assert.deepEqual((await post('purchases',{},again)).owned,[])
    await page.screenshot({path:'test-results/web-test-shop.png'})
    console.log('Web browser + HTTP + PostgreSQL, simulated shop: duplicate checkout, validation, grant, restore, refund OK')
    await testWebsiteOrders(pool,browser,token,other.scope)
    await testRobokassa(pool,browser)
  } finally {
    await browser?.close()
    server.close()
  }
}
