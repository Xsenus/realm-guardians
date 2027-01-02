import assert from 'node:assert/strict'
import test from 'node:test'
import { Game } from '../src/game.js'
import { defeatTip } from '../src/tutorial.js'
import { castle } from '../src/landmarks.js'
import { collapseDuration } from '../src/collapse.js'

test('defeat advice uses real build limits, remaining gold, sale prices and free specializations', () => {
  const game = new Game(0)
  const archer = game.towers[0]
  const tip = () => defeatTip(game, 'goblin')
  assert.match(tip(), /Стрелок.*60 монет/)
  game.gold = 48
  assert.match(tip(), /Метеорит/)
  game.sale = true
  assert.match(tip(), /Стрелок.*48 монет/)
  assert.ok(game.upgrade(archer))
  game.gold = 72
  assert.match(tip(), /Стрелок.*72 монеты/)
  assert.ok(game.upgrade(archer))
  assert.match(tip(), /бесплатный бонус/)
  assert.ok(game.specialize(archer, 1))
  assert.match(tip(), /Метеорит/)
  game.towers.slice().forEach(t => game.sell(t))
  assert.match(tip(), /Поставьте Стрелка/)
  assert.ok(game.build(0, 'frost'))
  assert.ok(game.gold >= game.upgradePrice(game.towers[0]))
  assert.match(tip(), /Метеорит/)
})

test('tips distinguish bosses, fast enemies, spell use and immunity to slows', () => {
  const game = new Game(0)
  assert.match(defeatTip(game, 'guard'), /Охотника/)
  assert.match(defeatTip(game, 'boss'), /двойной урон/)
  const finalMap = new Game(99)
  assert.ok(finalMap.build(0, 'archer'))
  assert.match(defeatTip(finalMap, 'boss'), /одним прорывом/)
  game.start()
  game.gold = 0
  assert.ok(game.spell(0, 0))
  assert.match(defeatTip(game, 'goblin'), /Пушку/)
  assert.match(defeatTip(game, 'runner'), /Лёд/)
  game.event = { code: 'm', start: 0, end: 60 }
  assert.doesNotMatch(defeatTip(game, 'mage'), /Лёд/)
  game.event = null
  game.traits.add('chill')
  assert.doesNotMatch(defeatTip(game, 'runner'), /Лёд/)
})

test('castle sections reassemble exactly at time zero and land independently of frame rate', () => {
  const model = castle()
  const intact = model.children.find(obj => obj.castShadow)
  const position = intact.geometry.attributes.position
  const fall = model.userData.shatter()
  fall(0)
  const parts = model.children.filter(obj => obj.visible && !obj.isInstancedMesh)
  assert.ok(parts.length > 10)
  let first = 0
  for (const piece of parts) {
    const p = piece.geometry.attributes.position
    for (let i = 0; i < p.count; i++) {
      assert.ok(Math.abs(piece.position.x + p.getX(i) - position.getX(first + i)) < 1e-5)
      assert.ok(Math.abs(piece.position.y + p.getY(i) - position.getY(first + i)) < 1e-5)
      assert.ok(Math.abs(piece.position.z + p.getZ(i) - position.getZ(first + i)) < 1e-5)
    }
    first += p.count
  }
  assert.equal(first, position.count)
  const pose = t => {
    fall(t)
    model.updateMatrixWorld(true)
    const blocks = model.children.find(obj => obj.isInstancedMesh)
    const values = [...blocks.instanceMatrix.array, ...parts.flatMap(piece => piece.matrix.elements)]
    assert.ok(values.every(Number.isFinite))
    return values
  }
  const end = pose(collapseDuration)
  assert.notDeepEqual(pose(.35), end)
  assert.notDeepEqual(pose(.8), end)
  assert.deepEqual(pose(collapseDuration), end)
  assert.ok(parts.every(piece => piece.position.y < 1))
  assert.ok(castle().children.some(obj => obj.visible && obj.castShadow))
})
