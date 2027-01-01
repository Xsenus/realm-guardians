// Use the ending clock for both the rockets and the sound cues. No timers
// survive a level change, and a resize can redraw the same instant.
const flight = .43
const bloom = .92
const shells = [
  { side: -1, launch: .63, color: '#22dbff', light: '#abfff6' },
  { side: 1, launch: .96, color: '#ff487c', light: '#ffc0eb' },
  { side: 0, launch: 1.29, color: '#ff940e', light: '#ffec76' },
]
export const victoryDuration = shells.at(-1).launch + flight + bloom

export function victorySounds(age, dt, sound) {
  for (const { launch } of shells) {
    if (age < launch && age + dt >= launch) sound('firework')
    if (age < launch + flight && age + dt >= launch + flight) sound('saluteImpact')
  }
}

const { cos, sin, min, max, exp } = Math

function glint(fx, x, y, size, color) {
  fx.halo(x, y, size * 2.5, color)
  fx.line([[x, y - size], [x, y + size]], size * .23, '#fffde9')
  fx.line([[x - size * .7, y], [x + size * .7, y]], size * .23, '#fffde9')
  fx.circle(x, y, size * .34, '#ffffff')
}

function comet(fx, x, y, dx, dy, progress, size) {
  // The head slows as it reaches the top of its arc. The trail burns
  // away from the bottom up, with a few embers hanging in the air.
  const at = p => [x + dx * p, y + dy * p * (1.72 - .72 * p)]
  let head = at(progress)
  glint(fx, ...head, size * 4, '#ffb52e')
  for (let i = 1; i <= 16; i++) {
    const p = progress - i * .04
    if (p < 0) break
    const tail = at(p)
    fx.ctx.globalAlpha = 1 - i / 17
    fx.line([head, tail], size * (2 - i / 10), i < 6 ? '#fffcc8' : '#ffae29')
    fx.circle(tail[0] + size * .46 * i * sin(i * 5), tail[1], size * .7, '#ffdc69')
    head = tail
  }
}

function burst(fx, shell, x, y, radius, age, size) {
  const { side, color, light } = shell
  const count = side ? 36 : 52
  const fade = min(1, (bloom - age) * 3.8)
  fx.ctx.globalAlpha = fade * (.23 + .77 * exp(-age * 6))
  fx.halo(x, y, radius * 1.42, color)
  glint(fx, x, y, size * (1 + 12 * exp(-age * 9)), light)
  for (let i = 0; i < count; i++) {
    // Alternate long and short sparks, with drag and a shared gravity.
    // Sampling the same path for the tail keeps it curved at any frame rate.
    const angle = 2 * Math.PI * i / count + side * .2 + .05 * sin(i * 9)
    const speed = radius * ((i % 2 ? .61 : .93) + .11 * cos(4 * i))
    const vx = speed * cos(angle), vy = speed * sin(angle)
    const at = t => {
      const d = 1 - exp(-4.6 * t)
      return [x + vx * d, y + vy * d + radius * .55 * t * t]
    }
    const length = .095 + age * .069
    const head = at(age), mid = at(max(0, age - length)), tail = at(max(0, age - 2 * length))
    const flicker = .74 + .26 * sin(29 * age + 5 * i)
    const tint = i % 3 ? color : light
    fx.ctx.globalAlpha = fade * flicker * .52
    fx.line([tail, mid, head], size * 1.5, tint)
    fx.ctx.globalAlpha = fade * flicker
    fx.line([mid, head], size * .8, light)
    if (i % 6 === 0) glint(fx, ...head, size * 3.5 * flicker, light)
    else fx.circle(...head, size * flicker, '#fffde8')
    if (age > length * 2.4) fx.circle(...at(age - length * 2.4), size * .6, light)
  }
}

export function victoryEffects(fx, age) {
  if (age <= .2) return
  const { ctx, view } = fx
  const { w, h } = view.viewport
  const [cx, cy] = fx.point(view.castle.position)
  const unit = min(w, h), size = max(1.25, unit / 310)
  ctx.save()
  // A pool of warm light around the keep against a deep blue dusk.
  const dusk = ctx.createRadialGradient(cx, cy, 0, cx, cy, unit * .7)
  dusk.addColorStop(0, '#ffaf370c')
  dusk.addColorStop(.31, '#291b551e')
  dusk.addColorStop(.66, '#19144799')
  dusk.addColorStop(1, '#0f103bd9')
  ctx.globalAlpha = min(1, (age - .2) / .86)
  ctx.fillStyle = dusk
  ctx.fillRect(0, 0, w, h)
  ctx.globalCompositeOperation = 'lighter'
  for (const shell of shells) {
    const { side, launch } = shell
    const t = age - launch
    // Let the coloured trails linger either side of the final gold burst.
    const elapsed = (t - flight) * (side ? .76 : 1)
    if (t < 0 || elapsed >= bloom) continue
    const x = cx + side * .315 * min(w, h * 1.33)
    const y = cy - (side ? min(h * .365, unit * .62) : min(h * .485, unit * .86))
    if (t < flight) {
      const startX = cx + side * view.px * 1.22
      const startY = cy - view.px * (side ? 1.7 : 2.7)
      ctx.globalAlpha = 1
      comet(fx, startX, startY, x - startX, y - startY, t / flight, size)
    } else {
      ctx.globalAlpha = .68 * exp(-elapsed * 5)
      fx.halo(cx + side * 1.55 * view.px, cy - 1.8 * view.px, 2.55 * view.px, shell.color)
      burst(fx, shell, x, y, side ? min(.145 * w, .174 * h) : .18 * unit, elapsed, size)
    }
  }
  ctx.restore()
}
