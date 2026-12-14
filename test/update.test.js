import test from 'node:test'
import assert from 'node:assert/strict'
import { Game, levels, health } from '../src/game.js'
import { restore, snapshot } from '../src/save.js'
import { forecast, outage } from '../src/weather.js'
import { library, playlist } from '../src/music.js'
import { previousStrength } from '../src/tuning.js'

test('first wave waits, subsequent waves launch after exactly seven seconds and survive reload', () => {
  let g = new Game(0)
  for (let i = 0; i < 1000; i++) g.countdown()
  assert.equal(g.wave, 0)
  g.start()
  while (g.phase === 'wave') g.update(1/60)
  for (let i = 0; i < 175; i++) g.countdown()
  g = restore(snapshot(g))
  assert.equal(g.intermission, 245)
  for (let i = 0; i < 244; i++) g.countdown()
  assert.equal(g.phase, 'ready')
  g.countdown()
  assert.equal(g.wave, 2)
  assert.equal(g.phase, 'wave')
  for (let i = 0; i < 600; i++) g.countdown()
  assert.equal(g.wave, 2)
})
test('every route has its own hazard timetable and a final event', () => {
  const schedules = new Set()
  for (const l of levels) {
    const plan = Array.from({ length: l.waves }, (_, i) => forecast(l, i + 1))
    assert.equal(plan[0], null)
    assert.ok(plan.at(-1))
    schedules.add(JSON.stringify(plan.map(e => e && [e.code, e.start, e.end])))
  }
  assert.equal(schedules.size, 100)
})
test('a rockfall disables one tower and repairs it automatically', () => {
  const g = new Game(1)
  g.wave = g.level.baseWaves - 1
  g.start()
  assert.equal(g.event.code, 'b')
  const disabled = () => g.towers.filter(t => outage(t, g.towers, g.weather))
  while (g.waveFrames < g.event.start) g.update(1/60)
  assert.equal(disabled().length, 1)
  const frozen = disabled()[0], timer = frozen.timer
  g.update(1/60)
  assert.equal(frozen.timer, timer)
  while (g.waveFrames < g.event.end) g.update(1/60)
  assert.equal(disabled().length, 0)
})
test('pre-update waves preserve enemy health percentages on retuned maps', () => {
  const g = new Game(99)
  g.start()
  g.spawn(g.queue.shift())
  const data = snapshot(g)
  delete data.balance
  delete data.intermission
  const enemy = data.enemies[0]
  enemy.hp = health(enemy.type, 99, 1, previousStrength[99]) / 2
  const clone = restore(data)
  assert.equal(clone.enemies[0].hp, clone.enemies[0].max / 2)
})
test('fifty individual themes, shuffled five at a time, no adjacent duplicates', () => {
  assert.equal(new Set(library.flat().map(t => t.name)).size, 50)
  assert.equal(new Set(library.flat().map(t => JSON.stringify(t.notesByBar))).size, 50)
  const choose = playlist(() => 0.63)
  for (const [index, book] of library.entries()) {
    const heard = Array.from({ length: 10 }, () => choose(index, true))
    assert.equal(new Set(heard.slice(0,5)).size, 5)
    assert.equal(new Set(heard.slice(5)).size, 5)
    assert.notEqual(heard[4], heard[5])
    for (const song of heard) {
      assert.ok(book.includes(song))
      for (const bar of song.notesByBar) assert.ok([...bar.melody, ...bar.chord].every(Number.isFinite))
    }
  }
})
