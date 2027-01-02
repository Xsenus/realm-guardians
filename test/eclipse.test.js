import test from 'node:test'
import assert from 'node:assert/strict'
import { eclipseRanks } from '../src/eclipse.js'
import { allRivals, cadence, pace, sight, towerRate, windup } from '../src/rivals.js'
import { legendBonus, finaleFrames } from '../src/legends.js'
import { newRivalPractice, rivalLesson } from '../src/tutorial.js'
import { mapRanking, mergeRecords } from '../src/progress.js'
import { Game } from '../src/game.js'
import { restore, snapshot } from '../src/save.js'

test('solar and lunar attacks cover every target and finale pair with increasing difficulty',()=>{
  assert.equal(eclipseRanks.length,16)
  const skills=new Set()
  for(const list of eclipseRanks) {
    assert.equal(new Set(list.map(r=>r.opening+'/'+r.finale)).size,80)
    for(const {tier,map,duration,skill} of list) {
      const index=map-1
      skills.add(skill)
      assert.equal(duration,30+finaleFrames)
      assert.ok(cadence(index,tier)>duration+windup)
      assert.ok(cadence(index,tier)<cadence(index,tier-1))
      assert.ok(cadence(index,tier)<cadence(index-1,tier))
      assert.ok(legendBonus(map,tier)>legendBonus(map,tier-1))
      assert.ok(legendBonus(map,tier)>legendBonus(map-1,tier))
    }
  }
  assert.equal(skills.size,1280)
})

test('all solar and lunar drills show two phases, then wait for a ward or a targeted meteor',()=>{
  for(const r of eclipseRanks.flat()) for(const seal of [false,true]) {
    const g=newRivalPractice(undefined,r,seal)
    assert.equal(rivalLesson(g,{}).target,'#launch')
    g.start()
    let opening=false, finish=false, blocks=0
    for(let n=0;n<3000 && g.phase==='wave';n++) {
      const d=g.duel
      if(d?.active>finaleFrames) {
        for(const t of g.towers) {
          if(towerRate(g,t)<1 || sight(g,t)<1) {
            assert.ok(d.targets.includes(t.id))
            opening=true
          }
        }
      } else if(d?.active) {
        const rule=r.power.rule
        finish ||= g.enemies.some(e=>pace(g,e)>1 || rule.armour?.(d,e)<1 ||
          (d.active%50===25 && rule.mend?.(d,e)>0))
      }
      const step=rivalLesson(g,{})
      if(step.target==='#ward') {
        assert.ok(g.ward())
        blocks++
      } else if(step.target==='#spell') {
        if(seal)assert.equal(d.active,finaleFrames)
        assert.ok(g.spell(...rivalLesson(g,{chosen:'meteor'}).aim))
      }
      g.update(1/60)
    }
    assert.ok(opening && (seal || finish),r.id)
    assert.deepEqual([g.phase,g.lives,g.casts,blocks,!!g.drill.broken],['won',20,1,seal?0:1,seal],r.id)
  }
})

test('a late meteor must hit the boss, gives no block reward and stays broken on reload',()=>{
  for(const list of eclipseRanks) {
    const r=list.at(-1), g=new Game(r.map-1,undefined,false,r.tier)
    g.wave=g.level.waves-1
    g.towers=[]
    g.start()
    for(let i=0;i<2400 && !g.duel?.active;i++)g.update(1/60)
    const {x,z}=g.duel.enemy, gold=g.gold
    const impact=dx=>g.impact({type:'meteor',target:{x:x+dx,z},damage:1})
    impact(2.56)
    assert.equal(g.duel.active,r.duration)
    impact(2.54)
    assert.deepEqual([g.duel.active,g.duel.blocked,g.gold],[0,0,gold])
    const copy=restore(JSON.parse(JSON.stringify(snapshot(g))))
    assert.equal(copy?.duel.active,0)
    for(let i=0;i<r.duration;i++){
      copy.update(1/60)
      g.update(1/60)
    }
    assert.deepEqual(snapshot(copy),snapshot(g))
  }
})

test('lunar seals extend to escorts and respond to frost, runes and poison',()=>{
  const boss={hp:40,max:80},escort={hp:50,max:100},d={enemy:boss,active:125}
  const move=(group,k)=>eclipseRanks[group].find(r=>r.finale===k).power
  assert.equal(move(0,0).damage(d,escort,100),100)
  assert.equal(move(8,0).damage(d,escort,100),15)
  escort.slow=1
  assert.equal(move(8,0).damage(d,escort,100),100)
  assert.equal(move(8,1).speed(d,escort),2.4)
  escort.mark=1
  assert.equal(move(8,1).speed(d,escort),1)
  escort.poison=1
  move(8,3).tick({enemies:[boss,escort]},d)
  assert.deepEqual([boss.hp,escort.hp],[44.8,50])
})

test('map ranking counts distinct victories, breaks ties by crowns and keeps the first missing rival',()=>{
  const records=mergeRecords({1:{sigil:1,lordWins:90},2:{sigil:1,legendWins:1},99:{sigil:1,legendWins:1,crown:1}})
  const maps=mapRanking(records,[...allRivals].reverse())
  assert.equal(maps.length,80)
  assert.deepEqual(maps.slice(0,3).map(m=>[m.map,m.won,m.crowns,m.next.tier,m.total]),
    [[100,2,1,2,128],[3,2,0,2,128],[2,1,0,1,128]])
})
