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

test('Yandex does not reopen checkout after a lost SDK reply until signed restore succeeds',async()=>{
  const {account,payments} = fixture()
  await account.open()
  let orders = 0
  payments.purchase = async()=>{ orders++; throw Error('lost SDK reply') }
  assert.equal(await account.buy(sku),'pending')
  assert.equal(await account.buy(sku),'unavailable')
  const get = payments.getPurchases
  payments.getPurchases = async()=>{ throw Error('offline') }
  await account.refresh()
  assert.equal(await account.buy(sku),'unavailable')
  assert.equal(orders,1)
  assert.equal(account.pending,true)
  payments.getPurchases = get
  await account.refresh()
  assert.equal(account.pending,false)
  assert.equal(account.available,true)
})

test('Yandex validates a purchase response before changing entitlements or consuming tokens',async()=>{
  for (const change of [{consume:[]},{consume:['a','a']},{owned:['no_ads']},{reserve:null}]) {
    const {account,calls} = fixture()
    await account.open()
    account.request = async()=>Response.json({reserve:500,owned:[],consume:['a'],...change})
    assert.equal(await account.buy(sku),'pending')
    assert.equal(account.reserve,0)
    assert.equal(account.owned.size,0)
    assert.ok(!calls.includes('consume'))
  }
})

test('Yandex does not request another payment or show ads while no_ads is unverified',async()=>{
  const {account,payments} = fixture()
  payments.getCatalog = async()=>[{...item,id:'no_ads'}]
  await account.open()
  payments.purchase = async()=>{ throw Error('reply lost') }
  assert.equal(await account.buy('no_ads'),'pending')
  assert.equal(account.adSafe,false)
  assert.equal(await account.buy('no_ads'),'unavailable')
  account.request = async()=>Response.json({reserve:0,owned:['no_ads'],consume:[]})
  await account.refresh()
  assert.ok(account.owned.has('no_ads'))
  assert.equal(await account.buy('no_ads'),'unavailable')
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

test('a missing or unreachable server catalog cannot leave a stale offer',async()=>{
  for(const failure of [false,true]){
    const {account,payments,calls}=fixture()
    await account.open()
    payments.getCatalog=async()=>{
      if(failure)throw Error('Unavailable')
      return []
    }
    assert.equal(await account.buy(sku),failure?'unavailable':'repriced')
    assert.deepEqual(account.catalog,[])
    assert.equal(account.available,false)
    assert.ok(!calls.includes('purchase'))
  }
})
