import assert from 'node:assert/strict'
import { mkdirSync } from 'node:fs'
import { launchBrowser, serveBuild } from './browser.mjs'
import { mockBridge, acceptVK, ready } from './vk-fixture.mjs'
import { notice } from '../server/vk-privacy.js'
import { Game } from '../src/game.js'
import { snapshot } from '../src/save.js'

mkdirSync('test-results', { recursive: true })
const browser = await launchBrowser(['--enable-unsafe-swiftshader'])
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })
  const errors = []
  page.setDefaultTimeout(60000)
  page.on('pageerror', e => errors.push(e.message))
  await serveBuild(page, 'https://tutorial.test', 'build/vk', errors)
  await mockBridge(page)
  const state = { catalog: {}, owned: [], reserve: 0, network: 'vk', paid: false }
  const api = {
    notice: notice({ publisher: { operator: 'Студия', contact: 'help@example.org' }, vkAge: '12+' }),
    session: { epoch: 'tutorial', token: 'fixture', revision: 0, state },
    state, save: { revision: 1 },
  }
  await page.route('**/api/vk/*', route => route.fulfill({ json: api[route.request().url().split('/').pop()] }))
  const tap = s => page.locator(s).tap()
  const step = async n => {
    await page.locator('#hint[data-coach] b').filter({ hasText: n + '/6' }).waitFor()
    assert.ok(await page.locator('#hint button').evaluate(b => {
      const r = b.getBoundingClientRect()
      return r.right <= innerWidth && r.bottom <= innerHeight && b.scrollWidth <= b.clientWidth + 1 &&
        document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) === b
    }))
  }
  const aim = async () => {
    await page.locator('#guideRing').waitFor()
    const { x, y, width, height } = await page.locator('#guideRing').boundingBox()
    await page.touchscreen.tap(x + width / 2, y + height / 2)
  }
  const capture = name => page.screenshot({ path: 'test-results/lesson-' + name + '.png' })
  const open = async (completed = 0) => {
    await page.goto('https://tutorial.test/index.html?vk_user_id=20&vk_app_id=3&sign=fixture&vk_platform=mobile_android')
    await acceptVK(page)
    await ready(page)
    assert.match(await page.textContent('.home .kicker'), new RegExp('Карты ' + completed + ' / 100'))
    await tap('.home .primary')
  }
  await open()
  await step(1)
  assert.equal(await page.locator('#shop img[src]').count(), 4)
  await capture('start')
  await tap('#hint button')
  await open()
  assert.equal(await page.isVisible('#hint'), false)
  const replay = async () => {
    await tap('#pause')
    await page.getByRole('button', { name: 'Как играть' }).tap()
    await tap('#tutorial')
  }
  await replay()
  await step(1)
  await page.setViewportSize({ width: 568, height: 320 })
  await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => r()))))
  await step(1)
  await aim()
  await step(2)
  await tap('.guided[data-type=archer]')
  await step(3)
  assert.equal(await page.textContent('#gold'), '180')
  await replay()
  await tap('.confirm [data-action="1"]')
  await tap('.help .x')
  await tap('.pause .primary')
  assert.equal(await page.textContent('#gold'), '180')
  // A star from the cloud must not disable an explicitly requested replay.
  api.session.profile = { time: 1, stars: [3], records: {} }
  await open(1)
  await step(3)
  assert.equal(await page.textContent('#gold'), '180')
  await page.setViewportSize({ width: 390, height: 844 })
  await capture('launch')
  await tap('#launch.guided')
  await step(4)
  await tap('#spell.guided')
  await aim()
  await step(5)
  await aim()
  for (const n of [5, 6]) {
    await tap('#upgrade.guided')
    await tap('#upgrade.guided')
    await tap('#inspect [data-mod="1"].guided')
    if (n === 5) {
      await step(6)
      await aim()
    }
  }
  assert.equal(await page.isVisible('#hint'), false)
  assert.equal(await page.isVisible('#guideRing'), false)
  assert.equal(await page.locator('.guided').count(), 0)
  assert.equal(await page.evaluate(() => window.calls.includes('VKWebAppShowNativeAds')), false)
  // Restore an upgraded starting Archer whose cost exactly matched the bonus.
  const game = new Game(0)
  game.bonusWave = 0
  game.gold += 60
  assert.ok(game.upgrade(game.towers.find(t => t.type === 'archer')))
  api.session.epoch = 'other'
  api.session.revision = 5
  api.session.profile = { time: 2, stars: [3], records: {}, battle: snapshot(game) }
  await open(1)
  assert.equal(await page.isVisible('#hint'), false)
  assert.equal(await page.textContent('#gold'), '250')
  await replay()
  await tap('.confirm [data-action="0"]')
  await step(1)
  assert.deepEqual(errors, [])
  console.log('PASS VK touch tutorial, skip, reload, replay, safe cancellation, rotation, meteor and specializations')
} finally { await browser.close() }
