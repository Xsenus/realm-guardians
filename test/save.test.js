import test from 'node:test'
import assert from 'node:assert/strict'
import { Game, levels, stats } from '../src/game.js'
import { archiveBattle, availableBattles, snapshot, restore } from '../src/save.js'

const save = (game) => JSON.parse(JSON.stringify(snapshot(game)))
function advance(game, frames) {
  for (let i = 0; i < frames; i++) game.update(1 / 60)
}

test('archived battles are validated and scoped to the active profile and its current access', () => {
  const data = new Map([['p', 'active'], ['p:locked:bad', '{'], ['p:locked:future', '{"battle":{"version":99}}']])
  const storage = {
    get length() { return data.size },
    key: i => [...data.keys()][i],
    getItem: key => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value),
  }
  const game = new Game(49)
  game.start()
  const profile = { stars: [2], records: { 0: { wins: 1 } }, battle: save(game) }
  archiveBattle(storage, 'p', 'active', profile)
  archiveBattle(storage, 'p2', null, profile)
  assert.equal(storage.getItem('p'), 'active')
  assert.deepEqual(availableBattles(storage, 'p', i => i < 49), [])
  const copies = availableBattles(storage, 'p', () => true)
  assert.equal(copies.length, 1)
  assert.deepEqual(JSON.parse(copies[0].raw), profile)
  assert.equal(copies[0].index, 49)
  assert.equal(copies[0].wave, 1)
  assert.throws(() => archiveBattle(storage, 'p', 'stale', profile))
  storage.setItem = () => { throw Error('Quota exceeded') }
  archiveBattle(storage, 'p', 'active', profile)
  assert.throws(() => archiveBattle(storage, 'p', 'active', { ...profile, stars: [3] }))
  assert.deepEqual(availableBattles(storage, 'p', () => true), copies)
  assert.equal(storage.getItem('p'), 'active')
})

test('ready levels restore tower investments without firing build or upgrade events', () => {
  for (const level of levels) {
    const game = new Game(level.index)
    if (!game.towers.length) game.build(0,'quake')
    game.upgrade(game.towers[0])
    const events = []
    const copy = restore(save(game), (key) => events.push(key))
    assert.deepEqual(copy.towers, game.towers)
    assert.deepEqual(snapshot(copy), snapshot(game))
    assert.deepEqual(events, [])
    game.sell(game.towers[0])
    copy.sell(copy.towers[0])
    assert.equal(copy.gold, game.gold)
    assert.deepEqual(events, ['sell'])
  }
})

test('a mid-wave save gives identical combat, queued spawns and rewards through the next wave', () => {
  const events = [],
    resumed = []
  const render = (log) => (key, value) => {
    if (key === 'fire') value.origin = { x: value.tower.x + 0.53, z: value.tower.z, h: 1.3 }
    log.push(key)
  }
  const game = new Game(0, render(events))
  game.build(0, 'cannon')
  game.build(1, 'frost')
  game.start()
  advance(game, 121)
  assert.ok(game.shots.length && game.queue.length && game.enemies.some((e) => e.slow > 0))
  game.spell(...game.road.at(1))
  events.length = 0
  const copy = restore(save(game), render(resumed))
  assert.deepEqual(resumed, [])
  assert.deepEqual(copy.shots, game.shots)
  assert.ok(copy.enemies.includes(copy.shots[0].target))
  assert.equal(copy.shots[0].chain[0], copy.shots[0].target)
  assert.ok(copy.towers.includes(copy.shots[0].tower))
  for (let i = 0; i < 500 && game.phase === 'wave'; i++) {
    advance(copy, 10)
    advance(game, 10)
    assert.deepEqual(snapshot(copy), snapshot(game))
    assert.deepEqual(copy.queue, game.queue)
    assert.deepEqual(copy.enemies, game.enemies)
  }
  assert.equal(game.phase, 'ready')
  assert.deepEqual(resumed, events)
  const between = restore(save(copy), render(resumed))
  game.start()
  between.start()
  advance(game, 240)
  advance(between, 240)
  assert.deepEqual(snapshot(between), snapshot(game))
  assert.deepEqual(resumed, events)
})

test('sold towers, upgraded towers and eliminated targets retain in-flight shot details', () => {
  const game = new Game(0)
  game.build(0, 'cannon')
  game.start()
  advance(game, 8)
  const shot = game.shots[0]
  game.upgrade(shot.tower)
  assert.equal(shot.lvl, 1)
  assert.equal(shot.tower.lvl, 2)
  assert.notEqual(shot.damage, shot.tower.damage)
  game.sell(shot.tower)
  game.build(0, 'archer')
  game.hurt(shot.target, shot.target.hp)
  advance(game, 1)
  const copy = restore(save(game))
  assert.equal(copy.enemies.length, 0)
  assert.equal(copy.shots[0].target.hp, 0)
  assert.equal(copy.shots[0].damage, shot.damage)
  assert.equal(copy.shots[0].lvl, 1)
  assert.deepEqual(copy.shots[0].tower, shot.tower)
  assert.equal(copy.towers.at(-1).type, 'archer')
  assert.ok(Number.isFinite(copy.shots[0].origin.h))
  advance(game, 180)
  advance(copy, 180)
  assert.deepEqual(snapshot(copy), snapshot(game))
})

test('invalid or incompatible saves are ignored and text is derived from game rules', () => {
  const game = new Game(0)
  game.build(0, 'cannon')
  game.start()
  advance(game, 8)
  for (const input of [null, undefined, '', 1, {}, [], { version: 1 }]) assert.equal(restore(input), null)
  const edits = [
    (s) => s.version++,
    (s) => (s.index = 100),
    (s) => (s.phase = 'won'),
    (s) => (s.wave = 0),
    (s) => (s.lives = -1),
    (s) => (s.gold = '<script>'),
    (s) => (s.kills = 5.5),
    (s) => (s.cooldown = Infinity),
    (s) => (s.timer = NaN),
    (s) => (s.spawned = 90),
    (s) => s.towers.push(s.towers[0]),
    (s) => (s.towers[0].id = -1),
    (s) => (s.towers[0].type = '__proto__'),
    (s) => (s.towers[0].lvl = 4),
    (s) => (s.enemies[0].hp = 1e12),
    (s) => (s.enemies[0].type = 'constructor'),
    (s) => (s.enemies[0].d = '0'),
    (s) => (s.shots[0].origin.h = null),
    (s) => (s.shots[0].time = 3),
    (s) => (s.shots[0].type = '<img>'),
    (s) => (s.shots[0].target = -1),
    (s) => (s.shots[0].tower = {}),
    (s) => (s.shots = Array(500).fill(s.shots[0])),
  ]
  for (const edit of edits) {
    const corrupt = save(game)
    edit(corrupt)
    assert.equal(restore(corrupt), null, String(edit))
  }
  const state = save(game)
  state.towers[0].name = '<img>'
  state.enemies[0].gold = 'bogus'
  const safe = restore(state)
  assert.equal(safe.towers[0].name, stats[safe.towers[0].type].name)
  assert.equal(safe.enemies[0].gold, game.enemies[0].gold)
})
