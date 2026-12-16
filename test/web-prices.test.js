import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash, randomUUID } from 'node:crypto'
import { checkoutService } from '../server/checkout.js'

// Model a past catalogue without adding an artificial price to any shop or database.
function historicalOrder(shop, payment) {
  const row = { id:randomUUID(), shop, sandbox:false, player:'web:fixture', sku:'tower_pass',
    rubles:499, payment_id:payment, status:'pending' }
  const pool = {
    async query(sql, args) {
      if (sql.startsWith('UPDATE guardians.web_orders')) {
        assert.equal(args[0],row.id)
        row.status = args[2] === 'refunded' ? 'refunded' : 'paid'
        return { rows:[row], rowCount:1 }
      }
      assert.match(sql,/^SELECT .* FROM guardians\.web_orders /)
      if (sql.includes('sku=$3') && args[2] !== row.sku) return { rows:[] }
      return { rows:[row] }
    },
  }
  return { row,pool }
}

test('YooKassa compares a payment and refund with the original price, even after switching stores', async () => {
  const {row,pool} = historicalOrder('12345',randomUUID())
  const config = {shop:row.shop,key:'fixture',sandbox:false,sales:'always'}
  const payment = { id:row.payment_id,recipient:{account_id:row.shop},test:false,
    amount:{currency:'RUB',value:'599.00'},metadata:{order_id:row.id,sku:row.sku},status:'succeeded',paid:true }
  const service = checkoutService(pool,config,async (url,opts) => {
    assert.equal(opts.method,'GET')
    assert.ok(url.endsWith('/'+row.payment_id))
    return Response.json(payment)
  })
  await assert.rejects(service.begin(row.player,{sku:row.sku,rubles:499,test:false}),{status:409})
  const notify = {type:'notification',event:'payment.succeeded',object:{id:payment.id}}
  await assert.rejects(service.notify(notify),{status:502})
  assert.equal(row.status,'pending')
  payment.amount.value = '499.00'
  await service.notify(notify)
  assert.deepEqual((await service.access(row.player,true)).owned,[row.sku])
  const switched = checkoutService(pool,{rk:{mode:'live',sandbox:false}})
  assert.deepEqual((await switched.access(row.player)).owned,[row.sku])
  const closed = await checkoutService(pool,null).access(row.player)
  assert.deepEqual(closed,{checkout:false,owned:[row.sku]})
  payment.refunded_amount = payment.amount
  await service.notify({type:'notification',event:'refund.succeeded',object:{payment_id:payment.id}})
  assert.deepEqual((await switched.access(row.player)).owned,[])
})

test('Robokassa accepts a late signed payment only for the original invoice amount', async () => {
  const inv = '12345678901234'
  const {row,pool} = historicalOrder('rk:fixture','rk:'+inv)
  const rk = {shop:row.shop,second:randomUUID(),mode:'live',sandbox:false}
  const service = checkoutService(pool,{rk})
  const pay = sum => service.result(new URLSearchParams({
    InvId:inv,Shp_order:row.id,OutSum:sum,
    SignatureValue:createHash('sha256').update([sum,inv,rk.second,'Shp_order='+row.id].join(':')).digest('hex'),
  }))
  await assert.rejects(service.begin(row.player,{sku:row.sku,rubles:499,test:false}),{status:409})
  await assert.rejects(pay('599.00'),{status:409})
  assert.equal(row.status,'pending')
  assert.equal(await pay('499.000000'),'OK'+inv)
  assert.deepEqual((await service.access(row.player)).owned,[row.sku])
  row.status = 'refunded'
  assert.equal(await pay('499.00'),'OK'+inv)
  assert.deepEqual((await service.access(row.player)).owned,[])
})
