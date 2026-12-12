import { mkdirSync, readFileSync } from 'node:fs'
import { launchBrowser, serveBuild } from './browser.mjs'
import assert from 'node:assert/strict'
mkdirSync('test-results', { recursive: true })
const b = await launchBrowser(['--enable-unsafe-swiftshader'])
const p = await b.newPage({ viewport: { width: 1280, height: 720 } })
const errors = []
p.on('pageerror', (e) => {
  console.log(e)
  errors.push(e.message)
})
p.on('console', (m) => {
  if (m.type() === 'error') errors.push(m.text())
})
const fixed = () => {
  Date.now = () => Date.UTC(2027, 0, 3)
}
if (process.argv.includes('--offline') || (process.env.OFFLINE && !process.argv.includes('--dist'))) {
  await p.evaluate(fixed)
  await p.context().setOffline(true)
  await p.setContent(readFileSync('release/TowerDefense.html', 'utf-8'))
} else {
  await p.addInitScript(fixed)
  if (process.argv.includes('--dist')) {
    await serveBuild(p, 'https://smoke.test', 'dist', errors)
    await p.goto('https://smoke.test/index.html')
  } else {
    await p.goto(process.env.URL || 'http://127.0.0.1:3000/')
  }
}
const click = (s) => p.locator(s).click({ timeout: 20000 })
const cap = async (name) => {
  await p.waitForTimeout(500)
  await p.screenshot({ path: 'test-results/' + name + '.png' })
  console.log(name, await p.locator('#resources').innerText())
}
await p.waitForSelector('#launch')
await p.waitForSelector('#boot', { state: 'detached' })
assert.equal(await p.locator('.card:visible').count(), 6)
await cap('start')
await click('[data-type=frost]')
await p.mouse.move(700, 223)
await cap('choice')
await p.mouse.click(700, 223)
await p.waitForFunction(() => document.querySelector('#gold').textContent === '160')
await p.mouse.click(480, 410)
await click('[data-type=storm]')
await p.waitForFunction(() => document.querySelector('#gold').textContent === '20')
await p.mouse.click(419, 271)
await cap('select')
await p.keyboard.press('Escape')
await click('#launch')
await p.mouse.move(0, 310)
await p.waitForTimeout(4450)
await cap('battle')
await click('#spell')
await p.mouse.click(310, 368)
await cap('impact')
await click('#speed')
await click('#speed')
await p.waitForTimeout(1500)
await click('#pause')
assert.equal(await p.isVisible('.pause .primary'), true)
await cap('pause')
await p.keyboard.press('Escape')
await p.waitForSelector('#launch', { timeout: 20000 })
assert.equal(await p.textContent('#wave span'), '2')
await cap('end')
await click('#level')
await cap('levels')
assert.ok(await p.locator('[data-lvl="9"]').isDisabled())
await click('#statsTab')
await cap('statistics')
await click('#chapter')
await click('[data-chapter="9"]')
await click('#mapTab')
assert.ok(await p.locator('[data-lvl="99"]').isDisabled())
await cap('chapter-10')
assert.deepEqual(errors, [])
console.log('PASS · smoke test, wave, controls, pause and campaign locks')
await b.close()
