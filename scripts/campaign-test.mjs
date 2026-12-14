import { showcase } from './showcase.mjs'
// Real Chromium, production web bundle. Only local test pages get initial
// save data. No shortcuts, QA controls or grants ship in the game.
import { launchBrowser, serveBuild } from './browser.mjs'
import assert from 'node:assert/strict'
import { mkdirSync } from 'node:fs'
import { run } from './strategy.mjs'
import plans from './plans.mjs'
import { snapshot, restore } from '../src/save.js'
const browser = await launchBrowser(['--enable-unsafe-swiftshader'])
mkdirSync('test-results', { recursive: true })
const errors = []
const manual = process.argv.includes('--screenshots')
const atEnd = (i) => {
  let last
  const result = run(i, plans[i])
  run(i, plans[i], true, null, (g, w) => {
    if (w === g.level.waves && g.frames === Math.round(result.seconds * 60) - 14) last = snapshot(g)
  })
  assert.ok(last)
  return last
}
async function open(data, width = 1280, height = 720, mobile = false) {
  const p = await browser.newPage({
    viewport: { width, height },
    deviceScaleFactor: mobile ? 2 : 1,
    hasTouch: mobile,
    isMobile: mobile,
    reducedMotion: 'reduce',
  })
  p.on('pageerror', (e) => {
    console.log('ERROR', e.message)
    errors.push(e.message)
  })
  p.on('console', (e) => {
    if (e.type() === 'error') errors.push(e.text())
  })
  p.setDefaultTimeout(45000)
  await serveBuild(p, 'https://game.test', 'dist', errors)
  await p.addInitScript(
    ({ data, manual }) => {
      Date.now = () => Date.UTC(2027, 0, 3)
      if (manual) {
        let list = [],
          time
        window.requestAnimationFrame = (f) => list.push(f)
        window.step = (ms = 80) => {
          time = (time ?? performance.now()) + ms
          for (const fn of list.splice(0)) fn(time)
        }
      }
      if (sessionStorage.seeded) return
      sessionStorage.seeded = 1
      if (data) {
        localStorage.setItem('realm-battle-v1', JSON.stringify(data))
        localStorage.setItem('realm-stars', JSON.stringify(Array(data.index).fill(3)))
      }
    },
    { data, manual },
  )
  await p.goto('https://game.test/index.html')
  await p.waitForSelector('#boot', { state: 'detached' })
  return p
}
const click = (p, selector) => p.locator(selector).click()
const stored = (p, key) => p.evaluate((name) => JSON.parse(localStorage.getItem(name)), key)
const cap = async (p, name) => {
  await p.waitForTimeout(350)
  await p.screenshot({ path: 'test-results/' + name + '.jpg', quality: 93 })
}
async function checkProgress() {
  let p = await open(null)
  await click(p, '#level')
  assert.equal(await p.locator('[data-lvl]:enabled').count(), 1)
  await click(p, '#chapter')
  await click(p, '[data-chapter="9"]')
  assert.equal(await p.locator('[data-lvl]:enabled').count(), 0)
  await click(p, '.campaign .x')
  await click(p, '[data-type=archer]')
  await p.mouse.click(700, 223)
  await p.waitForFunction(() => document.querySelector('#gold').textContent === '180')
  await p.mouse.click(700, 223)
  await click(p, '#upgrade')
  await click(p, '#upgrade')
  await click(p, '[data-mod="1"]')
  const save = await stored(p, 'realm-battle-v1')
  assert.equal(save.towers.at(-1).mod, 1)
  await p.reload()
  await p.waitForSelector('#boot', { state: 'detached' })
  assert.equal((await stored(p, 'realm-battle-v1')).towers.at(-1).mod, 1)
  await p.setViewportSize({ width: 375, height: 667 })
  await click(p, '#swap')
  assert.equal(await p.locator('.card:visible').count(), 4)
  assert.ok(await p.isVisible('[data-type=solar]'))
  await p.close()
  p = await open(atEnd(0))
  await click(p, '.pause .primary')
  await p.waitForSelector('.dialog.won')
  assert.equal((await stored(p, 'realm-stars'))[0], 3)
  assert.match(await p.textContent('.won .reward'),/Яд I/)
  assert.match(await p.textContent('.won .reward'),/Лёд II/)
  assert.equal(await p.locator('.card.locked').count(),15)
  await click(p, '.won [data-action="2"]')
  assert.equal(await p.locator('[data-lvl]:enabled').count(), 2)
  await click(p, '#statsTab')
  await cap(p, 'records')
  await click(p, '.campaign .x')
  assert.equal((await stored(p, 'realm-records'))[0].wins, 1)
  await click(p, '.won .primary')
  await p.waitForFunction(() => document.querySelector('#level small').textContent === 'Уровень 2')
  await p.reload()
  await p.waitForSelector('#boot', { state: 'detached' })
  assert.equal(await p.textContent('#level small'), 'Уровень 2')
  assert.equal((await stored(p, 'realm-records'))[0].wins, 1)
  // An unreadable statistics key should not erase valid stars or lock level 2.
  await p.evaluate(() => localStorage.setItem('realm-records', '{'))
  await p.reload()
  await p.waitForSelector('#boot', { state: 'detached' })
  assert.equal(await p.textContent('#level small'), 'Уровень 2')
  await click(p, '#level')
  assert.equal(await p.locator('[data-lvl]:enabled').count(), 2)
  await p.close()
  p = await open(atEnd(99), 390, 844, true)
  await click(p, '.pause .primary')
  await p.waitForSelector('.dialog.won')
  assert.ok((await p.textContent('.won')).includes('Вся кампания пройдена'))
  assert.ok(!(await p.textContent('.won')).includes('Следующий уровень'))
  assert.equal((await stored(p, 'realm-stars')).filter((x) => x === 3).length, 100)
  await cap(p, 'final-victory')
  await p.reload()
  await p.waitForSelector('#boot', { state: 'detached' })
  await click(p, '#level')
  assert.equal((await p.textContent('.campaign .kicker')).replaceAll(' ', ''), 'Карты100/100·Звёзды300/300')
  assert.equal((await stored(p, 'realm-records'))[99].clean, 1)
  await p.close()
  console.log('PASS · lock, specialization, replay, stats, unlock, next level, final battle and reload')
}
async function pictures() {
  mkdirSync('promo/screenshots', { recursive: true })
  for (const mobile of [false, true]) {
    for (const [id, index, wave, seconds] of [
      [1, 0, 4, 11],
      [2, 20, 8, 14],
      [3, 99, 15, 19],
    ]) {
      let data
      run(index, plans[index], true, (g, w) => {
        if (w === wave) data = snapshot(g)
      })
      const g = restore(data)
      showcase(g)
      g.start()
      for (let i = 0; i < seconds * 60; i++) g.update(1 / 60)
      assert.equal(g.phase, 'wave')
      const p = await open(snapshot(g), mobile ? 540 : 1920, mobile ? 960 : 1080, mobile)
      await p.evaluate(async (secondPage) => {
        await document.fonts.ready
        document.querySelector('.pause .primary').click()
        if (secondPage) document.querySelector('#swap').click()
        if (
          secondPage &&
          innerHeight > innerWidth &&
          document.querySelector('#level small').textContent === 'Уровень 21'
        )
          document.querySelector('#swap').click()
        for (let i = 0; i < 6; i++) window.step(62)
      }, index > 0)
      const name = (mobile ? 'mobile' : 'desktop') + '-' + id
      await p.screenshot({ path: 'promo/screenshots/' + name + '.jpg', quality: 96 })
      console.log(name)
      await p.close()
    }
  }
}
try {
  if (manual) await pictures()
  else await checkProgress()
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
