import test from 'node:test'
import assert from 'node:assert/strict'
import { isDeepStrictEqual } from 'node:util'
import { Account } from '../src/account.js'
import { WebAccount, VKAccount } from '../src/vk-account.js'
import { YandexAccount } from '../src/yandex-account.js'
import { save } from '../server/store.js'
import { web } from '../server/web.js'

const profile = n => ({time:n, stars:[], records:{}, battle:{wave:n, gold:300-n}})
const drain = () => new Promise(resolve => setImmediate(resolve))

// No sockets or database. Exercise both real save handlers with a one-row CAS double.
function fixture(t, channel='web') {
  t.mock.timers.enable({apis:['Date','setTimeout'],now:10000})
  const row = {revision:7, profile:profile(1)}
  const writes = [], attempts = []
  let fault, player
  const db = {async query(sql, [who, data, rev]) {
    player ??= who
    assert.equal(who,player)
    if (sql.startsWith('UPDATE guardians.players SET profile=')) {
      assert.match(sql,/WHERE player=\$1 AND revision=\$3/)
      if (rev !== row.revision) return {rows:[]}
      row.profile = structuredClone(data)
      writes.push([++row.revision, data.battle.wave])
    } else if (sql.startsWith('SELECT revision FROM guardians.players')) {
      assert.match(sql,/player=\$1 AND profile=\$2::jsonb AND revision=\$3/)
      if (row.revision !== rev || !isDeepStrictEqual(row.profile,data)) return {rows:[]}
    } else throw Error('unexpected query')
    return {rows:[{revision:row.revision}]}
  }}
  const req = {headers:{host:'127.0.0.1:1',origin:'http://127.0.0.1:1',authorization:'Bearer '+'x'.repeat(32)}}
  const commit = body => channel==='web' ? web(db,req,'/api/web/save',body) : save(db,{player:'fixture'},body)
  const stub = async (url,options) => {
    if (url.endsWith('/options')) return Response.json({})
    if (/\/(session|open)$/.test(url)) return Response.json({...row,token:'fixture',key:'fixture',scope:'fixture',state:{network:channel,owned:[],catalog:{},reserve:0}})
    assert.ok(url.endsWith('/save'))
    const body = JSON.parse(options.body)
    attempts.push([body.revision,body.profile.battle.wave])
    const fail = fault
    fault = null
    if (fail==='offline') throw Error('Disconnected before write')
    try {
      const result = await commit(body)
      if (fail==='lost') throw Error('Reply lost after commit')
      return Response.json(fail==='badAck' ? {revision:body.revision+2} : result)
    } catch(e) {
      if (e.status===409) return new Response(null,{status:409})
      throw e
    }
  }
  for (const [key,value] of Object.entries({fetch:stub,window:{isSecureContext:true},location:{protocol:'https:',hash:''},
    localStorage:{getItem:()=> 'session'},sessionStorage:{getItem:()=>null,removeItem(){}}})) {
    const saved = Object.getOwnPropertyDescriptor(globalThis,key)
    Object.defineProperty(globalThis,key,{configurable:true,writable:true,value})
    t.after(()=>saved ? Object.defineProperty(globalThis,key,saved) : delete globalThis[key])
  }
  async function tab() {
    let a
    if(channel==='web') a = new WebAccount({})
    if(channel==='ok') a = new VKAccount({},'ok:fixture','local',null)
    if(channel==='yandex') {
      a = new YandexAccount({getPlayer:async()=>({signature:'fixture'})},'https://offline.test',stub)
      a.refresh = async()=>{}
    }
    await a.open()
    assert.ok(a.player)
    return a
  }
  return {row,writes,attempts,tab,commit,fail:mode=>{fault=mode},tick:async()=>{t.mock.timers.tick(6501);await drain()}}
}

for (const channel of ['web','ok','yandex']) {
  test(channel+' stale tab stops after one conflict and reloads winner',async t=>{
    const f=fixture(t,channel)
    const a=await f.tab(), b=await f.tab()
    assert.equal(a.storageKey,b.storageKey)
    a.schedule(profile(2),true)
    await drain()
    b.schedule(profile(3),true)
    await drain()
    await f.tick()
    await f.tick()
    assert.deepEqual(f.writes,[[8,2]])
    assert.deepEqual(f.attempts,[[7,2],[7,3]])
    assert.equal(b.conflict,true)
    assert.ok(!b.timer && !b.queued && !b.saving)
    const fresh=await f.tab()
    assert.equal(fresh.storageKey,a.storageKey)
    assert.equal(fresh.revision,8)
    assert.equal(fresh.remote.battle.wave,2)
  })
  test(channel+' lost ACK then newer queued save commits each change once',async t=>{
    const f=fixture(t,channel), a=await f.tab()
    f.fail('lost')
    a.schedule(profile(2),true)
    a.schedule(profile(3))
    a.schedule(profile(4))
    await drain()
    assert.deepEqual(f.writes,[[8,2]])
    assert.ok(a.syncError)
    await f.tick()
    assert.deepEqual(f.writes,[[8,2],[9,4]])
    assert.equal(a.revision,9)
    assert.ok(!a.syncError && !a.conflict && !a.queued && !a.timer)
    const fresh=await f.tab()
    assert.equal(fresh.remote.battle.wave,4)
    assert.equal(fresh.revision,9)
  })
  test(channel+' unexpected success revision is not confirmation',async t=>{
    const f=fixture(t,channel), a=await f.tab()
    f.fail('badAck')
    a.schedule(profile(2),true)
    await drain()
    assert.equal(a.revision,7)
    assert.equal(a.syncError,true)
    await f.tick()
    assert.deepEqual(f.writes,[[8,2]])
    assert.equal(a.revision,8)
    assert.equal(a.syncError,false)
  })
  test(channel+' disconnect before commit and lost reply after commit',async t=>{
    const f=fixture(t,channel), a=await f.tab()
    f.fail('offline')
    a.schedule(profile(2))
    await drain()
    assert.equal(f.writes.length,0)
    f.fail('lost')
    await f.tick()
    await f.tick()
    await f.tick()
    assert.deepEqual(f.writes,[[8,2]])
    assert.equal(a.revision,8)
    assert.ok(!a.syncError && !a.queued && !a.timer && !a.conflict)
  })
}

test('a local conflict cancels a delayed save and a save behind a busy queue',async t=>{
  t.mock.timers.enable({apis:['Date','setTimeout'],now:10000})
  for(const delayed of [true,false]){
    const a=new Account(null,false)
    const sent=[]
    a.player={async setData(data){sent.push(data)}}
    if(delayed)a.nextWrite=11000
    a.schedule(profile(1))
    a.conflict=true
    t.mock.timers.tick(15000)
    await drain()
    assert.deepEqual(sent,[])
    assert.ok(!a.timer && !a.queued)
  }
})

test('a normal duplicate or altered snapshot still conflicts',async t=>{
  const f=fixture(t,'ok')
  const first={revision:7,profile:profile(2)}
  await f.commit(first)
  await assert.rejects(f.commit(first),{status:409})
  await assert.rejects(f.commit({...first,profile:profile(3)}),{status:409})
  assert.deepEqual(f.writes,[[8,2]])
})

test('lost ACK followed by an intervening commit must not authorize the successor',async t=>{
  const f=fixture(t,'web'), a=await f.tab()
  f.fail('lost')
  a.schedule(profile(2),true)
  a.schedule(profile(3))
  await drain()
  const b=await f.tab()
  b.schedule(profile(4),true)
  await drain()
  await f.tick()
  await f.tick()
  assert.equal(a.conflict,true)
  assert.deepEqual(f.writes,[[8,2],[9,4]])
  assert.ok(!a.queued && !a.timer && !a.pendingSave)
  assert.equal((await f.tab()).remote.battle.wave,4)
})

test('only identical data at the immediately following revision can acknowledge the same save ID',async t=>{
  const f=fixture(t,'ok')
  const request={revision:7,profile:{...profile(2),saveId:crypto.randomUUID()}}
  await f.commit(request)
  await assert.rejects(f.commit({...request,profile:{...request.profile,time:22}}),{status:409})
  await assert.rejects(f.commit({...request,profile:{...request.profile,saveId:crypto.randomUUID()}}),{status:409})
  assert.deepEqual(await f.commit(request),{revision:8})
  await f.commit({revision:8,profile:request.profile})
  await assert.rejects(f.commit(request),{status:409})
  assert.deepEqual(f.writes,[[8,2],[9,2]])
})

test('do not dispatch a timer after another tab took ownership of this slot',async t=>{
  const f=fixture(t,'web'), a=await f.tab()
  a.nextWrite=12000
  a.schedule(profile(3))
  a.ownsSlot=()=>false
  await f.tick()
  assert.deepEqual(f.attempts,[])
  assert.equal(a.conflict,true)
})

test('restart recovers a successor only with an exact parent and revision',async()=>{
  const {mergeProfiles}=await import('../src/account.js')
  const remote={...profile(2),saveId:crypto.randomUUID()}
  const local={...profile(4),afterSave:remote.saveId,serverRevision:7}
  assert.equal(mergeProfiles(local,remote,8).battle.wave,4)
  assert.equal(mergeProfiles(local,remote,9).battle.wave,2)
  assert.equal(mergeProfiles({...local,afterSave:'other'},remote,8).battle.wave,2)
  assert.equal(mergeProfiles({...local,unverified:true,baseTime:100},remote,8).battle.wave,2)
  assert.equal(mergeProfiles({...local,battle:null},remote,8).battle,null)
})
