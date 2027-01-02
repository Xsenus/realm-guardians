// Test the actual upload archive with a local stub, never vendored in the upload.
import { launchBrowser, serveBuild } from './browser.mjs'
import { mkdirSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { execFileSync } from 'node:child_process'
import assert from 'node:assert/strict'

const root = mkdtempSync(join(tmpdir(), 'guardians-'))
const browser = await launchBrowser(['--enable-unsafe-swiftshader'])
const sdk = `
const calls = window.calls = []
const handlers = window.handlers = {}
window.YaGames = {
  async init(){
    calls.push('init')
    return {
      serverTime:()=>Date.UTC(2027,0,2),environment:{i18n:{get lang(){calls.push('lang');return new URLSearchParams(location.search).get('lang') || 'ru'}}},
      on(event, fn){ handlers[event] = fn },
      features:{
        LoadingAPI:{ ready(){calls.push(document.getElementById('boot') ? 'too early' : 'ready')} },
        GameplayAPI:{ start(){calls.push('start')},stop(){calls.push('stop')} }
      }
    }
  }
}`
try {
  execFileSync('python3', ['-m', 'zipfile', '-e', 'release/game.zip', root])
  mkdirSync('test-results', { recursive: true })
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } })
  const errors = []
  page.on('pageerror', (e) => {
    errors.push(e.message)
    console.error(e)
  })
  page.setDefaultTimeout(45000)
  await serveBuild(page, 'http://games.test', root, errors, sdk)
  const log = () => page.evaluate(() => window.calls)
  const readSave = () => page.evaluate(() => JSON.parse(localStorage.getItem('realm-battle-v1')))
  const event = (name) => page.evaluate((key) => window.handlers[key](), name)
  const done = () => page.waitForSelector('#boot', { state: 'detached' })
  await page.goto('http://games.test/index.html')
  await done()
  assert.deepEqual(await log(), ['init', 'lang', 'ready'])
  await page.click('.home .primary')
  const skip = page.locator('#skipIntro')
  await skip.waitFor()
  assert.ok(await skip.evaluate(button => {
    const rect = button.getBoundingClientRect()
    return button.closest('#gameControls') && button.contains(
      document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2))
  }))
  await skip.click()
  await page.waitForFunction(() => window.calls.at(-1) === 'start')
  assert.deepEqual(await log(), ['init', 'lang', 'ready', 'start'])
  assert.equal(await page.title(), 'Стражи рубежа')
  assert.equal(
    await page.evaluate(() =>
      document.body.dispatchEvent(new Event('contextmenu', { bubbles: true, cancelable: true })),
    ),
    false,
  )
  await page.click('#pause')
  await event('game_api_pause')
  await event('game_api_resume')
  assert.deepEqual(await log(), ['init', 'lang', 'ready', 'start', 'stop'])
  await page.click('.pause .primary')
  await page.waitForFunction(() => window.calls.at(-1) === 'start')
  await page.click('[data-type=frost]')
  await page.mouse.click(700, 223)
  await page.waitForFunction(() => document.querySelector('#gold').textContent === '160')
  await page.click('#launch')
  await page.waitForFunction(() => document.querySelector('#progress>span').textContent.endsWith('9'))
  await page.waitForTimeout(1600)
  await event('game_api_pause')
  const saved = await readSave()
  assert.ok(saved.enemies.length > 0 && saved.towers.length === 3)
  await page.evaluate(() => window.dispatchEvent(new Event('blur')))
  await event('game_api_resume')
  assert.equal((await log()).at(-1), 'stop')
  await page.evaluate(() => window.dispatchEvent(new Event('focus')))
  assert.equal((await log()).at(-1), 'start')
  await event('game_api_pause')
  const before = await readSave()
  await page.reload()
  await done()
  assert.deepEqual(await log(), ['init', 'lang', 'ready'])
  assert.ok(await page.isVisible('.home'))
  assert.deepEqual(await readSave(), before)
  await page.goto('http://games.test/index.html?lang=en')
  await done()
  assert.deepEqual(await log(), ['init', 'lang', 'ready'])
  assert.equal(await page.title(), 'Wardens of the Frontier')
  assert.equal(await page.getAttribute('meta[name="application-name"]', 'content'), await page.title())
  assert.match(await page.getAttribute('meta[name="description"]', 'content'), /100 maps/)
  assert.match(await page.innerText('.home'), /Resume/)
  assert.deepEqual(await readSave(), before, 'switching the portal language changed the saved battle')
  await page.click('.home .primary')
  await page.waitForFunction(() => window.calls.at(-1) === 'start')
  await page.setViewportSize({ width: 390, height: 844 })
  await page.waitForTimeout(800)
  await page.screenshot({ path: 'test-results/yandex-mobile.png' })
  assert.equal(await page.evaluate(() => document.body.scrollWidth <= innerWidth), true)
  assert.equal(await page.textContent('#lives'), '20')
  // A hung init must offer a way out without accepting a late profile in
  // the middle of a local game. The retry uses a fresh page and one init.
  await page.clock.install()
  const slow = `
    window.calls = []
    window.YaGames = { init() {
      calls.push('init')
      return new Promise(resolve => {
        window.finishInit = () => resolve({getPlayer() {calls.push('profile')}})
      })
    }}
  `
  await page.route('**/sdk.js', route => route.fulfill({ contentType: 'text/javascript', body: slow }), { times: 2 })
  await page.goto('http://games.test/index.html', { waitUntil: 'commit' })
  await page.waitForFunction(() => window.finishInit)
  await page.clock.fastForward(11000)
  await page.click('#boot button:not(.primary)')
  await done()
  await page.evaluate(() => window.finishInit())
  assert.deepEqual(await log(), ['init'])
  assert.ok(await page.isDisabled('#marketBtn'))
  assert.ok(await page.isVisible('.home'))
  assert.equal((await readSave()).wave, before.wave)
  await page.reload({ waitUntil: 'commit' })
  await page.waitForFunction(() => window.finishInit)
  await page.clock.fastForward(11000)
  await Promise.all([page.waitForEvent('framenavigated'), page.click('#boot button.primary')])
  await done()
  assert.deepEqual(await log(), ['init', 'lang', 'ready'])
  assert.deepEqual(errors, [])
  console.log(
    'PASS · extracted game.zip · SDK init, language, ready, gameplay, events, saves, pause, portrait, SDK timeout and retry',
  )
} finally {
  await browser.close()
  rmSync(root, { recursive: true, force: true })
}
