import test from 'node:test'
import assert from 'node:assert/strict'
import { elementRanks, counterReady, counterFrames } from '../src/elements.js'
import { allRivals, cadence, pace, sight, towerRate, windup } from '../src/rivals.js'
import { legendBonus } from '../src/legends.js'
import { newRivalPractice, rivalLesson } from '../src/tutorial.js'
import { Game } from '../src/game.js'
import { restore, snapshot } from '../src/save.js'
import { enemy, portraitCamera } from '../src/enemies.js'

test('each elemental order covers 80 combinations at strictly escalating difficulty',()=>{
  assert.equal(elementRanks.length,32)
  for(const field of ['id','name','skill'])assert.equal(new Set(allRivals.map(r=>r[field])).size,10240,field)
  for(const list of elementRanks){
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

test('the golden interval survives a reload, never kills or pays twice and is optional',()=>{
  for(const list of elementRanks){
    const r=list[0], g=new Game(r.map-1,undefined,false,r.tier)
    g.wave=g.level.waves-1
    g.towers=[]
    g.start()
    for(let i=0;i<2400 && !g.duel?.warning;i++)g.update(1/60)
    for(const warning of [r.counter+1,r.counter,r.counter-counterFrames+1,r.counter-counterFrames]){
      while(g.duel.warning>warning)g.update(1/60)
      const copy=restore(JSON.parse(JSON.stringify(snapshot(g))))
      const d=copy.duel, gold=copy.gold, hp=d.enemy.hp
      const ready=warning===r.counter || warning===r.counter-counterFrames+1
      assert.equal(counterReady(r,d),ready)
      assert.ok(copy.ward())
      assert.equal(d.enemy.hp,ready?hp-d.enemy.max*.02:hp)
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

test('every elemental practice demonstrates both phases and teaches counter or seal break',()=>{
  for(const r of elementRanks.flat()) for(const seal of [false,true]){
    const g=newRivalPractice(undefined,r,seal)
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
        finish ||= g.enemies.some(e=>pace(g,e)>1 || rule.armour?.(d,e)<1 ||
          (d.active%54===27 && rule.mend?.(d,e)>0))
      }
      const step=rivalLesson(g,{})
      if(step.target==='#ward'){
        assert.equal(d.warning,r.counter)
        assert.ok(g.ward())
      }else if(step.target==='#spell'){
        if(seal)assert.equal(d.active,r.finish)
        assert.ok(g.spell(...rivalLesson(g,{chosen:'meteor'}).aim))
      }
      g.update(1/60)
    }
    assert.ok(opening && (seal || finish),r.id)
    assert.deepEqual([g.phase,g.lives,g.casts,!!g.drill.countered,!!g.drill.broken],['won',20,1,!seal,seal],r.id)
  }
})

test('all seven joints of every elemental and astral lord animate with finite bounds and retire together',()=>{
  for(const r of allRivals)if(r.tier>=32){
    const root=enemy('boss',r)
    assert.equal(root.children.length,7)
    let retired=0
    for(const mesh of root.children){
      const {position,color,normal}=mesh.geometry.attributes
      assert.ok(position.count && position.count===color.count && position.count===normal.count)
      mesh.geometry.addEventListener('dispose',()=>retired++)
    }
    assert.ok(portraitCamera(root).projectionMatrix.elements.every(Number.isFinite))
    for(const phase of [0,.5,1]){
      root.userData.tick(2+phase,phase,phase)
      root.updateMatrixWorld(true)
      assert.ok(root.children.every(mesh=>mesh.matrixWorld.elements.every(Number.isFinite)))
    }
    root.userData.material.dispose()
    assert.equal(retired,7)
  }
})

test('tower reload and range stay within bounds even at point blank range',()=>{
  for(const list of elementRanks){
    const r=list[0], e={x:1,z:1}
    const t={id:1,spent:750,range:7,x:1,z:1}
    const d={targets:[1],enemy:e}, g={rival:r,duel:d}
    for(let n=r.duration;n>0;n--){
      d.active=n
      for(const value of [towerRate(g,t),sight(g,t)]){
        assert.ok(value>=0 && value<=1,r.id)
        if(n<=r.finish)assert.equal(value,1)
      }
    }
  }
})
