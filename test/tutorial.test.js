import test from 'node:test'
import assert from 'node:assert/strict'
import { Game } from '../src/game.js'
import { snapshot, restore } from '../src/save.js'
import { lesson, newPractice, practiceLesson, soloFeedback, soloObjective } from '../src/tutorial.js'
import { hasBattleProgress, starCount } from '../src/progress.js'

const next = (game, input) => lesson(game, { pad: -1, page: 0, ...input })

for (const bonus of [1, 2]) test('one-wave practice waits for each action and beats the boss with bonus ' + bonus, () => {
  const game = newPractice()
  const hint = (input = {}) => practiceLesson(game, input)
  const advance = () => {
    for (let i = 0; i < 1800 && hint()?.running; i++) game.update(1 / 60)
    assert.ok(!hint()?.running)
  }
  assert.equal(new Game(0).level.waves, 6)
  assert.equal(game.level.waves, 1)
  const { site } = hint()
  assert.equal(hint({ pad: 0 }).step, 1)
  assert.equal(hint({ pad: site }).step, 2)
  assert.ok(game.build(site, 'archer'))
  assert.equal(hint().target, '#launch')
  game.start()
  assert.ok(game.queue.includes('boss'))
  advance()
  assert.equal(game.enemies.length, 3)
  assert.equal(hint().target, '#spell')
  assert.ok(game.spell(...hint({ chosen: 'meteor' }).aim))
  advance()
  assert.equal(game.kills, 3)
  assert.equal(hint().site, site)
  const focus = game.towers.find(t => t.id === site)
  for (let i = 0; i < 2; i++) {
    assert.equal(hint({ focus }).target, '#upgrade')
    assert.ok(game.upgrade(focus))
  }
  assert.equal(hint().step, 6)
  assert.equal(hint({ focus }).step, 6)
  assert.ok(game.specialize(focus, bonus))
  advance()
  assert.equal(game.phase, 'won')
  assert.equal(game.lives, 20)
  assert.equal(hint(), null)
})

test('solo practice rewards different defences and explains what got through', () => {
  const original = snapshot(new Game(0))
  const play = (build, lives, stars, feedback) => {
    let bossEscaped = false
    const game = newPractice((key, enemy) => {
      if (key === 'leak' && enemy.type === 'boss') bossEscaped = true
    }, true)
    assert.equal(game.gold, 220)
    assert.equal(game.towers.length, 0)
    assert.equal(game.level.built.length, 0)
    assert.ok(soloObjective(game, {}).text)
    assert.equal(soloObjective(game, { chosen: 'archer' }), null)
    build(game)
    game.start()
    assert.equal(soloObjective(game, {}), null)
    for (let i = 0; i < 60 * 60 && game.phase === 'wave'; i++) game.update(1 / 60)
    assert.equal(game.phase, 'won')
    assert.equal(game.lives, lives)
    assert.equal(starCount(game.lives), stars)
    assert.match(soloFeedback(game, bossEscaped), feedback)
  }
  play(() => {}, 6, 1, /поворота/)
  play(g => {
    assert.ok(g.build(2, 'cannon'))
    assert.ok(g.build(3, 'cannon'))
  }, 14, 2, /Вожак прорвался/)
  play(g => {
    assert.ok(g.build(3, 'archer'))
    assert.ok(g.upgrade(g.towers[0]))
    assert.ok(g.upgrade(g.towers[0]))
    assert.ok(g.specialize(g.towers[0], 2))
  }, 20, 3, /всю волну/)
  play(g => {
    assert.ok(g.build(2, 'cannon'))
    assert.ok(g.upgrade(g.towers[0]))
  }, 20, 3, /всю волну/)
  assert.deepEqual(snapshot(new Game(0)), original)
})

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
