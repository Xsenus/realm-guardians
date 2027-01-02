import assert from 'node:assert/strict'
import test from 'node:test'
import { victoryDuration, victorySounds } from '../src/victory.js'

test('three launches and bursts finish before the results even on slow or paused frames', () => {
  for (const dt of [1 / 60, 1 / 30, .11, .25]) {
    const launches = [], bursts = []
    for (let age = 0; age < victoryDuration; age += dt) {
      victorySounds(age, 0, () => assert.fail('resize replayed a sound'))
      victorySounds(age, dt, sound => {
        if (sound === 'firework') launches.push(age + dt)
        if (sound === 'saluteImpact') bursts.push(age + dt)
      })
    }
    assert.equal(launches.length, 3)
    assert.equal(bursts.length, 3)
    assert.ok(launches.every((time, i) => time < bursts[i]))
    assert.ok(bursts.at(-1) + .5 < victoryDuration)
  }
})
