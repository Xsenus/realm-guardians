import { test } from 'node:test'
import assert from 'node:assert/strict'
import { AndroidShop, nativeAds } from '../src/android-shop.js'
import { androidRubles } from '../src/products.js'
import { androidConfig } from '../server/rustore.js'

function storage() {
  const data = new Map()
  return { setItem:(k,v)=>data.set(k,v), getItem:k=>data.get(k) ?? null }
}
const wallet = {known:true,provider:'yookassa',prices:androidRubles,test:true,accepting:true,owned:['tower_pass'],reserve:100,pending:[]}
const confirm = {email:'test@example.org',confirmed:true,rubles:7,savedCode:true}
const unavailable = () => { throw Error('No network') }

test('Android demo stays local, grants only after confirmation and uses isolated storage',async()=>{
  const disk = storage()
  const shop = new AndroidShop('demo',{},unavailable,disk)
  await shop.open()
  assert.equal(shop.catalog.length,8)
  assert.equal(await shop.buy('reserve_100'),'unavailable')
  assert.equal(await shop.buy('reserve_100',{...confirm,rubles:1}),'repriced')
  assert.equal(shop.reserve,0)
  assert.equal(await shop.buy('reserve_100',confirm),'ok')
  const install = new AndroidShop('store',{},unavailable,disk)
  await install.open()
  assert.equal(install.reserve,0)
  assert.equal(install.available,false)
  assert.equal(await install.buy('reserve_100',confirm),'unavailable')
  assert.throws(()=>new AndroidShop('unknown',{},unavailable,disk))
})
test('Android external checkout cannot unlock from browser return alone',async()=>{
  const disk = storage()
  const opened = [], ids = []
  let state = {...wallet,known:false,owned:[],reserve:0}
  const shop = new AndroidShop('test',{browser:({url})=>opened.push(url)},async req=>{
    assert.equal(req.data.channel,'test')
    assert.equal(req.disableRedirects,true)
    assert.equal(req.headers.Authorization,'Bearer '+shop.code)
    assert(!req.url.includes(shop.code))
    if (req.url.endsWith('/state')) return {status:200,data:state}
    assert.equal(req.data.test,true)
    assert.equal(req.data.terms,'rustore-1')
    ids.push(req.data.requestId)
    return {status:200,data:{status:'pending',url:'https://yookassa.ru/test'}}
  },disk)
  await shop.open()
  assert(await shop.refresh())
  assert.equal(await shop.buy('reserve_100',{...confirm,savedCode:false}),'unavailable')
  assert.equal(await shop.buy('reserve_100',confirm),'pending')
  assert.equal(await shop.buy('reserve_100',confirm),'pending')
  assert.equal(opened.length,2)
  assert.equal(ids[0],ids[1])
  assert.equal(shop.reserve,0)
  state = wallet
  assert(await shop.refresh())
  assert.equal(shop.reserve,100)
  state = {...wallet,test:false,reserve:5000}
  assert(!await shop.refresh())
  assert.equal(shop.reserve,100)
  assert(!shop.available)
})
test('Android recovery cannot replace a code during checkout or when the linked wallet is offline',async()=>{
  const disk = storage()
  const previous = 'a'.repeat(32)
  let state = {...wallet,known:false,owned:[],reserve:0}
  let online = true
  const request = async req=>{
    if (!online) unavailable()
    if (req.url.endsWith('/checkout')) return {status:200,data:{url:'https://yookassa.ru/test'}}
    return {status:200,data:req.headers.Authorization==='Bearer '+previous ? wallet : state}
  }
  const shop = new AndroidShop('test',{browser:async()=>{}},request,disk)
  await shop.open()
  const original = shop.code
  assert(await shop.refresh())
  assert.equal(await shop.buy('reserve_100',confirm),'pending')
  assert(!await shop.refresh(true,previous))
  assert.equal(shop.code,original)
  online = false
  const restart = new AndroidShop('test',{},request,disk)
  await restart.open()
  online = true
  assert(!await restart.refresh(true,previous))
  assert.equal(restart.code,original)
  state = {...wallet,owned:[]}
  assert(await restart.refresh())
  assert.equal(restart.reserve,100)
  assert(!restart.owned.has('tower_pass'))
  assert(!await restart.refresh(true,previous))
})
test('Android validates restored inventory before persisting a different purchase code',async()=>{
  const disk = storage()
  const previous = 'b'.repeat(32)
  let state = {...wallet,test:false}
  const shop = new AndroidShop('test',{},async()=>({status:200,data:state}),disk)
  await shop.open()
  const original = shop.code
  assert(!await shop.refresh(true,previous))
  assert.equal(shop.code,original)
  assert.equal(shop.read('code'),original)
  assert.equal(shop.reserve,0)
  state = wallet
  assert(await shop.refresh(true,previous))
  assert.equal(shop.read('code'),previous)
  assert.equal(shop.reserve,100)
})
test('Android code recovery and repeat after lost debit response use one transfer',async()=>{
  const disk = storage()
  const previous = 'c'.repeat(32)
  const ids = []
  let online = true
  const request = async req=>{
    if (!online) unavailable()
    if (req.url.endsWith('/withdraw')) {
      ids.push(req.data.requestId)
      if (ids.length===1) unavailable()
      return {status:200,data:{...wallet,reserve:0}}
    }
    return {status:200,data:req.headers.Authorization==='Bearer '+previous ? wallet : {...wallet,known:false,owned:[],reserve:0}}
  }
  const shop = new AndroidShop('test',{},request,disk)
  await shop.open()
  const original = shop.code
  assert(!await shop.refresh(true,'b'.repeat(32)))
  assert.equal(shop.code,original)
  assert(await shop.refresh(true,previous))
  assert(shop.owned.has('tower_pass'))
  const profile = {battle:{gold:350,reinforcements:0}}
  await assert.rejects(shop.withdraw(profile))
  online = false
  const after = new AndroidShop('test',{},request,disk)
  await after.open()
  assert(after.owned.has('tower_pass'))
  assert(!after.available)
  online = true
  assert(await after.withdraw(profile))
  assert.deepEqual(ids,[ids[0],ids[0]])
  assert.equal(JSON.parse(disk.getItem('realm-battle-v1')).gold,450)
  assert.equal(after.reserve,0)
  assert.equal(await after.withdraw(profile),false)
})
test('Android ads require consent, completed rewarded video and a successful show',async()=>{
  let consent = false
  const events = []
  const callbacks = {onOpen:()=>events.push('open'),onClose:shown=>events.push(shown),
    onRewarded:()=>events.push('bonus'),onError:()=>events.push('error')}
  let result
  const adv = nativeAds({show:async()=>result || unavailable()},()=>consent)
  await adv.showRewardedVideo({callbacks})
  consent=true
  await adv.showRewardedVideo({callbacks})
  result={shown:true,rewarded:false}
  await adv.showRewardedVideo({callbacks})
  result={shown:true,rewarded:true}
  await adv.showFullscreenAdv({callbacks})
  await adv.showRewardedVideo({callbacks})
  assert.deepEqual(events,[false,'open','error','open',true,'open',true,'open','bonus',true])
})
test('Android sales require a separate opt-in even with a website cashier',()=>{
  const config = {publisher:{operator:'Example',contact:'test@example.org'},payment:{shop:'1234',sandbox:false}}
  assert.equal(androidConfig({},config),null)
  assert.throws(()=>androidConfig({RG_RUSTORE_SALES:'test',RG_RUSTORE_TEST_HASH:'0'.repeat(64)},config))
  assert.throws(()=>androidConfig({RG_RUSTORE_SALES:'live'},{payment:config.payment}))
  assert.equal(androidConfig({RG_RUSTORE_SALES:'live'},config).mode,'live')
})

test('Android preserves a credited snapshot if clearing the transfer marker fails', async () => {
  const disk = storage()
  let withdrawals = 0
  const request = async req => {
    if (req.url.endsWith('/withdraw')) withdrawals++
    return {status:200,data:{...wallet,reserve:withdrawals ? 0 : 100}}
  }
  const shop = new AndroidShop('test',{},request,disk)
  await shop.open()
  await shop.refresh()
  const write = disk.setItem
  disk.setItem = (key,value) => {
    if (key.endsWith('-transfer') && value === 'null') throw Error('Storage unavailable')
    write(key,value)
  }
  const profile = {battle:{gold:350,reinforcements:0}}
  assert(await shop.withdraw(profile))
  assert.equal(shop.conflict,true)
  assert.equal(await shop.withdraw(profile),false)
  assert.equal(JSON.parse(disk.getItem('realm-battle-v1')).gold,450)
  disk.setItem = write
  const next = new AndroidShop('test',{},request,disk)
  await next.open()
  assert.equal(next.retryDebit,null)
  assert.equal(next.read('transfer'),null)
  assert.equal(withdrawals,1)
})

test('Android does not silently replace an unknown stored purchase code', async () => {
  const disk = storage()
  const shop = new AndroidShop('test',{},unavailable,disk)
  shop.write('code','unrecognized')
  await shop.open()
  assert.equal(shop.available,false)
  assert.equal(shop.read('code'),'unrecognized')
})
