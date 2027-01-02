import test from 'node:test'
import assert from 'node:assert/strict'
import { levels, makePath } from '../src/game.js'
import { createIntro } from '../src/intro.js'

test('every campaign flight follows its own road, pauses at the castle and pulls back', () => {
  for (const { path, scale } of levels) {
    const road = makePath(path)
    const { frame, duration } = createIntro(road, scale)
    assert.ok(duration > 4 && duration < 6.5)
    const portal = frame(0)
    assert.equal(portal.distance, 0)
    assert.ok(Math.hypot(portal.x - path[0][0], portal.z - path[0][1] + .35) < 1e-6)
    let distance = 0
    for (let i = 0; i <= 100; i++) {
      const pose = frame(i * duration / 100)
      assert.ok(pose.distance >= distance && pose.distance <= road.len)
      const [x, z] = road.at(pose.distance)
      assert.ok(Math.hypot(pose.x - x, pose.z - z) < 4 * scale)
      if (pose.retreat > 0) assert.equal(pose.distance, road.len)
      distance = pose.distance
    }
    const gate = frame(duration - 1.2)
    assert.equal(gate.retreat, 0)
    assert.equal(gate.distance, road.len)
    assert.ok(Math.hypot(gate.x - path.at(-1)[0], gate.z - path.at(-1)[1] + .69) < 1e-6)
    assert.equal(frame(duration).retreat, 1)
  }
})
