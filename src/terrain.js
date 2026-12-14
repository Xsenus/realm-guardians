import * as T from 'three'

const { sin, cos, PI, abs, hypot } = Math,
  TAU = 2 * PI
const palettes = [
  // turf, shade, meadow, pines, undergrowth
  [
    '#8ccf48',
    '#359755',
    '#b8df56',
    [0x137654, 0x17895b, 0x289552, 0x56af45, 0x288c59],
    [0x64bc38, 0x87cf36, 0xa5d837],
  ],
  [
    '#cdb74e',
    '#948738',
    '#f8cd55',
    [0xc5612b, 0xe8a32f, 0xe47226, 0x498750, 0x3b7152],
    [0xdf8b21, 0xffc336, 0xc95423],
  ],
  ['#d6eef8', '#79b5d6', '#f3faff', [0x317086, 0x367e97, 0x4c95ab], [0x84c3e5, 0xb9e1f7, 0x8bbfd2]],
  ['#98c667', '#619963', '#cfe578', [0xce659b, 0xf98da7, 0xe47488, 0x408b66], [0xfd99ad, 0xee6391, 0xe65269]],
  ['#548f91', '#285477', '#77bdaa', [0x1f5078, 0x335888, 0x6b4681, 0x35777c], [0x965da6, 0x4178b7, 0x50b1a3]],
  ['#e9b16b', '#af6141', '#ffdb8d', [0xc55647, 0xdc7d45, 0x21966e, 0x1d856d], [0xdb8034, 0x8fbd44, 0xc2734d]],
  ['#62be9d', '#257875', '#9fe8ac', [0x1d7e85, 0x19937a, 0x48a483, 0x3f8798], [0x38a585, 0x7cd085, 0x5cd4c4]],
  ['#ac6851', '#663547', '#d98856', [0x922b40, 0x492941, 0xca3c2a, 0xee6734], [0x914543, 0xe58439, 0xa93030]],
  ['#756aa6', '#35385e', '#ad83de', [0x504588, 0x2e467e, 0x693281, 0x964eb2], [0x4a54ae, 0xcd87e1, 0x8965ae]],
  ['#714658', '#402133', '#b7645d', [0x512944, 0xef653b, 0x86234c, 0xb53858], [0xef613a, 0x912a52, 0xfb9643]],
]
export const color = (c, v = 1) => new T.Color(c).multiplyScalar(v)
// Batch all static faces of the landscape by material.
export class Batch {
  constructor() {
    this.p = []
    this.c = []
  }
  tri(a, b, c, tint) {
    const k = tint.isColor ? tint : new T.Color(tint)
    this.p.push(...a, ...b, ...c)
    for (let i = 0; i < 3; i++) this.c.push(k.r, k.g, k.b)
  }
  quad(a, b, c, d, tint) {
    this.tri(a, b, c, tint)
    this.tri(a, c, d, tint)
  }
  tube(x, y, z, b, t, h, n, c, rot = 0) {
    for (let i = 0; i < n; i++) {
      const a = (i * TAU) / n + rot,
        r = ((i + 1) * TAU) / n + rot
      const p = [x + b * cos(a), y, z + b * sin(a)],
        q = [x + b * cos(r), y, z + b * sin(r)]
      const u = [x + t * cos(a), y + h, z + t * sin(a)],
        v = [x + t * cos(r), y + h, z + t * sin(r)]
      this.quad(q, p, u, v, c)
      if (t) this.tri([x, y + h, z], v, u, c)
    }
  }
  box(x, y, z, w, h, d, c, rot = 0) {
    const f = (a, b, j) => [
      x + a * w * 0.5 * cos(rot) - b * d * 0.5 * sin(rot),
      y + h * j,
      z + b * d * 0.5 * cos(rot) + a * w * 0.5 * sin(rot),
    ]
    const p = [f(1, 1, 0), f(-1, 1, 0), f(-1, -1, 0), f(1, -1, 0)],
      q = [f(1, 1, 1), f(-1, 1, 1), f(-1, -1, 1), f(1, -1, 1)]
    for (let i = 0; i < 4; i++) this.quad(p[(i + 1) % 4], p[i], q[i], q[(i + 1) % 4], c)
    this.quad(q[3], q[2], q[1], q[0], c)
  }
  mesh(params = {}) {
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3))
    g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3))
    g.computeVertexNormals()
    const m = new T.Mesh(g, new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide, ...params }))
    m.receiveShadow = true
    m.castShadow = true
    return m
  }
}
export function makeTerrain(game) {
  const { level, road } = game,
    { theme, pads, path } = level
  let seed = level.index * 13877 + 321
  const rand = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  const rnd = (a, b) => a + (b - a) * rand(),
    pick = (a) => a[Math.floor(a.length * rand())]
  const [grass, dark, light, pines, bushes] = palettes[theme]
  const world = new T.Group(),
    woods = new Batch(),
    small = new Batch()
  const [px, pz] = path[0],
    [cx, cz] = path.at(-1)
  const scale = level.scale
  const riverBase = scale * ([7.38, 8, 7.82, 8.1, 7.46, 7.45, 7.8, 8.18, -8.36, 7.78][level.index] ?? 7.85)
  const bank = riverBase < 0 ? -1 : 1,
    bridgeZ = bank < 0 ? pz : cz
  function river(z) {
    const d = z - bridgeZ
    const center =
      riverBase +
      bank * Math.min(1, abs(d) / 3) ** 2 * (1.02 + 0.77 * sin(0.65 * d - 1) + 0.26 * sin(1.17 * d))
    let outside = center * bank
    if (level.index > 0) {
      for (const [x, y] of pads) outside = Math.max(outside, bank * x + 2.13 - 0.37 * (z - y) ** 2)
    }
    return bank * outside
  }
  const rw = (z) => 0.82 + 0.095 * cos(z * 1.4) + 0.11 * sin(z * 0.9)
  // A painted texture includes the track, ambient occlusion, pebbles and light patches.
  const canvas = document.createElement('canvas'),
    W = 46 * scale,
    H = 40 * scale,
    S = 62 / scale
  canvas.width = W * S
  canvas.height = H * S
  const ctx = canvas.getContext('2d', { alpha: false })
  ctx.scale(S, S)
  ctx.translate(W * 0.5, H * 0.5)
  ctx.fillStyle = grass
  ctx.fillRect(-W / 2, -H / 2, W, H)
  function dot(x, z, w, h, c, rotation = 0) {
    ctx.fillStyle = c
    ctx.beginPath()
    ctx.ellipse(x, z, w, h, rotation, 0, TAU)
    ctx.fill()
  }
  function halo(x, z, r, c) {
    const g = ctx.createRadialGradient(x, z, 0, x, z, r)
    g.addColorStop(0, c)
    g.addColorStop(1, c.slice(0, 7) + '00')
    ctx.fillStyle = g
    ctx.fillRect(x - r, z - r, r * 2, 2 * r)
  }
  const shade = (x, z, r) => halo(x, z, r, '#13223c9c')
  for (let i = 0; i < 360; i++)
    halo(rnd(-19, 19) * scale, rnd(-16, 16) * scale, rnd(0.7, 3.6), pick([dark + '88', light + 'aa']))
  for (let i = 0; i < 10500; i++) {
    let s = rnd(0.022, 0.21)
    dot(
      rnd(-17, 17) * scale,
      rnd(-14, 14) * scale,
      s,
      s * rnd(0.25, 0.87),
      pick([dark + '32', light + '55']),
      rnd(-0.4, 0.4),
    )
  }
  const track = new Path2D()
  for (let d = 0; d < road.len; d += 0.12) track.lineTo(...road.at(d))
  ctx.lineCap = ctx.lineJoin = 'round'
  const stroke = (path, w, c) => {
    ctx.lineWidth = w
    ctx.strokeStyle = c
    ctx.stroke(path)
  }
  stroke(track, 2.35, dark + '30')
  stroke(track, 2.13, dark + '55')
  stroke(track, 1.94, '#8e7d37')
  stroke(track, 1.83, '#bd803e')
  stroke(track, 1.72, '#e6ab5d')
  stroke(track, 1.42, '#f2bc70')
  stroke(track, 1.1, '#f8c87d')
  const lateral = (d, k) => {
    const [x, z] = road.at(d),
      [a, b] = road.at(d + 0.04),
      s = hypot(a - x, b - z) || 1
    return [x + ((b - z) * k) / s, z - ((a - x) * k) / s]
  }
  for (let i = 0; i < 2600; i++) {
    const d = rand() * road.len,
      [x, z] = lateral(d, rnd(-0.8, 0.8)),
      r = rnd(0.02, 0.14)
    dot(x, z, r, r * 0.6, pick(['#ffde994d', '#ffe4ab46', '#cf894621']), rnd(0, PI))
  }
  for (let i = 0; i < 750; i++) {
    const d = rand() * road.len,
      [x, z] = lateral(d, rnd(0.82, 1.14) * pick([-1, 1])),
      r = rnd(0.025, 0.105)
    dot(x, z, r, r * 0.73, pick(['#f5c87f', '#bf873b', grass, '#e7aa5a']))
  }
  for (let d = 0.9; d < road.len; d += rnd(0.45, 1.36)) {
    const [x, z] = lateral(d, rnd(-0.52, 0.52))
    for (let i = 0; i < 3; i++) {
      const a = x + rnd(-0.25, 0.25),
        b = z + rnd(-0.22, 0.22),
        size = rnd(0.065, 0.21),
        rot = rnd(-0.7, 0.7)
      if (road.distance(a, b) > 0.74) continue
      dot(a, b + 0.035, size, size * 0.6, '#d89550', rot)
      dot(a, b, size, size * 0.6, pick(['#ffda95', '#ffe4ab', '#f4b96d']), rot)
    }
  }
  for (const [x, z] of [[px, pz], [cx, cz], ...pads]) {
    shade(x, z, 2.05)
    shade(x, z, 1.32)
    for (let i = 0; i < 38; i++) {
      const a = rand() * TAU,
        r = rnd(0.7, 1.06),
        size = rnd(0.04, 0.13)
      dot(x + cos(a) * r, z + sin(a) * r, size, size * 0.76, pick(['#997040', '#c5ad5f', '#947440', dark]))
    }
  }
  halo(px, pz, 2.6, '#792eaee0')
  shade(cx, cz, 3.45)
  // Rippling stream with shallow water at the edges and timber bridge
  const stream = new Path2D()
  for (let z = -17; z < 17; z += 0.05) stream.lineTo(river(z), z)
  stroke(stream, 2.66, dark + 'bb')
  stroke(stream, 2.24, '#6d934f')
  const lines = []
  for (let z = -17; z < 17; z += 0.18) {
    for (const side of [-1, 1]) {
      const p = (v, f, y) => [river(v) + side * f * rw(v), y, v]
      let a = 0,
        y = 0.014
      for (const [b, h, c] of [
        [0.6, 0.014, 0x18add0],
        [0.87, 0.014, 0x2fcbd8],
        [0.99, 0.024, 0x8ae8db],
        [1.08, 0.13, 0x956136],
        [1.24, 0.16, 0x88be47],
        [1.37, -0.005, 0x72b146],
      ]) {
        const k = b >= 1.2 ? new T.Color(grass).multiplyScalar(b > 1.3 ? 0.96 : 0.82) : c
        small.quad(p(z, a, y), p(z + 0.18, a, y), p(z + 0.18, b, h), p(z, b, h), color(k, rnd(0.95, 1.05)))
        a = b
        y = h
      }
    }
  }
  for (const [z0, z1] of [
    [-20 * scale, -17],
    [17, 20.2 * scale],
  ])
    for (let z = z0; z < z1; z += 0.2) {
      const p = (v, k) => [river(v) + k, 0.02, v]
      small.quad(p(z, -0.86), p(z, 0.86), p(z + 0.2, 0.86), p(z + 0.2, -0.86), 0x249bbb)
    }
  const glintGeo = new T.PlaneGeometry(1, 1)
  glintGeo.rotateX(-PI / 2)
  const glints = new T.InstancedMesh(
    glintGeo,
    new T.MeshBasicMaterial({ color: 0xc2faff, transparent: true, opacity: 0.76 }),
    110,
  )
  glints.frustumCulled = false
  world.add(glints)
  for (let i = 0; i < 110; i++) lines.push([rnd(-0.86, 0.86), rnd(-14, 14) * scale, rnd(0.05, 0.37)])
  const mat = new T.Matrix4()
  const bx = riverBase,
    bz = bridgeZ
  for (let i = -5; i <= 5; i++) {
    const x = bx + i * 0.24,
      y = 0.08 + 0.16 * cos(i * 0.3)
    woods.box(
      x,
      y - 0.11,
      bz,
      0.232,
      0.14,
      rnd(1.88, 2.02),
      pick([0xc67b39, 0xb06530, 0xe59b4d]),
      rnd(-0.022, 0.022),
    )
    for (const side of [-1, 1]) woods.tube(x, y + 0.03, bz + 0.71 * side, 0.026, 0.026, 0.012, 6, 0x594034)
  }
  for (const side of [-1, 1]) {
    const z = bz + side * 0.94
    woods.box(bx, 0.34, z, 2.5, 0.1, 0.095, 0x91502c)
    for (const x of [bx - 1.16, bx, bx + 1.16]) {
      woods.tube(x, 0, z, 0.105, 0.105, 0.59, 8, 0x773b21)
      woods.tube(x, 0.49, z, 0.113, 0.113, 0.065, 8, 0xf4bd63)
      woods.tube(x, 0.59, z, 0.104, 0.094, 0.022, 8, 0xe39f53)
    }
  }

  const ico = new T.DodecahedronGeometry(1, 0).getAttribute('position')
  function lump(x, y, z, w, h, d, c, batch = woods) {
    const a = rand() * 6.28
    const get = (i) => [
      x + w * (cos(a) * ico.getX(i) + sin(a) * ico.getZ(i)),
      y + h * ico.getY(i),
      z + d * (cos(a) * ico.getZ(i) - sin(a) * ico.getX(i)),
    ]
    for (let i = 0; i < ico.count; i += 3) batch.tri(get(i), get(i + 1), get(i + 2), c)
  }
  function rock(x, z, s) {
    const c = pick([0x9599a0, 0x919297, 0x737e87, 0xadb0ab, 0x8d8682])
    lump(x, 0.16 * s, z, s, s * rnd(0.48, 1.05), s * rnd(0.6, 1), c, s < 0.24 ? small : woods)
    if (s > 0.25) {
      shade(x, z, s * 1.75)
      lump(x + s * 0.73, 0.1 * s, z + s * 0.32, s * 0.5, s * 0.49, s * 0.42, color(c, 0.76))
    }
  }
  function tree(x, z, s) {
    shade(x, z, s * 1.6)
    woods.tube(x, -0.04, z, 0.2 * s, 0.13 * s, 1.1 * s, 7, 0x814124)
    const col = pick(pines),
      r = rnd(0.76, 1.04) * s,
      rot = rand()
    if ((theme === 3 && rand() < 0.75) || rand() < 0.11) {
      lump(x, s * 1.65, z, r * 1.14, s * 1.18, r * 1.14, col)
      lump(x - 0.4 * r, s * 2.15, z - 0.2 * r, r * 0.82, s * 0.92, r * 0.85, color(col, 1.16))
      lump(x + 0.7 * r, s * 1.55, z + 0.36 * r, r * 0.74, s * 0.69, r * 0.72, color(col, 1.25))
      return
    }
    // Staggered tiers of branches with bright new growth near the tips.
    const n = 9
    for (let j = 0; j < 3; j++) {
      const y = (0.48 + j * 0.62) * s,
        h = (1.52 - 0.07 * j) * s,
        w = r * (1 - 0.19 * j)
      const k = color(col, [0.71, 1, 1.27][j])
      if (j === 2) k.lerp(new T.Color(0xc1e942), theme < 2 ? 0.12 : 0)
      const ring = Array.from({ length: n }, (_, i) => {
        const a = (i * TAU) / n + j * 0.42 + rot,
          r = w * rnd(0.88, 1.12)
        return [x + cos(a) * r, y + rnd(-0.11, 0.13) * s, z + sin(a) * r]
      })
      for (let i = 0; i < n; i++) {
        const a = ring[i],
          b = ring[(i + 1) % n],
          peak = [x, y + h, z]
        const step = (p, f) => p.map((v, l) => v * (1 - f) + peak[l] * f)
        const u = step(a, 0.18),
          v = step(b, 0.18)
        woods.quad(b, a, u, v, color(k, rnd(0.62, 0.86)))
        woods.tri(v, u, peak, color(k, rnd(0.96, 1.08)))
        woods.tri(a, b, [x, y - 0.1 * s, z], color(k, 0.47))
        if (theme === 2) woods.tri(step(b, 0.31), step(a, 0.31), [x, y + h + 0.035, z], 0xf3fbff)
      }
    }
  }
  const occupied = []
  function free(x, z, r) {
    if (
      abs(river(z) - x) < rw(z) + r + 0.12 ||
      road.distance(x, z) < 1.06 + r ||
      hypot(x - px, z - pz) < 1.64 + r ||
      hypot(x - cx, z - cz) < 1.95 + r
    )
      return false
    if (pads.some(([a, b]) => hypot(a - x, b - z) < 1.05 + r)) return false
    return !occupied.some(([a, b, s]) => (x - a) ** 2 + (z - b) ** 2 < (r + s) ** 2)
  }
  // Little lengths of split rail and a wayfinding sign
  function fence(x, z, a, n) {
    for (let i = 0; i <= n; i++) {
      const X = x + i * 0.7 * cos(a),
        Z = z + i * 0.7 * sin(a)
      woods.box(X, 0, Z, 0.13, rnd(0.46, 0.58), 0.14, 0x84502d, a)
      if (i !== n)
        for (const h of [0.11, 0.32])
          woods.box(X + 0.35 * cos(a), h, Z + 0.35 * sin(a), 0.72, 0.098, 0.07, 0xd2924b, a)
      occupied.push([X, Z, 0.22])
    }
  }
  if (!level.index) {
    fence(-6.65, -5.44, -0.12, 3)
    fence(-2.36, 2.73, 1.5, 3)
    fence(1.43, 5.08, 0.08, 4)
    fence(6.22, -4.93, 1.49, 2)
  }
  const sx = px + (level.index < 10 ? 1.92 : 0.84),
    sz = pz + (path[2][1] > pz ? -1.34 : 1.22)
  woods.box(sx, 0, sz, 0.13, 0.93, 0.14, 0x794121)
  woods.box(sx, 0.53, sz, 0.77, 0.36, 0.13, 0xa95d23)
  woods.box(sx, 0.59, sz, 0.7, 0.26, 0.14, 0xe8ac55)
  woods.box(sx - 0.04, 0.68, sz + 0.08, 0.37, 0.07, 0.02, 0x8e321a)
  woods.tri([sx + 0.06, 0.6, sz + 0.1], [sx + 0.27, 0.71, sz + 0.1], [sx + 0.06, 0.82, sz + 0.1], 0x8e321a)
  occupied.push([sx, sz, 0.42])
  for (let i = 0; i < 2900; i++) {
    const x = rnd(-17, 17) * scale,
      z = rnd(-14, 14) * scale,
      edge = Math.max(abs(x) - 10.7 * scale, abs(z) - 6.05 * scale)
    const size = rnd(0.49, 1.31) * (edge < 0 ? 0.69 : 1)
    if ((edge < 0 && rand() > 0.04) || !free(x, z, size * 0.8)) continue
    if (edge < 0 && z > 0 && pads.some(([a, b]) => abs(x - a) < 1.14 && z - b < 2.55 && z > b)) continue
    occupied.push([x, z, size * 0.57])
    tree(x, z, size)
  }
  for (let i = 0; i < 570; i++) {
    const x = rnd(-14, 14) * scale,
      z = rnd(-10, 10) * scale,
      s = rnd(0.085, 0.71)
    if (!free(x, z, s * 0.7)) continue
    occupied.push([x, z, s * 0.68])
    if (rand() < 0.55) rock(x, z, s)
    else {
      const c = pick(bushes)
      shade(x, z, 1.35 * s)
      lump(x, 0.35 * s, z, s, 0.92 * s, s * 0.86, c)
      lump(x + 0.59 * s, s * 0.27, z + 0.37 * s, s * 0.64, 0.59 * s, s * 0.64, color(c, 0.86))
    }
  }
  for (let i = 0; i < 85; i++) {
    const z = rnd(-11, 11)
    if (abs(z - bz) > 1.18) rock(river(z) + rw(z) * rnd(0.94, 1.28) * pick([-1, 1]), z, rnd(0.09, 0.36))
  }
  for (let i = 0; i < 2050; i++) {
    const x = rnd(-14, 14) * scale,
      z = rnd(-10, 10) * scale
    if (
      abs(river(z) - x) < 0.96 ||
      road.distance(x, z) < 0.99 ||
      pads.some(([a, b]) => hypot(a - x, b - z) < 0.89)
    )
      continue
    const c = pick([dark, light, light, '#66ad29']),
      v = rnd(0.09, 0.24)
    if (theme !== 2)
      for (const j of [-1, 0, 1]) {
        const X = x + j * 0.059
        small.tri(
          [X - 0.049, 0, z],
          [X + 0.046, 0, z],
          [X + j * 0.08, v * rnd(0.5, 1.1), z - 0.035],
          color(c, rnd(0.88, 1.24)),
        )
      }
    if (rand() < 0.075) {
      const k = pick([0xfffdf0, 0xfff5db, 0xffcd17, 0xff8543, 0xff6682])
      for (let j = 0; j < 4; j++) {
        const X = x + rnd(-0.19, 0.19),
          Z = z + rnd(-0.19, 0.19),
          h = rnd(0.08, 0.21)
        small.tube(X, 0.018, Z, 0.013, 0.012, h, 3, 0x578927)
        small.tube(X, h, Z, 0.033, 0.071, 0.062, 5, k)
        small.tube(X, h + 0.062, Z, 0.025, 0.022, 0.012, 4, 0xffae15)
      }
    }
  }
  for (let i = 0; i < 200; i++) {
    const [x, z] = lateral(rand() * road.len, rnd(0.79, 1.04) * pick([-1, 1]))
    if (abs(river(z) - x) > 1.35) rock(x, z, rnd(0.035, 0.123))
  }
  // Toadstools, reed beds and little standards beside the causeway.
  function banner(x, z, c) {
    shade(x, z, 0.6)
    woods.tube(x, 0, z, 0.09, 0.065, 1.76, 7, 0x8c4a25)
    woods.tube(x, 1.67, z, 0.12, 0, 0.29, 6, 0xffc03d)
    woods.box(x, 1.52, z, 0.89, 0.07, 0.09, 0x9c5324)
    const corner = (dx, h, d = 0.09) => [x + dx, h, z + d]
    for (const sign of [-1, 1]) {
      const f = (w, h) => corner(w * sign, h, 0.132)
      woods.quad(
        corner(0, 0.34),
        corner(sign * 0.34, 0.64),
        corner(sign * 0.34, 1.56),
        corner(0, 1.56),
        0xffcc44,
      )
      woods.quad(f(0, 0.425), f(0.3, 0.68), f(0.3, 1.55), f(0, 1.55), c)
      woods.tri(corner(0, 0.76, 0.15), corner(0.16 * sign, 1.02, 0.15), corner(0, 1.29, 0.15), 0xffdb4c)
      woods.tube(x + sign * 0.42, 1.475, z, 0.062, 0.062, 0.15, 6, 0xf9b544)
    }
  }
  if (level.index === 0) {
    banner(6.08, -3.38, 0x1763de)
    banner(6.08, -0.56, 0x1867e9)
    banner(-3.75, -5.42, 0x2668e0)
  }
  if (level.index >= 10) {
    for (const side of [-1, 1]) {
      banner(bx - side * 0.96, bz + side * 1.35, theme === 9 ? 0xdc3650 : 0x2464bf)
    }
    for (let i = 0; i < 44; i++) {
      const x = rnd(-11, 11) * scale,
        z = rnd(-6, 6) * scale
      if (!free(x, z, 0.55)) continue
      const stone = [0x977a61, 0x7c8498, 0x645776, 0x9c5b45][level.chapter % 4]
      if (theme >= 6 || theme === 2) {
        for (let j = 0; j < 3; j++) {
          const u = x + 0.28 * (j - 1),
            h = rnd(0.36, 1.01)
          woods.tube(u, 0, z, 0.18, 0.13, h, 5, stone)
          woods.tube(
            u,
            h * 0.56,
            z,
            0.145,
            0,
            h * 0.74,
            5,
            theme === 9 ? 0xff5c28 : theme === 8 ? 0xef80ff : 0x49dcff,
          )
        }
      } else {
        woods.box(x, 0, z, 0.73, 0.32, 0.66, stone)
        woods.tube(x, 0.32, z, 0.32, 0.24, rnd(0.55, 1.18), 6, stone)
      }
      occupied.push([x, z, 0.66])
    }
  }
  for (let i = 0; i < 34; i++) {
    const x = rnd(-12, 12),
      z = rnd(-7, 7)
    if (!free(x, z, 0.13) || theme === 2) continue
    for (let j = 0; j < 3; j++) {
      const a = x + j * 0.23,
        b = z + sin(j * 3.64) * 0.25,
        r = rnd(0.08, 0.18)
      small.tube(a, 0, b, 0.38 * r, 0.25 * r, 1.2 * r, 5, 0xffe7bd)
      small.tube(a, r, b, r, 0.47 * r, 0.8 * r, 8, 0xea3926)
      for (let k = 0; k < 3; k++)
        small.tube(
          a + cos(2 * k) * 0.31 * r,
          1.8 * r,
          b + sin(k * 2) * r * 0.32,
          r * 0.14,
          0.11 * r,
          0.014,
          5,
          0xffdab2,
        )
    }
  }
  if (theme !== 2)
    for (let i = 0; i < 32; i++) {
      const z = rnd(-9, 9),
        x = river(z) + rw(z) * pick([-1, 1]) * 1.15
      if (abs(z - bz) < 1.18) continue
      for (let j = 0; j < 8; j++) {
        const u = x + rnd(-0.22, 0.22),
          h = rnd(0.24, 0.64)
        small.tri(
          [u - 0.054, 0.04, z],
          [u + 0.054, 0.04, z],
          [u + rnd(-0.18, 0.18), h, z + rnd(-0.1, 0.1)],
          pick([0x478a31, 0x89bd28, 0xb1dc4d]),
        )
      }
    }
  // Extra tree belts remain visible on tablets and ultra-wide displays.
  for (let z = -19; z < 20; z += 1.62)
    for (let x = -21; x < 22; x += 1.64) {
      if ((abs(x) < 17 && abs(z) < 14) || abs(x * scale - river(z * scale)) < 1.59) continue
      tree(x * scale + rnd(-0.44, 0.44), z * scale + rnd(-0.46, 0.46), rnd(0.87, 1.52))
    }
  const map = new T.CanvasTexture(canvas)
  map.colorSpace = T.SRGBColorSpace
  // Sample the painted canvas directly. Some WebGL backends return black
  // mip levels when the camera zooms out on a narrow viewport.
  map.generateMipmaps = false
  map.minFilter = T.LinearFilter
  const base = new T.Mesh(new T.PlaneGeometry(W, H), new T.MeshLambertMaterial({ map }))
  base.rotation.x = -Math.PI / 2
  base.receiveShadow = true
  const details = small.mesh()
  details.castShadow = false
  world.add(base, woods.mesh(), details)
  world.userData.bx = bx
  world.userData.bz = bz
  world.userData.tick = (t) => {
    for (let i = 0; i < lines.length; i++) {
      const [x, z, s] = lines[i],
        Z = ((z + t * 0.67 + 14 * scale) % (28 * scale)) - 14 * scale
      mat
        .makeScale(abs(Z - bz) < 1.04 ? 0 : s * (0.57 + 0.49 * sin(2 * t + i * 7)), 1, 0.026)
        .setPosition(river(Z) + x * rw(Z), 0.03, Z)
      glints.setMatrixAt(i, mat)
    }
    glints.instanceMatrix.needsUpdate = true
  }
  return world
}
