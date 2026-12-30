import assert from 'node:assert/strict'
import { mkdirSync } from 'node:fs'
import { launchBrowser, serveBuild } from './browser.mjs'

const preview = process.argv.includes('--store-preview')
const sizes = preview ? [['phone', 1600, 900], ['tablet', 1920, 1200]] : [['offline', 1280, 720]]
const origin = 'http://127.0.0.1:38474'
const browser = await launchBrowser()
async function capture([device, width, height]) {
  const folder = preview ? 'test-results/rustore-preview/' + device : 'promo/rustore/screenshots'
  mkdirSync(folder, { recursive: true })
  const page = await browser.newPage({ viewport: { width, height }, hasTouch: true, isMobile: true })
  page.setDefaultTimeout(60000)
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  await page.addInitScript(() => { Date.now = () => Date.UTC(2027, 0, 3) })
  if (preview) await page.addInitScript(() => {
    window.Capacitor = {
      PluginHeaders: [{name:'RuStoreGame', methods:[{name:'channel',rtype:'promise'}]}],
      nativePromise: async (plugin, method) => {
        if (plugin === 'RuStoreGame' && method === 'channel') return {channel:'store'}
        throw Error('Unexpected native call')
      },
    }
  })
  await serveBuild(page, origin, 'build/android', errors)
  await page.goto(origin + '/index.html', { waitUntil: 'domcontentloaded' })
  await page.waitForSelector('#boot', { state: 'detached' })
  await page.getByRole('button', { name: /^Играть/ }).waitFor()
  assert.equal(await page.locator('.home').getByRole('button', {name:'Магазин',exact:true}).isVisible(), preview)
  await page.screenshot({ path: folder + '/01-menu.jpg', quality: 92 })
  await page.getByRole('button', { name: 'Кампания', exact: true }).tap()
  await page.locator('[data-lvl="0"]').waitFor()
  await page.screenshot({ path: folder + '/03-campaign.jpg', quality: 92 })
  await page.keyboard.press('Escape')
  await page.getByRole('button', { name: /^Играть/ }).tap()
  if (preview) {
    await page.locator('#hint[data-coach]').waitFor()
    await page.screenshot({path:folder + '/04-training.jpg',quality:92})
  }
  await page.locator('#launch').tap()
  await page.waitForFunction(() => JSON.parse(localStorage.getItem('realm-battle-v1'))?.spawned >= 3)
  await page.screenshot({ path: folder + '/02-battle.jpg', quality: 92 })
  assert.deepEqual(errors, [])
  await page.close()
  console.log(device, 'Android web preview only', width, height)
}
try {
  for (const size of sizes) await capture(size)
} finally {
  await browser.close()
}
