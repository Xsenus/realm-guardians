import assert from 'node:assert/strict'
import test from 'node:test'
import { documentPlayers } from '../src/yandex-document.js'

function environment(replace = true, timeout = 1000) {
  const db = { slot: { level: 3 }, old: [2], wallet: { amount: 100 }, other: 'Сад' }
  const ctl = { id: 't', db, read: 0, write: 0, revision: 0, active: true }
  const guard = { mark: () => ctl.revision, advance: () => ctl.revision++, exclusive: fn => fn() }
  const raw = {
    getUniqueID: () => ctl.id, isAuthorized: () => true,
    getData: async () => {
      ctl.read++
      return ctl.result ? ctl.result() : structuredClone(ctl.db)
    },
    async setData(record, flush) {
      assert.equal(flush, true)
      ctl.write++
      await ctl.delay?.()
      if (!ctl.drop) ctl.db=replace ? structuredClone(record) : {...ctl.db,...structuredClone(record)}
    }
  }
  ctl.factory = () => documentPlayers({getPlayer:async()=>raw},'demo',{guard,timeout,active:()=>ctl.active})
  ctl.open = ctl.factory()
  return ctl
}
for (const replace of [true,false]){
 test('reserve, order, legacy slot and profile survive '+(replace?'document replacement':'SDK merge'),async()=>{
   const c=environment(replace),p=await c.open()
   assert.deepEqual(await p.getData(['slot','absent']),{slot:{level:3}})
   const patch={slot:{level:4}}
   const op=p.setData(patch,true)
   patch.slot.level=8
   await Promise.all([op,p.setData({wallet:{amount:200},order:{id:'a'}},true),p.setData({order:null},true)])
   assert.deepEqual(c.db,{slot:{level:4},old:[2],wallet:{amount:200},order:null,other:'Сад'})
   const next=await c.open()
   assert.deepEqual(await next.getData(['wallet']),{wallet:{amount:200}})
   assert.equal(c.write,3)
 })
}
test('a stale browser client cannot undo a withdrawal even when the SDK has cached the old record',async()=>{
 const c=environment(),a=await c.open(),b=await c.factory()()
 await b.getData()
 await a.setData({wallet:{amount:0},slot:{level:5}},true)
 await assert.rejects(b.setData({slot:{level:6}},true))
 assert.equal(c.write,1)
 assert.equal(c.db.wallet.amount,0)
})
test('a second device has changed the wallet without a local revision',async()=>{
 const c=environment(),a=await c.open()
 await a.getData(['slot'])
 c.db.wallet.amount=57
 await assert.rejects(a.setData({slot:{level:5}},true))
 assert.equal(c.write,0)
 assert.equal(c.db.wallet.amount,57)
})
test('no write after incomplete, malformed or missing data',async()=>{
 for (const v of [undefined,null,[],{}, {slot:{level:3}}]){
  const c=environment(),a=await c.open()
  await a.getData(['slot'])
  c.result=()=>v
  await assert.rejects(a.setData({wallet:{}},true))
  assert.equal(c.write,0)
 }
})
test('new session, changed ID and deactivated account cannot use old writer',async()=>{
 for(const scenario of [0,1,2]){
  const c=environment(),a=await c.open()
  if(scenario===0)await c.open()
  if(scenario===1)c.id='another'
  if(scenario===2)c.active=false
  await assert.rejects(a.setData({order:null},true))
  assert.equal(c.write,0)
 }
})
test('timed out native write cannot race a retry',async()=>{
 const c=environment(true,45),p=await c.open()
 let release
 c.delay=()=>new Promise(resolve=>{release=resolve})
 await assert.rejects(p.setData({order:null},true),/timed out/)
 release()
 await assert.rejects(p.setData({order:null},true))
 assert.equal(c.write,1)
})
test('read back before reporting success and suspend writes after ambiguity',async()=>{
 const c=environment(),a=await c.open()
 c.drop=true
 await assert.rejects(a.setData({wallet:{amount:300}},true),/Unconfirmed/)
 await assert.rejects(a.setData({order:null},true))
 assert.equal(c.write,1)
})
test('request budget covers both reads and keeps room to confirm the write',async()=>{
 const c=environment(),a=await c.open()
 for(let i=0;i<99;i++)await a.getData(['slot'])
 await assert.rejects(a.setData({order:null},true),/request limit/)
 assert.equal(c.read,99)
 assert.equal(c.write,0)
})
test('combined UTF8 document is limited before writing',async()=>{
 const c=environment(),a=await c.open()
 await assert.rejects(a.setData({title:'а'.repeat(99990)},true),/too large/)
 assert.equal(c.write,0)
})


test('a player opening during a pending write must not return an old cached wallet', async () => {
  for (const replace of [true,false]) {
    let chain=Promise.resolve(), version=0, db={wallet:{amount:100}}
    const guard={mark:()=>version,advance:()=>version++,exclusive(fn) {
      const op=chain.then(fn)
      chain=op.catch(()=>{})
      return op
    }}
    const started=Promise.withResolvers(),release=Promise.withResolvers()
    function session(delay) {
      return documentPlayers({getPlayer:async()=>{
        let cache=structuredClone(db)
        return {
          getUniqueID:()=> 'same-person',
          getData:async()=>structuredClone(cache),
          setData:async data=>{
            if(delay){started.resolve();await release.promise}
            cache=structuredClone(data)
            db=replace?structuredClone(data):{...db,...data}
          }
        }
      }},'game',{guard})()
    }
    const first=await session(true)
    const operation=first.setData({wallet:{amount:200}},true)
    await started.promise
    const other=session(false)
    await new Promise(r=>setTimeout(r,5))
    release.resolve()
    await operation
    const second=await other
    await second.setData({story:1},true)
    assert.equal(db.wallet.amount,200)
  }
})
test('a blocked storage API or quota cannot break the only cloud save',async ()=>{
  for (const stage of ['getItem','setItem']) {
    const blocked=()=>{throw Error(stage)}
    const storage={getItem:()=>null,setItem:()=>{},[stage]:blocked}
    const original=Object.getOwnPropertyDescriptor(globalThis,'localStorage')
    Object.defineProperty(globalThis,'localStorage',{configurable:true,value:storage})
    try {
      let data={legacy:1}
      const open=documentPlayers({getPlayer:async()=>({
        getUniqueID:()=> 'player',getData:async()=>data,setData:async(next)=>{data=next}
      })},'game')
      const p=await open()
      await p.setData({story:4},true)
      assert.deepEqual(data,{legacy:1,story:4})
    } finally {
      if(original)Object.defineProperty(globalThis,'localStorage',original)
      else delete globalThis.localStorage
    }
  }
})
test('only a real confirmation occupies its slot in the rolling window',async t=>{
  let now=0
  t.mock.method(performance,'now',()=>now)
  const c=environment(),p=await c.open()
  c.delay=()=>{now=500}
  await p.setData({order:null},true)
  now=300001
  for(let i=0;i<99;i++)await p.getData(['story'])
  await assert.rejects(p.getData(['story']),/request limit/)
  assert.equal(c.read,101)
})

test('guardians account handles replacement on settlement and on a later profile write', async ()=>{
  const {Account} = await import('../src/account.js')
  const c=environment()
  c.db={guardiansProgress:{time:1},legacy:{bonus:4}}
  const getPlayer=documentPlayers({getPlayer:async()=>({
    getUniqueID:()=> 'keeper',
    getData:async()=>structuredClone(c.db),
    setData:async data=>{c.db=structuredClone(data)}
  })},'guardians',{progressKey:'guardiansProgress',guard:{mark:()=>0,advance:()=>{},exclusive:task=>task()}})
  const row={productID:'reserve_100',purchaseToken:'local-qa-16'}
  let seen=0
  const payments={
    getCatalog:async()=>[],
    getPurchases:async()=>[row],
    consumePurchase:async()=>{
      assert.equal(c.db.guardiansWallet.gold,100)
      assert.equal(c.db.guardiansWallet.receipts.length,1)
      seen++
    }
  }
  const account=new Account({getPlayer,getPayments:async()=>payments},true)
  await account.open()
  assert.equal(seen,1)
  await account.enqueue(()=>account.write({guardiansProgress:{time:2}}))
  await account.refresh()
  assert.equal(account.reserve,100)
  assert.equal(c.db.guardiansWallet.receipts.length,1)
  assert.deepEqual(c.db.legacy,{bonus:4})
  assert.equal(c.db.guardiansProgress.time,2)
})

test('no shared storage allows a single page to write until it closes',async()=>{
 const previous = ['window','navigator','localStorage'].map(name=>[name,Object.getOwnPropertyDescriptor(globalThis,name)])
 try {
  for(const reason of ['getItem','setItem']){
    const page = new EventTarget()
    let held=false, value={slot:1,wallet:{amount:100}}
    const storage={getItem:()=> 'prior',setItem:()=>{},removeItem:()=>{},[reason]:()=>{throw Error(reason)}}
    const locks={request:async (name,options,run)=>{
      if(!run)return options()
      assert.equal(options.mode,'exclusive')
      if(held)return run(null)
      held=true
      try{return await run({name})}finally{held=false}
    }}
    for(const [key,item]of Object.entries({window:page,localStorage:storage,navigator:{locks}})){
      Object.defineProperty(globalThis,key,{value:item,configurable:true})
    }
    const open=()=>documentPlayers({getPlayer:async()=>{
      let snapshot=structuredClone(value)
      return {getData:async()=>snapshot,getUniqueID:()=> 't',setData:async data=>{snapshot=data;value=data}}
    }},'game')()
    const a=await open(),b=await open()
    await b.getData()
    await a.setData({wallet:{amount:200}},true)
    await assert.rejects(b.setData({slot:2},true))
    page.dispatchEvent(new Event('pagehide'))
    await a.setData({slot:3},true)
    page.dispatchEvent(new Event('pageshow'))
    await a.setData({slot:4},true)
    await assert.rejects(b.setData({slot:2},true))
    // Destruction of the first browsing context releases its Web Lock.
    held=false
    await assert.rejects(b.setData({slot:3},true))
    const c=await open()
    await c.setData({slot:5},true)
    assert.deepEqual(value,{slot:5,wallet:{amount:200}})

  }
 } finally{
  for(const [key,descriptor]of previous) {
   if(descriptor)Object.defineProperty(globalThis,key,descriptor)
   else delete globalThis[key]
  }
 }
})

test('clearing storage must not revive the first snapshot in another tab', async () => {
  const names = ['window', 'navigator', 'localStorage']
  const backup = names.map(name => Object.getOwnPropertyDescriptor(globalThis, name))
  try {
    for (const replace of [true, false]) {
      const cells = new Map()
      const storage = {
        getItem: key => cells.get(key) ?? null, setItem: (key, value) => cells.set(key, value),
        removeItem: key => cells.delete(key),
      }
      const locks = { request: async (key, options, run) => {
        if (!run) return options()
        assert.equal(options.mode, 'shared')
        return run({ name: key })
      } }
      for (const [name, value] of Object.entries({window:new EventTarget(),navigator:{locks},localStorage:storage}))
        Object.defineProperty(globalThis, name, {configurable:true, value})
      let server = {wallet:100, story:3}
      const sdk = { async getPlayer() {
        let data = structuredClone(server)
        return {
          getUniqueID:()=>'user',
          getData:async()=>structuredClone(data),
          setData:async next=>{
            server = replace ? structuredClone(next) : {...server, ...next}
            data = structuredClone(server)
          },
        }
      } }
      const a = await documentPlayers(sdk,'demo')()
      const b = await documentPlayers(sdk,'demo')()
      await Promise.all([a.getData(),b.getData()])
      await a.setData({wallet:200},true)
      cells.clear()
      await assert.rejects(b.setData({story:4},true),/Cloud profile changed/)
      assert.deepEqual(server,{wallet:200, story:3})
      const c = await documentPlayers(sdk,'demo')()
      await c.setData({story:5},true)
      assert.deepEqual(server,{wallet:200, story:5})
    }
  } finally {
    names.forEach((name,i)=>backup[i]?Object.defineProperty(globalThis,name,backup[i]):Reflect.deleteProperty(globalThis,name))
  }
})

test('a storage marker without Web Locks cannot serialize document updates', async () => {
  const names = ['window', 'navigator', 'localStorage']
  const backup = names.map(name => Object.getOwnPropertyDescriptor(globalThis, name))
  const cells = new Map()
  const storage = {
    getItem: k => cells.get(k) ?? null, setItem: (k, v) => cells.set(k, v), removeItem: k => cells.delete(k),
  }
  try {
    for (const [name, value] of Object.entries({window:new EventTarget(),navigator:{},localStorage:storage}))
      Object.defineProperty(globalThis, name, {configurable:true, value})
    let writes = 0
    const sdk = { getPlayer: async () => ({
      getUniqueID: () => 'test', getData: async () => ({battle:2, wallet:100}), setData: async () => { writes++ },
    }) }
    const open = () => documentPlayers(sdk, 'game')()
    const a = await open(), b = await open()
    assert.equal(a.writable, false)
    assert.equal(b.writable, false)
    assert.equal((await a.getData()).battle, 2)
    assert.equal((await b.getData()).wallet, 100)
    await assert.rejects(a.setData({wallet:200}, true))
    await assert.rejects(b.setData({battle:3}, true))
    assert.equal(writes, 0)
  } finally {
    names.forEach((name, i) => {
      if (backup[i]) Object.defineProperty(globalThis, name, backup[i])
      else delete globalThis[name]
    })
  }
})
