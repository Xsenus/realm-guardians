// Local fixtures only. The checkout POST is intercepted before it leaves the browser.
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { randomBytes, createHash, randomUUID } from 'node:crypto'
import { paymentConfig } from '../server/checkout.js'
import { gameServer } from '../server/http.js'
import { ready, click } from './vk-fixture.mjs'

const digest = data => createHash('sha256').update(data).digest('hex').toUpperCase()
const key = () => randomBytes(24).toString('hex')

export async function testRobokassa(pool,browser) {
  const { rows:[db] } = await pool.query('SELECT current_database() AS name, current_user AS role, inet_server_port() AS port')
  assert.deepEqual(db,{name:'realm_guardians_vk_test',role:'realm_guardians_vk_test_app',port:5433})
  const login = 'local-'+key().slice(0,10)
  const live = {RG_RK_LOGIN:login,RG_RK_MODE:'live',RG_RK_LIVE_PASSWORD1:key(),RG_RK_LIVE_PASSWORD2:key()}
  assert.throws(()=>paymentConfig(live))
  live.RG_RK_SMZ = 'confirmed'
  const test = {...live,RG_RK_MODE:'test',RG_RK_TEST_PASSWORD1:key(),RG_RK_TEST_PASSWORD2:key()}
  assert.throws(()=>paymentConfig(test))
  const servers = []
  async function start(env) {
    const payment = paymentConfig(env)
    const publisher = { operator:'Example',contact:'help@example.org' }
    const server = gameServer(pool,{payment,providers:{},publisher,request:()=>{throw Error('Unexpected external API call')}})
    servers.push(server)
    server.listen(0,'127.0.0.1')
    await once(server,'listening')
    const origin = 'http://127.0.0.1:'+server.address().port
    const post = async (path,data={},status=200,user=player) => {
      const headers = { Origin:origin,'Content-Type':'application/json' }
      if (user) Object.assign(headers,{Authorization:'Bearer '+user.token,'X-RG-Profile':user.scope})
      const r = await fetch(origin+'/api/web/'+path,{method:'POST',headers,body:JSON.stringify(data)})
      assert.equal(r.status,status,path)
      return r.json()
    }
    const callback = async (path,data,code=200) => {
      const r = await fetch(origin+'/api/web/robokassa/'+path,{method:'POST',redirect:'manual',
        body:new URLSearchParams(data)})
      assert.equal(r.status,code,path)
      if (code === 303) return r.headers.get('location')
      if (code === 200) assert.match(r.headers.get('content-type'),/^text\/plain/)
      return r.text()
    }
    return {origin,post,callback}
  }
  let player
  const page = await browser.newPage({viewport:{width:390,height:844}})
  page.setDefaultTimeout(9500)
  try {
    const site = await start(live)
    const create = async () => {
      const {token} = await site.post('create',{profile:{time:Date.now(),stars:[],battle:null}},200,null)
      return {token,scope:createHash('sha256').update(token).digest('hex')}
    }
    player = await create()
    // The historical list is owner-managed and remains enforced on inserts.
    await assert.rejects(pool.query(
      "INSERT INTO guardians.web_orders(id,shop,sandbox,player,sku,rubles) VALUES ($1,'123456',true,$2,'tower_pass',1)",
      [randomUUID(),'web:'+player.scope]),{code:'23503',constraint:'web_orders_product_check'})
    assert.equal((await pool.query(
      "SELECT has_table_privilege(current_user,'guardians.web_prices','INSERT,UPDATE,DELETE') AS writable")).rows[0].writable,false)
    const other = await create()
    test.RG_RK_TEST_PROFILE = player.scope
    assert.throws(()=>paymentConfig({...test,RG_RK_TEST_PASSWORD2:live.RG_RK_LIVE_PASSWORD2}))
    const trial = await start(test)
    const order = {sku:'tower_pass',rubles:599,email:'test+rk@example.org',terms:'web-rk-1',test:false}
    assert.equal((await trial.post('session',{},200,other)).checkout,false)
    await trial.post('checkout',{...order,test:true},403,other)
    await site.post('checkout',{...order,test:true},409)
    await site.post('checkout',{...order,rubles:1},409)
    await site.post('checkout',{...order,email:'x@bad'},400)
    await site.post('checkout',{...order,terms:'web-sale-1'},400)
    const simulated = (await trial.post('checkout',{...order,test:true})).robokassa
    assert.equal(simulated.IsTest,'1')
    assert.equal(simulated.SignatureValue.toUpperCase(),
      digest([login,'599.00',simulated.InvId,simulated.Receipt,test.RG_RK_TEST_PASSWORD1,'Shp_order='+simulated.Shp_order].join(':')))
    function notice(f,secret,amount=f.OutSum) {
      return {InvId:f.InvId,OutSum:amount,Shp_order:f.Shp_order,
        SignatureValue:digest([amount,f.InvId,secret,'Shp_order='+f.Shp_order].join(':'))}
    }
    const sandboxNotice = notice(simulated,test.RG_RK_TEST_PASSWORD2)
    await site.callback('result',sandboxNotice,403)
    await trial.callback('result',sandboxNotice)
    assert.deepEqual((await trial.post('session')).owned,['tower_pass'])
    assert.deepEqual((await site.post('session')).owned,[])
    // Simulate a pre-existing paid YooKassa entitlement.
    await pool.query("INSERT INTO guardians.web_orders(id,shop,sandbox,player,sku,rubles,payment_id,status) "+
      "VALUES ($1,'123456',false,$2,'campaign_pass',999,$3,'paid')",[randomUUID(),'web:'+player.scope,randomUUID()])
    assert.deepEqual((await site.post('session')).owned,['campaign_pass'])
    const trialHistory = await trial.post('purchases',{history:true})
    assert.equal(trialHistory.test,true)
    assert.deepEqual(trialHistory.items.map(i => i.provider),['robokassa'])
    assert.deepEqual((await site.post('purchases',{history:true})).items.map(i => i.provider),['yookassa'])
    assert.deepEqual((await site.post('purchases',{history:true},200,other)).items,[])
    await site.post('purchases',{history:true},401,null)
    await site.post('checkout',{...order,sku:'campaign_pass',rubles:999},409)
    const pay = 'https://auth.robokassa.ru/Merchant/Index.aspx'
    await page.route('**/*',route=>{
      const url = route.request().url()
      if (url === pay) return route.fulfill({status:200,contentType:'text/html',body:'local payment mock'})
      return url.startsWith(site.origin+'/') ? route.continue() : route.abort()
    })
    await page.goto(site.origin)
    await page.evaluate(token=>localStorage.setItem('realm-web-key',token),player.token)
    await page.reload()
    await ready(page)
    await click(page,'.home .primary')
    await click(page,'#shopBtn')
    await click(page,'#towerBuy')
    assert.match(await page.textContent('.webCheckout'),/Robokassa/)
    assert.match(await page.textContent('.webCheckout'),/help@example\.org/)
    assert.doesNotMatch(await page.textContent('.webCheckout'),/ЮKassa/)
    await page.fill('.webCheckout input[type=email]',order.email)
    await page.check('.webCheckout input[type=checkbox]')
    await page.screenshot({path:'test-results/robokassa-mobile.png'})
    const [sent] = await Promise.all([page.waitForRequest(pay),click(page,'.webCheckout button[type=submit]')])
    assert.equal(sent.method(),'POST')
    const f = Object.fromEntries(new URLSearchParams(sent.postData()))
    assert.equal(f.IsTest,'0')
    assert.equal(f.Email,order.email)
    assert.equal(f.OutSum,'599.00')
    assert.equal(f.MerchantLogin,login)
    assert.equal(f.SignatureValue.toUpperCase(),
      digest([login,f.OutSum,f.InvId,f.Receipt,live.RG_RK_LIVE_PASSWORD1,'Shp_order='+f.Shp_order].join(':')))
    for (const secret of [live.RG_RK_LIVE_PASSWORD1,live.RG_RK_LIVE_PASSWORD2,player.token])
      assert.ok(!sent.postData().includes(secret))
    const [item] = JSON.parse(decodeURIComponent(f.Receipt)).items
    assert.deepEqual(item,{name:f.Description,quantity:1,sum:599,tax:'none'})
    assert.match(item.name,/башням/)
    const retry = await site.post('checkout',order)
    assert.deepEqual(retry.robokassa,f)
    const good = notice(f,live.RG_RK_LIVE_PASSWORD2,'599.000000')
    assert.equal(await site.callback('success',good,303),'/#web-purchase')
    assert.equal(await site.callback('fail',good,303),'/#web-cancel')
    await site.callback('result',{...good,OutSum:'999.00'},403)
    await site.callback('result',{...good,Shp_fake:'123'},400)
    await site.callback('result',{...good,InvID:f.InvId},400)
    await site.callback('result',{...good,IsTest:'1'},403)
    await site.callback('result',notice(f,live.RG_RK_LIVE_PASSWORD1),403)
    await site.callback('result',notice(f,live.RG_RK_LIVE_PASSWORD2,'999.00'),409)
    assert.deepEqual((await site.post('purchases')).owned,['campaign_pass'])
    const ack = await Promise.all([site.callback('result',good),site.callback('result',good)])
    assert.deepEqual(ack,['OK'+f.InvId,'OK'+f.InvId])
    const session = await site.post('session')
    assert.deepEqual(session.owned.sort(),['campaign_pass','tower_pass'])
    assert.ok(!JSON.stringify(session).includes(order.email))
    assert.deepEqual((await site.post('session',{},200,other)).owned,[])
    await site.post('checkout',order,409)
    const row = (await pool.query('SELECT * FROM guardians.web_orders WHERE id=$1',[f.Shp_order])).rows[0]
    assert.equal(row.receipt_sent_at,null)
    assert.ok(!JSON.stringify(row).includes(order.email))
    assert.equal(row.receipt_box,null)
    await pool.query("UPDATE guardians.web_orders SET status='refunded' WHERE id=$1",[f.Shp_order])
    await site.callback('result',good)
    assert.deepEqual((await site.post('session')).owned,['campaign_pass'])
    const chapters = {...order,sku:'campaign_pass',rubles:999}
    const [a,b] = await Promise.all([site.post('checkout',chapters,200,other),site.post('checkout',chapters,200,other)])
    assert.deepEqual(a.robokassa,b.robokassa)
    assert.equal(a.robokassa.OutSum,'999.00')
    assert.match(JSON.parse(decodeURIComponent(a.robokassa.Receipt)).items[0].name,/главам/)
    console.log('Robokassa local only: checkout POST, receipt, signatures, sandbox, prior grants, retries, refund replay OK')
  } finally {
    await page.close()
    for (const server of servers) server.close()
  }
}
