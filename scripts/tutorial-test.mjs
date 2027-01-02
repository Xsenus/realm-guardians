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
  const ringCenter = async () => {
    await page.locator('#guideRing').waitFor()
    const { x, y, width, height } = await page.locator('#guideRing').boundingBox()
    return [x + width / 2, y + height / 2]
  }
  const aim = async () => page.touchscreen.tap(...await ringCenter())
  const capture = name => page.screenshot({ path: 'test-results/lesson-' + name + '.png' })
  const open = async (completed = 0, play = true) => {
    await page.goto('https://tutorial.test/index.html?vk_user_id=20&vk_app_id=3&sign=fixture&vk_platform=mobile_android')
    await acceptVK(page)
    await ready(page)
    assert.match(await page.textContent('.home .kicker'), new RegExp('Карты ' + completed + ' / 100'))
    if (play) await tap('.home .primary')
  }
  await open()
  assert.ok(await page.isHidden('#hint'))
  await tap('#skipIntro')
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
  await tap('#skipIntro')
  await step(1)
  await page.setViewportSize({ width: 568, height: 320 })
  await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => r()))))
  await step(1)
  await aim()
  await step(2)
  await tap('.guided[data-type=archer]')
  await step(3)
  assert.equal(await page.textContent('#gold'), '180')
  await tap('#pause')
  await page.getByRole('button', { name: 'Как играть' }).tap()
  await tap('#toggleHints')
  assert.equal(await page.getAttribute('#toggleHints', 'aria-pressed'), 'false')
  assert.equal(await page.isVisible('#hint'), false)
  await tap('#toggleHints')
  assert.equal(await page.getAttribute('#toggleHints', 'aria-pressed'), 'true')
  await tap('.help .x')
  await tap('.pause .primary')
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
  await tap('#skipIntro')
  await step(1)
  console.log('PASS VK touch tutorial, skip, reload, replay, safe cancellation, rotation, meteor and specializations')

  // An unrelated active campaign battle must survive a whole practice session.
  const battle = new Game(1)
  battle.start()
  for (let i = 0; i < 80; i++) battle.update(1 / 60)
  api.session.epoch = 'practice'
  api.session.profile = { time: 3, stars: [3], records: {}, battle: snapshot(battle) }
  await open(1, false)
  const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem(
    Object.keys(localStorage).find(k => k.startsWith('guardians-profile-') && k.endsWith('-practice')),
  )))
  const before = await saved()
  assert.equal(before.battle.index, 1)
  await capture('home')
  await tap('.home .training')
  await step(1)
  await capture('practice')
  const site = await ringCenter()
  await tap('#launch')
  await page.keyboard.press('Space')
  await step(1)
  await aim()
  await step(2)
  await tap('[data-type=cannon]')
  await step(2)
  await tap('.guided[data-type=archer]')
  await step(3)
  await tap('#launch')
  await tap('#spell.guided')
  await step(4)
  await capture('aim')
  await page.touchscreen.tap(200, 400)
  assert.match(await page.textContent('#toast'), /заряд сохранён/)
  assert.equal(await page.textContent('#cool'), '')
  await aim()
  await step(5)
  const tower = await ringCenter()
  await aim()
  await tap('#upgrade.guided')
  await tap('#upgrade.guided')
  await capture('bonus')
  await tap('#inspect [data-mod="2"]')
  await step(6)
  await tap('#speed')
  await tap('#speed')
  await page.locator('.won').waitFor()
  assert.match(await page.textContent('.won'), /Обучение пройдено/)
  assert.equal(await page.locator('.won .earned').count(), 3)
  assert.deepEqual(await saved(), before)
  await page.waitForTimeout(1500)
  await capture('complete')
  await tap('.won .primary')
  await page.waitForSelector('#hud[data-practice="solo"]')
  assert.equal(await page.locator('#shop .card:visible').count(), 4)
  assert.equal(await page.isVisible('#swap'), false)
  assert.equal(await page.textContent('#gold'), '220')
  assert.equal(await page.isVisible('#guideRing'), false)
  assert.equal(await page.locator('.guided').count(), 0)
  assert.equal(await page.textContent('#hint b'), 'Цель')
  await capture('solo')
  // Both the central bend and the riverside pad must remain visible in landscape.
  await page.setViewportSize({ width: 568, height: 320 })
  await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => r()))))
  const goal = await page.locator('#hint').boundingBox()
  for (const [x, y] of [[186, 121], [439, 195]]) {
    assert.ok(x < goal.x - 18 || x > goal.x + goal.width + 18 ||
      y < goal.y - 18 || y > goal.y + goal.height + 18)
    await page.touchscreen.tap(x, y)
    assert.match(await page.textContent('#hint'), /Выберите башню/)
    await tap('#hint .x')
  }
  await page.setViewportSize({ width: 390, height: 844 })
  await tap('[data-type=cannon]')
  await tap('#hint .x')
  await page.keyboard.press('5')
  assert.match(await page.textContent('#toast'), /четыре стартовые башни/)
  await tap('#shop [data-type=archer]')
  await page.touchscreen.tap(...site)
  assert.equal(await page.textContent('#gold'), '150')
  await page.touchscreen.tap(...tower)
  await tap('#upgrade')
  await tap('#upgrade')
  await tap('#inspect [data-mod="2"]')
  await tap('#inspect .x')
  await tap('#speed')
  await tap('#speed')
  await tap('#launch')
  assert.equal(await page.isVisible('#hint'), false)
  await page.locator('.won').waitFor()
  assert.match(await page.textContent('.won'), /Без потерь!/)
  assert.equal(await page.locator('.won .earned').count(), 3)
  assert.deepEqual(await saved(), before)
  await page.waitForTimeout(1500)
  await capture('flawless')
  await page.getByRole('button', { name: 'Повторить обучение' }).tap()
  await step(1)
  await tap('#hint button')
  await page.locator('.home').waitFor()
  assert.deepEqual(await saved(), before)
  await tap('.home .primary')
  assert.equal(await page.textContent('#speed'), '1×')
  await tap('#pause')
  const paused = await saved()
  await page.getByRole('button', { name: 'Как играть' }).tap()
  await tap('#solo')
  assert.equal(await page.textContent('#gold'), '220')
  await tap('#hint button')
  assert.deepEqual((await saved()).battle, paused.battle)
  await tap('.pause .training')
  await tap('#pause')
  await page.getByRole('button', { name: 'Выйти из обучения' }).tap()
  assert.equal(await page.textContent('#level small'), 'Уровень 2')
  assert.deepEqual((await saved()).battle, paused.battle)
  assert.equal(await page.evaluate(() => window.calls.includes('VKWebAppShowNativeAds')), false)
  assert.deepEqual(errors, [])
  console.log('PASS one-wave training, safe mistakes, solo practice, repeat, exit and preservation of the live campaign')
} finally { await browser.close() }
