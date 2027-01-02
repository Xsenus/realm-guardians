import * as THREE from 'three'
import { breakCastle } from './collapse.js'

// All the masonry, roof tiles and trim are baked into one flat-shaded mesh.
// Coordinates are local to the landmark. The front of each building is +Z.
const TAU = Math.PI * 2
const sin = Math.sin,
  cos = Math.cos

function batch() {
  const xyz = [],
    rgb = [],
    palette = new Map()
  function face(corners, color, shade = 1) {
    if (!palette.has(color)) palette.set(color, new THREE.Color(color))
    const c = palette.get(color)
    for (let i = 1; i < corners.length - 1; i++) {
      for (const j of [0, i, i + 1]) {
        xyz.push(...corners[j])
        rgb.push(c.r * shade, c.g * shade, c.b * shade)
      }
    }
  }
  function finish(root, unlit = false) {
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(xyz, 3))
    geo.setAttribute('color', new THREE.Float32BufferAttribute(rgb, 3))
    if (!unlit) geo.computeVertexNormals()
    const Material = unlit ? THREE.MeshBasicMaterial : THREE.MeshLambertMaterial
    const mesh = new THREE.Mesh(geo, new Material({ vertexColors: true, side: THREE.DoubleSide }))
    mesh.castShadow = mesh.receiveShadow = !unlit
    root.add(mesh)
    return mesh
  }
  // A closed solid between two polygonal faces.
  function slab(front, back, color, side = color) {
    face(front, color)
    face([...back].reverse(), side)
    for (let i = 0; i < front.length; i++) {
      const j = (i + 1) % front.length
      face([front[i], back[i], back[j], front[j]], side)
    }
  }
  function box(x, y, z, w, h, d, color, angle = 0) {
    const plane = (depth) =>
      [
        [-1, -1],
        [1, -1],
        [1, 1],
        [-1, 1],
      ].map(([a, b]) => [
        x + a * w * 0.5 * cos(angle) + depth * sin(angle),
        y + b * h * 0.5,
        z + depth * cos(angle) - a * w * 0.5 * sin(angle),
      ])
    slab(plane(d / 2), plane(-d / 2), color)
  }
  // [height, radius, colour of the course below this edge]
  function turn(x, z, sides, profile, start = -Math.PI / sides) {
    const ring = ([y, r]) =>
      Array.from({ length: sides }, (_, i) => {
        const a = (i * TAU) / sides + start
        return [x + sin(a) * r, y, z + cos(a) * r]
      })
    let lower = ring(profile[0])
    for (let k = 1; k < profile.length; k++) {
      const [, r, color] = profile[k]
      const upper = ring(profile[k])
      for (let i = 0; i < sides; i++) {
        const j = (i + 1) % sides
        const points = r ? [lower[i], lower[j], upper[j], upper[i]] : [lower[i], lower[j], upper[i]]
        face(points, color, 1 - ((i * 3 + k * 7) % 5) * 0.027)
      }
      lower = upper
    }
    if (profile.at(-1)[1]) face(lower, profile.at(-1)[2])
  }
  return { face, slab, box, turn, finish, count: () => xyz.length / 3 }
}

const WALL = 0xf9e7bb,
  MORTAR = 0xc5afb0,
  IVORY = 0xfff2d4,
  STONE = 0x998998
const BLUE = 0x256bee,
  NAVY = 0x193278,
  GOLD = 0xffb42d,
  LIGHT_GOLD = 0xffde58

function pennant(root, x, y, z, size, phase) {
  const cloth = batch()
  // A tapered swallowtail with an embroidered gold edge.
  const point = (u, v) => [v, u - 0.23 * u ** 3 * (1 - Math.abs(v)), 0]
  const segments = 10
  for (let i = 0; i < segments; i++) {
    const u = i / segments,
      next = (i + 1) / segments
    for (const [a, b] of [
      [-1, -0.84],
      [-0.84, 0],
      [0, 0.84],
      [0.84, 1],
    ]) {
      cloth.face(
        [point(u, a), point(next, a), point(next, b), point(u, b)],
        a === -1 || b === 1 ? LIGHT_GOLD : BLUE,
      )
    }
  }
  cloth.face(
    [
      [0, 0.156, 0.012],
      [-0.59, 0.31, 0.012],
      [0, 0.464, 0.012],
      [0.59, 0.31, 0.012],
    ],
    LIGHT_GOLD,
  )
  const mesh = cloth.finish(root, true)
  mesh.position.set(x, y, z)
  const pos = mesh.geometry.attributes.position
  const src = pos.array.slice()
  mesh.userData.tick = (t) => {
    for (let i = 0; i < pos.count; i++) {
      const v = src[3 * i],
        u = src[3 * i + 1]
      const a = 6 * u - t * 3.3 + phase
      pos.setXYZ(
        i,
        size * (u * 0.59 + sin(a) * u * 0.075 + src[3 * i + 2]),
        size * (v * 0.245 + u * (0.06 * cos(a) - 0.08)),
        -size * u * 0.79,
      )
    }
    pos.needsUpdate = true
  }
  return mesh
}

export function castle() {
  const root = new THREE.Group()
  root.rotation.y = -0.885
  const b = batch(),
    glow = batch(),
    parts = []
  let flag
  // Keep the single draw call during combat. Only a defeat needs separate pieces.
  const section = (kind, delay) => parts.push({ kind, delay, end: b.count() })
  const { face, box, turn } = b
  // Stone curtain walls. A darker inset shows between the merlons.
  box(0, 0.31, 0, 2.33, 0.62, 1.99, STONE)
  box(0, 0.78, 0, 2.29, 0.4, 1.95, 0xb09a99)
  // Courtyard paving stones and the footing of the keep.
  for (let i = -2; i <= 2; i++)
    for (let j = -2; j <= 2; j++) {
      if (i < 1 && j < 1) continue
      box(i * 0.405, 0.979, j * 0.35, 0.395, 0.018, 0.342, (i + j) % 2 === 0 ? 0xd8c1ac : 0xcebaa4)
    }
  turn(-0.31, -0.25, 12, [
    [0.99, 0.875],
    [1.1, 0.798, STONE],
    [1.15, 0.705, IVORY],
  ])
  section('courtyard', 0.26)
  function wall(angle, d, length) {
    const segment = (x, y, r, w, h, depth, col) =>
      box(x * cos(angle) + r * sin(angle), y, r * cos(angle) - x * sin(angle), w, h, depth, col, angle)
    segment(0, 0.49, d, length, 0.98, 0.33, WALL)
    segment(0, 0.14, d, length, 0.28, 0.44, STONE)
    segment(0, 0.31, d, length, 0.085, 0.4, IVORY)
    segment(0, 0.93, d, length, 0.12, 0.38, MORTAR)
    segment(0, 1.025, d, length, 0.11, 0.44, IVORY)
    for (let i = -2; i <= 2; i++) {
      segment(i * 0.377, 1.165, d, 0.235, 0.185, 0.31, WALL)
      segment(i * 0.377, 1.258, d, 0.25, 0.055, 0.33, IVORY)
    }
    for (let j = 0; j < 4; j++)
      segment([-0.48, 0.19, 0.54, -0.35][j], 0.415 + j * 0.124, d + 0.167, 0.2, 0.09, 0.02, 0xe8d1b2)
  }
  wall(0, 1, 2.38)
  section('wall', 0.11)
  wall(Math.PI / 2, 1.17, 2)
  section('wall', 0.2)
  wall(Math.PI, 1, 2.38)
  section('wall', 0.36)
  wall(-Math.PI / 2, 1.17, 2)
  section('wall', 0.27)

  function spire(x, z, r, base, h, main) {
    // Bands of glazed blue shingles, with a kick at the eaves.
    turn(x, z, 12, [
      [base - 0.065, r * 0.76],
      [base - 0.05, r, NAVY],
      [base + 0.04, r, 0x1f4299],
      [base + 0.06, r * 0.99, 0x419de9],
      [base + 0.271 * h, r * 0.713, 0x245ed7],
      [base + 0.33 * h, r * 0.638, 0x214ab8],
      [base + 0.33 * h, r * 0.692, NAVY],
      [base + 0.36 * h, r * 0.69, 0x459fed],
      [base + 0.565 * h, r * 0.438, 0x2d7df6],
      [base + 0.61 * h, r * 0.39, 0x2154bd],
      [base + 0.61 * h, r * 0.435, 0x1540ac],
      [base + 0.64 * h, r * 0.426, 0x53bafa],
      [base + 0.95 * h, r * 0.093, 0x2a80ff],
      [base + 0.94 * h, r * 0.13, GOLD],
      [base + h, r * 0.1, LIGHT_GOLD],
      [base + h + 0.045, 0, GOLD],
    ])
    const tip = base + h
    if (main) {
      const top = tip + 0.66
      turn(x, z, 7, [
        [tip - 0.03, 0.032],
        [top, 0.028, GOLD],
        [top + 0.03, 0.07, GOLD],
        [top + 0.122, 0, LIGHT_GOLD],
      ])
      flag = pennant(root, x, top - 0.224, z, 0.97, 0.2)
    } else {
      turn(x, z, 6, [
        [tip - 0.01, 0.035],
        [tip + 0.045, 0.063, GOLD],
        [tip + 0.155, 0, LIGHT_GOLD],
      ])
    }
  }
  function tower(x, z, r, height, roof, delay, main = false) {
    const s = height
    turn(x, z, 12, [
      [0, r * 1.2],
      [0.18, r * 1.19, STONE],
      [0.28, r * 1.04, MORTAR],
      [0.31, r * 1.04, IVORY],
      [0.33, r, WALL],
      [s - 0.38, r, WALL],
      [s - 0.345, r * 1.08, MORTAR],
      [s - 0.3, r * 1.09, IVORY],
      [s - 0.26, r * 1.16, WALL],
      [s - 0.14, r * 1.16, IVORY],
      [s - 0.095, r * 1.16, GOLD],
      [s - 0.05, r * 1.15, NAVY],
    ])
    // Narrow deeply recessed lancet windows on four faces of each turret.
    for (let i = 0; i <= 3; i++) {
      const a = (i * Math.PI) / 3 - Math.PI / 6
      const p = (dx, dy, offset = 0) => [
        x + sin(a) * (r * 0.969 + offset) + cos(a) * dx,
        height - 0.51 + dy,
        z + cos(a) * (r * 0.969 + offset) - sin(a) * dx,
      ]
      const w = main ? 0.109 : 0.072
      const h = main ? 0.42 : 0.235
      face([p(-w, -h), p(w, -h), p(w, -0.013), p(0, 0.07), p(-w, -0.013)], 0x283363)
      glow.face(
        [
          p(-w * 0.61, -h * 0.93, 0.008),
          p(w * 0.61, -h * 0.93, 0.008),
          p(w * 0.61, -0.05, 0.008),
          p(0, 0.013, 0.008),
          p(-w * 0.61, -0.05, 0.008),
        ],
        0xffbd46,
      )
      box(...p(0, -h - 0.012), w * 2.55, 0.045, 0.07, IVORY, a)
    }
    section('tower', delay)
    spire(x, z, r * (main ? 1.31 : 1.43), height, roof, main)
    section(main ? 'keep' : 'roof', delay + 0.035)
  }
  tower(-0.31, -0.25, 0.68, 2.3, 1.41, 0.37, true)
  tower(-1.17, 1, 0.386, 1.6, 0.81, 0.21)
  tower(1.17, -1, 0.386, 1.74, 0.91, 0.32)
  tower(1.17, 1, 0.377, 1.43, 0.66, 0.13)
  // Raised gatehouse. The arch stones are cut individually to frame the gate.
  box(0, 0.717, 1.09, 1.31, 1.434, 0.52, WALL)
  box(0, 1.366, 1.09, 1.4, 0.1, 0.61, MORTAR)
  box(0, 1.448, 1.09, 1.45, 0.105, 0.64, IVORY)
  for (let i = -1; i <= 1; i++) box(i * 0.536, 1.602, 1.09, 0.3, 0.215, 0.51, WALL)
  const arch = (r, a, z) => [r * cos(a), 0.57 + r * sin(a), z]
  const border = [
    [-0.474, 0, 1.36],
    [0.474, 0, 1.36],
  ]
  for (let i = 0; i <= 10; i++) border.push(arch(0.474, (i * Math.PI) / 10, 1.36))
  face(border, 0x302545)
  for (let i = 0; i < 9; i++) {
    const a = (i * Math.PI) / 9 + 0.012,
      c = ((i + 1) * Math.PI) / 9 - 0.012
    const r = i === 4 ? 0.684 : 0.614
    const edge = (z) => [arch(0.475, a, z), arch(r, a, z), arch(r, c, z), arch(0.475, c, z)]
    b.slab(edge(1.461), edge(1.345), i === 4 ? GOLD : IVORY, MORTAR)
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < 3; i++) box(side * 0.547, 0.096 + i * 0.195, 1.4, 0.15, 0.18, 0.13, IVORY)
    box(side * 0.541, 0.571, 1.41, 0.21, 0.087, 0.16, GOLD)
    box(side * 0.26, 0.575, 1.385, 0.05, 0.52, 0.042, 0x60455a)
  }
  box(0, 0.579, 1.386, 0.93, 0.07, 0.055, 0x8a5b57)
  section('gate', 0.04)
  // Hanging royal standard, visible on the side wall.
  const banner = (x, w, top, h, col) =>
    face(
      [
        [x, top, w],
        [x, top - h * 0.76, w],
        [x, top - h, 0],
        [x, top - h * 0.76, -w],
        [x, top, -w],
      ],
      col,
    )
  banner(1.412, 0.285, 1.12, 0.965, GOLD)
  banner(1.419, 0.245, 1.12, 0.89, BLUE)
  banner(1.425, 0.118, 0.899, 0.39, LIGHT_GOLD)
  box(1.433, 1.119, 0, 0.066, 0.061, 0.72, GOLD)

  section('banner', 0.18)
  const stone = b.finish(root)
  const lights = glow.finish(root, true)
  root.userData.shatter = () => {
    lights.visible = false
    return breakCastle(root, stone, parts, flag)
  }
  root.userData.tick = flag.userData.tick
  root.userData.tick(0)
  return root
}

// A spinning rift drawn on a single disk. The edge pattern is locked to
// the stones, while the ribbons flow inwards at different speeds.
function rift(rival) {
  const material = new THREE.ShaderMaterial({
    uniforms: { time: { value: 0 }, tint: { value: new THREE.Color(rival?.color ?? 0) } },
    vertexShader: `
      varying vec2 p;
      void main() {
        p = uv * 2. - 1.;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }
    `,
    fragmentShader: `
      uniform float time;
      uniform vec3 tint;
      varying vec2 p;
      void main() {
        float r = length(p);
        float a = atan(p.y,p.x);
        float twist = a - r * 4.1 - time * .8;
        float n = sin(twist * 3. + .91*sin(twist*4.+time*1.75) + r*3.);
        float swirl = smoothstep(.28,1.,n);
        float ripples = (.5 + .5*cos(46.*r + time*3.2 + 3.*sin(twist*2.)));
        float edge = smoothstep(.7,1.,r);
        float hole = smoothstep(.045,.47,r);
        vec3 violet = vec3(.115,.003,.51) + vec3(.42,.018,.52)*swirl;
        violet += vec3(.285,.028,.38)*ripples*swirl;
        violet *= hole * (.43 + r*.72);
        vec3 color = vec3(.023,.002,.068) + violet
                    + edge * vec3(.83,.088,.81)
                    + smoothstep(.94,.99,r)*vec3(.54,.49,.27);
        if (length(tint) > 0.) color = tint * (color.b * .9 + color.r * .4) + vec3(color.g);
        gl_FragColor = vec4(color,1.);
        #include <colorspace_fragment>
      }`,
  })
  return new THREE.Mesh(new THREE.CircleGeometry(0.987, 48), material)
}

export function portal(rival) {
  const root = new THREE.Group()
  root.rotation.y = 0.845
  const stone = batch(),
    magic = batch()
  const basalt = 0x352747,
    dark = 0x261e38,
    amethyst = 0xa226fb
  const arch = new THREE.Group()
  arch.position.y = 0.789
  arch.rotation.x = -0.46
  root.add(arch)
  const disk = rift(rival)
  disk.position.z = 0.181
  arch.add(disk)
  // Arcs are tilted back to keep the opening visible from the high camera.
  const origin = arch.position,
    angle = arch.rotation.x
  const polar = (r, a, z) => [
    r * cos(a),
    origin.y + r * sin(a) * cos(angle) - z * sin(angle),
    r * sin(a) * sin(angle) + z * cos(angle),
  ]
  function wedge(b, inner, outer, start, end, back, front, color, side = color) {
    const edge = (z) => [
      polar(inner, start, z),
      polar(outer, start, z),
      polar(outer, end, z),
      polar(inner, end, z),
    ]
    b.slab(edge(front), edge(back), color, side)
  }
  for (let i = -2; i <= 14; i++) {
    const center = (Math.PI / 12) * i
    const a = center - Math.PI / 24,
      c = center + Math.PI / 24
    const r = (i === 6 ? 1.484 : i % 3 === 0 ? 1.381 : 1.3) + 0.025 * sin(i * 13)
    const z = i % 3 === 0 ? 0.351 : 0.291
    wedge(stone, 0.981, 1.208, a, c, -0.247, 0.17, dark)
    wedge(magic, 0.968, 1.24, a, c, 0.173, 0.19, rival?.color ?? 0xcf40ff)
    wedge(stone, 0.981, r, a + 0.014, c - 0.014, -0.24, z, [0x493861, 0x5a436e, 0x413453][(i + 3) % 3], basalt)
    wedge(stone, 1.166, r - 0.025, a + 0.041, c - 0.041, z - 0.011, z + 0.031, 0x6f5986)
    wedge(magic, 0.96, 1.005, a + 0.014, c - 0.014, 0.19, z + 0.006, rival?.color ?? 0xae42ff, rival?.metal ?? 0xb036f6)
    if (i % 3 === 0) {
      magic.face(
        [
          polar(1.033, center, z + 0.037),
          polar(1.174, center - 0.068, z + 0.037),
          polar(r - 0.062, center, z + 0.037),
          polar(1.174, center + 0.068, z + 0.037),
        ],
        rival?.color ?? 0xff76ff,
      )
    }
  }
  // Clusters of asymmetric crystals and angular basalt at both feet.
  function shard(b, x, y, z, w, h, lean, colors) {
    const count = 5
    const point = (i, f, r) => [
      x + lean * f + sin((i * TAU) / count) * r * w,
      y + h * f,
      z + cos((i * TAU) / count) * r * w,
    ]
    for (let i = 0; i < count; i++) {
      const j = (i + 1) % count
      b.face(
        [point(i, 0, 0.72), point(j, 0, 0.72), point(j, 0.67, 1), point(i, 0.67, 1)],
        colors[i % colors.length],
      )
      b.face([point(i, 0.67, 1), point(j, 0.67, 1), point(0, 1, 0)], colors[(i + 1) % colors.length])
    }
  }
  const colors = rival ? [rival.color, rival.metal, rival.color, 0xfffcee] : [0xa62cff, 0x7523c4, 0x8c32fc, 0xd145ff, 0xff91ff]
  for (const sign of [-1, 1]) {
    stone.turn(sign * 1.115, 0.297, 6, [
      [0, 0.51],
      [0.28, 0.456, basalt],
      [0.39, 0.381, 0x644c72],
    ])
    shard(stone, sign * 1.064, 0.022, 0.083, 0.244, 1.31, 0.451 * sign, [dark, basalt, 0x4d3b65])
    shard(stone, sign * 1.36, 0, 0.04, 0.22, 0.82, 0.31 * sign, [basalt, 0x4e3965, 0x6a5080])
    shard(magic, sign * 1.1, 0.304, 0.535, 0.168, 0.881, 0.173 * sign, colors)
    shard(magic, sign * 1.26, 0.214, 0.521, 0.126, 0.588, 0.288 * sign, colors)
    shard(magic, sign * 0.955, 0.167, 0.625, 0.118, 0.503, -0.067 * sign, colors)
  }
  shard(magic, 0, 1.977, -0.183, 0.204, 0.752, 0, rival ? colors : [amethyst, 0x870df2, 0x9b46ff, 0xd124ff, 0xff86ff])
  stone.finish(root)
  magic.finish(root, true)

  // A soft halo over the front of the arch.
  const halo = new THREE.Mesh(
    new THREE.PlaneGeometry(3.52, 3.52),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexShader: `varying vec2 p;
      void main(){
        p=uv*2.-1.;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
      uniforms: { glowColor: { value: rival ? new THREE.Color(rival.color) : new THREE.Color(.73, .08, .96) } },
      fragmentShader: `varying vec2 p;
      uniform vec3 glowColor;
      void main(){
        float d=length(p);
        float glow=exp(-24.*(d-.56)*(d-.56))*.45 + exp(-7.*d*d)*.16;
        gl_FragColor=vec4(glowColor,glow * smoothstep(-.55,-.29,p.y));
      }`,
    }),
  )
  halo.position.z = 0.424
  arch.add(halo)
  // Small rising sparks are drawn in a single batch.
  const sparks = batch()
  for (let i = 0; i < 26; i++) {
    const s = 0.012 + 0.022 * (0.5 + 0.5 * sin(i * 17))
    sparks.face(
      [
        [-s, 0, 0],
        [0, -s * 1.42, 0],
        [s, 0, 0],
        [0, s * 1.42, 0],
      ],
      i % 3 === 0 ? 0xff74ff : 0xffd1ff,
    )
  }
  const mesh = sparks.finish(arch, true)
  mesh.frustumCulled = false
  const pos = mesh.geometry.attributes.position
  const src = pos.array.slice()
  root.userData.tick = (t) => {
    disk.material.uniforms.time.value = t
    halo.scale.setScalar(1 + 0.044 * sin(2.6 * t))
    for (let i = 0; i < 26; i++) {
      const f = (i * 0.717 + t * (0.2 + 0.022 * (i % 6))) % 1
      const a = i * 2.4 + t * 0.62
      const scale = Math.sin(Math.PI * f)
      const x = (0.56 + 0.92 * f) * cos(a)
      const y = (0.56 + 0.92 * f) * sin(a) + f * 0.451
      const z = 0.36 + 0.28 * f
      for (let j = 6 * i; j < 6 * i + 6; j++) pos.setXYZ(j, x + src[3 * j] * scale, y + src[3 * j + 1] * scale, z)
    }
    pos.needsUpdate = true
  }
  root.userData.tick(0)
  return root
}
