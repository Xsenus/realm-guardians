import { writeFileSync } from 'node:fs'
const log = ['level,noMeteorLives,attemptsPerGroup,winsSmallError,winsMediumError,winsLargeError']
import { Game } from '../src/game.js'
import { run, fortify } from './strategy.mjs'
import plans from './plans.mjs'
let seed = 42
const rand = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
for (let i = 90; i < 100; i++) {
  let casts = []
  run(
    i,
    plans[i],
    true,
    () => casts.push([]),
    (g, w, n) => {
      if (g.shots.at(-1)?.time === 0.44) casts[w - 1].push([n, g.shots.at(-1).target])
    },
  )
  const play = (sec, r) => {
    const g = new Game(i)
    for (let steps = 0; g.phase === 'ready' && steps < g.level.waves; steps++) {
      fortify(g, plans[i])
      const list = casts[g.wave].map(([frame, t]) => [
        Math.max(0, frame + Math.round(60 * (rand() * 2 - 1) * sec)),
        t.x + (rand() * 2 - 1) * r,
        t.z + (rand() * 2 - 1) * r,
      ])
      g.start()
      for (let n = 0; n < 12000 && g.phase === 'wave'; n++) {
        if (list.length && n >= list[0][0] && !g.cooldown) {
          const [, x, y] = list.shift()
          g.spell(x, y)
        }
        g.update(1 / 60)
      }
    }
    if (!['lost','won'].includes(g.phase)) throw Error('Unfinished simulation')
    return g.lives
  }
  const row = [
    i + 1,
    run(i, plans[i], false).lives,
    12,
    ...[
      [0.25, 0.28],
      [0.5, 0.55],
      [1, 1],
    ].map(([err, r]) => Array.from({ length: 12 }, () => play(err, r)).filter((l) => l).length),
  ]
  log.push(row.join(','))
  console.log(row.join(','))
}

writeFileSync('docs/tolerance.csv', log.join('\n') + '\n')
