import { astralModel, poseAstral } from './astral-models.js'
import { elementModel, poseElement } from './element-models.js'
import { eclipseModel, poseEclipse } from './eclipse-models.js'
import { clanModels, poseClan } from './clan-models.js'
import { mythModels, poseMyth } from './myth-models.js'
import * as THREE from 'three'
import { dragon, titan } from './ancient-models.js'

// The sculpt is baked once per species. The head, body and two opposing
// arm/leg pairs move independently. Lords also wield a separate weapon.
const models = new Map()
const pipes = new Map()
const cube = new THREE.BoxGeometry().toNonIndexed()
const gem = new THREE.IcosahedronGeometry(1)
const round = new THREE.IcosahedronGeometry(1, 1)
const ring = new THREE.TorusGeometry(1, 0.26, 4, 10).toNonIndexed()
const vec = (x, y, z) => new THREE.Vector3(x, y, z)
const up = vec(0, 1, 0)
const ink = 0x201936,
  leather = 0x643537,
  gold = 0xffb62b,
  light = 0xfff3c4
const steel = 0x7183a4,
  iron = 0x3b415e,
  trim = 0xafc9dd

// A sculpt is synchronous. Reuse one growing scratch buffer per joint and
// give each finished mesh its own exact-length immutable copy of the data.
const workspace = []
const transform = new THREE.Matrix4(), tint = new THREE.Color()
const offset = vec(), stretch = vec(), angles = new THREE.Euler(), turn = new THREE.Quaternion()
const axis = vec(), middle = vec()
class Part {
  constructor() {
    this.xyz = new Float32Array(3072)
    this.rgb = new Float32Array(3072)
  }
  begin(compact) {
    this.compact = compact
    this.used = 0
    return this
  }
  reserve(n) {
    const end = this.used + n*3
    if (end <= this.xyz.length) return
    const length = Math.max(end, this.xyz.length*2)
    const xyz = new Float32Array(length), rgb = new Float32Array(length)
    xyz.set(this.xyz)
    rgb.set(this.rgb)
    this.xyz = xyz
    this.rgb = rgb
  }
  vertex(x,y,z,c) {
    const k = this.used
    this.xyz[k] = x
    this.xyz[k+1] = y
    this.xyz[k+2] = z
    this.rgb[k] = c.r
    this.rgb[k+1] = c.g
    this.rgb[k+2] = c.b
    this.used += 3
  }
  add(shape, color, at, size, rotation) {
    const q = rotation?.isQuaternion
      ? rotation
      : rotation ? turn.setFromEuler(angles.set(...rotation)) : turn.identity()
    transform.compose(offset.fromArray(at), q, stretch.fromArray(size))
    const rgb = tint.set(color)
    const m = transform.elements
    const vertices = shape.getAttribute('position')
    this.reserve(vertices.count)
    // Every sculpting transform is affine and the source is packed XYZ.
    const positions = vertices.array
    for (let i = 0; i < positions.length; i+=3) {
      const x=positions[i], y=positions[i+1], z=positions[i+2]
      this.vertex(m[0]*x + m[4]*y + m[8]*z + m[12],
        m[1]*x + m[5]*y + m[9]*z + m[13], m[2]*x + m[6]*y + m[10]*z + m[14], rgb)
    }
  }
  web(color,a,b,c) {
    const rgb = tint.set(color)
    this.reserve(6)
    for (const [x,y,z] of [a,b,c,a,c,b]) this.vertex(x,y,z,rgb)
  }
  box(c, p, s, r) {
    this.add(cube, c, p, s, r)
  }
  oval(c, p, s, r) {
    this.add(gem, c, p, s, r)
  }
  ball(c, p, s, r) {
    this.add(this.compact ? gem : round, c, p, s, r)
  }
  band(c, p, radius) {
    this.add(ring, c, p, [radius, radius, radius])
  }
  pipe(c, a, b, ra, rb = ra, sides = 7) {
    axis.fromArray(b).sub(offset.fromArray(a))
    middle.copy(axis).multiplyScalar(.5).add(offset)
    // Shared unit shafts preserve the taper. Length and orientation are
    // applied while baking, so repeated spears and legs need no new mesh.
    const n = this.compact ? Math.min(sides, 5) : sides
    const key = ra + '/' + rb + '/' + n
    let geo = pipes.get(key)
    if (!geo) {
      geo = new THREE.CylinderGeometry(rb, ra, 1, n).toNonIndexed()
      pipes.set(key,geo)
    }
    this.add(geo, c, middle.toArray(), [1, axis.length(), 1], turn.setFromUnitVectors(up, axis.normalize()))
  }
  bake() {
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(this.xyz.slice(0,this.used), 3))
    geo.setAttribute('color', new THREE.BufferAttribute(this.rgb.slice(0,this.used), 3))
    // Triangle soup has no shared vertices. Normalize once per face,
    // preserving the Float32 rounding of Three's normal attribute.
    const n = new Float32Array(this.used), p = this.xyz
    for (let i=0; i<this.used; i+=9) {
      const ax=p[i]-p[i+3], ay=p[i+1]-p[i+4], az=p[i+2]-p[i+5]
      const cx=p[i+6]-p[i+3], cy=p[i+7]-p[i+4], cz=p[i+8]-p[i+5]
      const x=Math.fround(cy*az-cz*ay), y=Math.fround(cz*ax-cx*az), z=Math.fround(cx*ay-cy*ax)
      const k=1/(Math.sqrt(x*x+y*y+z*z)||1)
      n[i]=n[i+3]=n[i+6]=x*k
      n[i+1]=n[i+4]=n[i+7]=y*k
      n[i+2]=n[i+5]=n[i+8]=z*k
    }
    geo.setAttribute('normal',new THREE.BufferAttribute(n,3))
    return geo
  }
}

function eyes(h, spread, y, z, tint = light) {
  for (const side of [-1, 1]) {
    const x = side * spread
    const tilt = [0, side * 0.27, side * 0.19]
    h.ball(ink, [x, y, z], [0.106, 0.093, 0.042], tilt)
    h.oval(tint, [x, y, z + 0.016], [0.094, 0.085, 0.044], tilt)
    h.oval(ink, [x * 0.87, y + 0.013, z + 0.058], [0.033, 0.056, 0.02], tilt)
    h.box(ink, [x, y + 0.071, z + 0.011], [0.201, 0.045, 0.083], [0, side * 0.28, side * 0.33])
  }
}

function goblin(body, h, legs) {
  const skin = 0x8aca32,
    dark = 0x539322
  body.pipe(leather, [0, 0.17, 0], [0, 0.5, 0], 0.155, 0.209)
  body.pipe(ink, [0, 0.226, 0], [0, 0.31, 0], 0.18, 0.19)
  body.box(gold, [0, 0.26, 0.18], [0.115, 0.079, 0.027])
  body.ball(0xb52439, [0, 0.484, 0], [0.261, 0.105, 0.235])
  body.pipe(0xe02a35, [0, 0.48, -0.17], [0.112, 0.347, -0.44], 0.101, 0, 5)
  body.pipe(0xff593c, [0, 0.49, -0.15], [-0.132, 0.406, -0.34], 0.08, 0, 5)
  h.ball(skin, [0, 0, 0], [0.315, 0.262, 0.269])
  h.ball(dark, [0, -0.116, 0.105], [0.235, 0.142, 0.18])
  h.oval(skin, [0, -0.043, 0.289], [0.08, 0.074, 0.078])
  h.box(ink, [0, -0.132, 0.273], [0.24, 0.033, 0.024])
  eyes(h, 0.122, 0.004, 0.247, 0xfff397)
  for (const [s, leg] of legs) {
    leg.box(ink, [0.098 * s, 0.071, 0.024], [0.148, 0.142, 0.211])
    leg.pipe(leather, [0.09 * s, 0.09, 0], [0.088 * s, 0.23, 0], 0.082, 0.069)
    body.pipe(dark, [0.142 * s, 0.432, 0], [0.285 * s, 0.32, 0], 0.109, 0.077)
    leg.oval(skin, [0.288 * s, 0.307, 0.048], [0.107, 0.119, 0.128])
    h.pipe(skin, [s * 0.216, 0.004, 0], [s * 0.486, 0.158, -0.08], 0.143, 0, 5)
    h.pipe(0x397833, [s * 0.29, 0.033, 0.079], [s * 0.444, 0.137, -0.035], 0.065, 0, 5)
    h.pipe(light, [s * 0.092, -0.17, 0.278], [s * 0.108, -0.08, 0.299], 0.033, 0, 5)
  }
  h.band(gold, [0.33, -0.045, 0.066], 0.055)
  // Small swept-back crest makes the green head readable from behind.
  h.pipe(dark, [0, 0.196, -0.055], [0, 0.296, -0.184], 0.088, 0, 6)
  h.pipe(dark, [0, 0.129, -0.157], [0, 0.206, -0.29], 0.072, 0, 6)
  return { neck: [0, 0.744, 0.025], tilt: -0.426, scale: 1.025, stride: 0.89 }
}

function runner(body, h, legs) {
  const orange = 0xf6631d,
    cream = 0xffebbd
  body.oval(0xc54418, [0, 0.294, -0.01], [0.199, 0.215, 0.292], [-0.2, 0, 0])
  body.pipe(orange, [0, 0.248, -0.159], [0, 0.443, -0.401], 0.065, 0.146)
  body.pipe(cream, [0, 0.443, -0.401], [0, 0.594, -0.602], 0.147, 0)
  body.oval(0x303067, [0, 0.409, 0.121], [0.271, 0.14, 0.241])
  body.pipe(0x5246a8, [0.073, 0.447, 0.063], [0.233, 0.36, -0.33], 0.1, 0, 5)
  h.ball(orange, [0, 0, 0], [0.312, 0.239, 0.25])
  h.ball(cream, [0, -0.093, 0.213], [0.223, 0.103, 0.145])
  h.oval(ink, [0, -0.061, 0.336], [0.078, 0.056, 0.054])
  eyes(h, 0.128, 0.023, 0.209)
  for (const [s, leg] of legs) {
    leg.box(0x462537, [s * 0.1, 0.063, -0.042], [0.147, 0.126, 0.191], [-0.05, 0, 0])
    leg.oval(orange, [s * 0.101, 0.174, -0.088], [0.094, 0.137, 0.127])
    body.oval(orange, [-s * 0.174, 0.299, 0.083], [0.091, 0.097, 0.131])
    leg.oval(ink, [-s * 0.217, 0.263, 0.131], [0.087, 0.082, 0.126])
    h.pipe(ink, [s * 0.173, 0.123, -0.061], [s * 0.327, 0.421, -0.132], 0.134, 0, 5)
    h.pipe(orange, [s * 0.175, 0.111, -0.015], [s * 0.306, 0.366, -0.088], 0.137, 0, 5)
    h.pipe(0x902738, [s * 0.194, 0.155, 0.048], [s * 0.279, 0.317, -0.026], 0.067, 0, 5)
    h.pipe(cream, [s * 0.158, -0.103, 0.128], [s * 0.352, -0.05, 0.031], 0.105, 0, 5)
  }
  return { neck: [0, 0.601, 0.183], tilt: -0.38, scale: 0.91, stride: 0.82 }
}

function guard(body, h, legs) {
  body.pipe(iron, [0, 0.19, 0], [0, 0.54, 0], 0.188, 0.274)
  body.box(gold, [0, 0.28, 0.198], [0.142, 0.082, 0.041])
  body.pipe(0xa21c34, [0, 0.55, -0.133], [0, 0.067, -0.272], 0.141, 0.226, 6)
  h.ball(ink, [0, -0.028, 0], [0.299, 0.256, 0.28])
  h.pipe(steel, [0, 0.038, 0], [0, 0.165, 0], 0.351, 0.32, 10)
  h.ball(steel, [0, 0.141, 0], [0.329, 0.169, 0.322])
  h.pipe(trim, [0, 0.03, 0], [0, 0.073, 0], 0.355, 0.355, 10)
  h.pipe(iron, [0, -0.231, 0], [0, -0.1, 0], 0.279, 0.335, 10)
  h.box(trim, [0, -0.056, 0.309], [0.054, 0.232, 0.083])
  h.box(gold, [0, 0.057, 0.347], [0.081, 0.092, 0.041], [0, 0, 0.785])
  h.oval(0xd72241, [0, 0.281, -0.045], [0.089, 0.174, 0.363], [-0.19, 0, 0])
  h.oval(0xff4550, [0, 0.361, 0.03], [0.076, 0.105, 0.242], [-0.035, 0, 0])
  for (const [s, leg] of legs) {
    leg.box(ink, [s * 0.104, 0.076, 0.027], [0.181, 0.152, 0.23])
    leg.box(steel, [s * 0.106, 0.153, 0], [0.165, 0.16, 0.175])
    body.oval(steel, [s * 0.255, 0.468, 0], [0.155, 0.139, 0.166])
    leg.oval(iron, [-s * 0.298, 0.336, 0.049], [0.11, 0.117, 0.124])
    h.box(0xffbe31, [s * 0.123, -0.036, 0.259], [0.16, 0.055, 0.023], [0, s * 0.42, s * 0.16])
    h.box(steel, [s * 0.245, -0.064, 0.161], [0.115, 0.263, 0.111], [0, s * 0.68, 0])
    h.oval(gold, [s * 0.334, 0.12, 0], [0.031, 0.041, 0.041])
  }
  const shield = legs[0][1]
  shield.pipe(gold, [0.318, 0.358, 0.12], [0.318, 0.358, 0.213], 0.227, 0.211, 8)
  shield.pipe(0xb71735, [0.318, 0.358, 0.2], [0.318, 0.358, 0.228], 0.187, 0.184, 8)
  shield.box(gold, [0.318, 0.358, 0.229], [0.14, 0.14, 0.025], [0, 0, 0.785])
  return { neck: [0, 0.767, 0.012], tilt: -0.362, scale: 1.028, stride: 0.91 }
}

function mage(body, h, legs) {
  const cloth = 0x6432c5,
    shade = 0x392164,
    cyan = 0x62fff4
  body.pipe(cloth, [0, 0.056, 0], [0, 0.55, 0], 0.298, 0.147, 9)
  body.pipe(gold, [0, 0.066, 0], [0, 0.102, 0], 0.302, 0.29, 9)
  body.oval(shade, [0, 0.441, 0], [0.272, 0.155, 0.242])
  body.box(gold, [0, 0.408, 0.23], [0.109, 0.109, 0.039], [0, 0, 0.785])
  h.ball(ink, [0, -0.036, 0], [0.243, 0.226, 0.222])
  h.pipe(shade, [0, 0.067, 0], [0, 0.123, 0], 0.38, 0.412, 10)
  h.pipe(0x9657fc, [0, 0.123, 0], [0, 0.145, 0], 0.412, 0.318, 10)
  h.pipe(cloth, [0, 0.119, 0], [0, 0.379, -0.05], 0.284, 0.131, 9)
  h.pipe(cloth, [0, 0.379, -0.05], [0.117, 0.528, -0.212], 0.131, 0, 9)
  h.pipe(gold, [0, 0.146, 0], [0, 0.213, -0.012], 0.282, 0.245, 9)
  h.oval(cyan, [0, 0.201, 0.256], [0.078, 0.096, 0.065])
  for (const [s, leg] of legs) {
    h.oval(cyan, [s * 0.092, -0.049, 0.198], [0.044, 0.072, 0.034])
    leg.oval(shade, [-s * 0.266, 0.352, 0.043], [0.125, 0.127, 0.127])
    leg.oval(ink, [-s * 0.301, 0.352, 0.122], [0.093, 0.087, 0.108])
  }
  const staff = legs[0][1]
  staff.pipe(0x955333, [0.317, 0.11, 0.188], [0.441, 0.689, 0.188], 0.031)
  staff.pipe(gold, [0.43, 0.634, 0.188], [0.452, 0.719, 0.188], 0.058, 0.115)
  staff.oval(cyan, [0.462, 0.789, 0.188], [0.112, 0.134, 0.112])
  return { neck: [0, 0.619, 0], tilt: -0.45, scale: 1.04, stride: 1.27 }
}

function boss(body, h, legs, rival, weapon) {
  const skin = rival?.metal ?? 0xc83928,
    nose = rival?.color ?? 0xff6741,
    black = 0x382333
  body.ball(skin, [0, 0.389, 0], [0.317, 0.313, 0.227])
  body.pipe(black, [0, 0.163, 0], [0, 0.335, 0], 0.276, 0.312, 9)
  body.pipe(leather, [0, 0.267, 0], [0, 0.336, 0], 0.307, 0.325, 9)
  body.box(gold, [0, 0.299, 0.31], [0.14, 0.113, 0.042])
  body.box(black, [0, 0.299, 0.335], [0.078, 0.056, 0.017])
  h.ball(skin, [0, 0, 0], [0.278, 0.247, 0.251])
  h.ball(nose, [0, -0.111, 0.177], [0.246, 0.143, 0.15])
  h.box(black, [0, -0.101, 0.319], [0.273, 0.028, 0.015])
  h.oval(skin, [0, -0.04, 0.302], [0.093, 0.054, 0.05])
  h.band(gold, [0, -0.087, 0.352], 0.035)
  if (rival?.id === 'hush') {
    h.ball(light, [0, .034, .23], [.155, .146, .077])
    h.ball(rival.color, [0, .034, .295], [.103, .096, .035])
    h.oval(ink, [0, .034, .326], [.042, .079, .02])
  } else eyes(h, 0.113, 0.039, 0.229, rival?.color ?? 0xffcd36)
  h.oval(black, [0, 0.191, -0.097], [0.265, 0.139, 0.249])
  for (const [s, leg] of legs) {
    leg.box(black, [s * 0.14, 0.079, 0.028], [0.22, 0.158, 0.248])
    leg.box(iron, [s * 0.14, 0.165, 0], [0.202, 0.146, 0.214])
    leg.box(gold, [s * 0.14, 0.161, 0], [0.213, 0.041, 0.22])
    body.oval(skin, [s * 0.334, 0.417, 0], [0.158, 0.158, 0.162])
    body.oval(rival?.metal ?? iron, [s * 0.33, 0.545, 0], [0.193, 0.131, 0.214])
    body.pipe(rival?.color ?? trim, [s * 0.379, 0.559, 0], [s * 0.518, 0.735, 0], 0.081, 0, 6)
    leg.oval(skin, [-s * 0.407, 0.31, 0.119], [0.141, 0.145, 0.164])
    leg.pipe(black, [-s * 0.409, 0.335, 0.115], [-s * 0.382, 0.401, 0.059], 0.137, 0.133)
    h.pipe(light, [s * 0.148, -0.154, 0.279], [s * 0.18, 0.013, 0.277], 0.054, 0)
    if (rival) continue
    h.pipe(black, [s * 0.163, 0.111, -0.061], [s * 0.272, 0.121, -0.059], 0.119, 0.103)
    h.pipe(0xffcc78, [s * 0.248, 0.12, -0.061], [s * 0.381, 0.187, -0.096], 0.098, 0.071)
    h.pipe(light, [s * 0.381, 0.187, -0.096], [s * 0.404, 0.354, -0.099], 0.071, 0)
    h.pipe(black, [s * 0.091, 0.239, -0.085], [s * 0.13, 0.353, -0.156], 0.084, 0, 5)
  }
  if (rival) {
    regalia(body, h, weapon, rival)
    return { neck: [0, 0.727, 0.047], tilt: -0.396, scale: 1.94, stride: 1.48 }
  }
  const club = legs[0][1]
  club.pipe(leather, [0.358, 0.122, 0.142], [0.533, 0.679, 0.189], 0.046, 0.072)
  club.pipe(0x904629, [0.477, 0.511, 0.172], [0.602, 0.924, 0.207], 0.107, 0.148, 8)
  club.pipe(iron, [0.499, 0.582, 0.179], [0.522, 0.654, 0.186], 0.126, 0.135, 8)
  club.pipe(iron, [0.565, 0.807, 0.199], [0.591, 0.901, 0.206], 0.151, 0.162, 8)
  for (let i = 0; i < 6; i++) {
    const x = Math.cos((i * Math.PI) / 3),
      z = Math.sin((i * Math.PI) / 3)
    club.pipe(
      trim,
      [0.55 + 0.083 * x, 0.727, 0.19 + 0.083 * z],
      [0.55 + 0.227 * x, 0.727 - 0.06 * x, 0.19 + 0.227 * z],
      0.054,
      0,
      5,
    )
  }
  return { neck: [0, 0.727, 0.047], tilt: -0.396, scale: 1.773, stride: 1.32 }
}

function sculpt(type, rival, compact = false) {
  const parts = Array.from({ length: rival?.tier >= 3 ? 7 : rival ? 5 : 4 }, (_,i) =>
    (workspace[i] ??= new Part()).begin(compact))
  const shape = { goblin, runner, guard, mage, boss }[type]
  const rig = rival?.astral ? astralModel(parts,rival) :
    rival?.tier >= 32 ? elementModel(parts,rival) :
    rival?.tier >= 16 ? eclipseModel(parts,rival) :
    rival?.tier >= 8 ? clanModels[rival.tier-8](parts,rival) :
    rival?.tier >= 4 ? mythModels[rival.tier-4](parts,rival) :
    rival?.tier === 3 ? dragon(parts,rival) : rival?.tier === 2 ? titan(parts,rival) : shape(parts[0], parts[1], [
    [-1, parts[2]],
    [1, parts[3]],
  ], rival, parts[4])
  const geometry = parts.map(part => part.bake())
  // Place the weapon pivot at the palm, independent of the walking legs.
  if (rival && !rig.pivot) geometry[4].translate(-.43, -.32, -.16)
  return { ...rig, geometry }
}

// Distant troops use fewer facets. Portraits, lords and close-ups retain
// the full sculpture. Geometry belongs exclusively to the crowd layer.
export const troopGeometry = type => sculpt(type, null, true).geometry

// Fit the actual silhouette once per portrait. Height alone misses weapons
// and wings, and a world-space box leaves too much room around slender rigs.
export function portraitCamera(model) {
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, .1, 50)
  camera.position.set(0, 4, 9)
  camera.lookAt(0, model.userData.height * .52, 0)
  camera.updateMatrixWorld()
  model.rotation.y = -.39
  model.updateMatrixWorld(true)
  // Exact projected extents. Only x and y contribute to the orthographic
  // fit, and affine transforms never need perspective division.
  let left=Infinity, right=-Infinity, bottom=Infinity, top=-Infinity
  const view = new THREE.Matrix4()
  for (const part of model.children) {
    const m=view.multiplyMatrices(camera.matrixWorldInverse, part.matrixWorld).elements
    const points=part.geometry.attributes.position.array
    for(let i=0;i<points.length;i+=3){
      const x=points[i], y=points[i+1], z=points[i+2]
      const u=m[0]*x+m[4]*y+m[8]*z+m[12]
      const v=m[1]*x+m[5]*y+m[9]*z+m[13]
      left=Math.min(left,u)
      right=Math.max(right,u)
      bottom=Math.min(bottom,v)
      top=Math.max(top,v)
    }
  }
  const x=(left+right)*.5, y=(bottom+top)*.5
  const radius = Math.max(right-left,top-bottom)*.53
  camera.left = x - radius
  camera.right = x + radius
  camera.top = y + radius
  camera.bottom = y - radius
  camera.updateProjectionMatrix()
  return camera
}

export function enemy(type, rival) {
  // A portrait leaves behind just its thumbnail. Keeping every unique
  // lord in the shared troop cache would retain all of their meshes.
  if (!rival && !models.has(type)) models.set(type, sculpt(type))
  const rig = rival ? sculpt(type, rival) : models.get(type)
  const root = new THREE.Group()
  const material = new THREE.MeshLambertMaterial({ vertexColors: true })
  if (rival) material.addEventListener('dispose', () => {
    for (const part of rig.geometry) part.dispose()
  })
  const ground = rival?.id === 'burrow' ? new THREE.Plane(up, 0) : null
  if (ground) material.clippingPlanes = [ground]
  root.userData.material = material
  const [body, head, left, right, weapon, west, east] = rig.geometry.map((geometry) => {
    const mesh = new THREE.Mesh(geometry, material)
    mesh.castShadow = true
    mesh.receiveShadow = true
    root.add(mesh)
    return mesh
  })
  root.scale.setScalar(rig.scale)
  if (weapon) weapon.position.set(...(rig.pivot ?? [.43,.32,.16]))
  if (west) {
    const [x,y,z] = rig.joint ?? [.203,.603,-.143]
    west.position.set(-x,y,z)
    east.position.set(x,y,z)
  }
  head.position.set(...rig.neck)
  head.rotation.x = rig.tilt
  if (rig.height == null) {
    // At rest every part except the head is axis aligned. Project just
    // the vertical coordinate, including the head's initial pitch.
    root.updateMatrixWorld(true)
    let top=-Infinity
    for(const part of root.children){
      const m=part.matrixWorld.elements, points=part.geometry.attributes.position.array
      if(m[1]===0 && m[9]===0){
        let max=-Infinity
        for(let i=1;i<points.length;i+=3)max=Math.max(max,points[i])
        top=Math.max(top,m[5]*max+m[13])
      }else{
        for(let i=0;i<points.length;i+=3)
          top=Math.max(top,m[1]*points[i]+m[5]*points[i+1]+m[9]*points[i+2]+m[13])
      }
    }
    rig.height=top
  }
  root.userData.height = rig.height
  const floating = type === 'mage'
  const offset = Math.random() * Math.PI * 2
  root.userData.tick = (seconds, walkDistance = 0, cast = 0, depth = 0) => {
    const phase = walkDistance * ((Math.PI * 2) / rig.stride) + offset
    const stride = Math.sin(phase)
    const lift = Math.cos(phase)
    const bounce = floating
      ? 0.061 + 0.059 * Math.sin(3.8 * seconds + offset)
      : 0.032 + 0.019 * Math.cos(phase * 2) + 0.009 * Math.sin(4 * seconds + offset)
    body.position.y = bounce
    body.rotation.z = 0.046 * stride
    if (west && !rig.joint) {
      // The wings hinge at the two shoulders, the tail follows the stride.
      const beat = Math.sin(seconds * (4.1 + .19 * rival.finale) + offset)
      for (const wing of [west,east]) {
        const side = wing === west ? -1 : 1
        wing.position.y = .603 + bounce
        wing.rotation.x = -.32 + .13*beat
        wing.rotation.y = side * (-.09 + .24 * beat + .4 * cast)
        wing.rotation.z = side * (.095 * beat + .16 * cast)
      }
      weapon.position.y = rig.pivot[1] + bounce
      weapon.rotation.x = .18 * Math.sin(seconds*3 + offset)
      weapon.rotation.y = .56 * Math.sin(seconds*2.9 + offset) + .17*stride
    } else if (rig.pivot && !rig.joint) {
      weapon.position.y = rig.pivot[1] + bounce
      weapon.rotation.x = .19 * stride - 1.18 * cast
      weapon.rotation.z = .14 + .26 * cast
      weapon.rotation.y = .21 * Math.sin(seconds*2.3) - .32 * cast
    } else if (weapon && !rig.joint) {
      weapon.position.y = .32 + bounce + .09 * cast
      weapon.rotation.x = .18 * stride - .64 * cast
      weapon.rotation.z = .28 * cast
      if (rival.legend) {
        const sweep = Math.sin(cast * Math.PI)
        weapon.rotation.y = sweep * (.38 + .06 * rival.finale)
        weapon.rotation.z += .14 * Math.sin(seconds * 3) * cast
        body.rotation.y = -.13 * sweep
      }
    }
    head.position.y = rig.neck[1] + bounce * 1.26
    head.rotation.z = -0.042 * stride
    head.rotation.x = rig.tilt + 0.027 * Math.cos(phase * 2) - (west ? .27 * cast : 0)
    head.rotation.y = 0.095 * stride + 0.076 * Math.sin(seconds * 2 + offset)
    const step = floating ? 0.026 : type === 'runner' ? 0.109 : 0.083
    left.position.set(0, floating ? bounce : Math.max(0, lift) * 0.066, step * stride)
    right.position.set(0, floating ? bounce : Math.max(0, -lift) * 0.066, -step * stride)
    if (rival?.astral) poseAstral(root.children,rig,rival,seconds,phase,bounce,cast)
    else if (rival?.tier>=32) poseElement(root.children,rig,rival,seconds,phase,bounce,cast)
    else if (rival?.tier>=16) poseEclipse(root.children,rig,rival.tier,seconds,phase,bounce,cast)
    else if (rival?.tier>=8) poseClan(root.children,rig,rival.tier,seconds,phase,bounce,cast)
    else if (rig.joint) poseMyth(root.children,rig,rival.tier,seconds,phase,bounce,cast)
    if (ground) {
      // Keep the pivot, target, contact shadow and health bar on the road.
      // Clip below the road surface, including on the raised bridge.
      root.userData.depth = depth
      ground.constant = -root.position.y
      for (const part of root.children) part.position.y -= depth * (rig.height + .35) / rig.scale
    }
  }
  return root
}

// Attach each piece to the moving rig, so it travels with the head, arm or
// torso and is also part of the fragments produced by the death sequence.
function regalia(body, h, arm, { color, metal, id, index, opening, finale }) {
  const crown = (count, height, width, material = color) => {
    for (let i = 0; i < count; i++) {
      const t = i / (count - 1) - 0.5
      h.pipe(i % 2 ? material : color, [t * 0.45, 0.19, 0], [t * width, height - 0.16 * Math.abs(t), -0.04], 0.087, 0, 5)
    }
  }
  const halo = (n, rad, points) => {
    const at = (i, r) => [Math.cos(i * Math.PI / n) * r, 0.72 + Math.sin(i * Math.PI / n) * r, -0.24]
    for (let i = 0; i <= n; i++) {
      if (i) body.pipe(gold, at(i - 1, rad), at(i, rad), 0.031)
      if (points) body.pipe(color, at(i, rad), at(i, rad + 0.17), 0.066, 0, 5)
      else body.oval(color, at(i, rad), [0.061, 0.061, 0.061])
    }
  }
  const wings = (n, rise) => {
    for (const side of [-1, 1]) for (let i = 0; i < n; i++) {
      body.pipe(i % 2 ? metal : color, [side * 0.22, 0.55, -0.14],
        [side * (0.75 - i * 0.032), 0.58 + rise - i * 0.15, -0.32], 0.133, 0, 5)
    }
  }
  const antlers = (count, lean) => {
    for (const s of [-1, 1]) {
      const at = t => [s * (0.16 + 0.32 * Math.sin(t * lean)), 0.09 + t * 0.48, -0.06]
      for (let i = 0; i < count; i++) {
        const a = i / count, b = (i + 1) / count
        h.pipe(i === count - 1 ? color : gold, at(a), at(b), (1 - a) * 0.105, (1 - b) * 0.105)
        if (i && count > 3) h.pipe(color, at(a), [at(a)[0] + s * 0.13, at(a)[1] + 0.12, -0.11], 0.052, 0)
      }
    }
  }
  h.pipe(gold, [0, 0.147, 0], [0, 0.21, 0], 0.283, 0.268, 12)
  h.oval(color, [0, 0.175, 0.255], [0.066, 0.105, 0.052])
  body.oval(color, [0, 0.422, 0.234], [0.086, 0.115, 0.044])
  const edgeMetal = 0xbec5dc
  if (index >= 80) {
    // Mantles identify the chapter. The crest and hand-held artefact
    // show the opening and the finale even before the warning starts.
    const sector = Math.floor((index - 80) / 8)
    const n = 3 + sector % 4
    for (const sign of [-1,1]) {
      body.box(metal, [sign*.22,.4,-.23], [.4,.64,.105], [-.36,0,sign*.15])
      body.box(gold, [sign*.394,.4,-.22], [.035,.65,.11], [-.36,0,sign*.15])
      body.oval(gold, [sign*.32,.56,.11], [.164,.087,.17])
      body.oval(color, [sign*.32,.59,.13], [.128,.075,.15])
      if (sector % 2) h.pipe(metal, [sign*.2,.14,.12],[sign*.28,-.09,.22], .09,.045,5)
      if (sector >= 5) h.box(gold, [sign*.14,.12,.258],[.27,.036,.055],[0,0,sign*.17])
    }
    switch (opening) {
      case 0: crown(5,.54,.67); break
      case 1: h.pipe(gold,[0,.21,0],[0,.34,0],.25,.12,8); halo(8,.63,false); break
      case 2: antlers(6,1.9); break
      case 3: wings(n,.52); break
      case 4:
        for (const i of [-1,0,1]) h.pipe(color,[i*.16,.18,0],[i*.26,.55-.12*Math.abs(i),0],.125,0,4)
        break
      case 5: antlers(3,3.8); halo(5,.59,true); break
      case 6: wings(3,.22); crown(3,.48,.34); break
      case 7: halo(10,.62,true); break
      case 8: antlers(4,1.54); crown(3,.51,.28,light); break
      case 9:
        halo(4,.59,false)
        h.band(gold,[0,.32,0],.185)
        h.oval(color,[0,.32,0],[.103,.103,.08])
    }
    const base = [.6,.88,.16]
    const staff = (x,y,r,tip = 0,mat = color) => arm.pipe(mat,base,[x,y,.16],r,tip,5)
    arm.pipe(ink,[.34,.04,.16],base,.048,.057)
    arm.pipe(gold,[.56,.74,.16],base,.082)
    switch (finale) {
      case 0:
        staff(.75,1.41,.138,0,edgeMetal)
        staff(.73,1.33,.092)
        arm.box(gold,base,[.38,.074,.124],[0,0,-.25])
        break
      case 1:
        arm.band(gold,[.63,1.04,.16],.205)
        arm.oval(color,[.63,1.04,.16],[.14,.14,.14])
        for (const side of [-1,1]) staff(.62+side*.27,1.26,.061)
        break
      case 2:
        arm.box(edgeMetal,base,[.56,.25,.25],[0,0,-.29])
        for (const side of [-1,1]) arm.box(color,[.6+side*.22,.88-side*.066,.16],[.092,.32,.32],[0,0,-.29])
        break
      case 3:
        for (const side of [-1,1]) staff(.71+side*.168,1.34,.1)
        arm.oval(gold,base,[.15,.095,.15])
        break
      case 4:
        arm.pipe(gold,[.61,.91,.08],[.61,.91,.25],.288,.265,6)
        arm.pipe(metal,[.61,.91,.25],[.61,.91,.34],.212,.177,6)
        arm.oval(color,[.61,.91,.34],[.11,.16,.071])
        break
      case 5:
        staff(.72,1.32,.06,0,gold)
        arm.box(color,[.511,1.14,.16],[.314,.23,.049],[0,0,.12])
        arm.box(metal,[.48,1.14,.19],[.094,.094,.035],[0,0,.74])
        break
      case 6:
        staff(.65,1.035,.176,.11,gold)
        arm.band(color,[.66,1.08,.16],.179)
        arm.band(light,[.66,1.08,.16],.105)
        break
      case 7:
        for (const side of [-1,1]) {
          staff(.61+side*.24,1.09,.095,.07,edgeMetal)
          arm.pipe(color,[.61+side*.24,1.09,.16],[.64+side*.16,1.36,.16],.081,0,5)
        }
        staff(.644,1.22,.082)
    }
    return
  }
  if (index >= 40) {
    // Each chapter has a silhouette. The four ranks have a different
    // headpiece, cape trim and hand-held weapon anchored at the palm.
    const rank = index % 4
    const chapter = Math.floor((index - 40) / 4)
    for (const sign of [-1, 1]) {
      body.box(metal, [sign * .19, .37, -.27], [.39, .6, .08], [-.3, sign * .15, sign * .19])
      body.box(color, [sign * .35, .37, -.25], [.046, .6, .09], [-.3, sign * .15, sign * .19])
      if (rank % 2) h.box(gold, [sign * .235, .028, .122], [.058, .287, .155], [.15, sign * .26, 0])
      if (rank >= 2) h.pipe(light, [sign * .22, .09, 0], [sign * .47, .28, -.16], .088, .015)
    }
    const count = 3 + rank
    switch (chapter) {
      case 0:
        // A fan of parade plumes.
        for (let i = 0; i < count; i++) {
          const a = i / (count - 1) - .5
          h.oval(i % 2 ? light : color, [a * .66,.36 - a * a * .29,-.075], [.094,.244,.08], [-.37,0,-a * 1.8])
        }
        break
      case 1:
        halo(6 + rank, .61, true)
        h.pipe(metal, [0,.16,0], [0,.33,0], .28,.17,9)
        h.oval(color, [0,.38,0], [.094,.139,.094])
        break
      case 2:
        crown(count + 1,.54,.79,light)
        for (const sign of [-1,1]) for (let i = 0; i <= rank + 1; i++)
          h.pipe(i % 2 ? color : light, [sign * .24,.17,-i*.08], [sign * (.33+i*.04),-.22+i*.056,-i*.08], .068, 0, 4)
        break
      case 3:
        antlers(count, 1.43 + rank * .43)
        for (const s of [-1,1]) for (const a of [0,1,2])
          h.oval(a === 1 ? color : metal,[s * (.3+.036*a), .15+.086*a, .02], [.148,.052,.059], [0,0,s * .39*a])
        break
      case 4:
        for (let i=0; i<count; i++) {
          const a = i / (count - 1) - .5
          h.box(i % 2 ? metal : edgeMetal, [a*.63,.25+.14*Math.cos(a*4),-.04], [.48/count,.29,.26])
          h.box(color,[a*.63,.3+.14*Math.cos(a*4),.097],[.31/count,.052,.04])
        }
        break
      case 5:
        for (const s of [-1,1]) for (let i=0; i<count; i++)
          h.pipe(i % 2 ? color : gold,[s*.18,.06,-.075], [s * (.61-i*.07),.05+.12*i,-.19], .09, 0, 4)
        h.band(light,[0,.33,-.03],.148)
        break
      case 6:
        wings(4, .44 + rank * .044)
        for (const s of [-1,1]) {
          h.pipe(metal,[s*.17,.14,0],[s*(.22+.07*rank),.55,-.15],.156,0,4)
          h.oval(color,[s*.125,.122,.22],[.17,.045,.055],[0,0,s*.45])
        }
        break
      case 7:
        h.band(gold,[0,.3,0],.204)
        for (let i=0; i<6 + rank; i++) {
          const a = i * 2 * Math.PI / (6 + rank)
          h.box(color,[.249*Math.cos(a),.3+.249*Math.sin(a),0],[.1,.073,.12],[0,0,a])
        }
        h.oval(metal,[0,.3,0],[.12,.12,.089])
        break
      case 8:
        for (let i = -count; i <= count; i++) {
          const x = .34*i/count
          h.pipe(i % 2 ? gold : color,[x,.14,-.066],[x*1.41+.065,.66-Math.abs(x)*.81,-.26],.088,0,5)
        }
        break
      case 9:
        halo(4 + rank,.64,false)
        h.oval(ink,[0,.32,0],[.175,.175,.1])
        h.band(color,[0,.32,.03],.17)
        for (let i=0; i<count; i++)
          h.oval(light,[(i/(count-1)-.5)*.51,.19,.175],[.037,.044,.036])
        break
    }
    arm.pipe(ink,[.375,.07,.16],[.604,.87,.16],.046,.06)
    arm.pipe(gold,[.56,.68,.16],[.6,.81,.16],.088)
    if (rank === 0) {
      arm.pipe(color,[.65,.96,.04],[.65,.96,.28],.212,.212,9)
      arm.pipe(gold,[.65,.96,.25],[.65,.96,.309],.233,.226,9)
      arm.oval(metal,[.65,.96,.309],[.172,.172,.074])
    } else if (rank === 1) {
      arm.band(gold,[.63,.98,.16],.18)
      arm.oval(color,[.63,.98,.16],[.11,.16,.11])
      arm.pipe(light,[.63,1.14,.16],[.7,1.32,.16],.075,0,4)
    } else if (rank === 2) {
      for (const sign of [-1,1])
        arm.pipe(edgeMetal,[.60,.91,.16],[.60 + sign*.22,1.15,.16],.124,.054,4)
      arm.pipe(color,[.60,.78,.16],[.68,1.38,.16],.124,0,4)
    } else {
      arm.box(gold,[.63,.94,.16],[.34,.14,.12],[0,0,-.25])
      for (const sign of [-1,1]) {
        arm.box(edgeMetal,[.63 + sign*.21,.94,.16],[.16,.41,.13],[0,0,-.22])
        arm.box(color,[.63 + sign*.21,.94,.16],[.084,.26,.14],[0,0,-.22])
      }
    }
    return
  }
  switch (id) {
    case 'surf':
      for (const sign of [-1, 1]) for (let j = 0; j < 3; j++)
        h.pipe(j === 1 ? light : color, [sign * .19, .035, -.05], [sign * (.47 - j * .08), .12 + j * .17, -.23], .108, 0, 4)
      crown(3, .46, .43, gold)
      break
    case 'kiln':
      h.box(iron, [0, .246, 0], [.51, .16, .45])
      for (const i of [-1, 0, 1]) {
        body.pipe(ink, [.32 * i, .6, -.25], [.4 * i, 1.17, -.3], .135, .097)
        body.pipe(color, [.4 * i, 1.17, -.3], [.43 * i, 1.38 - .12 * Math.abs(i), -.3], .09, 0)
      }
      break
    case 'canopy':
      antlers(4, 1.6)
      for (let i = -2; i <= 2; i++)
        body.oval(i % 2 ? color : metal, [i * .24, 1.15 - .07 * Math.abs(i), -.29], [.25, .23, .23])
      break
    case 'well':
      h.pipe(metal, [0, .19, 0], [.16, .59, -.09], .35, 0, 7)
      h.band(gold, [.17, .55, -.085], .077)
      halo(7, .56, false)
      break
    case 'mirror':
      for (const s of [-1, 1]) {
        body.oval(edgeMetal, [s * .52, .78, -.21], [.22, .45, .076], [0, 0, -s * .2])
        body.oval(color, [s * .52, .78, -.173], [.17, .375, .06], [0, 0, -s * .2])
      }
      crown(3, .51, .67)
      break
    case 'gong':
      body.band(gold, [0, .77, -.23], .47)
      body.oval(metal, [0, .77, -.23], [.49, .49, .07])
      h.pipe(color, [0, .18, 0], [0, .36, 0], .29, .155, 8)
      break
    case 'wax':
      for (const i of [-1, 0, 1]) {
        const pos = [i * .25, .31 - Math.abs(i) * .09, 0]
        h.oval(color, pos, [.134, .258, .12], [0, 0, -i * .58])
        h.oval(light, [pos[0], pos[1], .105], [.048, .11, .03])
      }
      break
    case 'lone':
      for (const s of [-1, 1]) {
        h.pipe(iron, [s * .17, .15, -.08], [s * .37, .49, -.04], .157, 0, 4)
        h.pipe(color, [s * .18, .16, .03], [s * .34, .44, .016], .092, 0, 4)
        h.pipe(light, [s * .19, .07, .032], [s * .35, -.24, -.09], .14, 0, 4)
      }
      break
    case 'anvil':
      h.box(iron, [0, .27, 0], [.54, .23, .4])
      h.box(edgeMetal, [0, .4, 0], [.77, .115, .49])
      h.box(color, [0, .27, .21], [.36, .061, .031])
      break
    case 'burrow':
      for (const s of [-1, 1]) {
        h.pipe(gold, [s * .19, .08, .01], [s * .36, -.01, .34], .11, .056)
        h.pipe(light, [s * .36, -.01, .34], [s * .22, -.04, .46], .06, 0)
      }
      h.pipe(color, [0, .19, .02], [0, .53, .25], .139, 0)
      break
    case 'hush':
      halo(10, .45, true)
      h.band(ink, [0, .026, .254], .145)
      break
    case 'gust': wings(5, .61); crown(3, .53, .48); break
    case 'echo':
      for (const s of [-1, 1]) {
        h.pipe(metal, [s * .1, .2, 0], [s * .33, .39, 0], .152, .09)
        h.pipe(color, [s * .33, .39, 0], [s * .47, .24, .12], .095, .021)
        h.ball(gold, [s * .47, .24, .12], [.063, .063, .063])
      }
      break
    case 'feast':
      for (let i = -1; i <= 1; i++) h.ball(light, [i * .168, .301, 0], [.173, .16 + .056 * (1 - Math.abs(i)), .22])
      h.pipe(metal, [0, .15, 0], [0, .23, 0], .29, .3)
      break
    case 'taunt':
      h.pipe(iron, [0, .149, 0], [0, .32, 0], .3, .195, 8)
      h.oval(color, [-.095, .41, -.18], [.105, .16, .36], [-.36, .55, 0])
      break
    case 'relay':
      for (const s of [-1, 1]) for (let i = 0; i < 4; i++)
        h.pipe(i % 2 ? light : color, [s * .16, .14, -.04], [s * (.52 - .068 * i), .14 + .123 * i, -.24], .117, 0, 5)
      break
    case 'pulse':
      halo(8, .51, false)
      h.pipe(gold, [0, .52, .11], [0, .2, .15], .024)
      h.oval(color, [0, .48, .13], [.092, .132, .086])
      break
    case 'ransom':
      h.box(gold, [0, .364, -.052], [.95, .042, .052])
      h.pipe(gold, [0, .19, -.05], [0, .48, -.05], .069, .026)
      for (const s of [-1, 1]) {
        h.pipe(light, [.43 * s, .364, -.05], [.43 * s, .115, -.05], .014)
        h.pipe(color, [.43 * s, .065, -.05], [.43 * s, .136, -.05], .053, .14)
      }
      break
    case 'spores':
      h.pipe(metal, [0, .2, 0], [0, .49, -.034], .49, .111, 9)
      for (const s of [-1, 1]) {
        body.pipe(light, [s * .47, .49, 0], [s * .56, .81, 0], .055, .034)
        body.ball(color, [s * .56, .81, 0], [.144, .08, .143])
        h.oval(color, [s * .19, .31, .241], [.073, .045, .048])
      }
      break
    case 'comet':
      wings(4, .45)
      for (let i = -2; i <= 2; i++)
        h.pipe(i % 2 ? light : color, [i * .09, .19, 0], [i * .16, .56 - .1 * Math.abs(i), -.43], .104, 0)
      break
    case 'ice': crown(5, 0.58, 0.83, light); wings(3, 0.43); break
    case 'ruin': h.box(iron, [0, 0.26, 0], [0.55, 0.21, 0.41]); crown(3, 0.47, 0.4); break
    case 'time': halo(12, 0.52, false); crown(3, 0.46, 0.57, gold); break
    case 'venom':
      h.ball(metal, [0, 0.28, 0], [0.41, 0.19, 0.35])
      for (const s of [-1, 0, 1]) h.oval(color, [s * 0.219, 0.36, 0.225], [0.065, 0.052, 0.074])
      break
    case 'aegis': halo(6, 0.47, true); crown(5, 0.41, 0.48, gold); break
    case 'rush': wings(5, 0.57); antlers(2, 1); break
    case 'storm': wings(3, 0.68); crown(3, 0.54, 0.69, light); break
    case 'mist': h.pipe(metal, [0, 0.18, 0], [0, 0.61, -0.21], 0.37, 0, 8); h.band(color, [0, 0.34, 0.105], 0.07); break
    case 'bloom':
      for (let i = -3; i <= 3; i++) h.oval(i % 2 ? color : metal,
        [0.36 * Math.sin(i * 0.53), 0.06 + 0.36 * Math.cos(i * 0.53), -0.12], [0.116, 0.19, 0.11], [0, 0, -i * 0.53])
      break
    case 'gravity': halo(4, 0.55, false); h.band(color, [0, 0.31, 0.05], 0.135); break
    case 'shell': antlers(3, 3.65); h.box(iron, [0, 0.26, -0.04], [0.46, 0.21, 0.36]); break
    case 'silence': antlers(3, 2.85); h.box(ink, [0, -0.1, 0.314], [0.31, 0.09, 0.05]); break
    case 'purge': wings(6, 0.65); halo(8, 0.42, false); break
    case 'blink': halo(2, 0.57, true); crown(3, 0.49, 0.28); break
    case 'pack': antlers(3, 1.92); crown(3, 0.38, 0.42, gold); break
    case 'drain': antlers(3, 2.4); wings(4, 0.29); break
    case 'night': h.band(color, [0, 0.31, 0], 0.17); antlers(2, 1.4); break
    case 'thief': crown(7, 0.39, 0.77, gold); h.oval(gold, [0, 0.31, -0.05], [0.133, 0.14, 0.133]); break
    case 'roots': antlers(5, 1.98); break
    case 'void': halo(9, 0.53, true); antlers(3, 2.9); wings(5, 0.46); break
  }
  arm.pipe(ink, [0.38, 0.07, 0.16], [0.58, 0.85, 0.16], 0.045, 0.064)
  arm.pipe(gold, [0.53, 0.68, 0.16], [0.56, 0.77, 0.16], 0.086, 0.096)
  const tip = [0.59, 0.91, 0.16]
  if (id === 'surf' || id === 'feast') {
    arm.box(gold, [.58, .81, .16], [.33, .066, .056])
    for (const i of [-1, 0, 1]) arm.pipe(color, [.575 + i * .15, .81, .16], [.64 + i * .15, 1.19 - .12 * Math.abs(i), .16], .056, 0)
  } else if (['taunt', 'lone', 'relay', 'comet'].includes(id)) {
    arm.box(gold, [.54, .69, .16], [.37, .064, .073], [0, 0, -.2])
    arm.pipe(light, [.54, .69, .16], [.62, 1.095, .16], .105, .093, 4)
    arm.pipe(color, [.62, 1.095, .16], [.66, 1.305, .16], .093, 0, 4)
  } else if (['ruin', 'shell', 'pack', 'anvil', 'kiln', 'gong'].includes(id)) {
    arm.box(metal, tip, [0.49, 0.23, 0.25], [0, 0, -0.25])
    arm.box(color, tip, [0.17, 0.26, 0.27], [0, 0, -0.25])
  } else if (['time', 'gravity', 'night', 'void', 'blink', 'well', 'pulse', 'mirror', 'ransom', 'hush'].includes(id)) {
    arm.band(gold, tip, 0.157)
    arm.oval(color, tip, [0.112, 0.112, 0.112])
  } else {
    arm.pipe(color, tip, [0.66, 1.21, 0.16], 0.142, 0, 5)
    arm.pipe(metal, tip, [0.55, 0.73, 0.16], 0.142, 0.047, 5)
  }
}
