// Exercise the exact ads-only archive, including the case of a Russian browser on the English portal.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { launchBrowser, serveBuild } from './browser.mjs'

const root = mkdtempSync(join(tmpdir(), 'guardians-locale-'))
const sdk = '(' + function mockPortal() {
  const calls = window.calls = []
  window.YaGames = {
    async init() {
      calls.push('init')
      return {
        serverTime: () => Date.UTC(2027, 0, 2),
        environment: { i18n: { lang: new URLSearchParams(location.search).get('lang') } },
        adv: { showRewardedVideo() {} },
        features: { LoadingAPI: { ready: () => calls.push('ready') } },
      }
    },
  }
}.toString() + ')()'
const browser = await launchBrowser(['--enable-unsafe-swiftshader'])
try {
  execFileSync('python3', ['-m', 'zipfile', '-e', 'release/game-ads-only.zip', root])
  mkdirSync('test-results', {recursive: true})
  const page = await browser.newPage({viewport: {width: 1280, height: 720}, locale: 'ru-RU'})
  const errors = []
  page.setDefaultTimeout(30000)
  page.on('pageerror', e => errors.push(e.message))
  await serveBuild(page, 'http://games.test', root, errors, sdk)
  async function start(code, lang) {
    await page.goto('http://games.test/index.html?lang=' + code)
    await page.waitForSelector('#boot', {state: 'detached'})
    assert.deepEqual(await page.evaluate(() => window.calls), ['init', 'ready'])
    assert.equal(await page.getAttribute('html', 'lang'), lang)
    assert.equal(await page.title(), lang === 'ru' ? 'Стражи рубежа' : 'Wardens of the Frontier')
    assert.equal(await page.textContent('#level span'), lang === 'ru' ? 'Изумрудный лес' : 'Emerald Forest')
  }
  async function check(label) {
    const [leftovers, fits] = await page.evaluate(() => {
      const attributes = ['aria-label', 'title', 'placeholder', 'alt']
      const values = [...document.querySelectorAll('[aria-label],[title],[placeholder],[alt]')]
        .flatMap(el => attributes.map(a => el.getAttribute(a)))
      const lines = [...document.body.innerText.split('\n'), ...values]
      const sheet = document.querySelector('.sheet')
      return [lines.filter(t => /[А-Яа-яЁё]|undefined|NaN/.test(t)),
        document.body.scrollWidth <= innerWidth + 1 && (!sheet || sheet.scrollWidth <= sheet.clientWidth + 1)]
    })
    assert.deepEqual(leftovers, [], label + ' untranslated or invalid values ' + leftovers.join(' / '))
    assert.ok(fits, label + ' horizontal overflow')
  }
  const open = async selector => {
    await page.click(selector)
    await check(selector)
  }
  await start('ru', 'ru')
  await start('fr', 'en')
  await start('en', 'en')
  await check('Main menu')
  await page.click('.home .primary')
  await check('HUD')
  await open('#level')
  for (let i = 0; i < 10; i++) {
    await open('#chapter')
    await open('[data-chapter="' + i + '"]')
    assert.equal(await page.locator('[data-lvl]').count(), 10)
  }
  await open('#statsTab')
  await page.click('.campaign .x')
  await open('#scout')
  await page.click('.scout .x')
  await open('#playerBtn')
  await page.click('.cabinet .x')
  if (await page.isVisible('#holiday')) {
    await open('#holiday')
    await page.click('.promo .x')
  }
  if (await page.isEnabled('#marketBtn')) {
    await open('#marketBtn')
    await page.click('.market .x')
  }
  await open('#pause')
  await page.getByText('Towers', {exact:true}).and(page.locator('.pause button')).click()
  await check('atlas')
  assert.equal(await page.locator('[data-preview]').count(), 20)
  await open('[data-preview=archer]')
  const names = new Set()
  for (let i = 0; i < 20; i++) {
    names.add(await page.innerText('.preview h2'))
    const values = await page.evaluate(() => [...document.querySelectorAll('[data-stage]')].map(b => {
      b.click()
      return document.querySelector('.stageInfo').innerText
    }))
    assert.equal(values.length, 5)
    for (const value of values) {
      assert.match(value, /Damage/)
      assert.doesNotMatch(value, /[А-Яа-яЁё]|undefined|NaN/)
    }
    await check('tower ' + i)
    await page.locator('.browse button:last-child').evaluate(b => b.click())
  }
  assert.equal(names.size, 20)
  await page.click('.preview .x')
  await page.click('.atlas .x')
  for (const [width, height] of [[390,844], [844,390], [320,568]]) {
    await page.setViewportSize({width, height})
    for (const [name, panel] of [['Audio settings', 'mixer'], ['How to play', 'help'], ['Towers', 'atlas']]) {
      await page.locator('.pause button').filter({hasText:name}).click()
      await check(name + ' ' + width)
      if (width === 390 && panel === 'help') await page.screenshot({path: 'test-results/yandex-en-help.png'})
      await page.click('.' + panel + ' .x')
    }
  }
  await page.click('.pause .primary')
  await open('#launch')
  await page.waitForSelector('#progress')
  await check('battle')
  await page.screenshot({path: 'test-results/yandex-en-mobile.png'})
  assert.deepEqual(errors, [])
  console.log('PASS · game-ads-only.zip · en/ru/fallback · all 100 maps and 100 tower stages · portrait and landscape')
} finally {
  await browser.close()
  rmSync(root, {recursive:true, force:true})
}
