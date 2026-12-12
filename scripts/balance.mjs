import { writeFileSync } from 'node:fs'
import { run, options } from './strategy.mjs'
import plans from './plans.mjs'
import { levels, makePath } from '../src/game.js'
const rows = [
  'level,name,fieldScale,roadLength,pads,waves,startingGold,referenceStyle,remainingLives,kills,meteorCasts,simSeconds,winningStyles,perfectStyles,testedStyles',
]
for (const l of levels) {
  const attempts = Array.from({ length: options }, (_, s) => run(l.index, s))
  const result = attempts[plans[l.index]]
  const outcomes = attempts.map((attempt) => attempt.lives)
  const wins = outcomes.filter((n) => n > 0).length,
    perfect = outcomes.filter((n) => n === 20).length
  rows.push(
    [
      l.index + 1,
      l.name,
      l.scale.toFixed(3),
      makePath(l.path).len.toFixed(1),
      l.pads.length,
      l.waves,
      l.startGold,
      plans[l.index],
      result.lives,
      result.kills,
      result.casts,
      Math.round(result.seconds),
      wins,
      perfect,
      options,
    ].join(','),
  )
  if (result.lives !== 20) throw new Error('Reference route failed on level ' + (l.index + 1))
  if (l.index % 10 === 9)
    console.log(
      l.index + 1,
      rows
        .slice(-10)
        .map((s) => s.split(',').at(-3))
        .join(' '),
    )
}
writeFileSync('docs/balance.csv', rows.join('\n') + '\n')
