import test from 'node:test'
import assert from 'node:assert/strict'
import { Game, levels } from '../src/game.js'
import { rivals, allRivals, windup, towerRate, sight, pace, resist, fury, cadence } from '../src/rivals.js'
import { newRivalPractice, rivalLesson } from '../src/tutorial.js'
import { snapshot, restore } from '../src/save.js'
import { recordResult, mergeRecords, lordRanking } from '../src/progress.js'
import { duelTracks } from '../src/music.js'
import { soundtrack } from '../src/audio.js'

const tick = (g, n = 1) => {
  for (let i = 0; i < n; i++) g.update(1 / 60)
}
function encounter(r, play = true) {
  const g = new Game(r.map - 1, undefined, false, r.tier)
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

test('the last four maps of each group have a lord and exactly one boss slot is replaced after reload', () => {
  assert.equal(rivals.length, 80)
  for (const key of ['name', 'id', 'skill', 'tip', 'color']) assert.equal(new Set(rivals.map(r => r[key])).size, 80)
  for (const l of levels) {
    const g = new Game(l.index)
    assert.equal(!!g.rival, l.index % 5 !== 0)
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

test('all 10240 scores have two original movements and survive manual track changes', () => {
  assert.equal(duelTracks.length, allRivals.length)
  assert.equal(new Set(duelTracks.flat().map(t => JSON.stringify(t.notesByBar))).size, 20480)
  for (const rival of allRivals) {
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
  for (const r of allRivals) {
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
    tick(restored, r.duration)
    tick(g, r.duration)
    assert.equal(d.active, 0)
    assert.deepEqual(snapshot(restored), snapshot(g))
    // On the last maps a second elemental cast can land within six seconds.
    tick(restored, 360-r.duration)
    tick(g, 360-r.duration)
    assert.deepEqual(snapshot(restored), snapshot(g))
    assert.equal(d.active, d.interval>360 ? 0 : Math.max(0,r.duration-(360-d.interval)))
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
      case 'drum': assert.equal(pace(g, escort), 1.5); break
      case 'resin': {
        const arrow = { type: 'archer', time: 1 }
        g.shots.push(arrow)
        tick(g)
        assert.equal(arrow.time, 1 - 1 / 180)
        break
      }
      case 'duet': {
        const first = disabled()[0]
        tick(g,60)
        assert.notEqual(disabled()[0], first)
        break
      }
      case 'vault': assert.ok(g.enemies.at(-1).d > boss.d + 1.9); break
      case 'sirocco': {
        const testTower = { id: d.targets[0], x: d.x + 1, z: d.z }
        assert.equal(towerRate(g,testTower), 0)
        tick(g,45)
        assert.equal(towerRate(g,testTower), 1)
        break
      }
      case 'caravan': case 'aurora': case 'owl': case 'fern': case 'trunk': {
        const t = { ...g.towers[0], type: 'archer', x: boss.x, z: boss.z, range: 9 }
        g.enemies = [boss, escort]
        if (r.id === 'aurora') escort.hp = escort.max
        if (r.id === 'fern') { escort.hp = 5; escort.d = boss.d + 2 }
        if (r.id === 'trunk') t.x += 4
        g.shots = []
        g.attack(t)
        assert.equal(g.shots[0].target, r.id === 'fern' ? boss : escort)
        break
      }
      case 'drought':
        g.hurt(escort, 8)
        assert.equal(escort.hp, other - 4)
        g.impact({ type: 'meteor', target: { x: 30, z: 30 }, damage: 1 })
        assert.equal(d.active, 0)
        break
      case 'scarab':
        g.hurt(boss,10)
        g.towers = []
        g.shots = []
        tick(g,60)
        assert.equal(boss.hp, hp - 10)
        tick(g)
        assert.ok(boss.hp > hp - 10)
        break
      case 'glacier':
        g.slow(boss,2)
        g.hurt(boss,12)
        assert.equal(boss.hp, hp - 3)
        break
      case 'ridge': assert.ok(disabled().length >= 2); break
      case 'floe':
        g.hurt(boss,hp)
        assert.equal(boss.hp,boss.max / 2)
        g.hurt(boss,10,true)
        assert.equal(boss.hp,boss.max / 2 - 10)
        break
      case 'dew':
        escort.mark = 1
        tick(g,10)
        assert.equal(escort.mark,0)
        break
      case 'briar': {
        const t = g.towers.find(a => d.targets.includes(a.id))
        g.attack({ ...t, range: 50 })
        assert.ok(boss.hp > hp)
        break
      }
      case 'mason': {
        const t = disabled()[0]
        assert.equal(t.lvl, 1)
        t.lvl = 2
        assert.equal(towerRate(g,t),1)
        break
      }
      case 'chisel':
        g.hurt(boss, 12)
        assert.equal(boss.hp,hp)
        g.hurt(boss, 12)
        assert.equal(boss.hp,hp-12)
        break
      case 'ore':
        g.hurt(escort,other)
        g.hurt(boss,10)
        assert.equal(boss.hp,hp)
        assert.ok(d.charge > 0 && d.charge < 1)
        break
      case 'cave': assert.ok(disabled().length && disabled().every(t => t.lvl < 3)); break
      case 'sail':
        assert.equal(pace(g,escort),1)
        escort.x += 10
        assert.equal(pace(g,escort),2)
        break
      case 'anchor': assert.ok(g.towers.some(t => sight(g,t) === .5)); break
      case 'reef':
        assert.equal(pace(g,boss),0)
        tick(g)
        assert.ok(boss.hp > hp)
        break
      case 'maelstrom': assert.ok(g.enemies.every(e => e.d >= boss.d - .2)); break
      case 'bat': assert.ok(pace(g,boss) > 1); break
      case 'veil':
        g.enemies = [boss]
        g.hurt(boss,16)
        assert.equal(boss.hp,hp-4)
        break
      case 'chime':
        assert.equal(pace(g,escort),0)
        tick(g,30)
        assert.equal(pace(g,escort),3)
        break
      case 'gear':
        for (let i=0; i<3; i++) g.hurt(boss,10)
        assert.equal(boss.hp,hp-10)
        break
      case 'magnet': assert.ok(g.towers.some(t => towerRate(g,t) === .75)); break
      case 'coffer':
        g.gold = 400
        assert.equal(pace(g,escort),1.6)
        g.gold = 0
        assert.equal(pace(g,escort),1)
        break
      case 'fuse':
        g.hurt(escort,other)
        assert.ok(boss.d >= at + .5)
        break
      case 'rust':
        tick(g,100)
        assert.ok(g.towers.some(t => sight(g,t) < .8))
        break
      case 'flint':
        g.hurt(boss,1)
        assert.equal(pace(g,boss),1.08)
        break
      case 'ash':
        g.hurt(boss,boss.hp)
        assert.equal(boss.hp,boss.max / 10)
        assert.equal(d.active,0)
        break
      case 'magma': {
        const first = disabled()
        tick(g,120)
        assert.ok(disabled().length && disabled().every(t => !first.includes(t)))
        break
      }
      case 'binary': assert.equal(pace(g,boss),escort.speed / boss.speed); break
      case 'rift':
        escort.d = at + 3
        g.hurt(boss,1)
        assert.equal(boss.d,escort.d)
        break
      case 'swarm':
        g.hurt(escort,other)
        assert.ok(boss.hp > hp)
        break
      case 'eclipse':
        g.hurt(escort,5)
        assert.equal(escort.hp,other)
        tick(g,120)
        assert.equal(pace(g,boss),3)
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
    boss.hp = boss.max * (20 + Math.floor(index / 5)) / 100
    assert.ok(!g.raging(boss))
    boss.hp -= .01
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

test('an ordinary leader already on the road survives a save from before the expansion', () => {
  const g = new Game(1)
  g.rival = null
  g.wave = g.level.waves - 1
  g.start()
  for (let i = 0; i < 1800 && !g.leader; i++) tick(g)
  const resumed = copy(g)
  assert.ok(resumed.leader)
  assert.ok(!resumed.duel)
  assert.equal(resumed.leader.hp, g.leader.hp)
})

test('old duels default to zero charge and sparks persist only within their legal range', () => {
  const legacy = snapshot(encounter(rivals[0]))
  delete legacy.duel.charge
  assert.equal(restore(legacy).duel.charge, 0)
  const g = encounter(rivals.find(r => r.id === 'flint'))
  tick(g, windup)
  g.hurt(g.duel.enemy, 20)
  assert.equal(copy(g).duel.charge, 1)
  const data = snapshot(g)
  for (const value of [-1, 1.5, 11]) {
    data.duel.charge = value
    assert.equal(restore(data), null)
  }
})
