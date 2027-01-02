// Play from the final published guide data alone, including its coordinates.
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { run } from './strategy.mjs'
import { trialPlans } from './plans.mjs'
import { ranks } from '../src/rivals.js'
import { Game } from '../src/game.js'

const text = readFileSync('docs/strategies.html', 'utf8')
const { stages } = JSON.parse(text.match(/const \{stages,stats,mods\}=(.+)/)[1])
assert.equal(stages.length, 100)
for (const sale of [false, true]) {
  let attempts = 0
  for (const [index, stage] of stages.entries()) {
    const g = new Game(index, undefined, sale)
    for (const [j, w] of stage.waves.entries()) {
      const tag = 'Map ' + (index + 1) + ' wave ' + (j + 1)
      for (const [id, type, lvl, mod] of w.towers) {
        let t = g.towers.find((x) => x.id === id)
        if (!t) {
          assert.ok(g.build(id, type), tag + ' build')
          t = g.towers.at(-1)
        }
        assert.equal(t.type, type, tag)
        while (t.lvl < lvl) assert.ok(g.upgrade(t), tag + ' upgrade')
        if (mod && !t.mod) assert.ok(g.specialize(t, mod), tag + ' mod')
        assert.equal(t.mod, mod)
      }
      assert.equal(g.gold, sale ? w.festiveGold : w.gold, tag + ' gold')
      g.start()
      let cast = 0
      for (let frame = 0; g.phase === 'wave' && frame < 12000; frame++) {
        if (w.wards?.includes(frame / 60)) assert.ok(g.ward(), tag + ' ward')
        const target = w.casts[cast]
        if (target && frame === Math.round(target[0] * 60)) {
          assert.ok(g.spell(target[1], target[2]), tag + ' spell')
          ++cast
        }
        g.update(1 / 60)
      }
      assert.equal(cast, w.casts.length, tag + ' meteor count')
      assert.equal(g.lives, 20, tag + ' lives')
      attempts++
    }
    assert.equal(g.phase, 'won', 'Map ' + (index + 1))
  }
  console.log(
    sale ? 'PASS · discount ·' : 'PASS · regular prices ·',
    stages.length,
    'maps ·',
    attempts,
    'waves · 300 stars',
  )
}

const prefixCache = new Map()
for (const r of ranks.slice(1).flat()) {
  const i = r.map - 1
  let battle
  const result = run(i, trialPlans[r.tier][i], true, g => { battle = g }, null, r.tier, prefixCache)
  assert.equal(battle.rival, r)
  assert.equal(result.lives, 20, r.id)
  assert.ok(battle.trophy && battle.perfectWard && battle.phase === 'won', r.id)
}
console.log('PASS ·', ranks.slice(1).flat().length, 'rematches with crowns')
