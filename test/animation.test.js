import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import { types, units } from '../src/game.js'
import { tower } from '../src/towers.js'
import { enemy, portraitCamera } from '../src/enemies.js'
import { allRivals as rivals } from '../src/rivals.js'
import { castle, portal } from '../src/landmarks.js'
import { react, pose } from '../src/strike.js'
import { createBossFall } from '../src/boss-fall.js'
import { MobBatch } from '../src/mob-batch.js'
import { TowerBatch } from '../src/tower-batch.js'

// Catch bad coordinates before they disappear inside a WebGL draw call.
function inspect(root, label, vertices = false) {
  root.updateMatrixWorld(true)
  const matrices = []
  root.traverse(node => {
    if (!node.isMesh) return
    matrices.push(...node.matrixWorld.elements)
    if (vertices) {
      assert.ok(node.geometry.attributes.position.count > 0, label)
      for (const attr of Object.values(node.geometry.attributes))
        assert.ok(attr.array.every(Number.isFinite), label)
    }
  })
  assert.ok(matrices.length && matrices.every(Number.isFinite), label)
  assert.ok(!new T.Box3().setFromObject(root).isEmpty(), label)
  return matrices
}

test('every tower aims and fires at all three levels and with both specializations', () => {
  for (const type of types) for (const [level, mod] of [[1], [2], [3], [3, 1], [3, 2]]) {
    const model = tower(type, level, mod)
    const label = [type, level, mod].join(' ')
    const start = inspect(model, label, true)
    assert.ok(model.userData.recovery > 0)
    model.userData.tick(.32, -1.5, 1)
    const fire = inspect(model, label)
    model.userData.tick(.71, -.85, .45)
    const settle = inspect(model, label)
    assert.ok(start.some((v, i) => v !== fire[i] || v !== settle[i]), label)
    model.userData.tick(12, 0, 0)
    inspect(model, label)
  }
})

test('portal, castle and every lord keep valid geometry through walking, casting, hits and shattering', () => {
  for (const r of [null, ...rivals]) {
    const gate = portal(r)
    gate.userData.tick(1.47)
    inspect(gate, r?.id ?? 'portal', true)
    const model = enemy('boss', r)
    const shadow = new T.Mesh(new T.CircleGeometry(), new T.MeshBasicMaterial())
    model.userData.shadow = shadow
    const group = new T.Group()
    group.add(model, shadow)
    const boss = { type: 'boss', d: 2, x: 0, z: 0 }
    const label = r?.id ?? 'boss'
    const initial = inspect(model, label, true)
    model.userData.tick(.5, 2, 1)
    assert.notDeepEqual(inspect(model, label), initial, label)
    react({ view: { mobs: new Map([[boss, model]]) } },
      { type: 'cannon', lvl: 3, chain: [boss], tower: { x: 2, z: 1 } }, '#ff3322')
    for (let frame = 0; frame < 30; frame++) {
      model.userData.tick(frame / 60, 2 + frame / 60)
      pose(model, boss, 1 / 60)
    }
    assert.ok(!model.userData.strike)
    if (r?.id === 'burrow') {
      model.position.y = .28
      model.userData.tick(.55, 2, 0, 1)
      assert.ok(new T.Box3().setFromObject(model, true).max.y < .28)
      assert.equal(model.userData.material.clippingPlanes[0].constant, -.28)
    }
    const fall = createBossFall(boss, model)
    for (const time of [.4, 1.2, 1.4, 2.45]) {
      fall.draw(time, false)
      if (r?.id === 'burrow') assert.equal(model.userData.depth, 0)
      inspect(group, label, time > 1.3)
    }
    fall.dispose()
    assert.equal(group.children.length, 0)
  }
  const fort = castle()
  fort.userData.tick(1.47)
  inspect(fort, 'castle', true)
})

test('a crowded wave preserves individual poses, status glows and fallback models', () => {
  const scene = new T.Scene()
  const crowd = new MobBatch(scene, new T.CircleGeometry(), new T.MeshBasicMaterial(), 10)
  const mobs = new Map()
  for (const type of [...Object.keys(units), ...Object.keys(units), 'guard']) {
    const model = enemy(type)
    const u = model.userData
    u.shadow = new T.Group()
    scene.add(model, u.shadow)
    model.position.x = mobs.size * .5
    u.tick(.2, mobs.size)
    model.rotation.y = mobs.size * .31
    model.children[0].scale.set(1.05,.86,1.05)
    model.children[0].rotation.x = .18
    model.children[1].rotation.z = -.23
    u.material.emissive.setRGB(mobs.size / 16, 0, .5)
    mobs.set({ type }, model)
  }
  scene.updateMatrixWorld(true)
  crowd.collect(mobs)
  assert.equal(crowd.shadows.count, 10)
  assert.ok([...mobs.values()].at(-1).visible)
  for (const [e, model] of mobs) {
    if (e.type === 'boss' && !e.rival) assert.ok(!model.visible)
    if (model.visible) continue
    const {mesh,glow,torso,skull,body,neck,stride} = crowd.types.get(e.type)
    const index = model.position.x >= 2.5 ? 1 : 0
    assert.equal(glow.getX(index),model.userData.material.emissive.r)
    const matrix = new T.Matrix4()
    mesh.getMatrixAt(index,matrix)
    const {position,joint} = mesh.geometry.attributes
    const seen = new Set()
    // Reconstruct every vertex with the packed pose used by the shader,
    // including the non-uniform torso scale from a hit.
    for(let i=0;i<position.count;i++) {
      const part=joint.getX(i)
      seen.add(part)
      const point=new T.Vector3().fromBufferAttribute(position,i)
      const expected=point.clone().applyMatrix4(model.children[part].matrixWorld)
      if(part===0) {
        point.multiply(new T.Vector3().fromBufferAttribute(body,index))
        point.applyQuaternion(new T.Quaternion().fromBufferAttribute(torso,index))
        point.y+=body.getW(index)
      } else if(part===1) {
        point.applyQuaternion(new T.Quaternion().fromBufferAttribute(skull,index))
        point.y+=neck.getX(index)
        point.z+=neck.getY(index)
      } else {
        point.y+=part===2 ? stride.getX(index) : stride.getZ(index)
        point.z+=part===2 ? stride.getY(index) : stride.getW(index)
      }
      assert.ok(point.applyMatrix4(matrix).distanceTo(expected)<1e-5,e.type)
    }
    assert.equal(seen.size,4)
    assert.equal(crowd.layer.children.length,crowd.types.size+1)
  }
  crowd.restore()
  assert.ok(!crowd.layer.visible)
  assert.ok([...mobs.values()].every(m => m.visible && m.userData.shadow.visible))
})

test('tower instances preserve individual aim and recoil and release only the batch', () => {
  const scene = new T.Scene()
  const batch = new TowerBatch(scene)
  for (const type of types) for (const [lvl, mod] of [[1], [2], [3], [3, 1], [3, 2]]) {
    const towers = new Map()
    const sources = []
    for (let i = 0; i < 2; i++) {
      const model = tower(type, lvl, mod)
      model.position.set(i * 5, .15, -i)
      model.userData.tick(.2 + i, 1 - i, i)
      model.updateMatrixWorld(true)
      towers.set({ type, lvl, mod }, model)
      const meshes = []
      model.traverse(o => { if (o.isMesh) meshes.push(o) })
      sources.push(meshes)
    }
    batch.collect(towers)
    const parts = batch.layer.children
    assert.equal(parts.length, sources[0].length, type)
    let freed = 0
    const count = parts.length
    for (const [j, part] of parts.entries()) {
      part.addEventListener('dispose', () => freed++)
      part.geometry.addEventListener('dispose', () => assert.fail('freed source geometry'))
      let visible = 0
      for (let i = 0; i < 2; i++) {
        const source = sources[i][j]
        assert.deepEqual(part.geometry.attributes.position.array, source.geometry.attributes.position.array, type)
        const m = new T.Matrix4()
        if (!source.visible || !source.parent.visible) continue
        part.getMatrixAt(visible++, m)
        assert.deepEqual(m.elements, source.matrixWorld.elements.map(Math.fround), type)
      }
      assert.equal(part.count, visible)
    }
    for (const model of towers.values()) assert.equal(model.visible, false)
    if (type==='archer') {
      const bolt = sources[0].findIndex(o=>o.parent.name==='Arrows')
      assert.equal(parts[bolt].count,1)
      batch.restore()
      for(const model of towers.values())model.userData.tick(2,0,1)
      batch.collect(towers)
      assert.equal(parts[bolt].count,0)
      batch.restore()
      for(const model of towers.values())model.userData.tick(3,0,0)
      batch.collect(towers)
      assert.equal(parts[bolt].count,2)
    }
    batch.restore()
    for (const model of towers.values()) assert.ok(model.visible)
    batch.clear()
    batch.clear()
    assert.equal(freed, count)
  }
})

test('every portrait fits the square including horns, wings and weapons', () => {
  const inspectPortrait = (type, rival) => {
    const model = enemy(type, rival)
    const camera = portraitCamera(model)
    const bounds = new T.Box3()
    const vertex = new T.Vector3()
    for (const part of model.children) {
      const positions = part.geometry.attributes.position
      for (let i = 0; i < positions.count; i++)
        bounds.expandByPoint(vertex.fromBufferAttribute(positions,i).applyMatrix4(part.matrixWorld).project(camera))
    }
    const { min, max } = bounds
    const label = rival?.id ?? type
    assert.ok(min.z > -1 && max.z < 1, label)
    assert.ok(Math.max(-min.x, -min.y, max.x, max.y) < .96, label)
    assert.ok(Math.max(max.x - min.x, max.y - min.y) > 1.8, label)
    assert.ok(Math.abs(min.x + max.x) < 1e-5 && Math.abs(min.y + max.y) < 1e-5, label)
    model.userData.material.dispose()
  }
  for (const type of Object.keys(units)) inspectPortrait(type)
  for (const r of rivals) inspectPortrait('boss', r)
})

test('unique portraits release their meshes and the active lord stays out of the crowd', () => {
  const scene = new T.Scene()
  const crowd = new MobBatch(scene, new T.CircleGeometry(), new T.MeshBasicMaterial())
  const mobs = new Map()
  const rival = rivals.at(-1)
  const lord = enemy('boss',rival)
  const portrait = enemy('boss',rival)
  let freed = 0
  for (const part of portrait.children) part.geometry.addEventListener('dispose',() => freed++)
  for (const part of lord.children)
    part.geometry.addEventListener('dispose',() => assert.fail('freed active lord'))
  portrait.userData.material.dispose()
  assert.equal(freed,portrait.children.length)
  assert.equal(freed,7)
  for (const model of [lord,enemy('boss'),enemy('boss')]) {
    const shadow = new T.Group()
    model.userData.shadow = shadow
    scene.add(model,shadow)
    mobs.set({type:'boss',rival:model === lord ? rival : null},model)
  }
  scene.updateMatrixWorld(true)
  crowd.collect(mobs)
  assert.ok(lord.visible && lord.userData.shadow.visible)
  assert.equal(crowd.types.get('boss').count,2)
  assert.equal(crowd.shadows.count,2)
  crowd.restore()
})
