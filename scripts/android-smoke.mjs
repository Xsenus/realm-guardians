import assert from 'node:assert/strict'
import { launchBrowser, serveBuild } from './browser.mjs'

const origin = 'http://127.0.0.1:38473'
const browser = await launchBrowser(['--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
try {
  const page = await browser.newPage({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true })
  page.setDefaultTimeout(15000)
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => {
    if (message.type() === 'error') errors.push(message.text())
  })
  await page.addInitScript(() => {
    Date.now = () => Date.UTC(2027, 0, 3)
    // Model a cold native launch. The initial state request fails but live
    // lifecycle events and Back must still work with a clean local profile.
    window.androidBridge = {}
    window.appListeners = {}
    window.Capacitor = {
      PluginHeaders: [{name:'App',methods:[{name:'addListener',rtype:'callback'},{name:'getState',rtype:'promise'}]}],
      nativeCallback(plugin, method, options, listener) {
        if (plugin !== 'App' || method !== 'addListener') throw Error('Unexpected native listener')
        window.appListeners[options.eventName] = listener
        return options.eventName
      },
      async nativePromise(plugin, method) {
        if (plugin === 'App' && method === 'getState') throw Error('WebView starting')
        throw Error('Unexpected native request')
      },
    }
  })
  await serveBuild(page, origin, 'build/android', errors)
  await page.goto(origin + '/index.html', { waitUntil: 'domcontentloaded' })
  try {
    await page.waitForSelector('#boot', { state: 'detached', timeout: 45000 })
  } catch (error) {
    console.error(await page.locator('#boot').innerText({ timeout: 2000 }).catch(() => ''), errors)
    throw error
  }
  const first = await page.evaluate(() => JSON.parse(localStorage.getItem('realm-battle-v1')))
  assert.equal(first.index, 0)
  assert.equal(first.wave, 0)
  assert.equal(first.phase, 'ready')
  await page.getByRole('button', { name: /^Играть/ }).tap()
  assert.equal(await page.locator('#shopBtn').isVisible(), false)
  const badge = page.locator('#profileName')
  await badge.waitFor()
  assert.equal(await badge.textContent(), 'Гость · Сохранено')
  for (const [width, height] of [[568, 320], [640, 360], [732, 363], [844, 390]]) {
    await page.setViewportSize({ width, height })
    const fits = await badge.evaluate(el => el.clientWidth > 0 && el.scrollWidth <= el.clientWidth)
    assert(fits, 'Clipped Android save label at ' + width)
  }
  await page.locator('#launch').tap()
  await page.waitForFunction(() => {
    const battle = JSON.parse(localStorage.getItem('realm-battle-v1'))
    return battle?.phase === 'wave' && battle.wave === 1
  })
  await page.reload({ waitUntil: 'domcontentloaded' })
  await page.waitForSelector('#boot', { state: 'detached', timeout: 45000 })
  await page.getByRole('button', { name: /^Продолжить бой/ }).tap()
  const save = await page.evaluate(() => JSON.parse(localStorage.getItem('realm-battle-v1')))
  assert.equal(save.wave, 1)
  assert.equal(save.phase, 'wave')
  await page.evaluate(() => window.appListeners.backButton({ canGoBack: false }))
  await page.getByRole('button', { name: 'Главное меню', exact: true }).tap()
  await page.getByRole('button', { name: /^Продолжить бой/ }).waitFor()
  assert.deepEqual(errors, [])
  console.log('PASS: Android web assets, no remote requests, touch, save and reload')
} finally {
  await browser.close()
}
