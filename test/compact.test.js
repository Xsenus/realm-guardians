import test from 'node:test'
import assert from 'node:assert/strict'
import { allRivals } from '../src/rivals.js'
import { compactRecords, mergeRecords, recordResult, tierUnlocked, lordRanking } from '../src/progress.js'
import { Account, mergeProfiles } from '../src/account.js'
import { snapshot } from '../src/save.js'
import { Game } from '../src/game.js'

function campaign() {
  const records={}, stars=[]
  for(const rival of allRivals){
    recordResult(records,stars,{level:{index:rival.map-1},phase:'won',rival,lives:20,frames:11600,
      trophy:true,perfectWard:true,duelTime:670+rival.index,wave:12,kills:197,casts:5,builds:8,specialties:7})
  }
  return {stars,records:mergeRecords(records)}
}
test('a complete campaign plus an active battle round-trips through the cloud quota',async()=>{
  const {stars,records}=campaign()
  const a=new Account({},false)
  let saved
  a.player={setData:data=>{ saved=JSON.parse(JSON.stringify(data)) }}
  const g=new Game(99,undefined,false,63)
  g.start()
  for(let i=0;i<180;i++)g.update(1/60)
  const profile={stars,records:compactRecords(records),battle:snapshot(g),time:123456}
  await a.write({guardiansProgress:profile})
  assert.ok(Buffer.byteLength(JSON.stringify(saved))<79000)
  const loaded=mergeProfiles({},saved.guardiansProgress)
  assert.deepEqual(loaded.records,records)
  assert.equal(lordRanking(loaded.records,allRivals).filter(entry=>entry.crown).length,10160)
  assert.ok(tierUnlocked(loaded.records[99],63))
  const old={99:{sigil:1,lordWins:6,legendWins:2,legendBest:60}}
  const combined=mergeRecords(old,profile.records)
  assert.equal(combined[99].legendBest,60)
  assert.equal(combined[99].legendWins,2)
  assert.equal(combined[99].voltbellWins,1)
})
test('compaction preserves missing times, large counts and invalidates only replaced rows',()=>{
  const {records}=campaign(), cache=new WeakMap()
  delete records[99].legendBest
  delete records[99].crown
  records[99].voltbellWins=999999999
  records[99].voltbellBest=999999999
  const packed=compactRecords(records,cache)
  assert.deepEqual(mergeRecords(packed),records)
  records[99]={...records[99],voltbellBest:9}
  const next=compactRecords(records,cache)
  assert.equal(next[1],packed[1])
  assert.notEqual(next[99],packed[99])
  assert.deepEqual(mergeRecords(next),records)
  for(const data of ['#','AA','DA_','DA'.repeat(64),'_'.repeat(9999)]){
    const restored=mergeRecords({99:{sigil:1,duels1:data}})
    assert.equal(restored[99].lordWins,1)
    assert.equal(restored[99].legendWins,undefined)
  }
})
test('a local seal opens two independent paths and corruption is isolated to one path',()=>{
  const base={sigil:1,lordWins:1}
  assert.ok(tierUnlocked(base,64))
  assert.ok(!tierUnlocked(base,65))
  const records=mergeRecords({99:{...base,cometscobraWins:1,cometscobraBest:455}})
  const packed=compactRecords(records)
  assert.ok(packed[99].sky1)
  assert.deepEqual(mergeRecords(packed),records)
  assert.ok(tierUnlocked(records[99],65))
  assert.ok(!tierUnlocked(records[99],2))
  const broken=mergeRecords({99:{...packed[99],sky1:'?',legendWins:2}})
  assert.equal(broken[99].legendWins,2)
  assert.ok(!tierUnlocked(broken[99],65))
  assert.ok(tierUnlocked(broken[99],2))
})
