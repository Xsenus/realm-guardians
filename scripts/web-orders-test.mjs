// Integration uses the existing local test DB and a simulated PSP only.
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { randomBytes, randomUUID, generateKeyPairSync, privateDecrypt, createHash } from 'node:crypto'
import { paymentConfig } from '../server/checkout.js'
import { gameServer } from '../server/http.js'
import { ready, click } from './vk-fixture.mjs'

export async function testWebsiteOrders(pool,browser,token,scope) {
  assert.equal((await pool.query("SELECT current_database() AS db")).rows[0].db,'realm_guardians_vk_test')
  const {privateKey,publicKey} = generateKeyPairSync('rsa',{modulusLength:3072})
  const owner = randomBytes(32).toString('base64url')
  const settings = {
    RG_RECEIPT_AUTH:createHash('sha256').update(owner).digest('hex'),
    RG_RECEIPT_PUBLIC:publicKey.export({type:'spki',format:'der'}).toString('base64'),
    RG_YK_LIVE_SHOP:'945678',RG_YK_LIVE_KEY:'live_local_fixture',RG_YK_LIVE_SALES:'attended',
  }
  assert.throws(()=>paymentConfig({...settings,RG_YK_LIVE_KEY:'test_local_fixture'}))
  assert.throws(()=>paymentConfig({...settings,RG_RECEIPT_AUTH:''}))
  const payment=paymentConfig(settings)
  const provider = new Map()
  const request=async (url,options)=>{
    assert.match(url,/^https:\/\/api\.yookassa\.ru\/v3\/payments/)
    if (options.method==='POST') {
      const item=JSON.parse(options.body)
      assert.ok(!options.body.includes('@'))
      const key=options.headers['Idempotence-Key']
      if (!provider.has(key)) provider.set(key,{id:randomUUID(),amount:item.amount,metadata:item.metadata,
        recipient:{account_id:payment.shop},test:false,status:'pending',paid:false,
        confirmation:{type:'redirect',confirmation_url:'https://yoomoney.ru/local-fixture'}})
      return Response.json(provider.get(key))
    }
    return Response.json([...provider.values()].find(order=>url.endsWith('/'+order.id)))
  }
  const server=gameServer(pool,{providers:{},request,payment})
  server.listen(0,'127.0.0.1')
  await once(server,'listening')
  const origin='http://127.0.0.1:'+server.address().port
  const post=async(path,data={},status=200,auth=token,web=path!=='receipts')=>{
    const response=await fetch(origin+'/api/web/'+path,{method:'POST',body:JSON.stringify(data),
      headers:{'Content-Type':'application/json',Authorization:'Bearer '+auth,
        ...(web ? {Origin:origin,'X-RG-Profile':scope} : {})}})
    assert.equal(response.status,status,path)
    return response.json()
  }
  const orders=()=>post('receipts',{},200,owner)
  const order={sku:'tower_pass',rubles:599,test:false,email:'test@example.org',terms:'web-sale-1'}
  const page=await browser.newPage({viewport:{width:390,height:844}})
  page.setDefaultTimeout(8500)
  try {
    assert.equal((await post('options')).live,true)
    await post('checkout',order,423)
    await post('receipts',{},403)
    await post('receipts',{},403,owner,true)
    assert.deepEqual((await orders()).items,[])
    await post('checkout',{...order,email:'bad@invalid'},400)
    await post('checkout',{...order,terms:''},400)
    await post('checkout',{...order,test:true},409)
    await post('checkout',{...order,rubles:1},409)
    await page.route('**/*',route=>route.request().url().startsWith(origin+'/')?route.continue():route.abort())
    await page.goto(origin)
    await ready(page)
    await click(page,'.home .primary')
    await click(page,'#shopBtn')
    await click(page,'#webProfile')
    await page.waitForSelector('#enableCloud')
    await page.evaluate(key=>localStorage.setItem('realm-web-key',key),token)
    await page.reload()
    await ready(page)
    await click(page,'.home .primary')
    await click(page,'#shopBtn')
    await click(page,'#webBuy')
    assert.match(await page.textContent('.webCheckout h3'),/999/)
    await click(page,'.webCheckout button[type=button]')
    await click(page,'#towerBuy')
    const submit='.webCheckout button[type=submit]'
    await click(page,submit)
    assert.equal(provider.size,0)
    await page.fill('.webCheckout input[type=email]',order.email)
    await page.check('.webCheckout input[type=checkbox]')
    await page.screenshot({path:'test-results/web-sale-mobile.png'})
    await page.setViewportSize({width:1366,height:768})
    await page.screenshot({path:'test-results/web-sale-wide.png'})
    await orders()
    const [created]=await Promise.all([page.waitForResponse(r=>r.url()===origin+'/api/web/checkout'),click(page,submit)])
    assert.equal(created.status(),200)
    await post('checkout',{...order,email:'other@example.org'},422)
    await post('checkout',order)
    assert.equal(provider.size,1)
    const [p]=provider.values()
    const notice={type:'notification',event:'payment.succeeded',object:{id:p.id}}
    await post('notify',notice)
    assert.equal((await orders()).items.length,0)
    Object.assign(p,{test:true,paid:true,status:'succeeded'})
    await post('notify',notice,502)
    p.test=false
    await Promise.all([post('notify',notice),post('notify',notice)])
    const [{id,receipt_box:box}]=(await orders()).items
    assert.equal(privateDecrypt({key:privateKey,oaepHash:'sha256',oaepLabel:Buffer.from(id)},Buffer.from(box,'base64')).toString(),order.email)
    const session=await post('session')
    assert.ok(!JSON.stringify(session).includes(order.email))
    assert.deepEqual(session.owned,['tower_pass'])
    const history = await post('purchases',{history:true})
    assert.equal(history.test,false)
    assert.equal(history.items.length,1)
    assert.deepEqual(Object.keys(history.items[0]).sort(),['created','provider','rubles','sku','status'])
    assert.equal(history.items[0].status,'paid')
    assert.equal(history.items[0].rubles,599)
    await post('checkout',order,409)
    await post('receipts',{sent:id},200,owner)
    assert.deepEqual((await orders()).items,[])
    assert.equal((await pool.query('SELECT receipt_box FROM guardians.web_orders WHERE id=$1',[id])).rows[0].receipt_box,null)
    p.refunded_amount=p.amount
    await post('notify',{type:'notification',event:'refund.succeeded',object:{payment_id:p.id}})
    assert.deepEqual((await post('session')).owned,[])
    assert.equal((await post('purchases',{history:true})).items[0].status,'refunded')
    console.log('Website sales fixture: guest, mobile checkout, payment verification, owner-only sealed contact, deletion, refund OK')
  } finally {
    await page.close()
    server.close()
  }
}
