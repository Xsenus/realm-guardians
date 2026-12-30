import test from 'node:test'
import assert from 'node:assert/strict'
import { YandexAccount } from '../src/yandex-account.js'

const sku = 'reserve_500'
const item = {id:sku,priceValue:40,priceCurrencyCode:'YAN',getPriceCurrencyImage:()=>''}
function fixture() {
  const calls = []
  const payments = {
    getPurchases:async()=>({signature:'inventory'}),
    getCatalog:async()=>[item],
    purchase:async()=>({signature:'order'}),
    consumePurchase:async()=>{calls.push('consume')},
  }
  const sdk = {getPlayer:async()=>({signature:'test'}),getPayments:async()=>payments}
  const account = new YandexAccount(sdk,'https://ledger.test',async url=>{
    const action = url.split('/').pop()
    calls.push(action)
    const paid = calls.includes('purchase')
    return Response.json({key:'fixture',reserve:paid?500:0,revision:0,owned:[],consume:paid?['token']:[]})
  })
  return {account,payments,calls}
}

test('Yandex server store remains closed without verified identity',async()=>{
  const {account,calls} = fixture()
  account.sdk.getPlayer = async()=>({})
  await account.open()
  assert.equal(await account.buy(sku),'unavailable')
  assert.deepEqual(calls,[])
})

test('Yandex changed price cancels checkout before SDK purchase',async()=>{
  const {account,payments} = fixture()
  await account.open()
  payments.getCatalog = async()=>[{...item,priceValue:45}]
  payments.purchase = async()=>assert.fail('unexpected purchase')
  assert.equal(await account.buy(sku),'repriced')
  assert.equal(account.available,false)
})

test('Yandex retries consumption through restore after a committed order',async()=>{
  const {account,payments,calls} = fixture()
  await account.open()
  const consume = payments.consumePurchase
  payments.consumePurchase = async()=>{ throw Error('offline') }
  assert.equal(await account.buy(sku),'pending')
  assert.equal(await account.buy(sku),'unavailable')
  payments.consumePurchase = consume
  await account.refresh()
  assert.equal(account.reserve,500)
  assert.equal(account.pending,false)
  assert.deepEqual(calls,['open','restore','purchase','restore','consume'])
})

test('Yandex refreshes player proof without changing the owner of the saved profile',async()=>{
  const {account} = fixture()
  await account.open()
  account.renewAt = 0
  account.sdk.getPlayer = async()=>({signature:'renewed'})
  account.request = async(url, options)=>{
    const body = JSON.parse(options.body)
    assert.equal(body.player,'renewed')
    assert.equal(body.key,'fixture')
    return new Response(null,{status:403})
  }
  await assert.rejects(account.post('save'))
  assert.equal(account.conflict,true)
  assert.equal(account.available,false)
  assert.equal(await account.buy(sku),'unavailable')
})
