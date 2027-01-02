import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import { enemy } from '../src/enemies.js'
import { bossAlreadyGone } from '../src/boss.js'
import { createBossFall, fallFrame } from '../src/boss-fall.js'
import { levels, waveUnits } from '../src/game.js'

test('the camera follows the fall, the reward follows impact and the camera returns', () => {
  const opening = fallFrame(0)
  assert.equal(opening.focus, 0)
  assert.equal(opening.topple, 0)
  assert.equal(fallFrame(.8).focus, 1)
  assert.equal(fallFrame(1.2).title, 0)
  assert.equal(fallFrame(1.8).title, 1)
  for (let t = 0; t < 3; t += 1 / 60) {
    const pose = fallFrame(t)
    if (pose.title > 0) {
      assert.equal(pose.topple, 1)
      assert.ok(pose.impact > 0)
    }
  }
  assert.equal(fallFrame(2.85).focus, 0)
  assert.equal(fallFrame(2.85).title, 0)
})

test('the defeated model breaks into moving pieces and releases only its own resources on skip', () => {
  const survivor = enemy('boss')
  const shared = survivor.children[0].geometry
  const original = shared.attributes.position.array.slice()
  let released = 0
  const onDispose = () => released++
  shared.addEventListener('dispose', onDispose)
  try {
    for (const age of [.12, 1.05, 1.41, 2.85]) {
      const group = new T.Group()
      const boss = Object.freeze({ d: 9, hp: 0 })
      const model = enemy('boss')
      const shadow = new T.Mesh(new T.CircleGeometry(.46, 14), new T.MeshBasicMaterial())
      model.userData.shadow = shadow
      group.add(model, shadow)
      model.position.set(1, .28, -3)
      const fall = createBossFall(boss, model)
      assert.deepEqual(fall.origin.toArray(), [1, .28, -3])
      fall.draw(age, false)
      if (age < 1.28) {
        assert.ok(model.visible)
        if (age > 1) assert.ok(model.rotation.z > .5)
      } else {
        assert.ok(!model.visible)
        const debris = group.children.at(-1)
        const vertices = debris.geometry.attributes.position
        const first = vertices.array.slice()
        assert.equal(vertices.count, model.children.reduce((sum, part) => sum + part.geometry.attributes.position.count, 0))
        assert.ok(vertices.array.every(Number.isFinite))
        assert.ok(debris.children[0].count > 20)
        fall.draw(age, true)
        assert.deepEqual(vertices.array, first)
        if (age < 2) {
          fall.draw(age + .2, true)
          assert.notDeepEqual(vertices.array, first)
        }
        debris.geometry.addEventListener('dispose', onDispose)
      }
      const before = released
      fall.dispose()
      assert.equal(released - before, age > 1.28 ? 1 : 0)
      assert.equal(group.children.length, 0)
      assert.deepEqual(shared.attributes.position.array, original)
      shadow.geometry.dispose()
      shadow.material.dispose()
    }
  } finally {
    shared.removeEventListener('dispose', onDispose)
    survivor.userData.material.dispose()
  }
})

test('a later boss in the same wave cannot restart the first close-up on reload', () => {
  const level = levels.at(-1)
  const wave = level.waves
  const roster = waveUnits(level, wave)
  const state = { level, wave, spawned: roster.length, enemies: roster.map(type => ({ type })) }
  assert.ok(bossAlreadyGone(state))
  const firstWave = Array.from({ length: wave }, (_, i) => i + 1).find(w => waveUnits(level, w).includes('boss'))
  const firstRoster = waveUnits(level, firstWave)
  const first = { level, wave: firstWave, spawned: firstRoster.length, enemies: firstRoster.map(type => ({ type })) }
  assert.equal(bossAlreadyGone(first), false)
  first.enemies.splice(firstRoster.indexOf('boss'), 1)
  assert.ok(bossAlreadyGone(first))
})
