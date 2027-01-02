// Uses only public player actions. No extra gold, ad rewards, purchased
// benefits, accelerated simulation steps or changes to enemies.
import { snapshot, restore } from '../src/save.js'
import { Game } from '../src/game.js'
const patterns = [
  'C1C1C1',
  'Q2F1Q1S1R1C1V1',
  'V1Q1C1R1S1F1Q2',
  'Q1Q2R1S1C2V1F1',
  'C2C1F1Q2R1C1S1',
  'Q1V1R1S1Q2F1C1',
  'Q2Q1Q2Q1R1S1',
  'F1V1C1Q2R1C1Q1',
  'C2V1F1Q2R1Q2S1',
  'Q1R1V1Q2Q1S1',
  'T1C2F1Q2Q1R1S1',
  'Q1Q1Q1Q1',
  'C1C2C1R1S1C1',
  'S1A2T1R2F1C1Q1',
  'Q1Q2S1R1S1S1Q1V1',
  'V1Q1S1S1R1Q2S1Q1',
  'Q1S1Q2R1S1S1Q1S1',
  'Q1Q1R1S1Q2Q1S1S1',
  'Q1V1Q2R1S1S1S1F1',
  'C2Q1Q2R1S1S1Q1S1',
  'Q1Q1S1S1Q2Q1S1S1',
  'Q1Q1R2S1Q2Q1S1S1',
  'Q1S1Q2R2S1S1Q1S1',
  'Q1Q2Q2R1S1S1S1F1',
  'Q1F1Q2R2S1S1Q1S1',
  'R2Q1Q2Q1R1S1',
  'Q1R2Q2R1S1S1S1F1',
  'Q2Q1R2S1Q2Q1S1S1',
  'Q1Q2R2S1Q2Q1S1S1',
  'R2Q2Q2Q1R1S1',
  'Q2S1R2S1Q2Q1S1S1',
  'R2R2Q2Q1R1S1',
  'Q1Q2R2S1R2Q1S1S1',
  'F1C1C1',
  'Q2Q2R2S1Q2Q1S1S1',
  'Q1R1Q2R2S1S1Q1S1',
  'Q1Q1R1S1S1Q1S1S1',
  'Q2F1Q2R2S1S1Q1S1',
  'S1Q1R2S1Q2Q1S1S1',
  'R2R2Q2Q1Q1S1',
  'Q2Q1R1S1S1Q1S1S1',
  'R2S1Q2R1S1S1Q1S1',
  'Q2R2R2S1Q2Q1S1S1',
  'Q1Q1R2S1Q2R1S1S1',
  'V1S1Q2R2S1S1Q1S1',
  'Q1Q2R2S1F1Q1S1S1',
  'Q1Q2R2S1S1Q1S1S1',
]
const kinds = {
  Q: 'quake',
  C: 'cannon',
  F: 'frost',
  S: 'solar',
  R: 'rune',
  V: 'venom',
  T: 'storm',
  A: 'archer',
}
export const options = patterns.length
const cache = new Map()
function coverage(g) {
  if (cache.has(g.level.index)) return cache.get(g.level.index)
  const road = Array.from({ length: Math.ceil(g.road.len * 4) }, (_, j) => g.road.at(j * 0.25))
  const pads = g.level.pads.map(([x, z], id) => {
    let d = 0,
      score = 0
    for (const [i, [a, b]] of road.entries()) {
      const dist = Math.hypot(x - a, z - b)
      if (dist < 3.7) {
        d += i
        score++
      }
    }
    return { id, score, d: d / score }
  })
  cache.set(g.level.index, pads)
  return pads
}
export function fortify(g, style = 0) {
  const pads = coverage(g)
  const pattern = patterns[style]
  for (let i = 0; i < pads.length; i++) {
    const j = (i * 2) % pattern.length
    const type = kinds[pattern[j]]
    const mod = +pattern[j + 1]
    let t = g.towers[i]
    if (!t) {
      const free = pads.filter((p) => !g.towers.some((t) => t.id === p.id))
      const ranked = free
        .map(({ id, score, d }) => {
          let w = score
          if (type === 'venom') w -= d * 0.085
          if (type === 'rune') w -= d * 0.03
          if (type === 'solar') w += d * 0.038
          if (style === 0) w = score
          return { id, w }
        })
        .sort((a, b) => b.w - a.w)
      if (!g.build(ranked[0].id, type)) return
      t = g.towers.at(-1)
    }
    while (t.lvl < 3) if (!g.upgrade(t)) return
    if (!t.mod) g.specialize(t, mod)
  }
}
// Aim at the coordinates printed in the guide. Rounding only after
// simulation can change a kill, a wave end and the next spell cooldown.
export const point = ([x, z]) => [x, z].map((n) => Math.round(n * 100) / 100)
export function cast(g) {
  if (g.duel?.warning > 0 && g.duel.warning <= (g.rival.counter ?? 120)) g.ward()
  if (g.cooldown || !g.enemies.length) return
  let best = null,
    weight = -1
  for (const e of g.enemies) {
    const [x, z] = g.road.at(e.d + 0.68)
    let n = 0
    for (const v of g.enemies) if ((x - v.x) ** 2 + (z - v.z) ** 2 < 5.45) n += v.type === 'boss' ? 2.5 : 1
    if (n > weight) {
      weight = n
      best = [x, z]
    }
  }
  if (weight >= 6 || !g.queue.length || g.enemies.some((e) => e.d > g.road.len * 0.72)) g.spell(...point(best))
}
export function run(index, style, meteors = true, trace = null, observe = null, tier = 0, prefixCache = null) {
  // Rematches only diverge when the final wave starts. Guide verification
  // can replay it from an independent, fully fortified save per plan.
  const cache = tier >= 2 && meteors && !observe ? prefixCache : null
  const key = index + '/' + style
  const prefix = cache?.get(key)
  const g = prefix ? restore({ ...prefix.save, tier }) : new Game(index, undefined, false, tier)
  const result = prefix ? [...prefix.lives] : []
  for (let w = g.wave + 1; w <= g.level.waves; w++) {
    if (!prefix) {
      fortify(g, style)
      if (cache && w === g.level.waves) cache.set(key, { save:snapshot(g), lives:[...result] })
    }

    trace?.(g, w)
    g.start()
    // Stagger the final meteor volleys on the two tightest formations.
    const offset = w !== g.level.waves ? 0 : tier>=16 && index===87 ? 15 : tier===24 && index===96 ? 10 : 0
    for (let frames = 0; frames < 10500 && g.phase === 'wave'; frames++) {
      if (meteors && frames % 30 === offset) cast(g)
      observe?.(g, w, frames)
      g.update(1 / 60)
    }
    if (g.phase === 'wave') throw new Error('stuck wave')
    result.push(g.lives)
    if (g.phase === 'lost') break
  }
  return {
    lives: g.lives,
    score: g.lives || -100 + g.wave + g.spawned / 100,
    result,
    kills: g.kills,
    casts: g.casts,
    wave: g.wave,
    seconds: g.frames / 60,
  }
}
