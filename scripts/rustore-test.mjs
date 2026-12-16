import assert from 'node:assert/strict'
import { once } from 'node:events'
import { createHash, randomBytes, randomUUID } from 'node:crypto'
import { gameServer } from '../server/http.js'
import { androidConfig } from '../server/rustore.js'
import { androidRubles } from '../src/products.js'

const sha = data => createHash('sha256').update(data).digest('hex')
const fresh = () => randomBytes(16).toString('hex')

export async function testAndroid(pool) {
  const {rows:[db]} = await pool.query('SELECT current_database() AS name, current_user AS role, inet_server_port() AS port')
  assert.deepEqual(db,{name:'realm_guardians_vk_test',role:'realm_guardians_vk_test_app',port:5433})
  const publisher = {operator:'Example',contact:'store@example.org'}
  const payments = new Map()
  const shop = '12345678'
  async function request(url,options) {
    assert(url.startsWith('https://api.yookassa.ru/v3/payments'))
    if (options.method === 'GET') return {ok:true,json:async()=>payments.get(url.split('/').at(-1))}
    const {metadata,amount,confirmation} = JSON.parse(options.body)
    assert.equal(confirmation.return_url,'https://strazhi-rubezha.ru/api/rustore/return')
    assert.equal(options.headers['Idempotence-Key'],metadata.order_id)
    const id = metadata.order_id
    if (!payments.has(id)) payments.set(id,{metadata,id,amount,paid:false,status:'pending',recipient:{account_id:shop},
      confirmation:{type:'redirect',confirmation_url:'https://yookassa.ru/test'},test:true})
    return {ok:true,json:async()=>payments.get(id)}
  }
  const config = {publisher,providers:{},payment:{shop,key:fresh(),sandbox:true},request}
  const code = fresh()
  const env = {RG_RUSTORE_SALES:'test',RG_RUSTORE_TEST_HASH:sha(code)}
  assert.equal(androidConfig({},config),null)
  assert.throws(()=>androidConfig({...env,RG_RUSTORE_SALES:'live'},config))
  config.android = androidConfig(env,config)
  const servers = []
  async function serve(settings) {
    const s = gameServer(pool,settings)
    servers.push(s)
    s.listen(0,'127.0.0.1')
    await once(s,'listening')
    const root = 'http://127.0.0.1:'+s.address().port+'/api/'
    return async (path,data={},expected=200,auth=code) => {
      const web = path.startsWith('web/')
      const form = path==='web/robokassa/result'
      const headers = {'Content-Type':form?'application/x-www-form-urlencoded':'application/json'}
      if (path==='form') headers.Origin='https://strazhi-rubezha.ru'
      else if (!web) headers.Authorization = 'Bearer '+auth
      const result = await fetch(root+(web?'':'rustore/')+path,{method:'POST',headers,
        body:form?new URLSearchParams(data):JSON.stringify(web?data:{channel:'test',...data})})
      assert.equal(result.status,expected,path)
      if (expected===200) return form?result.text():result.json()
    }
  }
  const order = sku => ({sku,provider:'yookassa',test:true,rubles:androidRubles[sku],requestId:randomUUID(),
    email:'client@example.org',terms:'rustore-1',savedCode:true})
  try {
    const off = await serve({...config,android:null})
    await off('state',{},404)
    const post = await serve(config)
    await post('state',{},403,fresh())
    await post('state',{channel:'live'},403)
    assert.deepEqual((await post('state')).prices,androidRubles)
    for (const invalid of [{rubles:1},{test:false},{savedCode:false},{terms:''},{sku:'unknown'},{provider:'robokassa'}])
      await post('checkout',{...order('tower_pass'),...invalid},409)
    for (const email of ['', 'a@localhost', 'a..b@example.org', null])
      await post('checkout',{...order('tower_pass'),email},400)
    assert.equal((await post('state')).known,false)
    assert.equal(payments.size,0)
    const notify = id => post('web/notify',{type:'notification',event:'payment.succeeded',object:{id}})
    let reserve = 0
    const owned = []
    for (const sku of [...Object.keys(androidRubles),'reserve_100']) {
      const data = order(sku)
      const id = data.requestId
      const checkouts = await Promise.all([post('checkout',data),post('checkout',data)])
      assert.equal(checkouts[0].url,'https://yookassa.ru/test')
      assert.deepEqual(checkouts[0],checkouts[1])
      await notify(id)
      const pending = await post('state')
      assert(pending.pending.includes(sku))
      assert.equal(pending.reserve,reserve)
      assert.deepEqual(pending.owned.sort(),owned)
      const payment = payments.get(id)
      Object.assign(payment,{paid:true,status:'succeeded'})
      if (sku==='tower_pass') {
        payment.amount.value='1.00'
        await post('web/notify',{type:'notification',event:'payment.succeeded',object:{id}},502)
        payment.amount.value='599.00'
      }
      await notify(id)
      await notify(id)
      if (sku.startsWith('reserve_')) reserve += Number(sku.slice('reserve_'.length))
      else owned.push(sku)
      const granted = await post('state')
      assert.equal(granted.reserve,reserve,sku)
      assert.deepEqual(granted.owned.sort(),owned.sort())
      assert.deepEqual(granted.pending,[])
      await post('checkout',data,409)
    }
    await post('checkout',order('tower_pass'),409)
    const restart = await serve(config)
    const state = await restart('state',{restore:true})
    assert.equal(state.reserve,6200)
    assert.equal(state.owned.length,4)
    assert.deepEqual(state.pending,[])
    const transfer = {requestId:randomUUID()}
    await Promise.all([restart('withdraw',transfer),post('withdraw',transfer)])
    assert.equal((await post('state')).reserve,6100)
    for (const [payment_id,payment] of payments) {
      if (payment.metadata.sku==='no_ads') continue
      payment.refunded_amount=payment.amount
      await post('web/notify',{type:'notification',event:'refund.succeeded',object:{payment_id}})
    }
    const refunded = await post('state')
    assert.equal(refunded.reserve,0)
    assert.equal(refunded.refundReview,true)
    assert.deepEqual(refunded.owned,['no_ads'])
    await post('withdraw',{requestId:randomUUID()},409)
    await post('checkout',order('reserve_500'),409)

    // All eight payment confirmations arrived while the app was closed and
    // the notification endpoint was unreachable. One restore must be enough.
    const secondCode = fresh()
    const second = {...config,payment:{...config.payment}}
    second.android = androidConfig({...env,RG_RUSTORE_TEST_HASH:sha(secondCode)},second)
    const query = await serve(second)
    for (const sku of Object.keys(androidRubles)) {
      const data = order(sku)
      await query('checkout',data,200,secondCode)
      Object.assign(payments.get(data.requestId),{paid:true,status:'succeeded'})
    }
    assert.equal((await query('state',{},200,secondCode)).pending.length,8)
    for (let attempt=0;attempt<2;attempt++) {
      const restored = await query('state',{restore:true},200,secondCode)
      assert.deepEqual(restored.pending,[])
      assert.equal(restored.reserve,6100)
      assert.deepEqual(restored.owned.sort(),owned)
    }

    const robot = {mode:'test',login:'demo',shop:'rk:demo',first:fresh(),second:fresh(),sandbox:true}
    const rkConfig = {publisher,providers:{},payment:{rk:robot}}
    const rkCode = fresh()
    rkConfig.android = androidConfig({...env,RG_RUSTORE_TEST_HASH:sha(rkCode)},rkConfig)
    const call = await serve(rkConfig)
    const rk = (path,data,status) => call(path,data,status,rkCode)
    for (const [sku,price] of Object.entries(androidRubles)) {
      const intent = {...order(sku),provider:'robokassa'}
      const {url} = await rk('checkout',intent)
      const key = new URL(url).hash.slice(1)
      const {OutSum,InvId,IsTest,Shp_order,Receipt} = await rk('form',{key})
      assert.equal(IsTest,'1')
      assert.equal(OutSum,price.toFixed(2))
      assert.equal(Shp_order,intent.requestId)
      assert.equal(JSON.parse(decodeURIComponent(Receipt)).items[0].sum,price)
      await rk('form',{key},403)
      const signed = {OutSum,InvId,IsTest,Shp_order,SignatureValue:sha([OutSum,InvId,robot.second,'Shp_order='+Shp_order].join(':'))}
      await rk('web/robokassa/result',{...signed,OutSum:'1.00'},403)
      assert.deepEqual((await rk('state')).pending,[sku])
      for (let i=0;i<2;i++) assert.equal(await rk('web/robokassa/result',signed),'OK'+InvId)
    }
    const rkState = await rk('state',{restore:true})
    assert.deepEqual(rkState.pending,[])
    assert.equal(rkState.reserve,6100)
    assert.deepEqual(rkState.owned.sort(),owned)
    console.log('PASS Android wallet, 8 items, retries, refund, debit, sandbox isolation, YooKassa and Robokassa fixtures')
  } finally {
    for (const s of servers) s.close()
  }
}
