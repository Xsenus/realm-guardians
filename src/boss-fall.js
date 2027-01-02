import * as T from 'three'

const { PI, min, max, sin, cos, exp } = Math
const smooth = T.MathUtils.smoothstep
const impactTime = 1.28
const duration = 2.85

// All poses are sampled from real time. A hit at 3× and a rotation of the
// phone during the fall must produce the same impact and the same debris.
export function fallFrame(t) {
  const impact = max(0, t - impactTime)
  const retreat = smooth(t, 2.05, duration)
  const focus = smooth(t, 0, .76) * (1 - retreat)
  const topple = min(1, max(0, (t - .52) / (impactTime - .52))) ** 2
  return {
    focus, retreat, topple, impact,
    turn: smooth(t, 0, .56),
    stagger: sin(PI * smooth(t, .05, .93)),
    title: smooth(t, 1.35, 1.63) * (1 - smooth(t, 2.22, 2.62)),
    shake: sin(impact * 31) * exp(-impact * 10),
  }
}

// Split the posed, non-indexed sculpture along its colour boundaries and
// subdivide large surfaces. All fragments share one transient draw call.
// Never modify the geometry cached for other enemies.
function shatter(model, origin) {
  model.updateMatrixWorld(true)
  const positions = [], colors = [], pieces = []
  const p = new T.Vector3()
  for (const part of model.children) {
    const { position, color } = part.geometry.attributes
    for (let i = 0; i < position.count;) {
      const first = i
      const start = positions.length
      const center = new T.Vector3()
      const n = pieces.length
      const heat = .5 + .5 * sin(n * 76.4)
      do {
        for (let j = 0; j < 3; j++, i++) {
          p.fromBufferAttribute(position, i).applyMatrix4(part.matrixWorld).sub(origin)
          center.add(p)
          positions.push(p.x, p.y, p.z)
          colors.push(color.getX(i) + heat * .35, color.getY(i) + heat * .08, color.getZ(i) * .68)
        }
      } while (i < position.count && i - first < 72 &&
        color.getX(i) === color.getX(first) && color.getY(i) === color.getY(first) && color.getZ(i) === color.getZ(first))
      center.divideScalar(i - first)
      const direction = n * 2.4
      const speed = 1.1 + 1.05 * cos(n * 13.7)
      const rise = 1.35 + 2.75 * heat
      const hit = (rise + Math.sqrt(rise ** 2 + 28 * max(0, center.y))) / 14
      pieces.push({ start, end: positions.length, center, rise, hit,
        dx: speed * cos(direction), dz: speed * sin(direction) })
    }
  }
  const geo = new T.BufferGeometry()
  const vertices = new T.Float32BufferAttribute(positions, 3).setUsage(T.DynamicDrawUsage)
  geo.setAttribute('position', vertices)
  geo.setAttribute('color', new T.Float32BufferAttribute(colors, 3))
  const material = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide, flatShading: true })
  const debris = new T.Mesh(geo, material)
  debris.position.copy(origin)
  debris.frustumCulled = false
  const { shadow } = model.userData
  const shadows = new T.InstancedMesh(shadow.geometry, shadow.material, pieces.length)
  shadows.instanceMatrix.setUsage(T.DynamicDrawUsage)
  shadows.frustumCulled = false
  debris.add(shadows)
  model.parent.add(debris)
  const rotation = new T.Euler()
  const matrix = new T.Matrix4()
  const plane = new T.Matrix4().makeRotationX(-PI / 2)
  return {
    draw(t) {
      material.emissive.setRGB(1, .32, .03).multiplyScalar(exp(-6 * t))
      for (const [index, { start, end, center, dx, dz, rise, hit }] of pieces.entries()) {
        const bounce = max(0, t - hit)
        const y = t < hit ? center.y + t * (rise - 7 * t) : max(0, bounce * (rise * .42 - 7 * bounce))
        const size = 1 - smooth(t, hit * .72, .89 + .09 * rise)
        const flight = min(t, hit + .22)
        const x = center.x + dx * flight, z = center.z + dz * flight
        const radius = .28 * size / (1 + y)
        matrix.makeScale(radius, 1, radius).multiply(plane).setPosition(x, .025, z)
        shadows.setMatrixAt(index, matrix)
        matrix.makeRotationFromEuler(rotation.set(dz * flight * 4, rise * flight, -dx * flight * 4))
        for (let i = start; i < end; i += 3) {
          p.fromArray(positions, i).sub(center).applyMatrix4(matrix).multiplyScalar(size)
          vertices.setXYZ(i / 3, x + p.x, max(.02, y + p.y), z + p.z)
        }
      }
      vertices.needsUpdate = true
      shadows.instanceMatrix.needsUpdate = true
    },
    dispose() {
      debris.removeFromParent()
      shadows.dispose()
      geo.dispose()
      material.dispose()
    },
  }
}

export function createBossFall(boss, model) {
  const origin = model.position.clone()
  const yaw = model.rotation.y
  const { shadow, material, tick, depth = 0 } = model.userData
  model.rotation.order = 'YXZ'
  let debris
  return {
    boss, origin, duration, age: 0, frame: fallFrame,
    draw(age, portrait) {
      const { turn, stagger, topple, impact } = fallFrame(age)
      if (!debris) {
        // Keep the feet planted through the recoil and pivot onto one shoulder.
        const target = (portrait ? PI / 2 : 0) + .1
        const delta = target - yaw
        model.rotation.y = yaw + Math.atan2(sin(delta), cos(delta)) * turn
        model.rotation.z = topple * 1.55 - stagger * .18
        model.rotation.x = -.3 * stagger
        model.position.y = origin.y + .54 * topple - .09 * stagger
        // A lethal area hit can catch the Dune Diver underground.
        tick(min(impactTime, age) * .16, boss.d, 0, depth * (1 - smooth(age, 0, .35)))
        model.children[1].rotation.x -= .39 * turn
        material.emissive.setRGB(1, .23, .03).multiplyScalar(.45 * exp(-age * 6) + .6 * topple ** 3)
        if (impact > 0) {
          debris = shatter(model, origin)
          model.visible = false
        }
      }
      shadow.scale.setScalar(1.9 * (1 - smooth(impact, 0, .58)))
      debris?.draw(impact)
    },
    dispose() {
      debris?.dispose()
      shadow.removeFromParent()
      model.removeFromParent()
      material.dispose()
    },
  }
}

export function fallEffects(fx) {
  const { ctx, view } = fx
  const { pose, fall, age } = view.intro
  const { focus, impact, topple } = pose
  const { w, h } = view.viewport
  const s = view.px
  const [u, v] = fx.point(fall.origin)
  const x = u - .72 * s * topple
  const y = v - s * (.94 - .64 * topple)
  ctx.save()
  const dusk = ctx.createRadialGradient(x, y, .62 * s, x, y, 3.26 * s)
  dusk.addColorStop(0, '#210f2400')
  dusk.addColorStop(.55, '#260c2670')
  dusk.addColorStop(1, '#110c21ed')
  ctx.globalAlpha = focus
  ctx.fillStyle = dusk
  ctx.fillRect(0, 0, w, h)
  ctx.globalCompositeOperation = 'lighter'
  if (impact === 0) {
    ctx.globalAlpha = .45 * focus
    for (let i = 0; i < 32; i++) {
      const a = i * 2.4
      const t = (i * .71 + age * .44) % 1
      const r = (1.28 + t * 1.45) * s
      fx.line([[x + cos(a) * r, y + sin(a) * r],
        [x + cos(a) * (r + s * .32), y + sin(a) * (r + s * .32)]], .013 * s, '#ffb759')
    }
  } else {
    ctx.globalAlpha = exp(-impact * 5)
    fx.halo(x, y, 2.36 * s, '#ff921d')
    fx.halo(x, y, 1.12 * s, '#fffada')
    ctx.lineWidth = s * .06
    ctx.strokeStyle = '#ffdb72'
    const radius = 3.2 * (1 - exp(-5 * impact)) * s
    ctx.beginPath()
    ctx.ellipse(x, v, radius, .7 * radius, 0, 0, PI * 2)
    ctx.stroke()
    for (let i = 0; i < 64; i++) {
      const angle = 2.4 * i
      const r = (1.6 + sin(i * 3.81)) * s
      const spark = t => {
        const dist = r * (1 - exp(-4 * t))
        return [x + dist * cos(angle), y + .72 * dist * sin(angle) - s * t * (1.1 + .99 * cos(i * 7))]
      }
      const tip = spark(impact)
      ctx.globalAlpha = (1 - smooth(impact, .28, 1.18)) * (.72 + .28 * sin(i + impact * 20))
      fx.line([spark(max(0, impact - .08)), tip], .018 * s, '#ff8427')
      fx.circle(...tip, .022 * s, '#ffe794')
      if (i % 5 === 0) fx.halo(...tip, .15 * s, '#ff9625')
    }
  }
  ctx.restore()
}
