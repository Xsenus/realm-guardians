import * as T from 'three'
import { troopGeometry } from './enemies.js'

// Pool one set of four articulated limbs per common enemy species. The
// original model still owns its pose, hit reactions and cinematic visibility.
function instances(geometry, material, limit) {
  const mesh = new T.InstancedMesh(geometry, material, limit)
  mesh.count = 0
  mesh.frustumCulled = false
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  return mesh
}
function litCrowd(shader) {
  // Lambert shading and vertex colours are identical to the individual rig.
  // The emissive hit flash varies independently for every enemy.
  shader.vertexShader = 'attribute vec3 hitGlow; varying vec3 vGlow;\n' +
    shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vGlow = hitGlow;')
  shader.fragmentShader = 'varying vec3 vGlow;\n' +
    shader.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += vGlow;')
}
export class MobBatch {
  constructor(scene, shadowGeometry, shadowMaterial, limit = 80) {
    this.limit = limit
    this.types = new Map()
    this.material = new T.MeshLambertMaterial({ vertexColors: true })
    this.material.onBeforeCompile = litCrowd
    this.layer = new T.Group()
    this.layer.visible = false
    this.shadows = instances(shadowGeometry, shadowMaterial, limit)
    this.layer.add(this.shadows)
    this.hidden = []
    scene.add(this.layer)
  }
  create(type) {
    const glow = new T.InstancedBufferAttribute(new Float32Array(this.limit * 3), 3).setUsage(T.DynamicDrawUsage)
    const parts = troopGeometry(type).map(geometry => {
      geometry.setAttribute('hitGlow', glow)
      const mesh = instances(geometry, this.material, this.limit)
      mesh.receiveShadow = true
      this.layer.add(mesh)
      return mesh
    })
    const group = { glow, parts, count: 0 }
    this.types.set(type, group)
    return group
  }
  // Called after Three updated the world matrices, before it builds the
  // draw list. Never batch the hero, a transparent unit or a cinematic.
  collect(mobs) {
    if (mobs.size < 3) return
    this.shadows.count = 0
    for (const group of this.types.values()) group.count = 0
    for (const [e, model] of mobs) {
      const { shadow, material } = model.userData
      if (e.type === 'boss' || !model.visible || material.transparent || this.shadows.count === this.limit) continue
      const group = this.types.get(e.type) ?? this.create(e.type)
      const index = group.count++
      for (let i = 0; i < group.parts.length; i++) {
        const part = group.parts[i]
        part.setMatrixAt(index, model.children[i].matrixWorld)
        part.setColorAt(index, material.color)
      }
      const { r, g, b } = material.emissive, power = material.emissiveIntensity
      group.glow.setXYZ(index, r * power, g * power, b * power)
      this.shadows.setMatrixAt(this.shadows.count++, shadow.matrixWorld)
      model.visible = shadow.visible = false
      this.hidden.push(model)
    }
    for (const { count, glow, parts } of this.types.values()) {
      glow.needsUpdate = !!count
      for (const mesh of parts) {
        mesh.count = count
        mesh.visible = !!count
        if (count) mesh.instanceColor.needsUpdate = mesh.instanceMatrix.needsUpdate = true
      }
    }
    this.shadows.instanceMatrix.needsUpdate = true
    this.layer.visible = this.shadows.count > 0
  }
  restore() {
    this.layer.visible = false
    for (const model of this.hidden) model.visible = model.userData.shadow.visible = true
    this.hidden.length = 0
  }
}
