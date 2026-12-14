// World positions stay tied to the scene even when the camera rotates.
const { sin, cos, PI } = Math
const turn = 2 * PI
const mix = (a, b, f) => a + (b - a) * f
const between = (a, b, f) => [mix(a[0], b[0], f), mix(a[1], b[1], f)]
const pos = (o) => ({ x: o.x, z: o.z })
import { newStats } from './roster.js'
const arcs = { grove:.85, gale:.23, bell:.08, tide:1.57, wisp:.63, lotus:1.1, phoenix:1.68, void:.38 }
const colors = {
  ...Object.fromEntries(Object.entries(newStats).map(([type,s]) => [type,s.color])),
  solar: '#ffb732',
  venom: '#aaff38',
  rune: '#ff64dd',
  storm: '#b56cff',
  moon: '#a394ff',
  chrono: '#ffcb4d',
  prism: '#64fff0',
  quake: '#ff6a2a',
  archer: '#fff6b3',
  frost: '#65f7ff',
  cannon: '#ff9e35',
  salute: '#ff6177',
}
const rainbow = ['#66ffef', '#ff78c6', '#ffd568', '#90adff', '#baff74']
function star(fx, p, r, angle, fill, n = 4) {
  const c = fx.ctx
  c.fillStyle = fill
  c.beginPath()
  for (let i = 0; i < 2 * n; i++) {
    const a = angle + (PI * i) / n,
      d = r * (i % 2 ? 0.32 : 1)
    c.lineTo(p[0] + d * cos(a), p[1] + d * sin(a))
  }
  c.closePath()
  c.fill()
}
function shard(fx, p, r, a, col) {
  const c = fx.ctx
  c.save()
  c.translate(...p)
  c.rotate(a)
  c.fillStyle = col
  c.beginPath()
  c.moveTo(r, 0)
  c.lineTo(-0.34 * r, -0.34 * r)
  c.lineTo(-r, 0)
  c.lineTo(-0.34 * r, 0.34 * r)
  c.fill()
  c.fillStyle = '#ffffffc7'
  c.beginPath()
  c.moveTo(r, 0)
  c.lineTo(-0.34 * r, -0.34 * r)
  c.lineTo(-r, 0)
  c.fill()
  c.restore()
}
function ray(fx, ps, w, col) {
  fx.line(ps, w * 1.95, col + '38')
  fx.line(ps, w, col)
  fx.line(ps, Math.max(0.92, w * 0.34), '#fffdee')
}
function glyph(fx, p, r, rotation, col, n = 6) {
  const pts = []
  for (let i = 0; i <= n; i++) {
    const a = rotation + (i * turn) / n
    pts.push([p[0] + cos(a) * r, p[1] + sin(a) * r * 0.72])
  }
  fx.line(pts, Math.max(1, r * 0.058), col)
  for (let i = 0; i < n; i += 2) fx.line([pts[i], pts[(i + 2) % n]], Math.max(1, 0.04 * r), col)
}

export { mix, between, pos, arcs, colors, rainbow, star, shard, ray, glyph }
