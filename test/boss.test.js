import test from 'node:test'
import assert from 'node:assert/strict'
import { levels, waveUnits } from '../src/game.js'
import { newPractice } from '../src/tutorial.js'
import { tower } from '../src/towers.js'
import { enemy } from '../src/enemies.js'
import { bossIdentity, createBossIntro } from '../src/boss.js'

test('one entrance per attempt and a distinct repeatable name for every boss, including reinforcements', () => {
  for (const level of [...levels, newPractice().level, newPractice(undefined, true).level]) {
    const seen = new Set()
    for (let wave = 1; wave <= level.waves; wave++) {
      for (const [i, type] of waveUnits(level, wave).entries()) {
        if (type !== 'boss') continue
        const state = { level, wave, spawned: i + 1 }
        const { first, name } = bossIdentity(state)
        assert.equal(first, seen.size === 0)
        assert.match(name, /^\p{Lu}\p{L}+ \p{Lu}/u)
        assert.ok(!seen.has(name))
        assert.deepEqual(bossIdentity({ ...state }), { first, name })
        seen.add(name)
      }
    }
    assert.ok(seen.size > 0)
  }
})

test('skipping the entrance restores nearby towers, troops and their shadows', () => {
  const cannon = tower('cannon', 3, 2)
  const guard = enemy('guard')
  const shadow = guard.userData.shadow = { visible: true }
  const { fade } = createBossIntro({}, 1, [cannon, guard])
  const materials = new Set()
  for (const root of [cannon, guard]) root.traverse(child => {
    if (child.isMesh) materials.add(child.material)
  })
  assert.ok(materials.size > 1)
  for (const focus of [.37, 1]) {
    fade(focus)
    for (const root of [cannon, guard, shadow]) assert.equal(root.visible, focus < 1)
    for (const mat of materials) assert.equal(mat.opacity, 1 - focus)
    fade(0)
    for (const root of [cannon, guard, shadow]) assert.ok(root.visible)
    for (const mat of materials) {
      assert.equal(mat.opacity, 1)
      assert.equal(mat.transparent, false)
    }
  }
})

test('the portal charges before the leap, then the landing reveals the title and the camera pulls back', () => {
  const { duration, frame } = createBossIntro({}, 1)
  assert.equal(frame(0).focus, 0)
  assert.ok(frame(.78).charge > .9)
  assert.equal(frame(.78).emerge, 0)
  assert.equal(frame(1).focus, 1)
  assert.ok(frame(1).leap > 0 && frame(1).leap < 1)
  assert.equal(frame(1).title, 0)
  assert.equal(frame(2).title, 1)
  for (let t = 0; t < duration; t += 1 / 60) {
    const pose = frame(t)
    if (pose.title > 0) {
      assert.equal(pose.leap, 1)
      assert.ok(pose.impact > 0)
    }
  }
  for (const t of [duration, duration + .25]) {
    assert.equal(frame(t).title, 0)
    assert.equal(frame(t).focus, 0)
    assert.equal(frame(t).advance, 0)
    assert.equal(frame(t).emerge, 1)
  }
})
