import test from 'node:test'
import assert from 'node:assert/strict'
import { Game } from '../src/game.js'
import { ranks, cadence, pace, sight, towerRate, windup } from '../src/rivals.js'
import { legendBonus, finaleFrames } from '../src/legends.js'
import { newRivalPractice, rivalLesson } from '../src/tutorial.js'
import { recordResult, mergeRecords, lordRecord, tierUnlocked } from '../src/progress.js'
import { restore, snapshot } from '../src/save.js'

const families = ranks.slice(4,8)
const tick = (g,n = 1) => {
  for (let i=0;i<n;i++) g.update(1/60)
}

test('each myth has a distinct target/finisher pair and enough time to finish before the next warning',()=>{
  assert.equal(families.length,4)
  for(const list of families){
    assert.equal(new Set(list.map(r=>r.opening+'/'+r.finale)).size,80)
    for(const {tier,map,duration} of list){
      const index = map-1
      assert.equal(duration,60+finaleFrames)
      assert.ok(cadence(index,tier)>duration+windup)
      assert.ok(cadence(index,tier)<cadence(index,tier-1))
      assert.ok(cadence(index,tier)<cadence(index-1,tier))
      assert.ok(legendBonus(map,tier)>legendBonus(map,tier-1))
      assert.ok(legendBonus(map,tier)>legendBonus(map-1,tier))
    }
  }
})

test('all 320 myth lessons demonstrate both parts, restore towers and wait for the counterattack',()=>{
  for(const r of families.flat()){
    const events=[]
    const g=newRivalPractice(key=>events.push(key),r)
    g.start()
    let opening=0, finale=false, actions=0
    for(let n=0;n<3000 && g.phase==='wave';n++){
      const step = rivalLesson(g,{})
      const d = g.duel
      if(d?.active>finaleFrames){
        assert.equal(step.text,r.start)
        const targets=g.towers.filter(t=>d.targets.includes(t.id))
        assert.ok(targets.length,r.id)
        for(const t of g.towers){
          const hit=targets.includes(t)
          const rates=[.2,.5,1,opening%30<20?0:1]
          const ranges=[1,.5,.6-.5*opening/59,1]
          assert.equal(towerRate(g,t), hit ? rates[r.tier-4] : 1,r.id)
          assert.ok(Math.abs(sight(g,t)-(hit ? ranges[r.tier-4] : 1)) < 1e-8,r.id)
        }
        opening++
      } else if (d?.active) {
        assert.equal(step.text,r.end)
        assert.ok(g.towers.every(t=>towerRate(g,t)===1 && sight(g,t)===1))
        const rule=r.power.rule
        finale ||= g.enemies.some(e=>pace(g,e)>1 || rule.armour?.(d,e,g)<1 ||
          (d.active%50===25 && rule.mend?.(d,e)>0))
      }
      if(step.target==='#ward'){
        assert.equal(d.casts,2)
        assert.ok(g.ward())
        actions++
      } else if(step.target==='#spell'){
        assert.ok(g.spell(...rivalLesson(g,{chosen:'meteor'}).aim))
        actions++
      }
      tick(g)
    }
    assert.equal(opening,60,r.id)
    assert.ok(finale,r.id)
    assert.equal(events.filter(x=>x==='legendFinale').length,1,r.id)
    assert.equal(actions,2,r.id)
    assert.equal(g.phase,'won',r.id)
    assert.equal(g.lives,20,r.id)
    assert.equal(recordResult({},[],g),false)
  }
})

test('a live myth fight survives a reload during the transition and the next cast',()=>{
  for(const r of families.flat()){
    const g=new Game(r.map-1,undefined,false,r.tier)
    g.towers=[]
    g.wave=g.level.waves-1
    g.start()
    for(let n=0;n<1800&&!g.duel?.warning;n++)tick(g)
    tick(g,windup+59)
    assert.equal(g.duel.active,finaleFrames+1)
    const saved=JSON.parse(JSON.stringify(snapshot(g)))
    const copy=restore(saved)
    assert.equal(copy?.rival,r)
    const remaining=g.duel.next-g.duel.age
    tick(g,remaining)
    tick(copy,remaining)
    assert.equal(copy.duel.warning,windup,r.id)
    assert.equal(copy.duel.active,0)
    assert.deepEqual(snapshot(copy),snapshot(g),r.id)
  }
})

test('counterplay changes damage, pulses and healing without affecting meteors',()=>{
  const rig=(f,n)=>{
    const rival=families[f].find(r=>r.finale===n)
    const g=newRivalPractice(undefined,rival)
    g.start()
    for(let i=0;i<500 && g.duel?.active!==finaleFrames;i++)tick(g)
    const d=g.duel
    return {g,d,b:d.enemy,escort:g.enemies.find(e=>e!==d.enemy)}
  }
  const damage=(g,e,k)=>{
    const hp=e.hp
    g.hurt(e,10)
    assert.ok(Math.abs(e.hp-(hp-10*k))<1e-7)
    const left=e.hp
    g.hurt(e,10,true)
    assert.equal(e.hp,left-10)
  }
  const web=rig(0,0)
  damage(web.g,web.b,.15)
  web.b.poison=1
  damage(web.g,web.b,1)
  const shell=rig(1,7)
  damage(shell.g,shell.escort,.1)
  shell.escort.slow=1
  damage(shell.g,shell.escort,1)
  const ember=rig(2,3)
  const hp=ember.b.hp
  ember.d.active=125
  ember.g.rival.power.tick(ember.g,ember.d)
  assert.equal(ember.b.hp,hp+ember.b.max*.12)
  const flux=rig(3,0)
  damage(flux.g,flux.b,0)
  damage(flux.g,flux.escort,1)
  flux.d.active-=30
  damage(flux.g,flux.b,1)
  damage(flux.g,flux.escort,0)
})

test('all sixteen records and fifteen crowns survive a merge, incomplete chains stay locked',()=>{
  const records = {}
  for(const list of ranks) {
    const r=list.find(r=>r.map===100)
    assert.ok(tierUnlocked(records[99],r.tier))
    const result={level:{index:99},rival:r,phase:'won',lives:20,frames:1800,duelTime:460+r.tier,
      kills:21,builds:8,casts:2,specialties:3,perfectWard:true,trophy:true}
    recordResult(records,[],result)
    recordResult(records,[],result)
  }
  const copy=mergeRecords({99:{sigil:1,lordWins:6}},records)
  for(const list of ranks){
    const r=list.find(r=>r.map===100)
    const row=lordRecord(copy,r)
    assert.equal(row.wins,r.tier?1:6)
    assert.equal(row.best,460+r.tier)
    if(r.tier) assert.ok(row.crown)
  }
  const partial={sigil:1,phoenixWins:1,mageWins:100,mageCrown:1}
  assert.ok(!tierUnlocked(partial,7))
  assert.equal(mergeRecords(copy,{99:partial})[99].mageWins,1)
  assert.ok(!tierUnlocked(copy[99],16))
})
