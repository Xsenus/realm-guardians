import test from 'node:test'
import assert from 'node:assert/strict'
import { Game, towerStats } from '../src/game.js'

// Isolate each specialization from terrain, theme modifiers and other towers.
function volley(type, mod, positions = [1], prepare = () => {}) {
  const g = new Game(99)
  g.traits.clear()
  assert.ok(g.build(0, type))
  const t = g.towers[0]
  assert.ok(g.upgrade(t))
  assert.ok(g.upgrade(t))
  assert.ok(g.specialize(t, mod))
  g.start()
  for (const [index, distance] of positions.entries()) {
    g.spawn('guard')
    Object.assign(g.enemies[index], { hp: 5000, max: 5000, d: 10 - index, x: t.x + distance, z: t.z })
  }
  prepare(g.enemies)
  g.attack(t)
  for (const shot of g.shots) g.impact(shot)
  return { g, t, units: g.enemies, damage: g.enemies.map((e) => 5000 - e.hp) }
}
test('archer chooses speed or bonus damage against heavy units', () => {
  const rapid = volley('archer', 1)
  const hunter = volley('archer', 2)
  assert.equal(rapid.t.delay, hunter.t.delay * 0.65)
  assert.equal(hunter.damage[0], 2 * rapid.damage[0])
})
test('cannon shrapnel reaches beyond the normal blast or concussion slows the group', () => {
  const wide = volley('cannon', 1, [0.4, 1, 2.3])
  const stun = volley('cannon', 2, [0.4, 1, 2.3])
  assert.deepEqual(wide.damage, [wide.t.damage, wide.t.damage, wide.t.damage])
  assert.equal(stun.damage[2], 0)
  assert.equal(stun.units[1].slow, 1.3)
  assert.equal(wide.units[0].slow, 0)
})
test('frost can chill a cluster or deeply slow a single enemy', () => {
  const area = volley('frost', 1, [0.5, 1.5])
  const deep = volley('frost', 2, [0.5, 1.5])
  assert.ok(area.units.every((e) => e.slow > 0 && !e.deep))
  assert.deepEqual(
    deep.units.map((e) => e.deep),
    [2.05, 0],
  )
})
test('storm can reach five targets or deal double damage on its first hit', () => {
  const chain = volley('storm', 1, [0.1, 0.2, 0.3, 0.4, 0.5, 0.6])
  const burst = volley('storm', 2, [0.1, 0.2, 0.3, 0.4, 0.5, 0.6])
  assert.equal(chain.damage.filter(Boolean).length, 5)
  assert.equal(burst.damage.filter(Boolean).length, 3)
  assert.equal(burst.damage[0], chain.damage[0] * 2)
})
test('poison spores spread, toxin doubles damage over time without spreading', () => {
  const spores = volley('venom', 1, [1, 2])
  const toxin = volley('venom', 2, [1, 2])
  assert.equal(spores.units[1].poison, 3)
  assert.equal(toxin.units[1].poison, 0)
  assert.equal(toxin.units[0].venom, spores.units[0].venom * 2)
})
test('solar range, bonus damage and execute threshold', () => {
  const zenith = volley('solar', 1, [6])
  const finisher = volley('solar', 2, [6])
  assert.ok(Math.abs(zenith.damage[0] - zenith.t.damage * 1.2) < 0.001)
  assert.equal(finisher.damage[0], 0)
  const weak = volley('solar', 2, [1], ([e]) => {
    e.hp = 2000
  })
  assert.equal(weak.units[0].hp, 2000 - weak.t.damage * 2)
})
test('volcano slows its whole area or covers a larger radius', () => {
  const magma = volley('quake', 1, [1, 2, 4])
  const caldera = volley('quake', 2, [1, 2, 4])
  assert.deepEqual(
    magma.units.map((e) => e.slow),
    [1, 1, 0],
  )
  assert.equal(caldera.damage[2], caldera.t.damage)
  assert.equal(caldera.t.range, towerStats('quake', 3).range + 0.85)
})
test('runes spread or boost a single marked target, including meteor damage', () => {
  const echo = volley('rune', 1, [1, 2])
  const seal = volley('rune', 2, [1, 2])
  assert.equal(echo.units[1].mark, 4)
  assert.equal(seal.units[1].mark, 0)
  const hp = seal.units[0].hp
  seal.g.hurt(seal.units[0], 100, true)
  assert.equal(hp - seal.units[0].hp, 185)
})

test('prism splits between distinct enemies and can concentrate on the first', () => {
  const wide = volley('prism', 1, [0.2, 0.4, 0.6, 0.8, 1, 1.2])
  const strong = volley('prism', 2, [0.2, 0.4, 0.6, 0.8])
  assert.equal(wide.damage.filter(Boolean).length, 5)
  assert.equal(strong.damage.filter(Boolean).length, 3)
  assert.ok(Math.abs(strong.damage[0] - strong.t.damage * 1.8) < 0.001)
})
test('chrono rewinds a target only once in three seconds and scales down against bosses', () => {
  const {
    g,
    t,
    units: [e],
  } = volley('chrono', 1)
  assert.equal(e.d, 6.8)
  assert.equal(e.rewind, 3)
  Object.assign(e, { x: t.x, z: t.z })
  g.attack(t)
  assert.equal(e.d, 6.8)
  const boss = volley('chrono', 2, [1], ([e]) => {
    e.type = 'boss'
  })
  assert.equal(boss.units[0].d, 9.6)
  assert.ok(boss.units[0].slow > 0)
})
test('moon prioritizes wounded enemies and pays only on a finishing blow', () => {
  const shot = volley('moon', 1, [1, 2], ([, e]) => {
    e.hp = 2
  })
  assert.equal(shot.damage[0], 0)
  assert.equal(shot.g.gold, 770 - shot.t.spent + shot.units[1].gold)
  assert.equal(shot.g.kills, 1)
  const two = volley('moon', 2, [0.8, 1, 1.4])
  assert.equal(two.damage.filter(Boolean).length, 2)
  assert.ok(Math.abs(two.damage[1] - 0.7 * two.damage[0]) < 0.001)
})
test('salute changes burst radius or triples direct damage', () => {
  const large = volley('salute', 1, [0.5, 1, 2.8])
  const direct = volley('salute', 2, [0.5, 1, 2.8])
  assert.equal(large.damage[2], large.t.damage)
  assert.equal(direct.damage[2], 0)
  assert.equal(direct.damage[0], direct.t.damage * 3)
})
