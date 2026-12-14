import test from 'node:test'
import assert from 'node:assert/strict'
import { Game, levels, types, stats, makePath, mods, waveUnits } from '../src/game.js'
import { snapshot, restore } from '../src/save.js'
import { frontier, accessible, recordResult, summary, mergeRecords } from '../src/progress.js'
import { run, fortify, cast } from '../scripts/strategy.mjs'
import plans from '../scripts/plans.mjs'

test('100 named routes, larger fields, reachable foundations and valid armies', () => {
  assert.equal(levels.length, 100)
  assert.equal(new Set(levels.map((l) => JSON.stringify(l.path))).size, 100)
  assert.equal(new Set(levels.map((l) => l.name)).size, 100)
  assert.equal(
    levels.reduce((a, l) => a + l.waves, 0),
    1258,
  )
  for (const l of levels) {
    assert.ok(l.scale > (levels[l.index - 1]?.scale || 0))
    assert.ok(l.pads.length >= (levels[l.index - 1]?.pads.length || 0))
    assert.ok(l.strength > 0)
    const road = makePath(l.path)
    for (const [j, [x, z]] of l.pads.entries()) {
      const d = road.distance(x, z)
      assert.ok(d >= 1.5 && d < 4.8, 'map ' + (l.index + 1) + ' d=' + d)
      for (const [a, b] of l.pads.slice(j + 1)) assert.ok(Math.hypot(x - a, z - b) > 2.1)
    }
    for (let w = 1; w <= l.waves; w++) assert.ok(waveUnits(l, w).length >= 9)
    assert.ok(waveUnits(l, l.waves).includes('boss'))
  }
})
for (const level of levels) {
  test('3 stars without paid or rewarded gold · ' + (level.index + 1) + ' · ' + level.name, () => {
    let spent = 0
    const result = run(level.index, plans[level.index], true, (g) => {
      assert.equal(g.reinforcements, 0)
      assert.ok(!g.treasury && g.bonusWave === undefined)
      assert.ok(g.gold >= 0)
      spent += g.towers.length
    })
    assert.ok(spent > 0)
    assert.equal(result.lives, 20)
    assert.equal(result.wave, level.waves)
  })
}
test('sequential unlock, replay never lowers records, a second rendering does not add another win', () => {
  const stars = [],
    records = {}
  for (const l of levels) {
    const i = l.index
    assert.ok(accessible(stars, i))
    assert.ok(!accessible(stars, i + 1))
    const g = new Game(i)
    g.phase = 'lost'
    g.wave = 1
    g.lives = 0
    g.kills = 4
    recordResult(records, stars, g)
    assert.equal(frontier(stars), i)
    for (const lives of [20, 1]) {
      const battle = new Game(i)
      Object.assign(battle, {
        phase: 'won',
        wave: l.waves,
        frames: lives === 20 ? 3600 : 4800,
        kills: 100,
        lives,
      })
      recordResult(records, stars, battle)
      recordResult(records, stars, battle)
    }
    assert.equal(stars[i], 3)
    assert.equal(records[i].best, 3600)
    assert.equal(records[i].lives, 20)
    assert.equal(records[i].wins, 2)
    assert.equal(records[i].kills, 204)
  }
  assert.equal(summary(records, stars).total, 300)
  assert.equal(summary(records, stars).wins, 200)
  assert.ok(!accessible(stars, 100))
  assert.equal(frontier([1, 0, 3, 3]), 1)
  assert.equal(mergeRecords(records, { 0: { wins: 3, best: 4200 } })[0].best, 3600)
})
for (const type of types)
  for (const mod of [1, 2]) {
    test('choose once and restore ' + type + ' · ' + mods[type][mod - 1][0], () => {
      const g = new Game(99)
      const pad = g.level.pads.findIndex(([x, z]) => g.road.distance(x, z) < stats[type].range)
      assert.ok(g.build(pad, type))
      const t = g.towers[0]
      assert.ok(!g.specialize(t, mod))
      assert.ok(g.upgrade(t))
      assert.ok(g.upgrade(t))
      assert.ok(g.specialize(t, mod))
      assert.ok(!g.specialize(t, 3 - mod))
      g.start()
      let fired = false
      g.emit = (k) => {
        if (k === 'fire') fired = true
      }
      for (let f = 0; f < 5000 && g.phase === 'wave' && !fired; f++) g.update(1 / 60)
      assert.ok(fired)
      const clone = restore(JSON.parse(JSON.stringify(snapshot(g))))
      assert.ok(clone)
      assert.equal(clone.towers[0].mod, mod)
      for (let i = 0; i < 90; i++) {
        g.update(1 / 60)
        clone.update(1 / 60)
      }
      assert.deepEqual(snapshot(g), snapshot(clone))
    })
  }
test('last ten maps can be restored in every wave and still won, including active effects', () => {
  for (let i = 90; i < 100; i++) {
    let g = new Game(i)
    while (g.phase === 'ready') {
      fortify(g, plans[i])
      g.start()
      for (let n = 0; n < 12000 && g.phase === 'wave'; n++) {
        if (n % 30 === 0) cast(g)
        if (n === 595 || n === 1121) {
          const state = JSON.parse(JSON.stringify(snapshot(g)))
          g = restore(state)
          assert.ok(g, i + ' save at ' + n)
          assert.deepEqual(snapshot(g), state)
        }
        g.update(1 / 60)
      }
    }
    assert.equal(g.phase, 'won')
    assert.equal(g.lives, 20)
  }
})
test('legacy battle restores with neutral upgrades and no extra gold', () => {
  const data = snapshot(new Game(4))
  data.version = 1
  for (const t of data.towers) delete t.mod
  for (const key of ['frames', 'waveFrames', 'casts', 'builds', 'reinforcements', 'specialties'])
    delete data[key]
  const g = restore(data)
  assert.equal(g.towers[0].mod, 0)
  assert.equal(g.gold, data.gold)
})

test('battle clock stops between waves, resumes after restore and resets on the next launch', () => {
  const g = new Game(0)
  g.update(1 / 60)
  assert.equal(g.frames, 0)
  g.start()
  for (let i = 0; i < 90; i++) g.update(1 / 60)
  const clone = restore(snapshot(g))
  assert.equal(clone.waveFrames, 90)
  for (let i = 0; i < 5000 && clone.phase === 'wave'; i++) clone.update(1 / 60)
  assert.equal(clone.phase, 'ready')
  const time = clone.frames
  clone.update(1 / 60)
  assert.equal(clone.waveFrames, time)
  clone.start()
  assert.equal(clone.waveFrames, 0)
  assert.equal(clone.frames, time)
})

test('the last chapter punishes a single boss breach on every map', () => {
  for (let i = 90; i < 100; i++) {
    const g = new Game(i)
    g.start()
    g.spawn('boss')
    g.enemies[0].d = g.road.len - 0.551
    g.update(1 / 60)
    assert.equal(g.lives, 0)
    assert.equal(g.phase, 'lost')
  }
})
test('victories using benefits earn stars but do not count as unaided wins', () => {
  const records = {},
    stars = []
  for (const bonus of [{ bonusWave: 0 }, { treasury: true }, { reinforcements: 100 }, {}]) {
    const g = new Game(0)
    Object.assign(g, { phase: 'won', wave: 5, frames: 60 }, bonus)
    recordResult(records, stars, g)
    assert.equal(stars[0], 3)
  }
  assert.equal(records[0].clean, 1)
  assert.equal(records[0].wins, 4)
})
