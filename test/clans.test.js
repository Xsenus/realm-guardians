import test from 'node:test'
import assert from 'node:assert/strict'
import { Game } from '../src/game.js'
import { clanRanks, disruption } from '../src/clans.js'
import { cadence, pace, sight, towerRate, windup } from '../src/rivals.js'
import { legendBonus, finaleFrames } from '../src/legends.js'
import { newRivalPractice, rivalLesson } from '../src/tutorial.js'
import { restore, snapshot } from '../src/save.js'

const tick = (g,n=1) => {
  for (let i=0;i<n;i++) g.update(1/60)
}

test('each clan covers all 80 combinations and leaves a gap after the fastest attack',()=>{
  assert.equal(clanRanks.length,8)
  for(const list of clanRanks){
    assert.equal(new Set(list.map(r=>r.opening+'/'+r.finale)).size,80)
    for(const {tier,map,duration} of list){
      const index = map-1
      assert.equal(duration,42+finaleFrames)
      assert.ok(cadence(index,tier)>duration+windup)
      assert.ok(cadence(index,tier)<cadence(index,tier-1))
      assert.ok(cadence(index,tier)<cadence(index-1,tier))
      assert.ok(legendBonus(map,tier)>legendBonus(map,tier-1))
      assert.ok(legendBonus(map,tier)>legendBonus(map-1,tier))
    }
  }
})

test('all 640 clan lessons disrupt the right towers, show both phases and teach the counter',()=>{
  for(const r of clanRanks.flat()){
    const g=newRivalPractice(undefined,r)
    g.start()
    let age=0, ending=0, hit=false, affected=false, blocks=0, spells=0
    for(let n=0;n<3000 && g.phase==='wave';n++){
      const step=rivalLesson(g,{})
      const d=g.duel
      if(d?.active>finaleFrames){
        assert.equal(step.text,r.start)
        const f=age/(disruption-1)
        for(const t of g.towers){
          const i=d.targets.indexOf(t.id)
          const rates=[.65*(1-f),Math.hypot(t.x-d.enemy.x,t.z-d.enemy.z)<5 ? 0 : .4,1,.5,
            f*f,(Math.floor(age/14)+i)%2===0 ? 0 : 1,age<21 ? 1 : .1,0]
          const ranges=[1,1,.5+.45*Math.cos(4*Math.PI*f),.25,1,1,age<21 ? .1 : 1,.1]
          assert.equal(towerRate(g,t),i<0 ? 1 : rates[r.tier-8],r.id)
          assert.equal(sight(g,t),i<0 ? 1 : ranges[r.tier-8],r.id)
          if(towerRate(g,t)<1 || sight(g,t)<1) hit=true
        }
        age++
      } else if(d?.active){
        assert.equal(step.text,r.end)
        assert.ok(g.towers.every(t=>towerRate(g,t)===1 && sight(g,t)===1))
        const rule=r.power.rule
        affected ||= g.enemies.some(e=>pace(g,e)>1 || rule.armour?.(d,e,g)<1 ||
          (d.active%50===25 && rule.mend?.(d,e)>0))
        ending++
      }
      if(step.target==='#ward'){
        assert.equal(d.casts,2)
        assert.ok(g.ward())
        blocks++
      } else if(step.target==='#spell'){
        assert.ok(g.spell(...rivalLesson(g,{chosen:'meteor'}).aim))
        spells++
      }
      tick(g)
    }
    assert.deepEqual([age,ending,hit,affected,blocks,spells,g.phase,g.lives],
      [42,150,true,true,1,1,'won',20],r.id)
  }
})

test('resuming a clan fight on the last disruption frame keeps the next warning in sync',()=>{
  for(const r of clanRanks.flat()){
    const g=new Game(r.map-1,undefined,false,r.tier)
    g.towers=[]
    g.wave=g.level.waves-1
    g.start()
    for(let n=0;n<1800&&!g.duel?.warning;n++)tick(g)
    tick(g,windup+disruption-1)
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

test('clan armour, movement and healing follow changes in formation, poison and health',()=>{
  const boss={d:4,hp:80,max:100}, escort={d:5,hp:30,max:80}
  const d={enemy:boss,active:150}
  const skill=(i,k)=>clanRanks[i].find(r=>r.finale===k).power
  const charge=skill(1,0)
  assert.equal(charge.speed(d,escort),3)
  assert.equal(charge.speed(d,boss),1)
  d.active=75
  assert.equal(charge.damage(d,escort,100),30)
  escort.d=2
  assert.equal(charge.damage(d,escort,100),100)
  const chase=skill(2,4)
  assert.equal(chase.speed(d,escort),2.5)
  escort.poison=1
  assert.equal(chase.speed(d,escort),1)
  assert.equal(chase.damage(d,escort,100),50)
  skill(3,3).tick({enemies:[boss,escort]},d)
  assert.deepEqual([boss.hp,escort.hp],[84,30])
  const shield=skill(7,7)
  assert.equal(shield.damage(d,boss,100),25)
  boss.hp=50
  assert.equal(shield.speed(d,boss),2)
  assert.equal(shield.damage(d,boss,100),100)
})
