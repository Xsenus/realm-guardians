import { readFileSync, writeFileSync } from 'node:fs'
import { levels, stats, mods } from '../src/game.js'
import { chapters, rules } from '../src/campaign.js'
import { forecast } from '../src/weather.js'
import { run } from './strategy.mjs'
import plans from './plans.mjs'
import assert from 'node:assert/strict'

const point = ([x, z]) => [x, z].map((n) => Math.round(n * 100) / 100)
const stages = levels.map((l) => {
  const waves = []
  let road,
    blocks = 0,
    castCount = 0
  const end = run(
    l.index,
    plans[l.index],
    true,
    (g, w) => {
      if (w === 1) {
        road = Array.from({ length: Math.ceil(g.road.len * 3) }, (_, i) => point(g.road.at(i / 3)))
        road.push(point(g.road.at(g.road.len)))
      }
      const free = l.built.reduce((sum, [, type]) => sum + stats[type].cost, 0)
      const saving = (g.towers.reduce((sum, t) => sum + t.spent, 0) - free) / 5
      const weather = forecast(l, w)
      waves.push({
        event: weather ? weather.name + ' · ' + weather.start / 60 + '–' + weather.end / 60 + ' с · ' + weather.description : '',
        gold: g.gold,
        festiveGold: g.gold + saving,
        towers: g.towers.map((t) => [t.id, t.type, t.lvl, t.mod]),
        casts: [],
      })
    },
    (g, w, frame) => {
      if (g.duel?.blocked > blocks) {
        const wave = waves[w - 1]
        wave.rival = g.rival.name + ' · ' + g.rival.skill
        wave.wards ??= []
        wave.wards.push(frame / 60)
        blocks++
      }
      if (g.casts === castCount) return
      const shot = g.shots.at(-1)
      assert.equal(shot.type, 'meteor')
      waves[w - 1].casts.push([frame / 60, ...point([shot.target.x, shot.target.z])])
      castCount++
    },
  )
  assert.equal(end.lives, 20)
  assert.equal(end.casts, castCount)
  assert.equal(l.waves, waves.length)
  return {
    name: l.name,
    chapter: chapters[l.chapter],
    road,
    pads: l.pads.map(point),
    built: l.built.map((t) => [...t, 1, 0]),
    traits: l.traits.map((t) => rules[t][0]),
    waves,
  }
})
const template = readFileSync('scripts/guide-template.html', 'utf8')
writeFileSync('docs/strategies.html', template.replace('%%DATA%%', JSON.stringify({ stages, stats, mods })))
console.log(stages.length + ' verified routes · ' + stages.reduce((s, l) => s + l.waves.length, 0) + ' waves')
