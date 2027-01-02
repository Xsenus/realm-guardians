// Model already quoted sandbox orders in memory. No network, credentials or DB.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createHash, randomUUID } from 'node:crypto'
import { callback, okPayment } from '../server/store.js'
import { okPayer } from '../server/auth.js'

function sample(network) {
  const config={app:'3',mode:'test',secret:randomUUID(),testers:new Set([network+':20']),
    ok:{app:'4',key:'test-only',secret:randomUUID()}}
  const row={id:1,network,app:'3',item:'rg_'+'1'.repeat(32),order_id:'7',player:'3:'+network+':20:test',
    sandbox:true,sku:'reserve_100',price:7,fresh:true,within_retry:true}
  row.payer_hash=okPayer(config,row.item,'30')
  const changes=[]
  const db={async query(sql,args){
    if(sql.startsWith('SELECT') && sql.includes('FROM guardians.orders')) {
      assert.equal(args[0],row.item)
      return {rows:[{...row}]}
    }
    if(sql.startsWith('SELECT player FROM'))assert.equal(args[0],row.player)
    else if(sql.includes('SET transaction_id='))row.transaction_id=args[1]
    else if(sql.includes('SET paid_at='))row.paid_at=true
    else if(sql.includes('SET refunded_at='))row.refunded_at=true
    else if(sql.includes('SET reserve=')){
      assert.equal(args[0],row.player)
      changes.push(args[1])
    }else assert.fail('unexpected storage operation')
    return {rowCount:1}
  }}
  const submit=overrides=>{
    const ok=network==='ok'
    const fields=ok ? {application_key:config.ok.key,method:'callbacks.payment',transaction_id:'123',
      transaction_time:'2026-12-30 12:00',product_code:row.item,amount:'7',currency:'ok',uid:'30'} :
      {app_id:'3',notification_type:'order_status_change_test',user_id:'20',receiver_id:'20',item:row.item,
        item_id:row.sku,order_id:'7',item_price:'7',status:'chargeable'}
    Object.assign(fields,overrides)
    const bytes=Object.keys(fields).sort().map(k=>k+'='+fields[k]).join('')
    const sig=createHash('md5').update(bytes+(ok?config.ok.secret:config.secret)).digest('hex')
    return (ok?okPayment:callback)(db,config,new URLSearchParams({...fields,sig}).toString())
  }
  return {row,changes,submit}
}

test('VK pending and mismatched receipts grant nothing, replay and refund apply once',async()=>{
  const {submit,row,changes}=sample('vk')
  for(const mismatch of [{status:'pending'},{user_id:'21',receiver_id:'21'},{app_id:'4'},
    {item_id:'reserve_500'},{item_price:'8'},{order_id:'8'},{notification_type:'order_status_change'}])
    await assert.rejects(submit(mismatch),{name:'Error',status:400})
  assert.equal(row.paid_at,undefined)
  assert.deepEqual(changes,[])
  await submit()
  await submit()
  assert.deepEqual(changes,[100])
  await submit({status:'refunded'})
  await submit({status:'refunded'})
  await assert.rejects(submit())
  assert.deepEqual(changes,[100,-100])
})

test('OK sandbox only credits the bound payer, price and transaction once',async()=>{
  const {submit,row,changes}=sample('ok')
  for(const mismatch of [{amount:'8'},{uid:'31'},{currency:'other'}])
    await assert.rejects(submit(mismatch),{status:400})
  assert.deepEqual(changes,[])
  await submit()
  await submit()
  await assert.rejects(submit({transaction_id:'124'}),{status:400})
  assert.equal(row.transaction_id,'123')
  assert.deepEqual(changes,[100])
})
