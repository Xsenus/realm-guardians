import { Group, InstancedMesh, DynamicDrawUsage } from 'three'

// Matching towers have identical rigid pieces. Their original nodes keep
// aiming, recoiling and turning independently, even during a disabling spell.
export class TowerBatch {
  constructor(scene) {
    this.layer = new Group()
    this.layer.visible = false
    scene.add(this.layer)
    this.groups = []
    this.dirty = true
  }
  clear() {
    // Geometry and materials belong to the source models.
    for (const mesh of this.layer.children) mesh.dispose()
    this.layer.clear()
    this.groups.length = 0
    this.dirty = true
  }
  build(towers) {
    const sets = new Map()
    for (const [t, model] of towers) {
      // The archer hides its arrows while reloading.
      if (t.type === 'archer') continue
      const key = t.type + t.lvl + (t.mod || 0)
      if (!sets.has(key)) sets.set(key, [])
      sets.get(key).push(model)
    }
    for (const models of sets.values()) {
      if (models.length < 2) continue
      const rigs = models.map(model => {
        const parts = []
        model.traverse(o => { if (o.isMesh) parts.push(o) })
        return parts
      })
      const parts = rigs[0].map(({ geometry, material, receiveShadow }) => {
        const mesh = new InstancedMesh(geometry, material, models.length)
        mesh.instanceMatrix.setUsage(DynamicDrawUsage)
        mesh.frustumCulled = false
        mesh.receiveShadow = receiveShadow
        this.layer.add(mesh)
        return mesh
      })
      this.groups.push({ models, rigs, parts })
    }
    this.dirty = false
  }
  collect(towers) {
    if (this.dirty) this.build(towers)
    for (const { models, rigs, parts } of this.groups) {
      for (let i = 0; i < models.length; i++) {
        models[i].visible = false
        for (let j = 0; j < parts.length; j++) parts[j].setMatrixAt(i, rigs[i][j].matrixWorld)
      }
      for (const part of parts) part.instanceMatrix.needsUpdate = true
    }
    this.layer.visible = this.groups.length > 0
  }
  restore() {
    if (!this.layer.visible) return
    this.layer.visible = false
    for (const { models } of this.groups) for (const m of models) m.visible = true
  }
}
