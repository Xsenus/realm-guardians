import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { troopGeometry } from './enemies.js'

function instances(geometry, material, limit) {
  const mesh = new T.InstancedMesh(geometry, material, limit)
  mesh.count = 0
  mesh.frustumCulled = false
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  return mesh
}

// A troop has four rigid parts, but shares a single draw and world matrix.
// The torso and head rotate independently. Only the torso can squash on
// impact, and legs move in their local YZ plane. 15 active vertex attributes
// including Three's instance matrix, within the WebGL 2 minimum of 16.
function litCrowd(shader) {
  shader.vertexShader = `
    attribute float joint;
    attribute vec3 hitGlow;
    attribute vec4 torsoRotation, skullRotation, torsoPose, stridePose;
    attribute vec2 neckPose;
    varying vec3 vGlow;
    vec3 rotateJoint(vec4 q, vec3 v) {
      return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v);
    }
  ` + shader.vertexShader.replace('#include <beginnormal_vertex>', `
    #include <beginnormal_vertex>
    vec3 posed = position;
    if (joint < .5) {
      posed = rotateJoint(torsoRotation, position * torsoPose.xyz);
      posed.y += torsoPose.w;
      objectNormal = rotateJoint(torsoRotation, objectNormal / torsoPose.xyz);
    } else if (joint < 1.5) {
      posed = rotateJoint(skullRotation, position);
      posed.yz += neckPose;
      objectNormal = rotateJoint(skullRotation, objectNormal);
    } else {
      posed.yz += joint < 2.5 ? stridePose.xy : stridePose.zw;
    }
  `).replace('#include <begin_vertex>', 'vec3 transformed = posed; vGlow = hitGlow;')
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
    const parts = troopGeometry(type)
    parts.forEach((g,i) => g.setAttribute('joint', new T.Uint8BufferAttribute(new Uint8Array(g.attributes.position.count).fill(i),1)))
    const geometry = mergeGeometries(parts)
    const mesh = instances(geometry,this.material,this.limit)
    mesh.receiveShadow = true
    this.layer.add(mesh)
    const attr = (name,size=4) => {
      const field = new T.InstancedBufferAttribute(new Float32Array(this.limit*size),size)
      field.setUsage(T.DynamicDrawUsage)
      geometry.setAttribute(name,field)
      return field
    }
    const group = { mesh, count:0, glow:attr('hitGlow',3),
      torso:attr('torsoRotation'), skull:attr('skullRotation'),
      body:attr('torsoPose'), neck:attr('neckPose',2), stride:attr('stridePose') }
    this.types.set(type,group)
    return group
  }
  // Called after Three updated world matrices, before it builds the draw
  // list. Transparent troops, named rivals and cinematics keep full rigs.
  collect(mobs) {
    if (mobs.size < 3) return
    this.shadows.count = 0
    for (const group of this.types.values()) group.count = 0
    for (const [e, model] of mobs) {
      const { shadow, material } = model.userData
      if (e.rival || !model.visible || material.transparent || this.shadows.count === this.limit) continue
      const group = this.types.get(e.type) ?? this.create(e.type)
      const i = group.count++
      const [body, head, left, right] = model.children
      group.mesh.setMatrixAt(i,model.matrixWorld)
      group.mesh.setColorAt(i,material.color)
      body.quaternion.toArray(group.torso.array,i*4)
      head.quaternion.toArray(group.skull.array,i*4)
      group.body.setXYZW(i,body.scale.x,body.scale.y,body.scale.z,body.position.y)
      group.neck.setXY(i,head.position.y,head.position.z)
      group.stride.setXYZW(i,left.position.y,left.position.z,right.position.y,right.position.z)
      const { r, g, b } = material.emissive, power = material.emissiveIntensity
      group.glow.setXYZ(i, r * power, g * power, b * power)
      this.shadows.setMatrixAt(this.shadows.count++, shadow.matrixWorld)
      model.visible = shadow.visible = false
      this.hidden.push(model)
    }
    for (const { count, glow, mesh, torso, skull, body, neck, stride } of this.types.values()) {
      mesh.count = count
      mesh.visible = !!count
      if (!count) continue
      mesh.instanceColor.needsUpdate = mesh.instanceMatrix.needsUpdate = true
      glow.needsUpdate = torso.needsUpdate = skull.needsUpdate = true
      body.needsUpdate = neck.needsUpdate = stride.needsUpdate = true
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
