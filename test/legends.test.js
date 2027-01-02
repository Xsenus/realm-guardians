import test from 'node:test'
import assert from 'node:assert/strict'
import { Game } from '../src/game.js'
import { legends, openingFrames, finaleFrames, legendBonus } from '../src/legends.js'
import { allRivals, cadence, pace, rivalAt, sight, towerRate, windup } from '../src/rivals.js'
import { recordResult, mergeRecords, lordRanking, lordRecord } from '../src/progress.js'
import { newRivalPractice, rivalLesson } from '../src/tutorial.js'
import { snapshot, restore } from '../src/save.js'
import { sigil } from '../src/sigils.js'

function tick(g, steps = 1) {
  for (let i=0; i<steps; i++) g.update(1 / 60)
}
function duel(r) {
  const g = new Game(r.map - 1, undefined, false, true)
  g.towers = []
  g.wave = g.level.waves - 1
  g.start()
  for (let n=0; n<1800 && !g.duel?.warning; n++) tick(g)
  assert.equal(g.duel.warning, windup)
  return g
}

test('every seal has a unique legend with progressively higher health bonus and shorter cooldown', () => {
  assert.equal(allRivals.length,10240)
  for (const key of ['name','skill','effect','color','id','index'])
    assert.equal(new Set(allRivals.map(r => r[key])).size,10240,key)
  assert.equal(new Set(allRivals.map(r => sigil(r,false))).size,10240)
  assert.equal(new Set(legends.map(r => [r.opening,r.finale].join('/'))).size,80)
  let previous = 0
  for (const r of legends) {
    const i = r.map - 1
    assert.equal(rivalAt(i,true),r)
    assert.equal(rivalAt(i).map,r.map)
    assert.ok(legendBonus(r.map) > legendBonus(previous))
    assert.ok(cadence(i,true) < cadence(i))
    assert.ok(cadence(i,true) < cadence(previous - 1,true))
    assert.ok(cadence(i,true) > windup + r.duration)
    previous = r.map
  }
})

test('all 80 drills show both phases, allow interruption and finish without a leak', () => {
  for (const r of legends) {
    const events = []
    const g = newRivalPractice(key => events.push(key),r)
    g.start()
    let actions = 0, open = 0, finale = 0
    for (let n=0; n<3000 && g.phase === 'wave'; n++) {
      const step = rivalLesson(g,{})
      const d = g.duel
      if (d?.active > finaleFrames) {
        assert.equal(step.text,r.start)
        if (g.towers.some(t => towerRate(g,t) < 1 || sight(g,t) < 1)) open++
      } else if (d?.active) {
        assert.equal(step.text,r.end)
        assert.ok(g.towers.every(t => towerRate(g,t) === 1 && sight(g,t) === 1))
        finale++
      }
      if (step.target === '#ward') {
        assert.equal(d.casts,2)
        assert.ok(g.ward())
        actions++
      } else if (step.target === '#spell') {
        assert.ok(g.spell(...rivalLesson(g,{chosen:'meteor'}).aim))
        actions++
      }
      tick(g)
    }
    assert.ok(open > 0,r.id)
    assert.equal(finale,finaleFrames,r.id)
    assert.equal(actions,2,r.id)
    assert.equal(events.filter(key => key === 'legendFinale').length,1)
    assert.equal(g.phase,'won',r.id)
    assert.equal(g.lives,20,r.id)
    assert.equal(recordResult({},[],g),false)
  }
})

test('each second phase changes combat at precisely the advertised boundary', () => {
  for (const r of legends) {
    const g = newRivalPractice(undefined,r)
    g.start()
    for (let i=0;i<200 && !g.duel?.warning;i++) tick(g)
    tick(g,windup + openingFrames - 1)
    const d = g.duel, boss = d.enemy, guard = g.enemies.find(e => e !== boss)
    assert.equal(d.active,finaleFrames+1)
    tick(g)
    assert.equal(d.active,finaleFrames)
    const pos = boss.d
    guard.hp = guard.max / 2
    const hp = guard.hp
    switch (r.finale) {
      case 0: assert.equal(pace(g,boss),2); break
      case 1:
        guard.x = boss.x
        guard.z = boss.z
        g.hurt(guard,10)
        assert.equal(guard.hp,hp - 2)
        break
      case 2:
        g.hurt(boss,2)
        assert.ok(boss.d > pos)
        break
      case 3: assert.equal(pace(g,guard),1.75); break
      case 4:
        g.hurt(guard,10)
        assert.equal(guard.hp,hp - 10)
        d.active -= 30
        g.hurt(guard,10)
        assert.equal(guard.hp,hp - 11.5)
        break
      case 5:
        guard.d = boss.d - 1
        assert.equal(pace(g,guard),3)
        break
      case 6:
        g.towers = []
        g.shots = []
        tick(g,30)
        assert.ok(guard.hp > hp)
        break
      case 7:
        assert.ok(r.power.hidden(d,boss,{ x:boss.x+3,z:boss.z }))
        assert.ok(!r.power.hidden(d,boss,boss))
        break
      default: assert.fail(r.id)
    }
  }
})

test('a saved legend preserves both phases and the missed block through the last reinforcement', () => {
  for (const r of legends) {
    const g = duel(r)
    tick(g,windup+openingFrames-2)
    const copy = restore(snapshot(g))
    assert.equal(copy.rival,r)
    tick(copy,4)
    tick(g,4)
    assert.deepEqual(snapshot(copy),snapshot(g))
    g.hurt(g.duel.enemy,1e8,true)
    tick(g)
    const revived = restore(snapshot(g))
    assert.ok(!revived.perfectWard && revived.trophy && !revived.duel,r.id)
  }
  assert.equal(restore({...snapshot(new Game(0)),legend:true}),null)
  assert.equal(restore({...snapshot(new Game(1)),perfectWard:true}),null)
})

test('regular seals and legend results rank independently and merges retain earned crowns', () => {
  const records = mergeRecords({1:{sigil:1,lordWins:4,lordBest:900}})
  const r = legends[0]
  for (const [ward,lives,win,expected] of [[false,20,true,1],[true,20,false,1],[true,15,true,2],[true,20,true,3]]) {
    const g = duel(r)
    if (ward) g.ward()
    else tick(g,windup)
    g.hurt(g.duel.enemy,1e8,true)
    tick(g)
    assert.equal(!!restore(snapshot(g)).perfectWard,ward)
    g.phase = win ? 'won' : 'lost'
    g.lives = lives
    recordResult(records,[],g)
    recordResult(records,[],g)
    assert.equal(records[1].legendWins,expected)
    assert.equal(!!records[1].crown,expected === 3)
  }
  const normal = new Game(1)
  normal.phase = 'won'
  normal.trophy = true
  recordResult(records,[],normal)
  const merged = mergeRecords(records,{1:{sigil:1,legendBest:3,legendWins:2}})
  assert.equal(lordRecord(merged,rivalAt(1)).wins,5)
  assert.equal(lordRecord(merged,rivalAt(1)).best,900)
  assert.deepEqual(lordRecord(merged,r),{rival:r,wins:3,best:3,crown:true})
  assert.deepEqual(lordRanking(merged,allRivals).slice(0,2).map(x=>x.rival),[rivalAt(1),r])
})
