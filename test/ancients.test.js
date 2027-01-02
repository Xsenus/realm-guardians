import test from 'node:test'
import assert from 'node:assert/strict'
import { Game } from '../src/game.js'
import { ranks, cadence, pace, rivalAt, sight, towerRate, windup } from '../src/rivals.js'
import { legendBonus, finaleFrames } from '../src/legends.js'
import { newRivalPractice, rivalLesson } from '../src/tutorial.js'
import { recordResult, mergeRecords, lordRecord, tierUnlocked } from '../src/progress.js'
import { snapshot, restore } from '../src/save.js'

const trials = ranks.slice(2,4).flat()
const tick = (g,n=1) => { for (let i=0;i<n;i++) g.update(1/60) }
function duel(r) {
  const g = new Game(r.map-1, undefined, false, r.tier)
  g.towers = []
  g.wave = g.level.waves - 1
  g.start()
  for(let n=0;n<1800 && !g.duel?.warning;n++) tick(g)
  assert.equal(g.duel.warning,windup)
  return g
}
test('each family has 80 distinct formations and shorter intervals on every later map', () => {
  for (const tier of [2,3]) {
    const list = ranks[tier]
    assert.equal(new Set(list.map(r=>r.opening + '/' + r.finale)).size,80)
    for (const r of list) {
      const i = r.map-1
      assert.equal(rivalAt(i,tier),r)
      assert.ok(legendBonus(r.map,tier) > legendBonus(r.map,tier-1))
      assert.ok(legendBonus(r.map,tier) > legendBonus(i,tier))
      assert.ok(cadence(i,tier) < cadence(i,tier-1))
      assert.ok(cadence(i,tier) < cadence(i-1,tier))
      assert.ok(cadence(i,tier) > windup + r.duration)
    }
  }
})

test('all 160 new lessons demonstrate both effects, then wait for a ward and a meteor', () => {
  for(const r of trials) {
    const events=[]
    const g=newRivalPractice(key=>events.push(key),r)
    g.start()
    let opening=0, finale=false, actions=0
    for(let n=0;n<3000 && g.phase==='wave';n++) {
      const step=rivalLesson(g,{})
      const d=g.duel
      if (d?.active>finaleFrames) {
        assert.equal(step.text,r.start)
        const targets=g.towers.filter(t=>d.targets.includes(t.id))
        assert.ok(targets.length)
        for(const t of targets) {
          assert.equal(towerRate(g,t),r.tier===2 ? 0 : 1)
          assert.equal(sight(g,t),r.tier===3 ? .2 : 1)
        }
        opening++
      } else if (d?.active) {
        assert.equal(step.text,r.end)
        assert.ok(g.towers.every(t=>towerRate(g,t)===1 && sight(g,t)===1))
        const rule=r.power.rule
        finale ||= g.enemies.some(e=>pace(g,e)>1 || rule.armour?.(d,e,g)<1 || rule.mend?.(d,e)>0)
      }
      if(step.target==='#ward') {
        assert.equal(d.casts,2)
        assert.ok(g.ward())
        actions++
      } else if(step.target==='#spell') {
        assert.ok(g.spell(...rivalLesson(g,{chosen:'meteor'}).aim))
        actions++
      }
      tick(g)
    }
    assert.equal(opening,90,r.id)
    assert.ok(finale,r.id)
    assert.equal(events.filter(x=>x==='legendFinale').length,1,r.id)
    assert.equal(actions,2,r.id)
    assert.equal(g.phase,'won',r.id)
    assert.equal(g.lives,20,r.id)
    assert.equal(recordResult({},[],g),false)
  }
})

test('all titan and dragon finishers apply to the correct troops and allow meteor damage', () => {
  for (const r of trials) {
    const g=duel(r)
    tick(g,windup+90)
    const d=g.duel, b=d.enemy
    const front=g.enemies.find(e=>e!==b)
    assert.ok(front,r.id)
    front.d=b.d+1
    assert.equal(d.active,150)
    const armour=(e,k)=>{
      const hp=e.hp
      g.hurt(e,4)
      assert.ok(Math.abs(e.hp - (hp-4*k))<1e-7,r.id)
    }
    // Remove campaign armour to measure just the native skill.
    g.traits.delete('armor')
    g.event = null
    if (r.tier===2) switch(r.finale) {
      case 0: armour(front,.25);break
      case 1: b.slow=0;armour(b,.1);b.slow=1;armour(b,1);break
      case 2: assert.equal(pace(g,front),1.9);break
      case 3: b.hp=b.max/4;d.active=125;r.power.tick(g,d);assert.ok(b.hp>b.max/4);break
      case 4: armour(b,.2);break
      case 5: assert.equal(pace(g,b),2.8);break
      case 6: d.active=75;armour(b,.55);break
      case 7: d.active=75;assert.equal(pace(g,b),1.5);break
    }
    else switch(r.finale) {
      case 0: assert.equal(pace(g,b),3);b.hp=b.max/2;assert.equal(pace(g,b),1);break
      case 1: b.poison=1;b.hp=b.max/2;d.active=125;r.power.tick(g,d);assert.equal(b.poison,0);assert.ok(b.hp>b.max/2);break
      case 2: assert.equal(pace(g,front),2);break
      case 3: b.hp=b.max/2;armour(b,.15);break
      case 4: front.d=b.d-1;armour(front,.1);break
      case 5: assert.equal(pace(g,b),1.6);break
      case 6: front.hp=front.max/2;d.active=125;r.power.tick(g,d);assert.ok(front.hp>front.max/2);break
      case 7: armour(b,0);d.active-=20;armour(b,1);break
    }
    const hp=b.hp
    g.hurt(b,10,true)
    assert.equal(b.hp,hp-10)
  }
})

test('all trials survive a reload during the phase change and a missed block', () => {
  for(const r of trials) {
    const g=duel(r)
    tick(g,windup+89)
    const copy=restore(JSON.parse(JSON.stringify(snapshot(g))))
    assert.equal(copy.rival,r)
    tick(g,37)
    tick(copy,37)
    assert.deepEqual(snapshot(g),snapshot(copy))
    g.hurt(g.duel.enemy,1e8,true)
    tick(g)
    const saved=snapshot(g)
    assert.ok(saved.trophy && !saved.perfectWard)
    assert.deepEqual(snapshot(restore(saved)),saved)
  }
  for(const tier of [1,128,'3',true]) assert.equal(restore({...snapshot(new Game(1)),tier}),null)
  assert.equal(restore({...snapshot(new Game(1)),tier:2,legend:true}),null)
  assert.equal(restore({...snapshot(new Game(0)),tier:3}),null)
})

test('records unlock each next family while retaining old victories, best times and crowns', () => {
  const records = mergeRecords({1:{sigil:1, lordWins:5, lordBest:640}})
  for(const tier of [1,2,3]) {
    assert.ok(tierUnlocked(records[1],tier))
    if (tier<3) assert.ok(!tierUnlocked(records[1],tier+1))
    const g=duel(rivalAt(1,tier))
    g.ward()
    tick(g,4)
    g.hurt(g.duel.enemy,1e8,true)
    tick(g)
    const copy=restore(snapshot(g))
    assert.ok(copy.perfectWard)
    copy.phase='won'
    recordResult(records,[],copy)
    recordResult(records,[],copy)
  }
  const combined=mergeRecords({1:{sigil:1,lordWins:1}},records)
  for(const tier of [1,2,3]) {
    const result=lordRecord(combined,rivalAt(1,tier))
    assert.equal(result.wins,1)
    assert.ok(result.crown && result.best>0)
  }
  assert.equal(combined[1].lordWins,5)
  assert.equal(combined[1].lordBest,640)
  assert.equal(mergeRecords({1:{sigil:1,dragonWins:1}})[1].dragonWins,undefined)
})
