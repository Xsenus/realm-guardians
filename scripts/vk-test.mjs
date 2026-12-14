import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { execFileSync } from 'node:child_process'
import { launchBrowser, serveBuild } from './browser.mjs'
import { mockBridge, click, ready } from './vk-fixture.mjs'

const root = mkdtempSync(join(tmpdir(), 'rg-vk-'))
const browser = await launchBrowser(['--enable-unsafe-swiftshader'])
const errors = []
try {
  execFileSync(process.platform === 'win32' ? 'python.exe' : 'python3', ['-m','zipfile','-e','release/vk-game.zip',root])
  for (const network of ['vk', 'ok']) {
    const viewport = network === 'ok' ? { width: 390, height: 844 } : { width: 1280, height: 720 }
    const page = await browser.newPage({ viewport })
    page.on('pageerror', (e) => errors.push(e.message))
    await serveBuild(page, 'https://game.test', root, errors)
    await mockBridge(page)
    const state = { catalog: { reserve_100: 1, no_ads: 15 }, owned: [], sandbox: true, reserve: 0, network, paid: false }
    await page.route('**/api/vk/*', (route) => {
      const name = route.request().url().split('/').pop()
      const responses = { session: { token: 'fixture', revision: 0, state }, state, save: { revision: 1 }, checkout: { item: 'fixture' } }
      return route.fulfill({ json: responses[name] })
    })
    await page.exposeFunction('order', () => ({ status: 'cancel' }))
    await page.goto('https://game.test/index.html?vk_user_id=20&vk_app_id=3&sign=fixture&vk_client=' + network)
    await ready(page)
    assert.equal(await page.evaluate(() => window.calls[0]), 'VKWebAppInit')
    await page.evaluate(() => window.emitVK('VKWebAppViewHide'))
    assert.equal(await page.evaluate(() => document.body.inert), true)
    await page.evaluate(() => {
      window.emitVK('VKWebAppViewRestore')
      window.emitVK('VKWebAppUpdateConfig', { insets: { top: 32 } })
    })
    assert.ok((await page.locator('#top').boundingBox()).y >= 31)
    assert.match(await page.textContent('.home .primary'), /Играть/)
    assert.ok(await page.locator('#hud').evaluate(el => el.inert))
    for (const [name, view] of [['Кампания','campaign'], ['Башни','atlas'], ['Профиль','cabinet'],
      ['Магазин','market'], ['Звук','mixer'], ['Как играть','help']]) {
      await page.locator('.home').getByRole('button', {name, exact:true}).click()
      await click(page, '.' + view + ' .x')
      await page.locator('.home .primary').waitFor()
    }
    await click(page, '.home .primary')
    assert.equal(await page.locator('#hud').evaluate(el => el.inert), false)
    const gold = async () => Number(await page.textContent('#gold'))
    const initial = await gold()
    await click(page, '#marketBtn')
    assert.equal(await page.locator('[data-buy=reserve_100]').textContent(), network === 'ok' ? '1 ОК' : '1 голос')
    assert.ok(await page.evaluate(() => document.querySelector('.market').scrollWidth <= document.querySelector('.market').clientWidth + 1))
    await page.screenshot({path:'test-results/' + network + '-market.png'})
    await click(page, '[data-buy=reserve_100]')
    await page.waitForFunction(() => document.querySelector('.notice').textContent.includes('не подтверждена'))
    assert.equal(await page.textContent('#reserve'), '0')
    await page.evaluate(() => { window.skip = true })
    await click(page, '#reward')
    assert.equal(await gold(), initial)
    await page.evaluate(() => { window.skip = false })
    await click(page, '#reward')
    assert.equal(await gold(), initial + 60)
    assert.ok(await page.isDisabled('#reward'))
    await click(page,'.market .x')
    await click(page,'#launch')
    await click(page,'#pause')
    await page.getByRole('button',{name:'Главное меню'}).click()
    assert.match(await page.textContent('.home .primary'), /Продолжить бой/)
    await click(page,'.home .primary')
    assert.equal(await gold(), initial + 60)
    assert.ok(await page.isVisible('#progress'))
    await page.close()
    console.log(network, 'Bridge, visibility, insets, catalog, cancellation and video reward OK')
  }
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
  rmSync(root, { recursive: true, force: true })
}
