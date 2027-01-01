const { min, max, sin, cos, PI } = Math
const clamp = t => min(1, max(0, t))
const smooth = t => {
  const f = clamp(t)
  return f * f * (3 - 2 * f)
}

// Ease into a steady travelling speed, then brake before the gate.
function progress(t) {
  const ramp = .16
  const edge = min(t, 1 - t)
  const d = (edge < ramp ? edge * edge / (2 * ramp) : edge - ramp / 2) / (1 - ramp)
  return t < .5 ? d : 1 - d
}

export function createIntro(road, scale) {
  // Later roads are longer and wind back on themselves. Allow more time
  // for bends, independent of the overall growth in world units.
  const travel = 3.15 + max(0, road.len / scale - 36) * .045
  const depart = .46, arrive = depart + travel, pullBack = arrive + .32
  const duration = pullBack + 1.06
  return {
    age: 0, duration,
    frame(age) {
      const t = clamp((age - depart) / travel)
      const distance = road.len * progress(t)
      // The spark follows the precise enemy path. Average nearby points for
      // the camera so the player doesn't get whipped around tight corners.
      const span = 9 * scale
      const radius = span * Math.tanh(min(distance, road.len - distance) / span)
      let x = 0, z = 0, weight = 0
      for (let i = -8; i <= 8; i++) {
        const [u, v] = road.at(distance + radius * i / 8)
        const w = 1 - (i / 9) ** 2
        x += u * w
        z += v * w
        weight += w
      }
      const portal = 1 - smooth(age / (depart + travel * .29))
      const castle = smooth((t - .72) / .28)
      const retreat = smooth((age - pullBack) / (duration - pullBack))
      return {
        distance, portal, castle, retreat, arrival: age - arrive,
        x: x / weight, z: z / weight - .35 * portal - .69 * castle,
      }
    },
  }
}

// A trail of light leading from the portal to the entrance of the castle.
// Sample it in world space so the trail also follows a rotated board.
export function introEffects(fx, frame) {
  const { ctx, view } = fx
  const { road, level } = view.game
  const { distance, arrival } = frame
  if (arrival >= .62) return
  const size = max(1.6, view.px * .055)
  // The door is on the near wall, a little before the end of the lane.
  const lead = distance * (1 - 1.08 / road.len)
  const pointAt = d => view.screen(...road.at(d), .44 + .55 * (1 - smooth(d / 1.8)))
  const [x, y] = pointAt(lead)
  const fade = smooth((view.intro.age - .18) / .37) * (1 - smooth(arrival / .32))
  if (!fade && arrival < 0) return
  ctx.save()
  ctx.globalAlpha = fade
  let head = [x, y]
  for (let i = 1; i <= 38; i++) {
    const d = lead - i * .145 * level.scale
    if (d < 0) break
    const point = pointAt(d)
    const f = 1 - i / 39
    ctx.globalAlpha = fade * f * f
    fx.line([head, point], size * 5 * f, '#6d32d7bb')
    fx.line([head, point], size * 2.9 * f, '#23c7ff')
    fx.line([head, point], size * 1.15 * f, '#e1ffff')
    if (i % 2) {
      const offset = size * (2 + i * .28)
      fx.circle(point[0] + offset * sin(i * 5), point[1] + offset * cos(i * 7), size * .96, '#eeffff')
    }
    head = point
  }
  ctx.globalAlpha = fade
  fx.halo(x, y, size * 13, '#297fff')
  fx.circle(x, y, size * 3.45, '#5dfaff')
  fx.line([[x, y - size * 6], [x, y + size * 6]], size * .75, '#fff9cb')
  fx.line([[x - size * 5, y], [x + size * 5, y]], size * .75, '#fff9cb')
  fx.circle(x, y, size * 2.35, '#ffffff')
  if (arrival > 0) {
    const t = arrival / .62
    ctx.globalAlpha = (1 - t) ** 2
    fx.halo(x, y, view.px * 2.8, '#ffd049')
    for (let i = 0; i < 24; i++) {
      const a = i * PI / 12
      const r = view.px * (1 - (1 - t) ** 3) * (1.45 + .48 * sin(i * 4))
      fx.circle(x + cos(a) * r, y + sin(a) * r - view.px * t, size, '#fff7b5')
    }
  }
  ctx.restore()
}
