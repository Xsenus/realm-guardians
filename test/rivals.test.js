import test from 'node:test'
import assert from 'node:assert/strict'
import { Game, levels } from '../src/game.js'
import { rivals, windup, towerRate, sight, pace, resist, fury, cadence } from '../src/rivals.js'
import { newRivalPractice, rivalLesson } from '../src/tutorial.js'
import { snapshot, restore } from '../src/save.js'
import { recordResult, mergeRecords, lordRanking } from '../src/progress.js'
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
  assert.ok(clone, g.rival?.id ?? String(g.level.index))
  assert.deepEqual(snapshot(clone), saved)
  return clone
}

test('maps three and five of each group have a lord and exactly one boss slot is replaced after reload', () => {
  assert.equal(rivals.length, 40)
  for (const key of ['name', 'id', 'skill', 'tip', 'color']) assert.equal(new Set(rivals.map(r => r[key])).size, 40)
  for (const l of levels) {
    const g = new Game(l.index)
    assert.equal(!!g.rival, [2, 4].includes(l.index % 5))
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

test('all forty scores have two original movements and survive manual track changes', () => {
  assert.equal(duelTracks.length, rivals.length)
  assert.equal(new Set(duelTracks.flat().map(t => JSON.stringify(t.notesByBar))).size, 80)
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
    const hp = boss.hp, other = escort.hp, start = escort.d
    const projectile = { type: 'archer', time: 1 }
    if (r.id === 'gust') g.shots.push(projectile)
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
      case 'surf': assert.ok(escort.d > start + 1.4); break
      case 'kiln':
        assert.equal(towerRate(g, boss), 1 / 3)
        assert.equal(towerRate(g, { x: boss.x + 4, z: boss.z }), 1)
        break
      case 'canopy': g.hurt(escort, 10); assert.equal(escort.hp, other - 5); break
      case 'well': assert.ok(g.cooldown > 4.9); break
      case 'mirror':
        assert.equal(resist(g, 10, false), 5)
        assert.equal(escort.hp, other - 5)
        break
      case 'gong': assert.ok(g.towers.every(t => t.timer > t.delay - .02)); break
      case 'wax':
        assert.equal(resist(g, 54, true), 54)
        for (let i = 0; i < 3; i++) assert.equal(resist(g, 10, false), 0)
        assert.equal(resist(g, 10, false), 10)
        break
      case 'lone': assert.ok(disabled().length > 0); break
      case 'anvil': assert.equal(resist(g, 100, false), 45); break
      case 'burrow': case 'hush': case 'taunt': {
        const tower = { ...g.towers[0], type: 'archer', x: boss.x, z: boss.z, range: 9 }
        g.enemies = [boss]
        g.shots = []
        if (r.id === 'taunt') {
          escort.d = boss.d + 1
          g.enemies.unshift(escort)
        }
        g.attack(tower)
        if (r.id === 'taunt') assert.equal(g.shots[0].target, boss)
        else assert.equal(g.shots.length, 0)
        if (r.id === 'hush') {
          tower.x += 3
          g.attack(tower)
          assert.equal(g.shots[0].target, boss)
        }
        break
      }
      case 'gust': assert.ok(!g.shots.includes(projectile)); break
      case 'echo': assert.ok(disabled().length && disabled().every(t => t.type === 'archer')); break
      case 'feast': assert.ok(boss.hp > hp); break
      case 'relay': tick(g); assert.ok(pace(g, boss) > 1); break
      case 'pulse':
        assert.equal(resist(g, 10, false), 0)
        tick(g, 60)
        assert.equal(resist(g, 10, false), 10)
        break
      case 'ransom':
        g.gold = 100
        assert.equal(resist(g, 10, false), 5)
        g.gold--
        assert.equal(resist(g, 10, false), 10)
        break
      case 'spores':
        Object.assign(boss, { poison: 1, venom: 90 })
        tick(g)
        assert.ok(boss.hp > hp)
        break
      case 'comet':
        tick(g, 20)
        assert.equal(pace(g, boss), 1.1)
        g.slow(boss, 2)
        tick(g)
        assert.equal(pace(g, boss), 1)
        break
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

test('all final wave leaders get progressively faster in fury, slowing stops it and reload preserves it', () => {
  for (const { index, waves } of levels) {
    if (index) {
      assert.ok(fury(index) > fury(index - 1))
      assert.ok(cadence(index) < cadence(index - 1))
    }
    const g = new Game(index)
    g.towers = []
    g.wave = waves - 1
    g.start()
    for (let i = 0; i < 4000 && !g.leader; i++) tick(g)
    const boss = g.leader
    assert.ok(boss, 'map ' + (index + 1))
    assert.ok(!g.raging(boss))
    boss.hp *= .19
    assert.ok(g.raging(boss))
    const loaded = copy(g)
    assert.ok(loaded.raging(loaded.leader))
    boss.slow = 1
    assert.ok(!g.raging(boss))
  }
})

test('personal ranking merges by wins and fastest kill, old seals have no invented time', () => {
  const legacy = { 4: { sigil: 1, best: 500 } }
  const scores = mergeRecords(legacy, { 2: { sigil: 1, lordWins: 3, lordBest: 510 },
    7: { sigil: 1, lordWins: 3, lordBest: 401 }, 9: { sigil: 1, lordBest: -1 } })
  assert.equal(scores[4].lordWins, 1)
  assert.equal(scores[4].lordBest, undefined)
  assert.equal(scores[9].lordBest, undefined)
  assert.deepEqual(lordRanking(scores, rivals).slice(0, 4).map(x => x.rival.map), [8, 3, 5, 10])
  const g = encounter(rivals[0])
  g.hurt(g.duel.enemy, 1e6)
  tick(g)
  const won = copy(g)
  won.phase = 'won'
  recordResult(scores, [], won)
  recordResult(scores, [], won)
  assert.equal(scores[4].lordWins, 2)
  assert.equal(scores[4].lordBest, won.duelTime)
  assert.deepEqual(mergeRecords(legacy, scores), mergeRecords(scores, scores))
})
