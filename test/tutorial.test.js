import test from 'node:test'
import assert from 'node:assert/strict'
import { Game } from '../src/game.js'
import { snapshot, restore } from '../src/save.js'
import { lesson } from '../src/tutorial.js'
import { hasBattleProgress } from '../src/progress.js'

const next = (game, input) => lesson(game, { pad: -1, page: 0, ...input })

test('replacing a modified battle requires confirmation even at the initial balance', () => {
  const g = new Game(0)
  assert.equal(hasBattleProgress(g), false)
  g.treasury = true
  g.gold += 100
  assert.equal(hasBattleProgress(restore(snapshot(g))), false)
  const startingGold = g.gold
  g.bonusWave = 0
  g.gold += 60
  assert.ok(g.upgrade(g.towers.find(t => t.type === 'archer')))
  assert.equal(g.gold, startingGold)
  assert.equal(hasBattleProgress(restore(snapshot(g))), true)
  g.bonusWave = -1
  assert.equal(hasBattleProgress(g), true)
  g.phase = 'won'
  assert.equal(hasBattleProgress(g), false)
})

for (const sale of [false, true]) test('guided actions alone can win map one, seasonal prices ' + sale, () => {
  const g = new Game(0, () => {}, sale)
  const { site } = next(g)
  assert.equal(next(g).step, 1)
  assert.equal(next(g, { pad: site }).target, '[data-type="archer"]')
  assert.equal(next(g, { pad: site, page: 2 }).target, '#swapPrev')
  assert.ok(g.build(site, 'archer'))
  assert.equal(next(g).target, '#launch')
  g.start()
  assert.equal(next(g).target, '#spell')
  for (let i = 0; i < 150; i++) g.update(1 / 60)
  assert.ok(next(g, { chosen: 'meteor' }).aim)
  const enemy = g.enemies[0]
  assert.ok(g.spell(...g.road.at(enemy.d + enemy.speed * .44)))
  const waitUntil = predicate => {
    for (let i = 0; i < 60 * 360 && !predicate(); i++) {
      if (g.phase === 'ready') g.countdown()
      else g.update(1 / 60)
    }
    assert.ok(predicate())
  }
  for (const step of [5, 6]) {
    waitUntil(() => next(g)?.site != null)
    const hint = next(g)
    assert.equal(hint.step, step)
    const focus = g.towers.find(t => t.id === hint.site)
    while (focus.lvl < 3) {
      waitUntil(() => g.gold >= g.upgradePrice(focus))
      assert.equal(next(g, { focus }).target, '#upgrade')
      assert.ok(g.upgrade(focus))
    }
    assert.equal(next(g, { focus }).target, '[data-mod="1"]')
    assert.ok(g.specialize(focus, 1))
  }
  assert.ok(next(g).done)
  waitUntil(() => g.phase === 'won' || g.phase === 'lost')
  assert.equal(g.phase, 'won')
  assert.equal(g.lives, 20)
  assert.equal(g.reinforcements, 0)
  assert.equal(next(g), null)
})

test('alternate build order, locked upgrades, quick start and resume do not trap the player', () => {
  const g = new Game(0)
  assert.equal(next(g, { chosen: 'frost' }).step, 2)
  g.build(4, 'frost')
  assert.equal(next(restore(snapshot(g))).target, '#launch')
  g.start()
  assert.equal(next(g, { focus: g.towers.at(-1) }), null)
  assert.equal(next(restore(snapshot(g))).target, '#spell')
  const early = new Game(0)
  early.start()
  assert.equal(next(early).step, 4)
  assert.equal(next(new Game(1)), null)
  const selling = new Game(0)
  selling.build(next(selling).site, 'archer')
  selling.sell(selling.towers.at(-1))
  assert.equal(next(selling).step, 1)
})
