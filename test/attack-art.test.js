import test from 'node:test'
import assert from 'node:assert/strict'
import { enemy } from '../src/enemies.js'
import { Effects } from '../src/fx.js'
import { pose, statusArt } from '../src/strike.js'
import { types, shotDuration, towerStats } from '../src/game.js'
import { isNew } from '../src/roster.js'

// Check the actual canvas commands without needing a GPU or storing image fixtures.
function canvasProbe() {
  const commands = []
  let depth = 0
  const ctx = new Proxy({}, {
    get(obj, key) {
      if (key in obj) return obj[key]
      return (...args) => {
        for (const n of args) if (typeof n === 'number') assert.ok(Number.isFinite(n), key)
        if (key === 'ellipse' || key === 'arc') assert.ok(args[2] >= 0, key)
        if (key === 'ellipse') assert.ok(args[3] >= 0, key)
        if (key === 'save') depth++
        if (key === 'restore') assert.ok(--depth >= 0)
        if (key === 'createRadialGradient') return { addColorStop() {} }
        commands.push(key)
      }
    },
  })
  return { getContext: () => ctx, commands, depth: () => depth }
}

test('all tower ranks and both branches animate a moving target and settle cleanly', () => {
  for (const type of types) for (let stage = 1; stage <= 5; stage++) {
    const lvl = Math.min(stage, 3), mod = stage - lvl
    const tower = { type, x: -1, z: 0, lvl, ...towerStats(type, lvl, mod) }
    const target = { type: 'guard', x: 1, z: 0 }
    const model = enemy(target.type)
    const view = {
      px: 34, screen: (x, z, h) => [x * 34, (z - h) * 24],
      mobs: new Map([[target, model]]),
      towerObjs: new Map([[tower, { userData: { angle: 1.3, muzzleY: 1.8 } }]]),
    }
    const canvas = canvasProbe()
    const fx = new Effects(view, canvas)
    const duration = shotDuration(type)
    const shot = { type, lvl, tower, target, chain: [target], duration, time: duration, mod }
    const flying = isNew(type) || ['archer', 'cannon', 'frost', 'salute'].includes(type)
    model.position.set(1.3, .28, 0)
    fx.fire(shot)
    if (flying) {
      assert.equal(model.userData.strike, undefined)
      for (let f = 0; f < 6; f++) {
        shot.time = duration * (1 - f / 6)
        model.position.x += .05
        fx.shot(shot, view.px)
        fx.animate(duration / 6, view.px)
      }
      fx.impact(shot)
    }
    assert.equal(model.userData.strike.type, type)
    const dt = 1 / 30
    for (let frame = 0; frame < 45; frame++) {
      model.userData.tick(frame * dt, frame * .04)
      pose(model, target, dt)
      fx.animate(dt, view.px)
      if (frame === 3) {
        assert.notEqual(model.children[0].scale.y, 1)
        statusArt(fx, { ...target, mark: 1, slow: 1, poison: 1 }, model, view.px, frame * dt)
      }
    }
    assert.ok(canvas.commands.length > 30, type)
    assert.equal(canvas.depth(), 0, type)
    assert.equal(fx.list.length, 0, type)
    assert.equal(model.userData.strike, null)
    assert.equal(model.children[0].scale.y, 1)
    assert.equal(model.userData.material.emissive.getHex(), 0)
    assert.deepEqual(target, { type: 'guard', x: 1, z: 0 })
    model.userData.material.dispose()
  }
})

test('the impact stays on the last visible lane and bridge height after a lethal hit', () => {
  const e = { x: 3, z: 2 }
  const position = { x: 3.36, y: .28, z: 1.9 }
  const mobs = new Map([[e, { position, userData: { height: 1.5 } }]])
  const fx = new Effects({ mobs, screen: (...args) => args }, canvasProbe())
  const live = fx.body(e)
  assert.deepEqual(live, [position.x, position.z, .28 + 1.5 * .51])
  fx.departed.set(e, { ...position, height: 1.5 })
  mobs.delete(e)
  assert.deepEqual(fx.body(e), live)
})
