// Hand-built, faceted tower miniatures. A Part batches everything that moves together
// in one mesh, plus a second unlit mesh for luminous inlays and magical effects.
import * as THREE from 'three'
import { enchanted, ascension } from './tower-art.js'
import { isNew } from './roster.js'
import { stats, types } from './game.js'

const pi = Math.PI,
  tau = pi * 2
const gold = 0xffb638,
  lightGold = 0xffe57e,
  brass = 0xb76824
const iron = 0x31304a,
  gunmetal = 0x48506b,
  edge = 0x79829a
const deep = 0x1b162b,
  silver = 0xbacade,
  highlight = 0xe6f8ff
const red = 0xe6383d,
  scarlet = 0xff6243,
  burgundy = 0x86273b
const wood = 0xab5932,
  darkWood = 0x572a25,
  maple = 0xe99246
const emerald = 0x0e9b60,
  mint = 0x79f566,
  pine = 0x143749
const sapphire = 0x224993,
  azure = 0x1984e4,
  violet = 0x65279c

const colorCache = new Map()
function rgb(c) {
  if (!colorCache.has(c)) colorCache.set(c, new THREE.Color(c & 0xffffff).toArray())
  return colorCache.get(c)
}
const luminous = (c) => c + 0x1000000
const polar = (r, y, a) => [r * Math.sin(a), y, r * Math.cos(a)]
const offset = (p, v) => [p[0] + v[0], p[1] + v[1], p[2] + v[2]]

class Part {
  positions = [[], []]
  colors = [[], []]
  mat = new THREE.Matrix4()
  temp = new THREE.Vector3()

  // Nested local axes are baked into the final vertex buffer.
  at(p, rotation, fn) {
    const old = this.mat
    const m = rotation.isQuaternion
      ? new THREE.Matrix4().makeRotationFromQuaternion(rotation)
      : new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...rotation, 'YXZ'))
    this.mat = old.clone().multiply(m.setPosition(...p))
    fn()
    this.mat = old
  }
  repeat(n, fn, start = 0) {
    for (let i = 0; i < n; i++) this.at([0, 0, 0], [0, start + (i * tau) / n, 0], () => fn(i))
  }
  tri(a, b, c, tint) {
    const i = +(tint > 0xffffff)
    const col = rgb(tint)
    for (const v of [a, b, c]) {
      const p = this.temp.set(...v).applyMatrix4(this.mat)
      this.positions[i].push(p.x, p.y, p.z)
      this.colors[i].push(...col)
    }
  }
  quad(a, b, c, d, tint) {
    this.tri(a, b, c, tint)
    this.tri(a, c, d, tint)
  }
  // A cross-section consists of [radius, height, color of strip ending here].
  profile(n, rings, start = -pi / n) {
    let ring
    for (const [r, y, col] of rings) {
      const prev = ring
      ring = Array.from({ length: n }, (_, i) => polar(r, y, start + (tau * i) / n))
      if (!prev) continue
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n
        const c = Array.isArray(col) ? col[i % col.length] : col
        if (prev[i][0] || prev[i][2]) this.tri(prev[i], prev[j], ring[j], c)
        if (r) this.tri(prev[i], ring[j], ring[i], c)
      }
    }
  }
  box(p, size, c) {
    const [x, y, z] = size.map((v) => v * 0.5)
    const v = [
      [-x, -y, z],
      [x, -y, z],
      [x, y, z],
      [-x, y, z],
      [-x, -y, -z],
      [x, -y, -z],
      [x, y, -z],
      [-x, y, -z],
    ].map((w) => offset(p, w))
    for (const [a, b, d, e] of [
      [0, 1, 2, 3],
      [5, 4, 7, 6],
      [1, 5, 6, 2],
      [4, 0, 3, 7],
      [3, 2, 6, 7],
      [4, 5, 1, 0],
    ])
      this.quad(v[a], v[b], v[d], v[e], c)
  }
  rod(a, b, r, c, tip = r, n = 6) {
    const axis = new THREE.Vector3(...b).sub(new THREE.Vector3(...a))
    const len = axis.length()
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), axis.normalize())
    this.at(a, q, () =>
      this.profile(n, [
        [0, 0],
        [r, 0, c],
        [tip, len, c],
        [0, len, c],
      ]),
    )
  }
  addTo(parent, name) {
    const obj = new THREE.Group()
    obj.name = name
    for (const i of [0, 1]) {
      if (!this.positions[i].length) continue
      const geo = new THREE.BufferGeometry()
      geo.setAttribute('position', new THREE.Float32BufferAttribute(this.positions[i], 3))
      geo.setAttribute('color', new THREE.Float32BufferAttribute(this.colors[i], 3))
      if (!i) geo.computeVertexNormals()
      const mat = i
        ? new THREE.MeshBasicMaterial({ vertexColors: true })
        : new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.68, metalness: 0.045 })
      const mesh = new THREE.Mesh(geo, mat)
      mesh.castShadow = mesh.receiveShadow = !i
      obj.add(mesh)
    }
    parent.add(obj)
    return obj
  }
}

function foundation(part, rim, upper, n = 8) {
  part.profile(n, [
    [0, 0],
    [0.76, 0, deep],
    [0.83, 0.065, iron],
    [0.83, 0.145, gunmetal],
    [0.76, 0.21, rim],
    [0.68, 0.21, upper],
    [0.68, 0.27, iron],
    [0.72, 0.32, upper],
    [0, 0.32, upper],
  ])
}
function pennant(part, y, cloth, level) {
  part.rod([0, y, 0], [0, y + 0.54, 0], 0.032, darkWood)
  part.rod([0, y + 0.49, 0], [0, y + 0.62, 0], 0.063, gold, 0)
  const pts = [
    [0, y + 0.47, 0],
    [-0.27, y + 0.53, 0.06],
    [-0.54, y + 0.48, 0],
    [-0.43, y + 0.35, 0.03],
    [-0.57, y + 0.25, 0],
    [-0.27, y + 0.29, 0.06],
    [0, y + 0.24, 0],
  ]
  for (let side = 0; side < 2; side++) {
    const face = (a, b, c, color) =>
      side ? part.tri(pts[a], pts[b], pts[c], color) : part.tri(pts[c], pts[b], pts[a], color)
    face(0, 1, 5, cloth)
    face(0, 5, 6, cloth)
    face(1, 2, 3, cloth)
    face(3, 4, 5, cloth)
    face(1, 3, 5, cloth)
  }
  if (level === 3)
    part.at([-0.23, y + 0.403, 0.05], [0, 0, pi / 4], () =>
      part.box([0, 0, 0], [0.122, 0.122, 0.038], lightGold),
    )
}

function archer(root, level) {
  const base = new Part(),
    elite = level > 1
  foundation(base, 0xa4988c, darkWood)
  // Oak struts, shadowed timber core and an overhanging balcony.
  base.profile(8, [
    [0.52, 0.3],
    [0.38, 0.81, [darkWood, 0x723428]],
    [0.68, 0.91, wood],
    [0.71, 1, darkWood],
    [0.73, 1.055, elite ? gold : maple],
    [0.41, 1.055, wood],
    [0.42, 1.49, deep],
    [0, 1.49, wood],
  ])
  base.repeat(
    4,
    () => {
      base.rod([0, 0.245, 0.596], [0, 0.89, 0.49], 0.111, wood, 0.096)
      base.rod([0, 0.302, 0.59], [0, 0.4, 0.577], 0.126, elite ? gold : iron, 0.119)
      base.rod([0, 0.71, 0.52], [0, 0.97, 0.666], 0.088, maple)
      base.rod([0, 1, 0.535], [0, 1.518, 0.535], 0.081, maple)
      base.rod([0, 1.055, 0.535], [0, 1.115, 0.535], 0.089, brass)
    },
    pi / 4,
  )
  base.repeat(4, () => {
    base.rod([-0.337, 0.35, 0.38], [0.312, 0.81, 0.356], 0.049, maple)
    base.rod([0.337, 0.35, 0.374], [-0.312, 0.81, 0.35], 0.049, wood)
  })
  base.profile(8, [
    [0.4, 1.41],
    [0.818, 1.435, darkWood],
    [0.845, 1.526, elite ? gold : brass],
    [0.891, 1.544, pine],
    [0.888, 1.58, elite ? lightGold : emerald],
    [0.53, 1.77, [0x14b566, 0x0b885b, 0x21ca62, 0x0a815a]],
    [0.625, 1.781, pine],
    [0.624, 1.81, 0x24ae4b],
    [0.35, 1.998, [0x55dc55, 0x29b65a, 0x42cf47, 0x1bab5b]],
    [0.416, 2.006, pine],
    [0.416, 2.04, emerald],
    [0.127, 2.299, [mint, 0x44ca50, 0x69e74c, 0x3ec963]],
    [0.122, 2.36, gold],
    [0, 2.494, lightGold],
  ])
  // Dark seams and sunlit shingle edges break up the eight broad roof faces.
  base.repeat(8, (i) => {
    const k = i % 2 ? 1 : -1
    base.rod([0.119 * k, 1.585, 0.823], [0.087 * k, 1.668, 0.683], 0.013, pine, 0.01, 4)
    base.rod([0.086 * k, 1.591, 0.823], [0.055 * k, 1.655, 0.718], 0.012, 0x58da65, 0.01, 4)
    base.rod([0, 1.82, 0.583], [0, 1.885, 0.498], 0.013, 0x14704b, 0.011, 4)
    base.rod([0, 2.04, 0.39], [0, 2.139, 0.29], 0.014, 0x2ba850, 0.011, 4)
  })
  base.repeat(4, () => {
    base.at([0, 1.542, 0.832], [-0.552, 0, pi / 4], () => {
      base.box([0, 0, 0], [0.159, 0.159, 0.064], gold)
      base.box([0, 0, 0.038], [0.082, 0.082, 0.021], lightGold)
    })
  })
  if (elite) {
    base.repeat(
      4,
      () => {
        base.rod([0, 1.58, 0.867], [0, 1.786, 0.578], 0.035, gold)
        base.rod([0, 1.81, 0.6], [0, 2.027, 0.38], 0.035, lightGold)
        base.rod([0, 2.04, 0.407], [0, 2.314, 0.114], 0.03, lightGold)
      },
      pi / 8,
    )
    base.at([0, 2.275, 0], [-0.34, 0, 0], () => pennant(base, 0, 0x21d55a, level))
  }
  if (level === 3)
    base.repeat(4, () => {
      base.box([0, 0.775, 0.55], [0.36, 0.434, 0.047], emerald)
      base.at([0, 0.57, 0.55], [0, 0, pi / 4], () => base.box([0, 0, 0], [0.25, 0.25, 0.04], emerald))
      base.at([0, 0.739, 0.59], [0, 0, pi / 4], () => base.box([0, 0, 0], [0.166, 0.166, 0.02], lightGold))
    })
  base.addTo(root, 'Watchtower')
  const bow = new Part()
  bow.box([0, 0, 0.723], [0.21, 0.155, 0.805], darkWood)
  bow.box([0, 0.058, 0.807], [0.17, 0.079, 0.641], maple)
  bow.box([0, -0.02, 0.82], [0.232, 0.138, 0.142], gold)
  for (const s of [-1, 1]) {
    bow.rod([0, 0, 0.924], [s * 0.411, 0, 0.853], 0.083, elite ? gold : maple, 0.073)
    bow.rod([s * 0.395, 0, 0.86], [s * 0.664, 0, 0.64], 0.076, elite ? brass : wood, 0.053)
    bow.rod([s * 0.633, 0, 0.671], [s * 0.71, 0, 0.604], 0.063, lightGold, 0.05)
    bow.rod([s * 0.664, 0, 0.632], [0, 0, 0.493], 0.015, highlight)
  }
  const bowObj = bow.addTo(root, 'Bow')
  const bolts = new Part()
  for (const x of level === 3 ? [-0.17, 0, 0.17] : [0]) {
    const tip = x ? 1.09 : 1.19
    bolts.rod([x, 0.105, 0.528], [x, 0.105, tip], 0.042, lightGold)
    bolts.rod([x, 0.105, tip - 0.081], [x, 0.105, tip + 0.137], 0.128, elite ? lightGold : highlight, 0, 4)
  }
  const shot = bolts.addTo(bowObj, 'Arrows')
  root.userData.muzzleY = 1.3
  return (t, angle, f) => {
    bowObj.rotation.y = angle
    bowObj.position.y = 1.189 - 0.065 * f
    bowObj.rotation.x = -0.12 * Math.sin(pi * f)
    bowObj.scale.x = 1 + (0.065 + .043*level) * f
    shot.position.z = -0.53 * Math.sin(f * pi)
    shot.visible = f < 0.74
  }
}

function cannon(root, level) {
  const tower = new Part(),
    elite = level > 1
  foundation(tower, edge, 0x9892a5, 12)
  tower.profile(12, [
    [0.68, 0.32],
    [0.61, 0.57, [0x908a9c, 0xb0aab7, 0x9994a5]],
    [0.629, 0.59, gunmetal],
    [0.588, 0.804, [0xb2a9b2, 0x968fa0]],
    [0.739, 0.84, iron],
    [0.755, 0.923, edge],
    [0.755, 0.995, burgundy],
    [0.8, 1.055, red],
    [0.799, 1.11, elite ? gold : scarlet],
    [0.62, 1.137, red],
    [0.55, 1.201, gunmetal],
    [0, 1.201, iron],
  ])
  tower.repeat(
    8,
    () => {
      tower.box([0, 0.82, 0.655], [0.285, 0.354, 0.222], 0xa9a4b0)
      tower.box([0, 0.998, 0.655], [0.305, 0.064, 0.243], 0xcfc3c1)
      if (elite) tower.rod([0, 0.819, 0.783], [0, 0.819, 0.809], 0.068, gold, 0.07, 4)
    },
    pi / 8,
  )
  tower.repeat(4, () => {
    tower.box([0, 0.615, 0.667], [0.196, 0.353, 0.068], burgundy)
    tower.box([0, 0.659, 0.708], [0.184, 0.282, 0.045], red)
    tower.at([0, 0.534, 0.692], [0, 0, pi / 4], () => tower.box([0, 0, 0], [0.133, 0.133, 0.082], red))
    tower.at([0, 0.627, 0.741], [0, 0, pi / 4], () =>
      tower.box([0, 0, 0], [0.1, 0.1, 0.021], elite ? lightGold : gold),
    )
  })
  tower.addTo(root, 'Battlement')
  const pivot = new Part()
  for (const s of [-1, 1]) {
    pivot.box([s * 0.406, 0.162, 0], [0.249, 0.326, 0.76], burgundy)
    pivot.box([s * 0.4, 0.237, 0], [0.271, 0.284, 0.683], red)
    pivot.box([s * 0.4, 0.383, 0], [0.257, 0.033, 0.672], scarlet)
    pivot.at([s * 0.38, 0.381, 0], [0, 0, (-s * pi) / 2], () => {
      pivot.profile(10, [
        [0.34, 0],
        [0.341, 0.075, burgundy],
        [0.363, 0.083, scarlet],
        [0.362, 0.19, red],
        [0.321, 0.245, scarlet],
        [0.255, 0.25, red],
        [0.211, 0.26, deep],
        [0.197, 0.292, brass],
        [0.145, 0.326, gold],
        [0.085, 0.333, lightGold],
        [0, 0.347, gunmetal],
      ])
      if (level === 3)
        pivot.profile(8, [
          [0.174, 0.31],
          [0.141, 0.386, gold],
          [0, 0.556, lightGold],
        ])
    })
  }
  const body = pivot.addTo(root, 'Carriage')
  body.position.y = 1.123
  const barrel = new Part()
  // Hollow bore, bronze bands, brightly enameled breech.
  barrel.profile(12, [
    [0, -0.734],
    [0.199, -0.717, gunmetal],
    [0.362, -0.645, red],
    [0.421, -0.542, scarlet],
    [0.421, -0.428, red],
    [0.448, -0.416, brass],
    [0.449, -0.32, gold],
    [0.42, -0.29, lightGold],
    [0.392, -0.193, iron],
    [0.338, 0.278, [gunmetal, 0x3c425b, 0x36374b]],
    [0.371, 0.298, deep],
    [0.37, 0.394, elite ? gold : edge],
    [0.331, 0.429, iron],
    [0.304, 0.654, gunmetal],
    [0.376, 0.682, deep],
    [0.411, 0.726, elite ? gold : edge],
    [0.411, 0.926, iron],
    [0.435, 0.933, brass],
    [0.433, 1.032, gold],
    [0.382, 1.071, lightGold],
    [0.29, 1.072, elite ? gold : edge],
    [0.261, 1.026, iron],
    [0.245, 0.694, deep],
    [0, 0.694, level === 3 ? luminous(0xfe5727) : 0x0c0a1a],
  ])
  if (elite)
    barrel.repeat(4, () => {
      barrel.box([0, 0.006, 0.365], [0.135, 0.575, 0.065], red)
      if (level === 3) {
        barrel.box([0, 0.795, 0.406], [0.136, 0.177, 0.053], brass)
        barrel.rod([0, 0.789, 0.412], [0, 0.848, 0.57], 0.082, lightGold, 0, 5)
      }
    })
  const tube = barrel.addTo(body, 'Barrel')
  const pitch = pi / 2 - 0.392
  tube.rotation.x = pitch
  root.userData.muzzleY = 1.926
  return (t, angle, f) => {
    body.rotation.y = angle
    tube.position.set(0, 0.394 - 0.099 * f, -0.286 * f)
    tube.rotation.x = pitch - 0.132 * f + 0.04 * Math.sin(2 * pi * f)
    body.rotation.x = -0.055 * f
  }
}

function frost(root, level) {
  const part = new Part(),
    elite = level > 1
  const cyan = luminous(0x59fbff)
  foundation(part, silver, sapphire)
  part.profile(8, [
    [0.72, 0.305],
    [0.685, 0.39, silver],
    [0.52, 0.47, sapphire],
    [0.417, 0.848, azure],
    [0.461, 0.904, highlight],
    [0.63, 0.968, sapphire],
    [0.691, 1.075, silver],
    [0.691, 1.126, elite ? gold : highlight],
    [0.551, 1.138, sapphire],
    [0.502, 1.14, cyan],
    [0.428, 1.109, sapphire],
    [0.232, 1.106, 0x183465],
    [0.19, 1.112, azure],
    [0, 1.113, luminous(0x288aff)],
  ])
  part.repeat(8, () => {
    part.at([0, 1.117, 0.358], [0, 0, 0], () => {
      part.profile(
        4,
        [
          [0.026, 0],
          [0, 0.009, cyan],
        ],
        0,
      )
    })
  })
  part.repeat(4, () => {
    part.box([0, 0.568, 0.478], [0.232, 0.488, 0.164], sapphire)
    part.at([0, 0.649, 0.577], [0, 0, pi / 4], () => part.box([0, 0, 0], [0.17, 0.17, 0.042], cyan))
    part.at([0, 0.39, 0.617], [-0.329, 0, 0], () => {
      part.profile(5, [
        [0.143, 0],
        [0.192, 0.177, silver],
        [0.12, 0.473, 0x5694d5],
        [0, 0.69, highlight],
      ])
    })
  })
  part.repeat(
    4,
    () => {
      part.at([0, 1.075, 0.531], [0.337, 0, 0], () => {
        part.profile(5, [
          [0.139, -0.128],
          [0.169, 0.06, silver],
          [0.129, 0.148, elite ? gold : highlight],
          [0.118, 0.229, azure],
          [0, elite ? 0.667 : 0.481, [cyan, 0x4fbeff, highlight, 0x399fff, cyan]],
        ])
      })
    },
    pi / 4,
  )
  part.addTo(root, 'Ice crown')
  const crystal = new Part()
  crystal.profile(6, [
    [0, -0.633],
    [0.432, -0.127, [luminous(0x13a5ff), luminous(0x20e6ff), azure, sapphire, luminous(0x02ccff), 0x377cef]],
    [0.423, 0.17, [luminous(0x74ffff), luminous(0x26dfff), 0x9beaff, 0x42baff, luminous(0x6dffff), 0x3ddfff]],
    [0, 0.671, [luminous(0xeaffff), luminous(0x63edff), 0xc3ffff, 0x289fe2, luminous(0xafffff), 0x47dbfa]],
  ])
  const gem = crystal.addTo(root, 'Glacier')
  const stars = new Part()
  stars.repeat(3 + level, (i) => {
    const y = i % 2 ? 0.075 : -0.118
    const r = level === 3 ? 0.741 : 0.637
    const size = level === 3 ? 0.116 : elite ? 0.079 : 0.053
    stars.at([0, y, r], [0.195, 0, 0], () => {
      stars.profile(4, [
        [0, -size * 1.7],
        [size, 0, [cyan, luminous(0x22bafa)]],
        [0, size * 2.23, [luminous(0xfaffff), cyan]],
      ])
    })
  })
  const satellites = stars.addTo(root, 'Ice shards')
  root.userData.muzzleY = 1.884
  return (t, angle, f) => {
    gem.rotation.y = t * 0.69
    gem.position.y = 1.873 + 0.078 * Math.sin(t * 2.65) + 0.157 * f
    gem.scale.setScalar(1 + f * 0.163)
    satellites.position.y = 1.877 + Math.cos(t * 2.65) * 0.065
    satellites.rotation.y = -t * 0.913 - (level-1)*.69*f
    satellites.rotation.z = 0.186 + 0.26 * f
    satellites.scale.setScalar(1 + 0.33 * Math.sin(pi * f))
  }
}

function storm(root, level) {
  const part = new Part(),
    elite = level > 1
  const plum = 0x432164,
    lilac = luminous(0xe479ff)
  foundation(part, brass, plum)
  part.profile(8, [
    [0.711, 0.289],
    [0.681, 0.365, gold],
    [0.537, 0.45, plum],
    [0.377, 0.837, violet],
    [0.391, 0.878, gold],
    [0.42, 0.911, brass],
    [0.47, 1.081, plum],
    [0.53, 1.133, gold],
    [0.547, 1.184, lilac],
    [0.53, 1.241, brass],
    [0.412, 1.263, lightGold],
    [0.352, 1.274, plum],
    [0, 1.344, lilac],
  ])
  part.repeat(4, () => {
    part.at([0, 0.67, 0.476], [-0.368, 0, 0], () => {
      part.box([0, 0, 0], [0.292, 0.5, 0.098], plum)
      part.at([0, 0, 0.064], [0, 0, pi / 4], () => {
        part.box([0, 0, 0], [0.222, 0.222, 0.054], gold)
        part.box([0, 0, 0.045], [0.148, 0.148, 0.056], lilac)
      })
    })
  })
  part.repeat(
    4,
    () => {
      part.rod([0, 0.279, 0.681], [0, 0.944, 0.439], 0.108, brass, 0.074)
      part.rod([0, 0.31, 0.747], [0, 0.923, 0.504], 0.05, gold, 0.036)
    },
    pi / 4,
  )
  // The two crescent prongs frame the orb.
  for (const s of [-1, 1]) {
    const x = (a) => s * a
    const v = [
      [x(0.314), 0.93, 0],
      [x(0.628), 1.163, 0],
      [x(0.797), 1.582, 0],
      [x(0.734), 1.997, 0],
      [x(0.554), 2.288, 0],
    ]
    const radius = [0.147, 0.182, 0.129, 0.081, 0]
    // Each bend shares a ring with the next, keeping the crescent continuous.
    let prev
    v.forEach(([x, y, z], i) => {
      const theta = [0.81, 0.579, 0.106, -0.37, -0.5][i] * s
      const ring = Array.from({ length: 8 }, (_, j) => {
        const a = ((j - 0.5) * tau) / 8
        return [
          x + Math.sin(a) * radius[i] * Math.cos(theta),
          y - Math.sin(a) * radius[i] * Math.sin(theta),
          z + Math.cos(a) * radius[i],
        ]
      })
      if (prev)
        for (let j = 0; j < 8; j++) {
          const k = (j + 1) % 8
          const color = i === 1 ? brass : i === 4 || j === 0 ? lightGold : gold
          part.tri(prev[j], prev[k], ring[k], color)
          if (i !== 4) part.tri(prev[j], ring[k], ring[j], color)
        }
      prev = ring
    })
    part.at(v[1], [0, 0, -0.49 * s], () => {
      part.profile(6, [
        [0.206, -0.11],
        [0.215, -0.056, gold],
        [0.222, 0.063, plum],
        [0.206, 0.117, gold],
        [0, 0.119, lightGold],
      ])
      part.at([0, 0, 0.211], [0, 0, pi / 4], () => part.box([0, 0, 0], [0.108, 0.108, 0.04], lilac))
    })
  }
  part.addTo(root, 'Arcane spires')
  const core = new Part()
  const sphere = new THREE.IcosahedronGeometry(0.488, 1)
  const pos = sphere.attributes.position
  const palette = [0x5906a1, 0x7810d4, 0x9e25ed, 0xb337ff, 0xcf69ff, 0xe597ff, 0xffccff]
  for (let i = 0; i < pos.count; i += 3) {
    const read = (n) => [pos.getX(n), pos.getY(n), pos.getZ(n)]
    const a = read(i),
      b = read(i + 1),
      c = read(i + 2)
    const value = (a[1] + b[1] + c[1]) * 0.46 - (a[0] + b[0] + c[0]) * 0.185 + (a[2] + b[2] + c[2]) * 0.218
    core.tri(a, b, c, luminous(palette[Math.max(0, Math.min(6, Math.floor(2.2 + value * 4.9)))]))
  }
  sphere.dispose()
  const orb = core.addTo(root, 'Storm core')
  const rings = new Part()
  rings.at([0, 0, 0], [0.47, 0.18, -0.537], () => {
    rings.profile(18, [
      [0.519, -0.027],
      [0.572, -0.027, brass],
      [0.572, 0.026, gold],
      [0.519, 0.026, lightGold],
      [0.519, -0.027, brass],
    ])
    rings.repeat(4, () => {
      rings.at([0, 0, 0.556], [0, 0, pi / 4], () => rings.box([0, 0, 0], [0.108, 0.108, 0.103], lightGold))
    })
  })
  if (elite)
    rings.at([0, 0, 0], [-0.53, 0, 0.568], () => {
      rings.profile(18, [
        [0.546, -0.027],
        [0.585, -0.027, brass],
        [0.585, 0.027, gold],
        [0.546, 0.027, lightGold],
        [0.546, -0.027, brass],
      ])
    })
  if (level === 3)
    rings.repeat(4, () => {
      rings.at([0, 0.087, 0.743], [0, 0, 0], () => {
        rings.profile(5, [
          [0, -0.2],
          [0.104, 0, gold],
          [0, 0.219, lilac],
        ])
      })
    })
  const orbit = rings.addTo(root, 'Astrolabe')
  const spark = new Part()
  const points = [
    [0.099, 0.489, 0.165],
    [-0.171, 0.262, 0.459],
    [0.056, 0.22, 0.455],
    [-0.136, -0.117, 0.507],
  ]
  for (let i = 0; i < 3; i++)
    spark.rod(
      points[i],
      points[i + 1],
      i === 0 ? 0.023 : 0.061,
      luminous(0xfff9ff),
      i === 2 ? 0.009 : 0.061,
      4,
    )
  const pulse = spark.addTo(root, 'Arc')
  root.userData.muzzleY = 1.87
  return (t, angle, f) => {
    const y = 1.864 + 0.046 * Math.sin(t * 2.1)
    orb.position.y = pulse.position.y = orbit.position.y = y
    orb.scale.setScalar(1 + 0.04 * Math.sin(t * 3.94) + 0.124 * f)
    pulse.scale.copy(orb.scale)
    orbit.rotation.y = t * 0.817 + f * 1.83
    orbit.rotation.z = f * 0.57
    pulse.scale.multiplyScalar(1 + f * 0.32)
    pulse.rotation.y = Math.sin(t * 2.42) * 0.336 + f*level*.64
  }
}

// Four different silhouettes, using the same batched, faceted geometry as the keep.
function arcane(root, level, type) {
  const p = new Part(),
    crown = new Part()
  const accent = { venom: 0x69d635, solar: 0xffb113, quake: 0xff4930, rune: 0xeb57b8 }[type]
  const light = luminous({ venom: 0xccff57, solar: 0xfff77b, quake: 0xffb12d, rune: 0xff9be5 }[type])
  const stone = { venom: 0x256854, solar: 0xd88422, quake: 0x583348, rune: 0x50358d }[type]
  const rim = level > 1 ? gold : brass
  foundation(p, rim, stone)
  const height = type === 'quake' ? 1.12 : 1.35
  p.profile(8, [
    [0.71, 0.29],
    [0.59, 0.43, deep],
    [0.58, 0.46, rim],
    [0.46, height - 0.22, [stone, gunmetal]],
    [0.58, height - 0.19, iron],
    [0.62, height - 0.09, rim],
    [0.55, height, stone],
    [0, height, iron],
  ])
  p.repeat(4, () => {
    p.box([0, 0.68, 0.521], [0.16, 0.43, 0.105], deep)
    p.box([0, 0.7, 0.58], [0.084, 0.29, 0.048], light)
    if (level >= 2) p.rod([0.18, 0.33, 0.61], [0.18, height - 0.1, 0.53], 0.084, rim, 0.048)
  })
  if (level === 3) p.repeat(8, () => p.rod([0, height - 0.06, 0.5], [0, height + 0.33, 0.72], 0.09, gold, 0))
  if (type === 'venom') {
    crown.profile(12, [
      [0.28, 0],
      [0.51, 0.1, pine],
      [0.64, 0.46, [emerald, stone]],
      [0.7, 0.49, brass],
      [0.7, 0.61, rim],
      [0.55, 0.63, iron],
      [0.47, 0.56, pine],
      [0, 0.56, light],
    ])
    crown.repeat(3, () => {
      crown.rod([0, 0, 0.43], [0, 0.52, 0.73], 0.063, iron)
      crown.rod([0, 0.49, 0.72], [0, 0.76, 0.7], 0.091, rim, 0)
    })
    crown.repeat(5, (i) => {
      const y = 0.7 + ((0.15 * i) % 0.53)
      crown.at([0, y, 0.28], [0, 0, 0], () =>
        crown.profile(7, [
          [0, -0.14],
          [0.127, -0.045, accent],
          [0.127, 0.045, light],
          [0, 0.15, light],
        ]),
      )
    })
  } else if (type === 'solar') {
    crown.at([0, 0.62, 0], [pi / 2, 0, 0], () => {
      crown.profile(16, [
        [0.53, -0.1],
        [0.68, -0.1, rim],
        [0.68, 0.1, brass],
        [0.53, 0.1, gold],
        [0.53, -0.1, light],
      ])
      crown.repeat(12, (i) =>
        crown.rod([0, 0, 0.6], [0, 0, i % 2 ? 0.79 : 0.96], 0.11, i % 2 ? gold : accent, 0, 4),
      )
      crown.profile(12, [
        [0, -0.46],
        [0.39, -0.14, accent],
        [0.39, 0.14, light],
        [0, 0.46, luminous(0xfffee1)],
      ])
    })
    p.repeat(2, () => p.rod([0, height - 0.23, 0.47], [0, height + 0.44, 0.51], 0.16, brass, 0.07))
  } else if (type === 'quake') {
    crown.profile(8, [
      [0.54, -0.12],
      [0.72, 0.14, deep],
      [0.46, 0.67, [stone, iron]],
      [0.47, 0.73, accent],
      [0.39, 0.79, deep],
      [0.29, 0.75, light],
      [0, 0.63, light],
    ])
    crown.repeat(7, (i) => {
      crown.rod([0, 0.13, 0.7], [0, 0.64, 0.44], 0.044, light, 0.029)
      crown.rod([0, 0.14, 0.64], [0, 0.53, 0.83], 0.14, iron, 0.075, 4)
      crown.rod([0, 0.53, 0.83], [0, 0.66, 0.9], 0.08, accent, 0, 4)
      crown.rod([0, 0.69, 0.17], [0, 0.89 + 0.13 * (i % 3), 0.23], 0.11, i % 2 ? light : accent, 0, 4)
    })
  } else {
    crown.profile(5, [
      [0, 0.03],
      [0.39, 0.64, [violet, accent]],
      [0.31, 0.8, light],
      [0, 1.35, [accent, light]],
    ])
    crown.repeat(4, () => {
      crown.rod([0, 0, 0.25], [0, 0.43, 0.67], 0.096, gold)
      crown.rod([0, 0.43, 0.67], [0, 1.18, 0.58], 0.11, stone, 0.025)
      crown.rod([0, 0.71, 0.67], [0, 0.93, 0.62], 0.069, light, 0.042)
    })
    crown.profile(12, [
      [0.72, 0.54],
      [0.73, 0.59, light],
      [0.67, 0.61, gold],
      [0.67, 0.55, light],
    ])
  }
  p.addTo(root, 'base')
  const g = crown.addTo(root, 'focus')
  root.userData.muzzleY = height + 0.58
  return (time, angle, f) => {
    g.position.y = height + (type === 'quake' ? f * 0.2 : 0.052 * Math.sin(time * 2))
    g.rotation.y = type === 'solar' ? angle : time * (type === 'rune' ? 0.48 : 0.22)
    const spring = Math.sin(f * pi)
    if (type === 'venom') {
      g.rotation.z = 0.18 * spring
      g.position.y += 0.12 * spring
    }
    if (type === 'solar') g.rotation.x = -0.19 * spring
    if (type === 'rune') {
      g.rotation.y += 1.55 * f
      g.position.y += 0.21 * f
    }
    g.scale.set(1 + 0.11 * f, 1 + (type === 'quake' ? -0.24 * spring : 0.14 * f), 1 + 0.11 * f)
  }
}

// A clockwork pedestal with four independent crowns. Local geometry is
// batched by moving part so that upgraded towers stay cheap to draw.
function celestial(root, level, type) {
  const body = new Part(),
    head = new Part(),
    halo = new Part()
  const [stone, accent, glow] = {
    prism: [0x125369, 0x24bed0, 0x6efffa],
    moon: [0x32235c, 0x7049ca, 0xe1daff],
    chrono: [0x77412d, 0xc4752e, 0xffdd71],
    salute: [0x932542, 0xf0324a, 0xffe4a1],
  }[type]
  const bright = luminous(glow),
    trim = level > 1 ? gold : brass
  foundation(body, trim, stone)
  body.profile(10, [
    [0.65, 0.26],
    [0.7, 0.39, stone],
    [0.67, 0.46, trim],
    [0.46, 0.82, [stone, iron]],
    [0.53, 1.04, stone],
    [0.64, 1.09, trim],
    [0.61, 1.21, stone],
    [0.5, 1.26, lightGold],
    [0, 1.26, deep],
  ])
  body.repeat(5, () => {
    body.rod([0, 0.38, 0.63], [0, 0.94, 0.45], 0.09, trim, 0.052, 4)
    body.rod([0, 0.45, 0.676], [0, 0.75, 0.56], 0.04, bright, 0.026, 4)
    if (level > 1) body.box([0, 1.17, 0.6], [0.17, 0.19, 0.13], gold)
    if (level > 2) body.rod([0, 1.18, 0.6], [0, 1.53, 0.77], 0.115, bright, 0, 5)
  })
  const band = (part, r, w, color) =>
    part.profile(32, [
      [r - w, -0.036],
      [r, -0.036, color],
      [r, 0.036, color],
      [r - w, 0.036, color],
      [r - w, -0.036, color],
    ])
  if (type === 'prism') {
    head.profile(6, [
      [0, -0.56],
      [0.54, 0.04, [0x36d6ee, 0x1690c2, 0x9346ff]],
      [0.46, 0.32, [0x58ffff, 0x4cb7ff, 0xfd89f2]],
      [0, 0.8, [bright, luminous(0xf0ffff), 0x25e9dd]],
    ])
    head.repeat(6, () => head.rod([0, 0.04, 0.53], [0, 0.74, 0], 0.024, bright, 0.012, 4))
    for (let i = 0; i < 2; i++)
      halo.at([0, 0, 0], [i ? 0.64 : -0.64, 0, 0], () =>
        band(halo, 0.77 + i * 0.08, 0.045, i ? gold : bright),
      )
    halo.repeat(3, (i) =>
      halo.rod([0, -0.17, 0.78], [0, 0.1, 0.78], 0.096, luminous([0xff9ddf, 0x96ffff, 0xfff0a0][i]), 0, 4),
    )
  } else if (type === 'chrono') {
    head.profile(10, [
      [0, -0.66],
      [0.52, -0.66, brass],
      [0.58, -0.59, gold],
      [0.53, -0.47, lightGold],
      [0.38, -0.46, iron],
      [0.4, -0.37, 0x3c839f],
      [0.08, 0, [0xc8eaff, 0x69a6cc]],
      [0.4, 0.37, [0x77cde9, 0xc7faff]],
      [0.38, 0.46, 0x24567e],
      [0.54, 0.48, iron],
      [0.58, 0.58, gold],
      [0.51, 0.66, lightGold],
      [0, 0.66, brass],
    ])
    head.repeat(
      4,
      () => {
        head.rod([0, -0.54, 0.48], [0, 0.54, 0.48], 0.058, trim)
        head.rod([0, -0.38, 0.405], [0, 0, 0.07], 0.08, bright, 0.037)
        head.rod([0, 0, 0.07], [0, 0.24, 0.31], 0.037, bright, 0.055)
      },
      pi / 4,
    )
    head.at([0, 0, 0], [pi / 2, 0, 0], () => band(head, 0.78, 0.044, gold))
    halo.at([0, 0, 0], [pi / 2, 0, 0], () =>
      halo.repeat(12, (i) =>
        halo.rod([0, 0, 0.69], [0, 0, i % 3 ? 0.8 : 0.9], i % 3 ? 0.034 : 0.065, bright, 0.035, 4),
      ),
    )
  } else if (type === 'moon') {
    // Two curved edges extruded into a single crescent.
    const points = (t) => {
      const a = (0.27 + 1.46 * t) * pi
      return [
        [0.71 * Math.cos(a), 0.71 * Math.sin(a), 0],
        [0.71 * Math.cos(a) + 0.48 * Math.sin(pi * t), 0.71 * Math.sin(a), 0],
      ]
    }
    for (let i = 0; i < 24; i++) {
      const [a, b] = points(i / 24),
        [c, d] = points((i + 1) / 24)
      const front = (v) => [v[0], v[1], 0.156],
        back = (v) => [v[0], v[1], -0.156]
      head.quad(front(a), front(c), front(d), front(b), i % 4 === 1 ? highlight : bright)
      head.quad(back(a), back(b), back(d), back(c), bright)
      head.quad(back(a), back(c), front(c), front(a), 0x9581fc)
      head.quad(back(b), front(b), front(d), back(d), gold)
    }
    head.at([0.28, 0.035, 0.08], [pi / 2, 0, 0], () =>
      head.repeat(5, () => head.rod([0, 0, 0], [0, 0, 0.355], 0.16, luminous(0xffdb57), 0, 4)),
    )
    halo.at([0, 0, 0], [0.24, 0, 0.22], () => {
      band(halo, 0.83, 0.039, accent)
      halo.repeat(4, () => halo.rod([0, -0.08, 0.8], [0, 0.14, 0.8], 0.08, bright, 0, 4))
    })
  } else {
    // Three striped festive comets in a rotating gold basket.
    for (let i = -1; i <= 1; i++)
      head.at([i * 0.36, i ? -0.26 : -0.05, 0], [0.03, 0, -i * 0.28], () => {
        head.profile(8, [
          [0.17, -0.48],
          [0.219, -0.39, iron],
          [0.207, -0.36, gold],
          [0.199, -0.18, accent],
          [0.205, -0.04, highlight],
          [0.206, 0.13, accent],
          [0.206, 0.26, highlight],
          [0.208, 0.41, accent],
          [0.293, 0.405, gold],
          [0.292, 0.49, lightGold],
          [0, 0.88, i ? 0x1fa372 : scarlet],
        ])
        head.rod([0, 0.8, 0], [0, 0.94, 0], 0.064, bright, 0)
      })
    halo.profile(12, [
      [0.58, -0.6],
      [0.725, -0.38, [accent, stone]],
      [0.75, -0.26, gold],
      [0.73, -0.16, scarlet],
      [0.69, -0.13, lightGold],
      [0.68, -0.27, stone],
    ])
    halo.repeat(8, () => halo.box([0, -0.32, 0.722], [0.11, 0.11, 0.064], bright))
  }
  body.addTo(root, 'Pedestal')
  const crown = head.addTo(root, 'Celestial focus'),
    wheel = halo.addTo(root, 'Orbit')
  root.userData.muzzleY = type === 'salute' ? 2.62 : 1.94
  return (t, angle, f) => {
    const jump = Math.sin(f * pi)
    crown.position.y = wheel.position.y =
      1.935 + (type === 'salute' ? -0.22 * jump : Math.sin(2.5 * t) * 0.07 + f * 0.12)
    crown.rotation.y =
      type === 'salute' ? angle : type === 'prism' ? t * 0.73 + f * 0.44 : 0.3 * Math.sin(0.8 * t) + 0.32
    crown.rotation.z = type === 'chrono' ? pi * f : type === 'moon' ? -0.35 + 0.26 * jump : 0
    crown.scale.setScalar(1 + (type === 'salute' ? 0 : 0.12) * f)
    wheel.rotation.y = type === 'chrono' ? crown.rotation.y : t * 0.9 + f * 0.42
    wheel.rotation.z = type === 'chrono' ? -t * 0.46 + f * 0.87 : 0
  }
}

const builders = {
  archer,
  cannon,
  frost,
  storm,
  ...Object.fromEntries(
    ['prism', 'chrono', 'moon', 'salute'].map((k) => [k, (root, level) => celestial(root, level, k)]),
  ),
}
export function tower(type, level = 1, mod = 0) {
  const root = new THREE.Group()
  root.name = type
  const tick = isNew(type) ? enchanted(Part, foundation, root, level, type) : builders[type] ? builders[type](root, level) : arcane(root, level, type)
  if (mod) {
    const part = new Part(),
      tint = luminous(mod === 1 ? 0xffed69 : 0x74f8ff)
    part.repeat(8, () => part.rod([0, 0.26, 0.79], [0, 0.26, 0.94], 0.074, tint, 0, 4))
    part.addTo(root, 'branch-trim')
  }
  const aura = mod ? ascension(Part, root, types.indexOf(type), parseInt(stats[type].color.slice(1),16), mod, type) : null
  const cadence = {archer:.21,cannon:.36,frost:.32,storm:.22,venom:.35,solar:.38,quake:.45,rune:.37,
    prism:.31,chrono:.48,moon:.39,salute:.36,grove:.4,gale:.31,bell:.49,tide:.41,wisp:.25,lotus:.42,phoenix:.46,void:.5}
  root.userData.recovery = cadence[type]*(mod===1?.92:mod===2?1.09:1)
  root.userData.tick = (seconds, angle = 0.66, fire = 0) => {
    const sweep=Math.sin(fire*pi)
    const kick=fire**(level===1?1.5:level===2?1:.75)
    const response=mod===1 ? kick*(.86+.14*Math.cos(4*pi*fire)) : mod===2 ? kick+.11*sweep : kick
    tick(seconds,angle,response*(.67+.11*level))
    aura?.(seconds, fire)
  }
  root.userData.tick(0)
  return root
}
