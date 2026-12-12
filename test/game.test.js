import test from 'node:test'
import assert from 'node:assert/strict'
import { Game, levels, stats } from '../src/game.js'

// Prioritize pads with the longest stretch of road in reach. Max out one
// tower before moving to the next, saving any leftover gold between waves.
function fortify(game) {
  const road = Array.from({ length: Math.ceil(game.road.len * 4) }, (_, i) => game.road.at(i / 4))
  const pads = game.level.pads.map(([x, z], id) => ({
    id,
    coverage: road.filter(([u, v]) => Math.hypot(x - u, z - v) < 3.7).length,
  }))
  for (const { id } of pads.sort((a, b) => b.coverage - a.coverage)) {
    let tower = game.towers.find((t) => t.id === id)
    if (!tower) {
      if (!game.build(id, 'cannon')) return
      tower = game.towers.at(-1)
    }
    while (tower.lvl < 3) {
      if (!game.upgrade(tower)) return
    }
  }
}

function aimMeteor(game) {
  if (game.cooldown || !game.enemies.length) return
  const targets = game.enemies.map((e) => {
    const [x, z] = game.road.at(e.d + 0.5)
    const count = game.enemies.filter((a) => Math.hypot(a.x - x, a.z - z) < 2.35).length
    return { x, z, count }
  })
  const best = targets.sort((a, b) => b.count - a.count)[0]
  if (best.count >= 5 || !game.queue.length) game.spell(best.x, best.z)
}

function playWave(game, defend = false) {
  game.start()
  assert.equal(game.phase, 'wave')
  for (let frame = 0; frame < 90 * 60 && game.phase === 'wave'; frame++) {
    if (defend) aimMeteor(game)
    game.update(1 / 60)
  }
  assert.notEqual(game.phase, 'wave', 'wave did not finish within 90 seconds')
}

for (let i = 0; i < 10; i++) {
  test(`level ${i + 1} can be won using earned gold and meteors`, () => {
    const game = new Game(i)
    for (let wave = 1; wave <= levels[i].waves; wave++) {
      fortify(game)
      playWave(game, true)
      assert.equal(game.wave, wave)
      assert.ok(game.lives > 0 && game.gold >= 0)
      assert.equal(game.phase, wave === levels[i].waves ? 'won' : 'ready')
    }
  })
}

test('an undefended castle falls and cannot start another wave', () => {
  const game = new Game(0)
  for (const tower of game.towers.slice()) game.sell(tower)
  for (let i = 0; i < game.level.waves && game.phase === 'ready'; i++) playWave(game)
  assert.equal(game.lives, 0)
  game.start()
  assert.equal(game.phase, 'lost')
})

test('building, upgrading and selling charge or refund exactly once', () => {
  const game = new Game(0)
  const initial = game.gold
  assert.ok(game.build(0, 'archer'))
  assert.equal(game.build(0, 'archer'), false)
  const tower = game.towers.at(-1)
  let cost = stats.archer.cost
  for (const level of [2, 3]) {
    cost += tower.upgrade
    assert.ok(game.upgrade(tower))
    assert.equal(tower.lvl, level)
  }
  assert.equal(game.upgrade(tower), false)
  assert.equal(game.build(1, 'storm'), false)
  assert.equal(game.gold, initial - cost)
  game.sell(tower)
  game.sell(tower)
  assert.equal(game.gold, initial - cost + Math.floor(cost * 0.7))
  assert.equal(game.upgrade(tower), false)
})

test('meteors require an active wave, hit after a delay and have a cooldown', () => {
  const game = new Game(0)
  const origin = game.road.at(0)
  assert.equal(game.spell(...origin), false)
  game.start()
  game.start()
  assert.equal(game.wave, 1)
  assert.ok(game.spell(...origin))
  assert.equal(game.spell(...origin), false)
  assert.equal(game.kills, 0)
  for (let i = 0; i < 30; i++) game.update(1 / 60)
  assert.equal(game.kills, 1)
  assert.ok(game.cooldown > 0)
})
