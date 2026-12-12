import test from 'node:test'
import assert from 'node:assert/strict'
import { Game, types, stats, mods } from '../src/game.js'
import { snapshot, restore } from '../src/save.js'
import { from, until, holiday, inSeason, seasonalProduct, seasonalCatalog, listPrice } from '../src/holiday.js'
import { productIds } from '../src/products.js'
import { readFileSync } from 'node:fs'

test('Moscow boundary is inclusive through December 31, without annual recurrence', () => {
  assert.equal(inSeason(from - 1), false)
  assert.equal(inSeason(from), true)
  assert.equal(inSeason(Date.parse('2026-12-31T23:59:59.999+03:00')), true)
  assert.equal(inSeason(Date.parse('2027-01-01T00:00:00+03:00')), false)
  assert.equal(inSeason(until + 362 * 86400000), false)
  assert.equal(holiday({ serverTime: () => until }), false)
  assert.equal(holiday({ serverTime: () => until - 1 }), true)
})

test('catalog import prices are integral and the 20% label requires an exact SDK match', () => {
  const read = (file) =>
    Object.fromEntries(
      readFileSync('promo/products/' + file + '.csv', 'utf8')
        .trim()
        .split(/\r?\n/)
        .slice(1)
        .map((line) => {
          const [id, value] = line.split(',')
          return [id, Number(value)]
        }),
    )
  const regular = read('catalog'),
    season = read('catalog-new-year')
  assert.deepEqual(regular, listPrice)
  assert.deepEqual(Object.keys(regular), productIds)
  for (const id of productIds) {
    assert.equal(season[id] * 5, regular[id] * 4)
    assert.ok(Number.isSafeInteger(season[id]))
    const p = { id, priceValue: String(season[id]), priceCurrencyCode: 'YAN' }
    assert.ok(seasonalProduct(p))
    assert.ok(!seasonalProduct({ ...p, priceValue: String(regular[id]) }))
    assert.ok(!seasonalProduct({ ...p, priceCurrencyCode: 'TST' }))
  }
})
test('12 towers, 24 specializations, all price combinations survive expiry and reload', () => {
  assert.equal(types.length, 12)
  for (const type of types) {
    assert.equal(mods[type].length, 2)
    for (let mask = 0; mask < 8; mask++) {
      let g = new Game(99, undefined, Boolean(mask & 1))
      const start = g.gold
      assert.ok(g.build(0, type))
      let spent = stats[type].cost * (mask & 1 ? 0.8 : 1)
      for (let i = 1; i <= 2; i++) {
        g = restore(snapshot(g))
        g.sale = !!(mask & (1 << i))
        const t = g.towers[0]
        spent += t.upgrade * (g.sale ? 0.8 : 1)
        assert.ok(g.upgrade(t))
      }
      assert.equal(g.gold, start - spent)
      g = restore(snapshot(g))
      assert.equal(g.towers[0].spent, spent)
      g.sale = false
      g.sell(g.towers[0])
      assert.equal(g.gold, start - spent + Math.floor(spent * 0.7))
    }
  }
})
test('an older save uses the full purchase cost even when reopened in December', () => {
  const g = new Game(0)
  g.build(0, 'frost')
  const state = snapshot(g)
  for (const t of state.towers) delete t.discounts
  delete state.sale
  const loaded = restore(state)
  loaded.sale = true
  assert.equal(loaded.towers.at(-1).spent, 90)
  assert.equal(loaded.price('frost'), 72)
  state.towers[0].discounts = 8
  assert.equal(restore(state), null)
})

test('only the complete catalog can display a store-wide sale', () => {
  const products = productIds.map((id) => ({
    id, priceValue: String(listPrice[id] * 0.8), priceCurrencyCode: 'YAN',
  }))
  assert.equal(seasonalCatalog(products), true)
  assert.equal(seasonalCatalog(products.slice(1)), false)
  assert.equal(seasonalCatalog(products.with(0, products[1])), false)
  assert.equal(seasonalCatalog(products.with(0, { ...products[0], priceValue: '1' })), false)
})
