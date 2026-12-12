// Live game bundle with a controlled Yandex time source and test catalog.
import { launchBrowser, serveBuild } from './browser.mjs'
import assert from 'node:assert/strict'
import { join } from 'node:path'
import { execFileSync } from 'node:child_process'
import { tmpdir } from 'node:os'
import { mkdirSync, mkdtempSync, rmSync } from 'node:fs'
import { listPrice, until } from '../src/holiday.js'
import { types, stats } from '../src/game.js'
const fake = `
window.end=${until}
window.now=end-30000
window.paid=[]
window.catalog=${JSON.stringify(listPrice)}
window.factor=.8
window.YaGames={init:async()=>({
  environment:{i18n:{lang:'ru'},referrer:{type:'promo',intent:'new_year_2026'}},on(){},serverTime:()=>window.now,
  getPlayer:async()=>({getUniqueID:()=>'winter',getData:async()=>({}),setData:async()=>{}}),
  getPayments:async()=>({
    getPurchases:async()=>[],purchase:async({id})=>{paid.push(id);throw new Error('Cancelled')},
    getCatalog:async()=>Object.keys(catalog).map(id=>({id,priceCurrencyCode:'YAN',priceValue:String(catalog[id]*window.factor),
    getPriceCurrencyImage:()=> 'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" fill="gold"/></svg>')}))
  })
})}
`
const browser = await launchBrowser(['--enable-unsafe-swiftshader'])
const root = mkdtempSync(join(tmpdir(), 'guardians-season-'))
try {
  execFileSync('python3', ['-m', 'zipfile', '-e', 'release/game.zip', root])
  const p = await browser.newPage({ viewport: { width: 1280, height: 720 } })
  const errors = []
  mkdirSync('test-results', { recursive: true })
  p.on('pageerror', (e) => {
    errors.push(e.message)
    console.error(e)
  })
  p.setDefaultTimeout(45000)
  await serveBuild(p, 'https://winter.test', root, errors, fake)
  const click = (s) => p.locator(s).click()
  const snap = async (name) => {
    await p.waitForTimeout(260)
    await p.screenshot({ path: 'test-results/winter-' + name + '.jpg', quality: 95 })
  }
  await p.goto('https://winter.test/index.html')
  await p.waitForSelector('.promo')
  await snap('details')
  await click('.promo .primary')
  await snap('desktop')
  assert.equal(await p.locator('.card:visible').count(), 6)
  const prices = () =>
    p.locator('.card').evaluateAll((cards) => cards.map((b) => b.getAttribute('aria-label')))
  assert.deepEqual(
    await prices(),
    types.map((k) => stats[k].name + ', ' + stats[k].cost * 0.8 + ' монет'),
  )
  await click('#swap')
  await snap('new')
  assert.equal(await p.locator('.card:visible').count(), 6)
  await p.keyboard.press('Equal')
  await p.mouse.click(700, 223)
  assert.equal(await p.textContent('#gold'), '118')
  await p.mouse.click(700, 223)
  await click('#upgrade')
  assert.equal(await p.textContent('#gold'), '6')
  await p.keyboard.press('Escape')
  await click('#marketBtn')
  assert.equal(await p.locator('.discounted').count(), 6)
  assert.equal(await p.textContent('[data-buy=no_ads]'), '120 YAN')
  await snap('market')
  await p.evaluate(() => {
    window.factor = 1
  })
  await click('[data-buy=no_ads]')
  await p.waitForFunction(() => document.querySelector('.notice')?.textContent.includes('Цена изменилась'))
  assert.deepEqual(await p.evaluate(() => window.paid), [])
  assert.equal(await p.locator('.discounted').count(), 0)
  assert.equal(await p.textContent('[data-buy=no_ads]'), '150 YAN')
  await click('.market .x')
  await click('#pause')
  await p.getByText('Звук и музыка', { exact: true }).click()
  await p.locator('#music').fill('26')
  await p.locator('#effects').fill('68')
  await snap('audio')
  assert.equal(await p.evaluate(() => localStorage['realm-volume-music']), '26')
  await click('.mixer .primary')
  await click('.pause .primary')
  await p.setViewportSize({ width: 390, height: 844 })
  await click('#swap')
  await click('#swap')
  assert.equal(await p.locator('.card:visible').count(), 4)
  assert.ok(await p.isVisible('[data-type=salute]'))
  await snap('mobile')
  await p.evaluate(() => {
    window.now = window.end - 1
  })
  await p.waitForTimeout(670)
  assert.ok(await p.isVisible('#holiday'))
  await p.evaluate(() => {
    window.now = window.end
  })
  await p.waitForSelector('#holiday', { state: 'hidden' })
  assert.deepEqual(
    await prices(),
    types.map((k) => stats[k].name + ', ' + stats[k].cost + ' монет'),
  )
  await p.setViewportSize({ width: 1280, height: 720 })
  await p.mouse.click(700, 223)
  await click('#sell')
  assert.equal(await p.textContent('#gold'), String(6 + Math.floor(244 * 0.7)))
  assert.deepEqual(errors, [])
  console.log(
    'PASS · New Year event, referral, desktop/mobile, all 12 discounted prices, upgrade, mixer, SDK prices, cancellation on reprice, expiry and refund',
  )
} finally {
  rmSync(root, { recursive: true, force: true })
  await browser.close()
}
