import * as T from 'three'

const { sin, cos, min, max, sqrt } = Math
export const collapseDuration = 1.65

// A short ballistic fall, then a smaller bounce. Sample by elapsed time so a
// slow frame, a paused tab or a resized viewport cannot change the landing.
function heightAt(start, ground, speed, t) {
  const fall = (speed + sqrt(speed * speed + 34 * (start - ground))) / 17
  if (t < fall) return start + speed * t - 8.5 * t * t
  const bounce = t - fall
  return ground + max(0, bounce * ((17 * fall - speed) * .19 - 8.5 * bounce))
}

function scatter(root) {
  const stones = new T.InstancedMesh(new T.BoxGeometry(), new T.MeshLambertMaterial(), 36)
  const block = new T.Object3D()
  const colors = [0xffe1b5, 0x786877, 0xc8926a, 0x978284, 0x284488, 0xddb28c]
  for (let i = 0; i < stones.count; i++) stones.setColorAt(i, new T.Color(colors[i % colors.length]))
  stones.frustumCulled = false
  stones.castShadow = true
  root.add(stones)
  return time => {
    for (let i = 0; i < stones.count; i++) {
      const t = max(0, time - (i % 3) * .21 - (i % 7) * .024)
      const size = .1 + .026 * (i % 6)
      const angle = 2.4 * i, distance = .45 + min(1, t * 1.25) * (.5 + (i % 5) * .43)
      const ground = (i % 5 < 2 ? .54 : 0) + size * .5
      block.position.set(cos(angle) * distance, heightAt(.85, ground, 2.1 + (i % 7) * .45, t), sin(angle) * distance)
      block.rotation.set(i + min(t, .88) * 7, angle, min(t, .88) * 5)
      block.scale.set(size * 1.36, size, size * .87)
      block.updateMatrix()
      stones.setMatrixAt(i, block.matrix)
    }
    stones.instanceMatrix.needsUpdate = true
  }
}

// Reuse the actual curtain walls, keep, roofs and gate, each with its own pivot.
// Everything stays under the landmark so rotation of the board also rotates the ruins.
export function breakCastle(root, solid, parts, flag) {
  solid.visible = false
  let first = 0
  const pieces = parts.map(({ kind, delay, end }) => {
    const geo = new T.BufferGeometry()
    for (const [name, attr] of Object.entries(solid.geometry.attributes))
      geo.setAttribute(name, new T.BufferAttribute(attr.array.slice(3 * first, 3 * end), 3))
    first = end
    geo.computeBoundingBox()
    const center = geo.boundingBox.getCenter(new T.Vector3())
    const part = new T.Mesh(geo.center(), solid.material.clone())
    part.castShadow = true
    part.position.copy(center)
    root.add(part)
    const keep = kind === 'keep', roof = keep || kind === 'roof'
    if (keep) {
      flag.position.sub(center)
      part.add(flag)
    }
    const direction = keep ? 1.93 : Math.atan2(center.x, center.z) + (roof ? .65 : .26 * sin(delay * 12))
    const axis = new T.Vector3(cos(direction), 0, -sin(direction))
    const distance = keep ? 1.08 : roof ? 1.22 : kind === 'tower' ? .56 : .33
    const floor = keep ? .92 : kind === 'tower' || roof ? .47 : .23
    return time => {
      const t = max(0, time - delay)
      const f = min(1, t / (roof ? .65 : .46))
      part.material.color.setScalar(1 - .63 * f)
      part.material.emissive.setRGB(1, .24, .04).multiplyScalar(max(0, 1 - time * 3))
      if (kind === 'courtyard') {
        part.scale.y = 1 - .64 * f
        part.position.y = center.y * part.scale.y
        return
      }
      const tilt = f * f * (2 - f)
      part.quaternion.setFromAxisAngle(axis, tilt * (keep ? 1.6 : roof ? 1.22 : 1.38))
      const shift = distance * (roof ? f : tilt)
      part.position.set(center.x + sin(direction) * shift,
        heightAt(center.y, floor, roof ? 1.4 : 0, t), center.z + cos(direction) * shift)
    }
  })
  const rubble = scatter(root)
  return time => {
    for (const animate of pieces) animate(time)
    rubble(time)
  }
}

// Paint at the projected position each frame, including after a phone rotation.
export function collapseEffects(fx, t) {
  const { view, ctx } = fx
  const [x, y] = fx.point(view.castle.position, .65)
  const s = view.px
  ctx.save()
  const shade = ctx.createRadialGradient(x, y, 1.55 * s, x, y, 9 * s)
  shade.addColorStop(0, '#39132700')
  shade.addColorStop(1, '#1c0c20ba')
  ctx.globalAlpha = min(1, t * 1.8)
  ctx.fillStyle = shade
  ctx.fillRect(0, 0, innerWidth, innerHeight)
  if (t < .45) {
    ctx.globalAlpha = 1 - t / .45
    fx.halo(x, y, 3.2 * s, '#ffb338')
    fx.ring(view.castle.position.x, view.castle.position.z, 3.3 * sqrt(t / .45), '#ffdf9c')
  }
  // Dust rolls out from the base, then the keep throws up a second, darker plume.
  for (let i = 0; i < 30; i++) {
    const late = i >= 17
    const age = t - (late ? .75 : .13) - (i % 6) * .052
    if (age <= 0 || age > 1) continue
    const angle = 2.4 * i
    const r = (late ? .4 : 1.04) + age * (1.1 + (i % 4) * .29)
    const u = x + s * (cos(angle) * r + age * .44)
    const v = y + s * (sin(angle) * r * .64 - age * (late ? 2.85 : 1.35) + .36)
    const size = s * (.37 + .11 * (i % 4)) * min(1, age * 5)
    ctx.globalAlpha = .55 * (1 - age ** 1.5)
    fx.circle(u, v, size, late ? '#584655' : '#ae8070')
    fx.circle(u, v - size * .21, size * .9, late ? '#79616a' : '#f6c995')
  }
  // Small fires linger in the rubble as the dust clears.
  for (const [dx, dy, start, size] of [[-.94, .26, .51, .34], [.16, .53, .78, .5], [.76, -.29, .91, .27]]) {
    if (t <= start) continue
    const u = x + s * dx, v = y + s * dy
    const flame = s * min(1, (t - start) * 4) * size * (1 + .18 * sin(23 * t + dx * 8))
    ctx.globalAlpha = .9
    fx.halo(u, v, flame * 1.9, '#ff5813')
    for (let j = -1; j <= 1; j++) {
      const a = u + j * flame * .41
      const h = flame * (j ? .63 + .16 * sin(19 * t + j * 2) : 1)
      const sway = sin(t * 16 + dx + j) * h * .33
      for (let i = 0; i < 3; i++) {
        ctx.beginPath()
        ctx.moveTo(a - h * .44, v)
        ctx.quadraticCurveTo(a - h * .5, v - h * .48, a + sway, v - h * (1.74 - .53 * i))
        ctx.quadraticCurveTo(a + h * .73, v + h * .46, a - h * .44, v)
        ctx.fillStyle = ['#fa5318', '#ffab18', '#fff4a8'][i]
        ctx.fill()
      }
    }
  }
  for (let i = 0; i < 38; i++) {
    const age = t - .035 * (i % 9) - (i % 2 ? .72 : 0)
    if (age < 0 || age > 1) continue
    const angle = 2.4 * i, r = .46 + age * (1.5 + i % 4 * .54)
    const u = x + s * cos(angle) * r
    const v = y + s * (sin(angle) * r * .64 - (3 + i % 6) * age + 6 * age ** 2)
    ctx.globalAlpha = 1 - age ** 2
    fx.halo(u, v, .17 * s, '#ff5813')
    fx.circle(u, v, .045 * s, i % 3 ? '#ffae29' : '#fff3b1')
  }
  ctx.restore()
}
