import test from 'node:test'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { VKAccount } from '../src/vk-account.js'
import { mergeProfiles } from '../src/account.js'
import { Game } from '../src/game.js'
import { snapshot } from '../src/save.js'

const profile = (level,time) => ({time,stars:[3,3,3],records:{},battle:snapshot(new Game(level))})
const key = uid => 'guardians-profile-' + createHash('sha256').update(uid).digest('hex')
const state = network => ({network,owned:['no_ads','campaign_pass'],catalog:{reserve_100:7},reserve:100,sandbox:false})

test('OK requires a confirmed matching session before opening any slot',async t=>{
  for(const [launch,reply] of [['',null],['fixture',null],['fixture',{network:'vk'}],
    ['fixture',{network:'ok',revision:-1}],['fixture',{network:'ok',revision:1,token:''}]]){
    const row=reply && {token:'fixture',revision:3,profile:profile(1,10),state:state(reply.network),...reply}
    const f=t.mock.method(globalThis,'fetch',async()=>Response.json(row))
    const a=new VKAccount({},'ok:3:20',launch,null)
    await assert.rejects(a.open())
    assert.equal(a.storageKey,null)
    assert.equal(a.player,null)
    assert.equal(a.owned.size,0)
    f.mock.restore()
  }
})

test('OK live prices alone cannot enable orders without channel approval',()=>{
  const a=new VKAccount({},'ok:3:20','fixture',async()=>assert.fail('unexpected order'))
  a.apply(state('ok'))
  assert.deepEqual(a.catalog,[])
  assert.equal(a.reserve,100)
  assert.ok(a.owned.has('no_ads'))
})

test('VK renews consent without losing an older battle, settings or restored rights',async t=>{
  const slots=new Map()
  const storage={getItem:k=>slots.get(k)??null,setItem:(k,v)=>slots.set(k,v),removeItem:k=>slots.delete(k)}
  for(const [k,value] of Object.entries({localStorage:storage,window:{addEventListener(){}}})){
    const d=Object.getOwnPropertyDescriptor(globalThis,k)
    Object.defineProperty(globalThis,k,{value,configurable:true})
    t.after(()=>d?Object.defineProperty(globalThis,k,d):delete globalThis[k])
  }
  const old=key('vk:3:20:live'),slot=old+'-device',legacy=profile(1,500),cloud=profile(2,300)
  legacy.battle.version=1
  legacy.stars[0]=2
  slots.set(old,JSON.stringify(legacy))
  slots.set('realm-nick-'+old,'"Страж"')
  slots.set('realm-tutorial-'+old,'"closed"')
  for(const epoch of ['first','renewed']){
    const a=new VKAccount({vkEmbedded:true},'vk:3:20','fixture',null)
    a.prepare=async()=>({session:{token:'fixture',revision:9,profile:cloud,epoch,
      storageEpoch:'device',migrateLocal:true,state:state('vk')}})
    const remote=await a.open()
    assert.equal(a.storageKey,slot)
    const local=JSON.parse(slots.get(slot))
    assert.equal(mergeProfiles(local,remote,a.revision).battle.index,2)
    assert.deepEqual(a.spare(),legacy)
    assert.equal(slots.get('realm-nick-'+slot),'"Страж"')
    assert.equal(slots.get('realm-tutorial-'+slot),'"closed"')
    assert.equal(a.revision,9)
    assert.ok(a.owned.has('campaign_pass') && a.owned.has('no_ads'))
    assert.equal(a.reserve,100)
  }
})
