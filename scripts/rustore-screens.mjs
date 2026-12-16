import assert from 'node:assert/strict'
import { mkdirSync } from 'node:fs'
import { launchBrowser, serveBuild } from './browser.mjs'

const folder = 'promo/rustore/screenshots'
mkdirSync(folder, { recursive: true })
const origin = 'http://127.0.0.1:38474'
const browser = await launchBrowser(['--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, hasTouch: true, isMobile: true })
  page.setDefaultTimeout(60000)
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  await page.addInitScript(() => { Date.now = () => Date.UTC(2027, 0, 3) })
  await serveBuild(page, origin, 'build/android', errors)
  await page.goto(origin + '/index.html', { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('#boot', { state: 'detached' })
  await page.getByRole('button', { name: /^Играть/ }).waitFor()
  await page.screenshot({ path: folder + '/01-menu.jpg', quality: 92 })
  await page.getByRole('button', { name: 'Кампания', exact: true }).tap()
  await page.locator('[data-lvl="0"]').waitFor()
  await page.screenshot({ path: folder + '/03-campaign.jpg', quality: 92 })
  await page.keyboard.press('Escape')
  await page.getByRole('button', { name: /^Играть/ }).tap()
  await page.locator('#launch').tap()
  await page.waitForFunction(() => JSON.parse(localStorage.getItem('realm-battle-v1'))?.spawned >= 3)
  await page.screenshot({ path: folder + '/02-battle.jpg', quality: 92 })
  assert.deepEqual(errors, [])
  console.log('Three 16:9 screenshots from Android web assets, not native-device footage.')
} finally {
  await browser.close()
}
