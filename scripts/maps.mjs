// Generate the extra maps once so mobile clients need no layout solver.
import { writeFileSync } from 'node:fs'
import { makePath } from '../src/routes.js'
// Hand-laid counterturns complement the varying switchback maps. The final
// corridor stays level so the route crosses its bridge at a right angle.
const labyrinths = [
  [
    [-10.25, -3.9],
    [4, -3.9],
    [4, -0.45],
    [-6.9, -0.45],
    [-6.9, 3.9],
    [5.35, 3.9],
    [5.35, 1.9],
    [10.25, 1.9],
  ],
  [
    [-10.25, 0],
    [-6.7, 0],
    [-6.7, -4.25],
    [-0.6, -4.25],
    [-0.6, 1],
    [-3.85, 1],
    [-3.85, 4.15],
    [3.9, 4.15],
    [3.9, -0.1],
    [1.8, -0.1],
    [1.8, -4.25],
    [5.55, -4.25],
    [5.55, -2],
    [10.25, -2],
  ],
  [
    [-10.25, 3.8],
    [-7.1, 3.8],
    [-7.1, -4.1],
    [5.8, -4.1],
    [5.8, -1.1],
    [-4.2, -1.1],
    [-4.2, 3.85],
    [0.85, 3.85],
    [0.85, 1.55],
    [10.25, 1.55],
  ],
  [
    [-10.25, -1],
    [-6.4, -1],
    [-6.4, 3.8],
    [0.1, 3.8],
    [0.1, 0.9],
    [-3, 0.9],
    [-3, -4.25],
    [5.3, -4.25],
    [5.3, -1.45],
    [2.85, -1.45],
    [2.85, 0.35],
    [5.4, 0.35],
    [5.4, 2.95],
    [10.25, 2.95],
  ],
  [
    [-10.25, -2.3],
    [-7.6, -2.3],
    [-7.6, 3.8],
    [-2.25, 3.8],
    [-2.25, 0.9],
    [-5.15, 0.9],
    [-5.15, -4],
    [2.8, -4],
    [2.8, -1.1],
    [0.15, -1.1],
    [0.15, 4.15],
    [5.5, 4.15],
    [5.5, 0],
    [10.25, 0],
  ],
  [
    [-10.25, 1.5],
    [-7.3, 1.5],
    [-7.3, -4],
    [0.75, -4],
    [0.75, -0.55],
    [-4.34, -0.55],
    [-4.34, 4],
    [5.4, 4],
    [5.4, 1.15],
    [3.15, 1.15],
    [3.15, -3.72],
    [10.25, -3.72],
  ],
  [
    [-10.25, 3.92],
    [3.5, 3.92],
    [3.5, 1.4],
    [-6.45, 1.4],
    [-6.45, -4.14],
    [-1.4, -4.14],
    [-1.4, -1.1],
    [5.55, -1.1],
    [5.55, -3.8],
    [10.25, -3.8],
  ],
  [
    [-10.25, -0.9],
    [-7.45, -0.9],
    [-7.45, -4.32],
    [-1.4, -4.32],
    [-1.4, -1.58],
    [-4.81, -1.58],
    [-4.81, 4.05],
    [4.96, 4.05],
    [4.96, 1.1],
    [1.28, 1.1],
    [1.28, -4.12],
    [10.25, -4.12],
  ],
]
const extra = []
const round = (n) => Math.round(n * 100) / 100
for (let i = 10; i < 100; i++) {
  let seed = 17629 + i * 53821
  const r = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  const s = 1 + 0.006 * i,
    step = i % 10,
    chapter = Math.floor(i / 10)
  const count = 4 + (i >= 34 ? 1 : 0) + (i >= 72 ? 1 : 0)
  let path = []
  const add = (x, z) => path.push([round(x), round(z)])
  const sign = r() > 0.5 ? 1 : -1
  const edge = 3.85 * s
  let z = sign * (0.5 + r() * 0.43) * edge
  const left = -6.9 * s,
    right = 5.5 * s
  const motif = (step + chapter * 3) % 10
  const span = (right - left) / (count - 1)
  add(-10.25 * s, z)
  for (let k = 0; k < count; k++) {
    const x = left + k * span + (k === 0 || k === count - 1 ? 0 : (r() - 0.5) * 0.63)
    let next = sign * (k % 2 ? 1 : -1) * edge * (0.77 + 0.26 * r())
    if (k === count - 1) next *= 0.48 + 0.32 * r()
    if ((motif === 2 && k === 1) || (motif === 7 && k === count - 2)) next *= 0.27
    const lean = motif === 0 || motif === 5 ? (0.33 + 0.36 * r()) * sign * (k % 2 ? 1 : -1) : 0
    if ((motif === 3 || motif === 8) && k % 2 === 1 && k < count - 1) {
      add(x - 0.72, z)
      add(x - 0.72, 0.3 * z)
      add(x + 0.85, 0.3 * z)
      add(x + 0.85, next)
    } else if ((motif === 6 || motif === 9) && k % 2 === 0 && k < count - 1) {
      add(x, z)
      add(x + (motif === 9 ? -1 : 1) * 1.18, 0.1 * next)
      add(x, next)
    } else {
      add(x - lean, z)
      add(x + lean, next)
    }
    if ((motif === 1 || motif === 4) && k < count - 1 && k % 2 === 0)
      add(x + span * 0.5, next * (motif === 1 ? 0.51 : 1.2))
    z = next
  }
  add(10.25 * s, z)
  const maze = i % 2 === 0 && i !== 20 && i !== 32
  if (maze) {
    const design = labyrinths[(Math.floor(i / 2) + chapter * 2) % labyrinths.length]
    const sx = 0.964 + r() * 0.055,
      sz = 0.88 + r() * 0.14
    path = design.map(([x, y], j) => [
      round(s * (Math.abs(x) > 10 ? x : x * sx)),
      round(s * sign * (y * sz + (j < 2 || j >= design.length - 2 ? 0 : (r() - 0.5) * 0.57))),
    ])
    z = path.at(-1)[1]
  }
  const road = makePath(path)
  const options = []
  const street = Array.from({ length: Math.ceil(road.len * 2) }, (_, j) => road.at(j * 0.5))
  for (let x = -8.9 * s; x < 7.45 * s; x += 0.52)
    for (let y = -(maze ? 4.75 : 4.47) * s; y <= (maze ? 4.75 : 4.55) * s; y += 0.5) {
      const a = round(x + r() * 0.16),
        b = round(y + r() * 0.16)
      if (
        Math.hypot(a - path[0][0], b - path[0][1]) < 2.78 ||
        Math.hypot(a - path.at(-1)[0], b - z) < 3 ||
        a > 7.85 * s - 2.22 + 0.32 * (b - z) ** 2
      )
        continue
      const d = road.distance(a, b)
      if (d < (maze ? 1.64 : 1.77) || d > 2.86) continue
      const reach = street.filter(([u, v]) => (u - a) ** 2 + (v - b) ** 2 < 3.7 ** 2).length
      options.push({ a, b, weight: reach * 0.093 + 1.8 * r() })
    }
  const pads = []
  const target = 9 + Math.floor((i - 10) / 10) + (step >= 6 ? 1 : 0)
  while (pads.length < target) {
    let best = -Infinity,
      choice
    for (const o of options) {
      const separation = Math.min(7 * s, ...pads.map(([x, z]) => Math.hypot(o.a - x, o.b - z)))
      if (separation < (maze ? 2.46 : 2.65)) continue
      const quality = separation * 0.8 + o.weight
      if (quality > best) {
        best = quality
        choice = o
      }
    }
    if (!choice) throw Error('not enough pads ' + i)
    pads.push([choice.a, choice.b])
  }
  pads.sort((a, b) => a[0] - b[0])
  extra.push({ path, pads })
}
writeFileSync(
  'src/maps.js',
  '// Generated by node scripts/maps.mjs\nexport default [\n' +
    extra.map((e) => '  ' + JSON.stringify(e)).join(',\n') +
    '\n]\n',
)
