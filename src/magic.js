// World positions stay tied to the scene even when the camera rotates.
const { sin, cos, PI, random } = Math
const turn = 2 * PI
const mix = (a, b, f) => a + (b - a) * f
const between = (a, b, f) => [mix(a[0], b[0], f), mix(a[1], b[1], f)]
const pos = (o) => ({ x: o.x, z: o.z })
const colors = {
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
export function castFx(fx, shot) {
  const { tower, type, chain, origin, mod } = shot
  const c = fx.ctx,
    col = colors[type],
    source = () => fx.point(origin, origin.h)
  const endpoints = chain.map((o) => o)
  const dest = () => fx.point(endpoints[0], 0.63)
  const phase = random() * turn
  fx.add(0.18, (f, s) => {
    const p = source()
    c.globalAlpha = (1 - f) * 0.88
    fx.halo(...p, (0.4 + f * 0.42) * s, col)
    star(fx, p, (0.12 + 0.28 * (1 - f)) * s, phase + f, col)
    fx.circle(...p, s * (0.095 - 0.086 * f), '#fffdeb')
  })
  if (type === 'cannon') {
    const ax = sin(fx.view.towerObjs.get(tower).userData.angle)
    fx.add(0.49, (f, s) => {
      const [x, y] = source()
      for (let i = 0; i < 6; i++) {
        c.globalAlpha = 0.48 * (1 - f)
        fx.circle(
          x + s * f * (ax * 0.55 + cos(i * 2) * 0.38),
          y - s * f * (0.8 + sin(i * 2) * 0.5),
          s * (0.075 + 0.2 * f),
          i % 2 ? '#ffe1ac' : '#cec3ac',
        )
      }
    })
  } else if (type === 'quake') {
    const cracks = Array.from({ length: 9 }, (_, k) =>
      Array.from({ length: 6 }, (_, j) => phase + (k * turn) / 9 + random() * 0.26),
    )
    fx.add(0.64, (f, s) => {
      const r = tower.range * Math.min(1, Math.sqrt(f * 1.9))
      c.globalAlpha = (1 - f) ** 0.76
      if (r > 0) fx.ring(tower.x, tower.z, r, mod === 1 ? '#ff913a' : '#ff5c34')
      for (const crack of cracks) {
        const path = crack.map((a, j) =>
          fx.view.screen(tower.x + (sin(a) * r * j) / 5, tower.z + (cos(a) * r * j) / 5, 0.08),
        )
        fx.line(path, s * 0.124, '#621a27')
        fx.line(path, s * 0.064, '#ff672e')
        fx.line(path, s * 0.021, '#ffeb76')
        const p = path[4]
        shard(fx, [p[0], p[1] - 0.72 * s * sin(f * PI)], 0.11 * s, phase + f * 6, '#eb4c28')
      }
    })
  } else if (type === 'storm') {
    // Re-strike the same branching arc, keeping its bends stable between pulses.
    const paths = endpoints.map(() => Array.from({ length: 12 }, () => random() - 0.5))
    fx.add(0.32, (f, s) => {
      let a = source()
      for (const [i, e] of endpoints.entries()) {
        const b = fx.point(e, 0.68),
          progress = f - i * 0.05
        if (progress < 0) break
        const ps = [a],
          dx = b[0] - a[0],
          dy = b[1] - a[1],
          len = Math.max(1, Math.hypot(dx, dy))
        for (let j = 1; j < 12; j++) {
          const [x, y] = between(a, b, j / 12),
            k = paths[i][j] * s * (progress < 0.38 ? 0.52 : -0.36)
          ps.push([x - (dy * k) / len, y + (dx * k) / len])
        }
        ps.push(b)
        c.globalAlpha = (1 - f) * (0.69 + 0.3 * cos(progress * 17))
        for (const j of [3, 8]) {
          const [x, y] = ps[j],
            k = j === 3 ? 1 : -1
          fx.line(
            [
              [x, y],
              [x - dy * k * 0.11, y + dx * k * 0.11],
              [x + dx * 0.085 - dy * k * 0.2, y + dy * 0.085 + dx * k * 0.2],
            ],
            0.036 * s,
            '#ecd4ff',
          )
        }
        ray(fx, ps, 0.106 * s, col)
        fx.halo(...b, s * 0.56, col)
        star(fx, b, s * 0.25, phase + f, '#ffefff')
        a = b
      }
    })
  } else if (type === 'solar') {
    fx.add(0.39, (f, s) => {
      const a = source(),
        b = dest(),
        w = (0.055 + 0.15 * sin(PI * Math.pow(f, 0.62))) * s
      c.globalAlpha = 1 - f * f
      for (const dir of [-1, 1]) {
        const ps = Array.from({ length: 13 }, (_, i) => {
          const p = between(a, b, i / 12),
            d = sin((i * PI) / 12) * 0.17 * s * dir
          return [p[0] + sin(i * 0.8 - f * 11) * d, p[1] + cos(i * 0.8 - f * 11) * d]
        })
        fx.line(ps, 0.042 * s, '#ffd13c')
      }
      ray(fx, [a, b], w, col)
      fx.halo(...b, s * 0.74, col)
      star(fx, b, s * (0.42 + 0.2 * cos(13 * f)), phase + f, '#fffba6', 6)
    })
  } else if (type === 'venom') {
    fx.add(0.54, (f, s) => {
      const a = source(),
        b = dest(),
        t = Math.min(1, f * 3.6)
      for (let i = 0; i < 7; i++) {
        const h = Math.max(0, t - i * 0.06)
        const p = between(a, b, h)
        p[1] -= sin(PI * h) * s * 0.72
        c.globalAlpha = (1 - f) * (1 - i * 0.092)
        fx.circle(...p, (0.154 - i * 0.015) * s, col)
        if (!i) fx.circle(p[0] - 0.04 * s, p[1] - 0.059 * s, 0.043 * s, '#f8ffde')
      }
      if (t < 1) return
      for (const e of endpoints) {
        const p = fx.point(e, 0.46)
        fx.halo(...p, s * 0.55, col)
        for (let i = 0; i < 5; i++) {
          const a = phase + 2.4 * i,
            r = s * (f - 0.28)
          fx.circle(
            p[0] + r * cos(a),
            p[1] + r * (sin(a) - 0.78),
            s * (0.05 + i * 0.012),
            i % 2 ? '#8eed49' : '#deff65',
          )
        }
      }
    })
  } else if (type === 'rune') {
    fx.add(0.51, (f, s) => {
      const a = source(),
        b = dest()
      c.globalAlpha = 1 - f
      const ps = []
      for (let i = 0; i <= 18; i++) {
        const p = between(a, b, i / 18)
        p[1] -= sin((i * PI) / 18) * s * 0.56
        ps.push(p)
        if (i % 4 === 1) star(fx, p, 0.096 * s, f * 4, col)
      }
      if (f < 0.44) ray(fx, ps, 0.066 * s, col)
      for (const e of endpoints) {
        const p = fx.point(e, 0.55)
        glyph(fx, p, s * (0.63 - 0.31 * f), f * 1.9, col)
        glyph(fx, p, s * (0.35 - 0.21 * f), -f * 2.4, '#ffddff', 4)
      }
    })
  } else if (type === 'prism') {
    fx.add(0.36, (f, s) => {
      const a = source(),
        b = between(a, dest(), 0.31)
      c.globalAlpha = 1 - f ** 1.2
      ray(fx, [a, b], 0.115 * s, '#b8fff8')
      for (const [i, e] of endpoints.entries()) {
        const p = fx.point(e, 0.58),
          color = rainbow[i]
        const q = between(b, p, Math.min(1, f * 5 + 0.35))
        ray(fx, [b, q], s * 0.089, color)
        fx.halo(...q, 0.32 * s, color)
        star(fx, q, 0.24 * s, phase + f * 2, color)
      }
      shard(fx, b, 0.29 * s, PI / 2 + f, col)
    })
  } else if (type === 'chrono') {
    const past = shot.before || pos(shot.target),
      now = pos(shot.target)
    fx.add(0.64, (f, s) => {
      const a = source(),
        b = fx.point(past, 0.43),
        p = fx.point(now, 0.4)
      c.globalAlpha = (1 - f) ** 0.75
      if (f < 0.38) ray(fx, [a, b], 0.079 * s, col)
      for (let i = 0; i < 3; i++) {
        const q = between(b, p, Math.min(1, Math.max(0, 2.1 * f - i * 0.17)))
        const r = s * (0.73 - 0.26 * f)
        c.globalAlpha = (1 - f) * (1 - 0.26 * i)
        c.beginPath()
        c.arc(...q, r, 0, turn)
        c.strokeStyle = i ? '#ffe991' : '#ffbe39'
        c.lineWidth = 0.055 * s
        c.stroke()
        if (i) continue
        const tip = (a, k) => [q[0] + r * cos(a) * k, q[1] + r * sin(a) * k]
        for (let j = 0; j < 12; j++)
          fx.line([tip((j * PI) / 6, 0.8), tip((j * PI) / 6, 1)], 0.036 * s, '#fff69b')
        fx.line([tip(-f * 7, 0.73), q, tip(-f * 2 - 2, 0.53)], 0.075 * s, '#fff9ce')
      }
    })
  } else if (type === 'moon') {
    fx.add(0.47, (f, s) => {
      const a = source()
      for (const [i, e] of endpoints.entries()) {
        const b = fx.point(e, 0.62),
          at = (t) => {
            const p = between(a, b, t)
            p[1] -= s * sin(t * PI) * (i ? -0.68 : 0.89)
            return p
          }
        const t = Math.min(1, f * 1.77)
        const p = at(t),
          angle = Math.atan2(b[1] - a[1], b[0] - a[0])
        c.globalAlpha = 1 - f * f
        fx.line(
          Array.from({ length: 10 }, (_, j) => at(Math.max(0, t - j * 0.05))),
          s * 0.073,
          '#ce9dff88',
        )
        fx.halo(...p, s * 0.5, col)
        c.save()
        c.translate(...p)
        c.rotate(angle + sin(f * 6) * 0.4)
        c.beginPath()
        c.moveTo(0, -s * 0.45)
        c.quadraticCurveTo(0.65 * s, 0, 0, 0.45 * s)
        c.quadraticCurveTo(0.24 * s, 0, 0, -0.45 * s)
        c.fillStyle = '#f0eaff'
        c.fill()
        c.restore()
        if (t === 1) star(fx, b, 0.38 * s, f * 2, '#d2baff', 5)
      }
    })
  }
}
export function impactFx(fx, shot) {
  const { type, mod } = shot,
    o = pos(shot.target),
    c = fx.ctx
  const col = colors[type] || '#ff9130'
  if (type === 'salute') {
    const r = mod === 1 ? 2.55 : 1.85
    fx.burst(o, '#ffdf68', r * 0.65, 0.93, 14)
    fx.add(0.76, (f, s) => {
      const p = fx.point(o, 0.82)
      c.globalAlpha = 1 - f * f
      for (let i = 0; i < 23; i++) {
        const a = (i * turn) / 23,
          rad = (i % 2 ? 0.58 : 1) * s * r
        const at = (t) => [
          p[0] + rad * cos(a) * t ** 0.55,
          p[1] + rad * (sin(a) * t ** 0.55 * 0.85 + 0.56 * t * t - 0.33 * t),
        ]
        const b = at(f)
        fx.line([at(Math.max(0, f - 0.13)), b], 0.05 * s, rainbow[i % 5])
        star(fx, b, s * 0.124 * (1 - f * 0.73), a + 4 * f, i % 3 ? rainbow[i % 5] : '#fffcea')
      }
    })
  } else if (type === 'frost') {
    fx.burst(o, col, 0.63, 0.45, 7)
    fx.add(0.46, (f, s) => {
      const r = mod === 1 ? 1.8 : 0.78
      c.globalAlpha = 1 - f * f
      if (mod === 1) fx.ring(o.x, o.z, r * Math.sqrt(f), col)
      for (let i = 0; i < 9; i++) {
        const a = (i * turn) / 9,
          d = r * (0.29 + 0.63 * f)
        const p = fx.view.screen(o.x + d * cos(a), o.z + d * sin(a), 0.32 + 0.45 * sin(PI * f))
        shard(fx, p, s * (0.16 + 0.21 * sin(PI * f)), a + f * 0.85, i % 2 ? '#97fcff' : '#3dbaff')
      }
    })
  } else if (type === 'archer') {
    fx.add(0.223, (f, s) => {
      c.globalAlpha = 1 - f
      const p = fx.point(o, 0.56)
      for (let i = 0; i < 5; i++) {
        const a = (i * turn) / 5
        const q = [p[0] + 0.44 * s * f * cos(a), p[1] + 0.44 * s * f * sin(a)]
        fx.line([between(p, q, 0.36), q], 0.048 * s, i % 2 ? col : '#ffc83a')
      }
      star(fx, p, 0.24 * s * (1 - f), 0.65, '#fff3a0')
    })
  }
}
export function projectile(fx, shot, s) {
  const { origin: a, target: b, type } = shot,
    t = 1 - shot.time / shot.duration
  const arc = type === 'salute' ? 2.75 : type === 'cannon' ? 1.58 : type === 'frost' ? 0.69 : 0.31
  const at = (v) =>
    fx.view.screen(mix(a.x, b.x, v), mix(a.z, b.z, v), mix(a.h, 0.55, v) + arc * 4 * v * (1 - v))
  const p = at(t),
    q = at(Math.max(-0.03, t - 0.055)),
    angle = Math.atan2(p[1] - q[1], p[0] - q[0])
  if (type === 'archer') {
    const unit = [cos(angle) * s, sin(angle) * s]
    const offset = (r, d = 0) => [p[0] + unit[0] * r - unit[1] * d, p[1] + unit[1] * r + unit[0] * d]
    fx.line([offset(-0.97), p], 0.061 * s, '#fff9a95a')
    fx.line([offset(-0.57), p], 0.094 * s, '#642d28')
    fx.line([offset(-0.57), p], 0.043 * s, '#ffca67')
    fx.line([offset(-0.57, 0.082), offset(-0.43), offset(-0.57, -0.082)], 0.074 * s, '#ff893b')
    shard(fx, p, 0.155 * s, angle, '#fffbb8')
    return
  }
  const col = colors[type]
  for (let i = 10; i > 0; i--) {
    const v = Math.max(0, t - i * 0.035),
      r = 1 - i / 12
    const prev = at(v)
    fx.ctx.globalAlpha = r * 0.85
    if (type === 'cannon') {
      fx.circle(prev[0], prev[1] - 0.035 * s * i, s * (0.18 - 0.09 * r), i < 4 ? '#ffb333' : '#efc593')
    } else {
      fx.line(
        [prev, at(Math.min(1, v + 0.04))],
        s * (0.035 + 0.125 * r),
        type === 'salute' ? rainbow[i % 5] : col,
      )
      if (i % 3 === 0) star(fx, [prev[0] + sin(i + t * 4) * s * 0.19, prev[1]], 0.13 * s, t * i, '#fff')
    }
  }
  fx.ctx.globalAlpha = 1
  fx.halo(...p, 0.56 * s, col)
  if (type === 'cannon') {
    fx.circle(...p, 0.185 * s, '#292138')
    fx.circle(p[0] - 0.052 * s, p[1] - 0.066 * s, 0.065 * s, '#bdc4e3')
  } else if (type === 'frost') shard(fx, p, 0.34 * s, angle, '#64efff')
  else star(fx, p, s * 0.31, t * 9, '#fff693', 5)
}
