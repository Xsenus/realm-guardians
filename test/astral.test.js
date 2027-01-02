import test from 'node:test'
import assert from 'node:assert/strict'
import { astralRanks, stasisReady, stasisStart, stasisFrames } from '../src/astral.js'
import { counterReady, counterFrames } from '../src/elements.js'
import { allRivals, cadence, pace, sight, towerRate, windup } from '../src/rivals.js'
import { legendBonus } from '../src/legends.js'
import { newRivalPractice, rivalLesson } from '../src/tutorial.js'
import { Game } from '../src/game.js'
import { restore, snapshot } from '../src/save.js'

test('each astral order covers 80 combinations at strictly escalating difficulty',()=>{
  assert.equal(astralRanks.length,64)
  for(const field of ['id','name','skill'])assert.equal(new Set(allRivals.map(r=>r[field])).size,10240,field)
  for(const list of astralRanks){
    assert.equal(new Set(list.map(r=>r.opening+'/'+r.finale)).size,80)
    for(const {tier,map,duration,finish} of list){
      assert.equal(duration-finish,36)
      assert.ok(cadence(map-1,tier)>duration+windup)
      assert.ok(cadence(map-1,tier)<cadence(map-1,tier-1))
      assert.ok(cadence(map-1,tier)<cadence(map-2,tier))
      assert.ok(legendBonus(map,tier)>legendBonus(map,tier-1))
      assert.ok(legendBonus(map,tier)>legendBonus(map-1,tier))
    }
  }
})

test('the two ward windows survive a reload, never kill or pay twice and remain optional',()=>{
  for(const list of astralRanks){
    const r=list[0], g=new Game(r.map-1,undefined,false,r.tier)
    g.wave=g.level.waves-1
    g.towers=[]
    g.start()
    for(let i=0;i<2400 && !g.duel?.warning;i++)g.update(1/60)
    for(const warning of [stasisStart+1,stasisStart,stasisStart-stasisFrames+1,stasisStart-stasisFrames,r.counter+1,r.counter,r.counter-counterFrames+1,r.counter-counterFrames]){
      while(g.duel.warning>warning)g.update(1/60)
      const copy=restore(JSON.parse(JSON.stringify(snapshot(g))))
      const d=copy.duel, gold=copy.gold, hp=d.enemy.hp
      const ready=warning===r.counter || warning===r.counter-counterFrames+1
      const early=warning===stasisStart || warning===stasisStart-stasisFrames+1
      assert.equal(stasisReady(r,d),early)
      assert.equal(counterReady(r,d),ready)
      assert.ok(copy.ward())
      assert.equal(d.enemy.hp,ready?hp-d.enemy.max*.04:hp)
      assert.equal(d.enemy.deep>0,early)
      assert.ok(!copy.ward())
      assert.equal(copy.gold,gold+25)
      if(ready){
        const low=restore(snapshot(g))
        low.duel.enemy.hp=1
        assert.ok(low.ward())
        assert.equal(low.duel.enemy.hp,1)
      }
    }
  }
})

test('every astral practice demonstrates both phases and teaches stasis, reflection and seal break',()=>{
  for(const r of astralRanks.flat()) for(const mode of ['counter','seal','stasis']){
    const seal=mode==='seal', early=mode==='stasis'
    const g=newRivalPractice(undefined,r,seal,early)
    assert.equal(rivalLesson(g,{}).target,'#launch')
    g.start()
    let opening=false, finish=false
    for(let n=0;n<3000 && g.phase==='wave';n++){
      const d=g.duel
      if(d?.active>r.finish){
        for(const t of g.towers)if(towerRate(g,t)<1 || sight(g,t)<1){
          assert.ok(towerRate(g,t)>=0 && sight(g,t)>=0,r.id)
          assert.ok(d.targets.includes(t.id))
          opening=true
        }
      }else if(d?.active){
        const rule=r.power.rule
        finish ||= g.enemies.some(e=>pace(g,e)>1 || rule.armour?.(d,e,g)<1 ||
          (d.active%24===12 && rule.mend?.(d,e)>0))
      }
      const step=rivalLesson(g,{})
      if(step.target==='#ward'){
        assert.equal(d.warning,early?stasisStart:r.counter)
        assert.ok(g.ward())
      }else if(step.target==='#spell'){
        if(seal)assert.equal(d.active,r.finish)
        assert.ok(g.spell(...rivalLesson(g,{chosen:'meteor'}).aim))
      }
      g.update(1/60)
    }
    assert.ok(opening && (seal || finish),r.id)
    assert.deepEqual([g.phase,g.lives,g.casts,!!g.drill.countered,!!g.drill.broken,!!g.drill.chilled],['won',20,1,!seal&&!early,seal,early],r.id)
  }
})
test('every creature has a distinct range and reload pattern with a clean phase transition',()=>{
  const patterns=new Set()
  for(const [r] of astralRanks){
    const enemy={x:1,z:1}
    const towers=[{id:1,x:1,z:1,lvl:3,delay:.4},{id:2,x:6,z:4,lvl:1,delay:1.55}]
    const duel={enemy,targets:[1,2]}, game={rival:r,duel}
    const pattern=[]
    for(let n=r.duration;n>=1;n--){
      duel.active=n
      for(const tower of towers)for(const value of [towerRate(game,tower),sight(game,tower)]){
        assert.ok(value>=.04 && value<=1,r.id)
        if(n<=r.finish)assert.equal(value,1)
        else pattern.push(value.toFixed(3))
      }
    }
    patterns.add(pattern.join())
  }
  assert.equal(patterns.size,64)
})
