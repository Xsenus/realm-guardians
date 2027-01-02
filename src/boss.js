import { waveUnits } from './game.js'
import { tr } from './locale.js'

const names = tr('Громар Рагнар Торгар Краг Маргул Варг Дроган Бранн Хорн Ургат',
  'Gromar Ragnar Torgar Krag Margul Varg Drogan Brann Horn Urgat').split(' ')
const titles = tr('Камнелом|Гроза дорог|Ледяной Клык|Терновый Рог|Железнобок|Громовержец|Пепельный|Ночной Клык|Расколотый Рог|Несокрушимый',
  'Stonebreaker|Scourge of the Roads|Frostfang|Thornhorn|Ironhide|Stormcaller|Ashen|Nightfang|Split Horn|Unbroken').split('|')

// Count earlier bosses from the actual spawn order, including reinforcements.
// This also works after a reload when the previous boss is no longer alive.
function bossCount(level, wave, spawned) {
  let earlier = 0
  for (let w = 1; w <= wave; w++) {
    const roster = waveUnits(level, w)
    const end = w === wave ? spawned : roster.length
    for (let i = 0; i < end; i++) if (roster[i] === 'boss') earlier++
  }
  return earlier
}

export function bossAlreadyGone({ level, wave, spawned, enemies }) {
  return bossCount(level, wave, spawned) > enemies.filter(e => e.type === 'boss').length
}

export function bossIdentity({ level, wave, spawned }) {
  const earlier = bossCount(level, wave, spawned - 1)
  const name = names[(level.index + earlier) % names.length]
  const title = titles[(level.chapter + Math.floor(earlier / names.length)) % titles.length]
  return { first: earlier === 0, name: name + ' ' + title }
}

const { sin, cos, PI, min, max } = Math
const smooth = (t, from, to) => {
  const f = max(0, min(1, (t - from) / (to - from)))
  return f * f * (3 - 2 * f)
}

const landing = 1.46
const duration = 3.8
export function bossFrame(t) {
  const retreat = smooth(t, 2.85, duration)
  const focus = smooth(t, 0, .88) * (1 - retreat)
  const leap = max(0, min(1, (t - .83) / (landing - .83)))
  const impact = max(0, t - landing)
  return {
    focus, retreat, leap, impact,
    emerge: smooth(t, .79, 1.32),
    advance: smooth(t, .84, landing) * (1 - retreat),
    title: smooth(t, landing, 1.78) * (1 - smooth(t, 2.82, 3.28)),
    charge: smooth(t, .22, .82) * (1 - smooth(t, .82, 1.25)),
    thud: sin(impact * 24) * Math.exp(-impact * 9),
  }
}

export function createBossIntro(boss, scale, extras = [], fall = null) {
  // A cannon by the portal can cover the boss's face when the phone turns.
  // Fade nearby models together and restore them even on an early skip.
  const materials = new Set()
  for (const root of extras) root.traverse(child => {
    if (child.isMesh) materials.add(child.material)
  })
  function fade(focus) {
    for (const root of extras) {
      root.visible = focus < .99
      if (root.userData.shadow) root.userData.shadow.visible = root.visible
    }
    for (const material of materials) {
      material.transparent = focus > 0
      material.opacity = 1 - focus
    }
  }
  return { age: 0, duration: fall?.duration ?? duration, boss, scale, frame: fall?.frame ?? bossFrame, fade, fall }
}

// Animate only the live model. The real enemy remains on its spawn tile.
export function emergeBoss(view, model) {
  const { age, scale, pose } = view.intro
  const { advance, emerge, leap, thud, focus } = pose
  const u = model.userData
  model.visible = emerge > 0
  u.shadow.visible = model.visible
  const side = (view.portrait ? 1.37 : 1.52) * advance
  const forward = .75 * advance
  model.position.x += view.portrait ? forward : side
  model.position.z += view.portrait ? -side : forward
  u.shadow.position.copy(model.position)
  u.shadow.position.y += .03
  u.shadow.scale.setScalar(1.9 * emerge)
  model.position.y += (1 - leap) * (.44 + 2.3 * leap)
  model.rotation.y += ((view.portrait ? PI / 2 : 0) + .21 - model.rotation.y) * focus
  model.rotation.x = .18 * thud - .1 * sin(PI * leap)
  const size = scale * emerge * (1 + .16 * advance)
  model.scale.set(size, size * (1 - thud * .16), size)
  u.tick(age, leap * 1.32)
  model.children[1].rotation.x -= .36 * advance
  u.material.emissive.setRGB(.63, .08, .95).multiplyScalar(1 - emerge + .09 * advance)
}

export function bossEffects(fx) {
  const { ctx, view } = fx
  const { pose, boss, age } = view.intro
  const { focus, charge, impact } = pose
  const { w, h } = view.viewport
  const s = view.px
  const [x, y] = fx.point(view.gate.position, .88)
  const feet = view.mobs.get(boss).userData.shadow.position
  const [a, b] = fx.point(feet)
  ctx.save()
  const dusk = ctx.createRadialGradient(a, b - s, .56 * s, a, b - s, 3.85 * s)
  dusk.addColorStop(0, '#2b083200')
  dusk.addColorStop(.52, '#21093077')
  dusk.addColorStop(1, '#10091fdf')
  ctx.globalAlpha = focus
  ctx.fillStyle = dusk
  ctx.fillRect(0, 0, w, h)
  ctx.globalCompositeOperation = 'lighter'
  if (charge > 0) {
    ctx.globalAlpha = charge
    fx.halo(x, y, 2 * s, '#d235ff')
    fx.halo(x, y, .94 * s, '#fff3ff')
    for (let i = 0; i < 32; i++) {
      const f = (i * .618 + age * 1.28) % 1
      const angle = 2.4 * i + age * 2.2
      const ray = p => [x + cos(angle + p) * s * p * 1.7, y + sin(angle + p) * s * p * 1.44]
      ctx.globalAlpha = charge * sin(PI * f)
      fx.line([ray(1 - f), ray(1.09 - f)], .019 * s, '#f4abff')
    }
  }
  if (impact > 0 && impact < 1.38) {
    const f = 1 - Math.exp(-5 * impact)
    if (impact < .5) {
      ctx.globalAlpha = (1 - impact * 2) ** 2
      fx.halo(a, b, 2.28 * s, '#ff7825')
      ctx.strokeStyle = '#ffdb72'
      ctx.lineWidth = s * .06
      ctx.beginPath()
      ctx.ellipse(a, b, 2.4 * f * s, 1.27 * f * s, 0, 0, 2 * PI)
      ctx.stroke()
    }
    for (let i = 0; i < 50; i++) {
      const angle = i * 2.4
      const r = (1.7 + .7 * sin(i * 5)) * s
      const spark = t => {
        const d = r * (1 - Math.exp(-3.6 * t))
        return [a + cos(angle) * d, b + sin(angle) * d * .55 - s * t * (2.8 + 1.65 * cos(i * 4) - 3.6 * t)]
      }
      ctx.globalAlpha = (1 - impact / 1.38) ** 2
      const tip = spark(impact)
      fx.line([spark(max(0, impact - .065)), tip], .022 * s, '#ff6f14')
      fx.circle(...tip, .022 * s, '#fff5a4')
    }
  }
  if (pose.title > 0) {
    for (let i = 0; i < 24; i++) {
      const t = (impact * .56 + i * .618) % 1
      const drift = (i % 2 ? 1 : -1) * (1.13 + .78 * sin(i * 5) ** 2) + .1 * sin(7 * t + i)
      ctx.globalAlpha = pose.title * sin(PI * t) * .78
      fx.circle(a + s * drift, b - s * (t * 2.3 - .16), .013 * s * (1 + sin(i) * .5), '#ffad46')
    }
  }
  ctx.restore()
}
