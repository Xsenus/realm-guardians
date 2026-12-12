import { castFx, impactFx, projectile } from './magic.js'
// Screen-space effects use projected world coordinates so impacts follow their targets.
const { PI, cos, sin, random } = Math,
  TAU = PI * 2
export class Effects {
  constructor(view) {
    this.view = view
    this.canvas = document.getElementById('fx')
    this.ctx = this.canvas.getContext('2d')
    this.list = []
  }
  resize() {
    const d = Math.min(devicePixelRatio, 2)
    this.canvas.width = innerWidth * d
    this.canvas.height = innerHeight * d
    this.ctx.setTransform(d, 0, 0, d, 0, 0)
  }
  add(life, paint) {
    this.list.push({ time: 0, life, paint })
  }
  point(o, h = 0) {
    const pos = this.view.mobs.get(o)?.position || o
    return this.view.screen(pos.x, pos.z, h + (pos.y || 0))
  }
  circle(x, y, r, color) {
    if (r <= 0) return
    const c = this.ctx
    c.fillStyle = color
    c.beginPath()
    c.arc(x, y, r, 0, TAU)
    c.fill()
  }
  halo(x, y, r, color) {
    const g = this.ctx.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, color + 'aa')
    g.addColorStop(1, color + '00')
    this.circle(x, y, r, g)
  }
  line(points, width, color) {
    const c = this.ctx
    c.lineCap = 'round'
    c.lineJoin = 'round'
    c.strokeStyle = color
    c.lineWidth = width
    c.beginPath()
    for (const p of points) c.lineTo(...p)
    c.stroke()
  }
  ring(x, z, r, color, alpha = 0, filled = false) {
    const [u, v] = this.view.screen(x, z, 0.08),
      c = this.ctx,
      s = this.view.px
    c.save()
    c.beginPath()
    c.ellipse(u, v, r * s, r * s * (this.view.portrait ? 0.864 : 0.768), 0, 0, TAU)
    if (filled) {
      c.fillStyle = color + '27'
      c.fill()
    }
    c.lineWidth = Math.max(1.85, 0.045 * s)
    c.strokeStyle = color
    c.shadowColor = '#1a203c77'
    c.shadowBlur = 4
    if (alpha) c.setLineDash([0.14 * s, 0.12 * s])
    c.lineDashOffset = alpha * s
    c.stroke()
    c.restore()
  }
  pop(o, text, color) {
    this.add(0.91, (f, s) => {
      const [x, y] = this.point(o, 0.83 + f * 1.99),
        c = this.ctx
      c.globalAlpha = Math.min(1, (1 - f) * 3)
      c.font = Math.max(14, s * 0.39) + 'px "Russo One"'
      c.textAlign = 'center'
      c.lineWidth = Math.max(2, s * 0.08)
      c.lineJoin = 'round'
      c.strokeStyle = '#261933'
      c.strokeText(text, x, y)
      c.fillStyle = color
      c.fillText(text, x, y)
    })
  }
  burst(o, color, r = 0.65, h = 0.45, n = 13) {
    const parts = Array.from({ length: n }, () => [
      random() * TAU,
      0.45 + random() * 0.74,
      0.033 + random() * 0.077,
    ])
    this.add(0.39 + r * 0.087, (f, s) => {
      const [x, y] = this.point(o, h),
        d = r * s * (1 - (1 - f) ** 3)
      this.ctx.globalAlpha = 1 - f
      this.halo(x, y, 1.16 * d + 0.1 * s, color)
      for (const [a, v, w] of parts) {
        const X = x + cos(a) * d * v,
          Y = y + sin(a) * d * v * 0.79 + s * (0.93 * f * f - 0.82 * f)
        this.circle(X, Y, s * w * (1 - f * 0.8), color)
        if (w > 0.071) this.circle(X, Y, s * w * 0.53 * (1 - f * 0.8), '#fffbe7')
      }
    })
  }
  impact(shot) {
    const { type } = shot,
      target = { x: shot.target.x, z: shot.target.z }
    if (type === 'meteor' || type === 'cannon') {
      const r = type === 'meteor' ? 2.55 : shot.mod === 1 ? 2.1 : 1.42
      this.burst(target, '#ff9812', r, 0.28, 27)
      this.add(0.41, (f, s) => {
        const [x, y] = this.point(target, 0.28)
        this.ctx.globalAlpha = 1 - f
        this.ring(target.x, target.z, r * Math.sqrt(f), '#fff397')
        this.halo(x, y, s * r, '#ff6914')
        for (let i = 0; i < 7; i++) {
          const d = s * r * 0.42 * f ** 0.57,
            X = x + d * cos(i * 2.4),
            Y = y + d * sin(i * 2.4) * 0.75 - f * s * 0.39
          this.circle(X, Y, r * s * (1 - f) * 0.25, '#ff6116')
          this.circle(X, Y, r * s * (1 - f) * 0.19, i % 2 ? '#fffcd4' : '#ffcc39')
        }
      })
    } else impactFx(this, shot)
  }
  fire(shot) {
    const { tower, type } = shot,
      u = this.view.towerObjs.get(tower).userData
    const length = type === 'archer' ? 1.15 : type === 'cannon' ? 1.02 : 0
    const origin = (shot.origin = {
      x: tower.x + length * sin(u.angle),
      z: tower.z + length * cos(u.angle),
      h: u.muzzleY,
    })
    castFx(this, shot)
  }
  shot(shot, s) {
    const { target, type, origin } = shot
    if (type === 'meteor') {
      const [x, y] = this.point(target, 0.24),
        t = shot.time / 0.44
      this.ring(target.x, target.z, 2.55, '#ff661b', t, true)
      for (let j = -1; j <= 1; j++) {
        const X = x + s * (t * 3 + j * 0.75),
          Y = y - s * (t * 10 - j * 0.36)
        this.line(
          [
            [X, Y],
            [X + s * 0.7, Y - s * 2.3],
          ],
          s * 0.42,
          '#ff560b94',
        )
        this.line(
          [
            [X, Y],
            [X + s * 0.42, Y - s * 1.45],
          ],
          s * 0.27,
          '#ffc624',
        )
        this.halo(X, Y, s * 0.98, '#ff7907')
        this.circle(X, Y, s * 0.31, '#ff4710')
        this.circle(X, Y, s * 0.218, '#fff18f')
      }
      return
    }
    projectile(this, shot, s)
  }
  draw(dt) {
    const view = this.view,
      c = this.ctx,
      s = view.px,
      t = view.time
    c.clearRect(0, 0, innerWidth, innerHeight)
    const { chosen, aim } = view.input
    if (chosen === 'meteor') {
      if (aim) this.ring(aim.x, aim.z, 2.55, '#fff0a9', t, true)
    }
    for (const shot of view.game.shots) this.shot(shot, s)
    this.list = this.list.filter((item) => {
      c.save()
      item.paint(item.time / item.life, s)
      c.restore()
      item.time += dt
      return item.time < item.life
    })
    const bars = []
    for (const [e, m] of view.mobs) {
      const boss = e.type === 'boss',
        w = Math.max(18, s * (boss ? 1.5 : 0.78)),
        h = Math.max(4, w * (boss ? 0.122 : 0.156))
      let [x, y] = this.point(e, m.userData.height + 0.38)
      for (
        let i = 0;
        i < 4 && bars.some((b) => Math.abs(b.x - x) < (w + b.w) / 2 + 3 && Math.abs(b.y - y) < h + 4);
        i++
      )
        y -= h + 4
      bars.push({ x, y, w })
      const a = x - w * 0.5,
        b = y - h / 2
      if (e.mark > 0) this.circle(a - 4, y, h * 0.52, '#ff78e4')
      if (e.poison > 0) this.circle(a + w + 4, y, h * 0.52, '#9eff41')
      c.fillStyle = '#261b32'
      c.beginPath()
      c.roundRect(a - 1.5, b - 1.5, w + 3, h + 3, 3)
      c.fill()
      c.fillStyle = e.slow > 0 ? '#5bedff' : boss ? '#ff9d18' : e.hp < e.max * 0.32 ? '#fa5927' : '#83ed36'
      c.fillRect(a, b, (w * e.hp) / e.max, h)
      c.fillStyle = '#ffffff80'
      c.fillRect(a, b, (w * e.hp) / e.max, h * 0.32)
    }
    const theme = view.game.level.theme,
      festive = view.game.sale && theme !== 2
    c.save()
    for (let i = 0; i < (theme === 2 ? 155 : festive ? 90 : 58); i++) {
      const k = (i * 137.3 + t * 0.075) % 1
      const x = innerWidth * ((i * 0.73178 + t * 0.007) % 1) + s * 0.23 * sin(t + i * 121.7)
      const y = innerHeight * ((i * 0.35881 + t * (theme === 2 || festive ? 0.058 : 0.018)) % 1)
      c.globalAlpha = 0.7 * sin(PI * k) ** 2
      const size = 0.017 * s * (1 + sin(37 * i) * 0.52)
      if (festive && i % 3 !== 1) {
        const r = Math.max(0.84, size * 1.38)
        this.circle(x, y, r, i % 5 ? '#eaffff' : '#fff2a1')
        if (i % 5 === 0)
          for (let j = 0; j < 3; j++) {
            const a = t * 0.47 + (j * PI) / 3,
              dx = cos(a) * 3.2 * r,
              dy = sin(a) * 3.2 * r
            this.line(
              [
                [x - dx, y - dy],
                [x + dx, y + dy],
              ],
              0.86,
              '#fbffff',
            )
          }
      } else if (theme === 1 || theme === 3) {
        c.fillStyle = theme === 1 ? '#ffd03a' : '#ffcee5'
        c.beginPath()
        c.ellipse(x, y, size * 2.6, size * 1.2, i + t * 2, 0, TAU)
        c.fill()
      } else {
        if (theme !== 2) this.halo(x, y, size * 4, '#fdff8b')
        this.circle(x, y, size * 1.22, '#fffde1')
      }
    }
    c.restore()
  }
}
