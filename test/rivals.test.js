import test from 'node:test'
import assert from 'node:assert/strict'
import { Game, levels } from '../src/game.js'
import { rivals, windup, towerRate, sight, pace, resist } from '../src/rivals.js'
import { newRivalPractice, rivalLesson } from '../src/tutorial.js'
import { snapshot, restore } from '../src/save.js'
import { recordResult, mergeRecords } from '../src/progress.js'
import { duelTracks } from '../src/music.js'
import { soundtrack } from '../src/audio.js'

const tick = (g, n = 1) => {
  for (let i = 0; i < n; i++) g.update(1 / 60)
}
function encounter(r, play = true) {
  const g = new Game(r.map - 1)
  g.towers = []
  g.wave = g.level.waves - 1
  g.start()
  if (play) {
    for (let i = 0; i < 1800 && !g.duel?.warning; i++) tick(g)
    assert.equal(g.duel.warning, windup)
  }
  return g
}
function copy(g) {
  const saved = JSON.parse(JSON.stringify(snapshot(g)))
  const clone = restore(saved)
  assert.ok(clone, g.rival.id)
  assert.deepEqual(snapshot(clone), saved)
  return clone
}

test('only every fifth map has a lord and exactly one boss slot is replaced after reload', () => {
  assert.equal(rivals.length, 20)
  for (const key of ['name', 'id', 'skill', 'tip', 'color']) assert.equal(new Set(rivals.map(r => r[key])).size, 20)
  for (const l of levels) {
    const g = new Game(l.index)
    assert.equal(!!g.rival, (l.index + 1) % 5 === 0)
    if (!g.rival) continue
    g.wave = l.waves - 2
    g.start()
    assert.equal(g.rivalSlot, -1)
    const battle = copy(encounter(g.rival, false))
    let lords = 0
    battle.emit = (k, e) => { if (k === 'spawn' && e.rival) lords++ }
    for (let i = 0; i < 4000 && battle.queue.length; i++) tick(battle)
    assert.equal(lords, 1)
  }
})

test('all twenty scores have two original movements and survive manual track changes', () => {
  assert.equal(duelTracks.length, rivals.length)
  assert.equal(new Set(duelTracks.flat().map(t => JSON.stringify(t.notesByBar))).size, 40)
  for (const rival of rivals) {
    const game = { rival }
    const [a, b] = duelTracks[rival.index]
    assert.equal(soundtrack(game), a.name)
    assert.equal(soundtrack(game, true), b.name)
    assert.equal(soundtrack(game), b.name)
    assert.equal(soundtrack(game, true), a.name)
    for (const t of [a, b]) for (const bar of t.notesByBar) {
      assert.equal(bar.melody.length, 8)
      for (const n of [...bar.chord, ...bar.melody]) assert.ok(Number.isInteger(n) && n >= 0 && n < 128)
    }
  }
})

test('warning, interruption and active attacks round-trip at the same simulation frame', () => {
  for (const r of rivals) {
    const g = encounter(r)
    const d = g.duel
    const blocked = copy(g)
    const gold = blocked.gold
    tick(blocked, windup - 1)
    assert.ok(blocked.ward())
    assert.equal(blocked.gold, gold + 25)
    assert.equal(copy(blocked).ward(), false)
    tick(blocked, 2)
    assert.equal(blocked.duel.active, 0)
    tick(g, windup)
    assert.equal(d.active, r.duration)
    assert.equal(g.ward(), false)
    const restored = copy(g)
    tick(restored, 360)
    tick(g, 360)
    assert.deepEqual(snapshot(restored), snapshot(g))
    assert.equal(d.active, 0)
  }
})

test('attacks apply distinct combat effects and a counter works in every drill', () => {
  for (const r of rivals) {
    const g = newRivalPractice(() => {}, r)
    assert.equal(rivalLesson(g, {}).target, '#launch')
    g.start()
    while (!g.duel?.warning) tick(g)
    const d = g.duel, boss = d.enemy
    tick(g, windup - 1)
    const at = boss.d, gold = g.gold, escort = g.enemies[1]
    boss.hp *= 0.9
    escort.hp *= 0.75
    const hp = boss.hp, other = escort.hp
    if (r.id === 'purge') g.slow(boss, 2, true)
    tick(g)
    const disabled = () => g.towers.filter(t => !towerRate(g, t))
    switch (r.id) {
      case 'ice': assert.equal(disabled()[0].id, 0); break
      case 'ruin': assert.equal(disabled()[0].lvl, 3); break
      case 'time': assert.ok(g.towers.every(t => towerRate(g, t) === 0.5)); break
      case 'venom': assert.ok(g.towers.some(t => towerRate(g, t) < 1 && sight(g, t) < 1)); break
      case 'aegis':
        assert.ok(d.shield > 0)
        assert.equal(resist(g, 1, false), 0)
        assert.equal(resist(g, 5, true), 5)
        assert.equal(d.shield, 0)
        break
      case 'rush': assert.equal(pace(g, boss), 2); break
      case 'storm': {
        const first = disabled()[0]
        tick(g, 60)
        assert.notEqual(disabled()[0], first)
        break
      }
      case 'mist': assert.ok(g.towers.some(t => sight(g, t) < 1)); break
      case 'bloom': assert.ok(escort.hp > other); break
      case 'gravity': {
        const shot = { type: 'archer', time: 0.16 }
        g.shots.push(shot)
        tick(g)
        assert.equal(shot.time, 0.16)
        g.shots.splice(g.shots.indexOf(shot), 1)
        break
      }
      case 'shell': assert.equal(resist(g, 50, false), 25); break
      case 'silence': assert.equal(g.spell(0, 0), false); break
      case 'purge': g.slow(boss, 2); assert.ok(boss.slow <= 0); break
      case 'blink': assert.ok(boss.d > at + 2.4); break
      case 'pack': assert.equal(pace(g, escort), 1.4); break
      case 'drain': assert.ok(boss.hp > hp && escort.hp < other); break
      case 'night': assert.ok(disabled().length > 1 && disabled().every(t => !(t.id % 2))); break
      case 'thief': assert.equal(g.gold, gold - 40); break
      case 'roots': assert.equal(disabled().length, 1); break
      case 'void': assert.equal(resist(g, 100, false), 90); break
      default: assert.fail(r.id)
    }
    const drill = newRivalPractice(() => {}, r)
    drill.start()
    let actions = 0
    for (let i = 0; i < 2400 && drill.phase === 'wave'; i++) {
      const step = rivalLesson(drill, {})
      if (step.target === '#ward') {
        assert.equal(drill.duel.casts, 2)
        assert.ok(drill.ward())
        actions++
      } else if (step.target === '#spell') {
        assert.ok(drill.spell(...rivalLesson(drill, { chosen: 'meteor' }).aim))
        actions++
      } else assert.ok(step.running)
      tick(drill)
    }
    assert.equal(actions, 2, r.id)
    assert.equal(drill.phase, 'won')
    assert.equal(drill.lives, 20)
  }
})

test('reward requires the kill and a campaign win, stolen coins return only once', () => {
  const g = encounter(rivals[17]), original = g.gold
  tick(g, windup)
  assert.equal(g.gold, original - 40)
  const restored = copy(g)
  const boss = restored.duel.enemy
  restored.hurt(boss, boss.hp * 3)
  restored.hurt(boss, 50)
  tick(restored)
  assert.equal(restored.gold, original + 125)
  const after = copy(restored)
  assert.equal(after.duel, null)
  const records = {}
  restored.phase = 'lost'
  recordResult(records, [], restored)
  assert.equal(records[89].sigil, undefined)
  after.phase = 'won'
  recordResult(records, [], after)
  assert.equal(after.newSigil, true)
  assert.equal(mergeRecords({}, records)[89].sigil, 1)
  const escaped = encounter(rivals[0])
  escaped.duel.enemy.d = escaped.road.len - 0.55
  tick(escaped)
  assert.equal(escaped.duel, null)
  assert.ok(!escaped.trophy)
})

test('rejects invalid targets and timers without breaking legacy saves', () => {
  const saved = snapshot(encounter(rivals[0]))
  for (const invalid of [{ warning: windup + 1 }, { targets: [-1] }, { active: 2 }, { stash: 40 }, { enemy: 0 }])
    assert.equal(restore({ ...saved, duel: { ...saved.duel, ...invalid } }), null)
  delete saved.duel
  assert.ok(restore(saved))
  assert.equal(restore(saved).duel, null)
})
