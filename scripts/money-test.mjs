// Integration tests use only extracted upload files. This SDK double never ships.
import { launchBrowser, serveBuild } from './browser.mjs'
import { mkdirSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { execFileSync } from 'node:child_process'
import assert from 'node:assert/strict'
import { Game } from '../src/game.js'
import { snapshot } from '../src/save.js'
import { run } from './strategy.mjs'
import plans from './plans.mjs'

const root = mkdtempSync(join(tmpdir(), 'guardians-commerce-'))
const browser = await launchBrowser(['--enable-unsafe-swiftshader'])
const sdk = `
const calls = window.calls = []
const events = {}
const clock = Date.now
window.step = 0
Date.now = ()=>clock()+window.step
const eventsApi = { ACCOUNT_SELECTION_DIALOG_OPENED:'opening', ACCOUNT_SELECTION_DIALOG_CLOSED:'closed' }
const player = {
  getUniqueID: () => 'test1',
  getData: keys => window.server('read'),
  setData: (data, flush) => window.server('write', {data, flush}),
}
const payments = {
  getCatalog: async () => (await window.server('catalog')).map((id,i)=>({
    id, priceValue:String(42 + i),priceCurrencyCode:'TST',
    getPriceCurrencyImage: size => 'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="16" fill="#f77046"/><text text-anchor="middle" x="16" y="23" font-size="22" fill="#fff">¥</text></svg>')
  })),
  getPurchases: () => window.server('purchases'),
  purchase({id}) {
    calls.push('pay-'+id)
    if(window.cancel) return Promise.reject(new Error('closed'))
    return window.server('purchase',id)
  },
  consumePurchase: token => window.server('consume', token)
}
window.YaGames = {init:async()=>({
  environment:{i18n:{lang:'ru'}},
  on:(name, fn) => events[name] = fn,
  EVENTS: eventsApi,
  getPlayer: async()=>player,
  getPayments: async()=>{calls.push('payments');return payments},
  adv: {
    showBannerAdv(){ calls.push('banner');return {stickyAdvIsShowing:true} },
    hideBannerAdv(){ calls.push('hide');return {stickyAdvIsShowing:false} },
    showRewardedVideo({callbacks}){
      calls.push('video')
      callbacks.onOpen()
      window.video = callbacks
      if(window.hold)return
      if(!window.skip){callbacks.onRewarded();callbacks.onRewarded()}
      callbacks.onClose()
    },
    showFullscreenAdv({callbacks}){
      calls.push('interstitial')
      callbacks.onOpen()
      callbacks.onClose(true)
    }
  },
  features:{
    LoadingAPI: {ready(){calls.push('ready')}},
    GameplayAPI:{ start(){calls.push('start')}, stop(){calls.push('stop')} },
  }
})}
`

const errors = []
const full = 'game'
const lite = 'game-ads-only'
const shop = () => ({
  cloud: {},
  catalog: ['no_ads', 'royal_treasury', 'reserve_100', 'reserve_500', 'reserve_1500', 'reserve_4000'],
  purchases: [],
  consumed: [],
  order: 0,
})
async function launch(build, state, viewport = { width: 1280, height: 720 }) {
  const p = await browser.newPage({ viewport })
  p.setDefaultTimeout(60000)
  p.on('pageerror', (e) => {
    errors.push(e.message)
    console.error(e)
  })
  await p.exposeFunction('server', (operation, value) => {
    if (operation === 'read') return structuredClone(state.cloud)
    if (operation === 'write') {
      // Every autosave now carries the full document. Fail only the attempted debit.
      if (state.failDebit && value.data.guardiansWallet?.gold < state.cloud.guardiansWallet?.gold) {
        assert.equal(value.data.guardiansProgress.battle.reinforcements, 100)
        state.debitAttempts = (state.debitAttempts ?? 0) + 1
        throw Error('offline')
      }
      if (!value.flush) errors.push('unconfirmed write')
      state.cloud = structuredClone(value.data)
      return
    }
    if (operation === 'purchases') return state.purchases
    if (operation === 'catalog') return state.catalog
    if (operation === 'purchase') {
      const receipt = { productID: value, purchaseToken: 'test-' + ++state.order }
      state.purchases.push(receipt)
      return receipt
    }
    if (operation === 'consume') {
      const i = state.purchases.findIndex((p) => p.purchaseToken === value)
      if (
        i < 0 ||
        !state.purchases[i].productID.startsWith('reserve_') ||
        !state.cloud.guardiansWallet?.receipts?.length
      )
        errors.push('invalid consumption')
      if (state.failConsume) throw new Error('network')
      state.consumed.push(value)
      state.purchases.splice(i, 1)
      return
    }
    throw new Error(operation)
  })
  await serveBuild(p, 'https://games.test', join(root, build), errors, sdk)
  await p.goto('https://games.test/index.html')
  await p.waitForSelector('#boot', { state: 'detached' })
  assert.ok(await p.evaluate(() => window.calls.includes('ready')))
  if (!state.cloud.guardiansProgress?.battle?.wave) await p.locator('.home .primary').click()
  return p
}

const gold = (p) => p.textContent('#gold')
const logs = (p) => p.evaluate(() => window.calls)
const click = async (p, selector) => {
  await p.locator(selector).click()
  await p.waitForFunction(() => !document.querySelector('#gameControls').inert && !document.body.inert)
}
const open = (p) => click(p, '#marketBtn')
const close = (p) => click(p, '.dialog .x')
const shot = async (p, name) => {
  await p.waitForTimeout(300)
  await p.screenshot({ path: 'test-results/' + name + '.png' })
  assert.ok(
    await p.evaluate(
      () =>
        document.documentElement.scrollWidth <= innerWidth &&
        document.querySelector('.market').scrollWidth <= document.querySelector('.market').clientWidth + 1,
    ),
  )
}

try {
  mkdirSync('test-results', { recursive: true })
  for (const name of [full, lite]) {
    execFileSync('python3', ['-m', 'zipfile', '-e', 'release/' + name + '.zip', join(root, name)])
  }
  const state = shop()
  let p = await launch(full, state)
  await click(p, '#level')
  assert.equal((await logs(p)).at(-1), 'banner')
  await close(p)
  assert.equal((await logs(p)).includes('hide'), true)
  await open(p)
  assert.equal(await p.locator('[data-buy]').count(), 6)
  assert.equal(await p.textContent('[data-buy=no_ads]'), '42 TST')
  // The product and SDK currency icons load independently.
  await p.waitForFunction(() => {
    const loaded = (selector) => {
      const icons = Array.from(document.querySelectorAll(selector))
      return icons.length === 6 && icons.every((i) => i.complete && i.naturalWidth > 0)
    }
    return loaded('.product > img') && loaded('.product [data-buy] img')
  }, undefined, { timeout: 10000 })
  const terrainInPlace = () => p.evaluate(() =>
    document.querySelector('#game').previousElementSibling?.matches('canvas#terrain') === true,
  )
  assert.equal(await terrainInPlace(), true)
  await shot(p, 'store-desktop')
  await p.evaluate(() => (window.skip = true))
  await click(p, '#reward')
  assert.equal(await gold(p), '250')
  await p.evaluate(() => {
    window.skip = false
    window.hold = true
  })
  await p.locator('#reward').click()
  assert.equal(await p.evaluate(() => document.querySelector('#gameControls').inert), true)
  assert.equal(await p.evaluate(() => document.body.inert), false)
  assert.equal(await terrainInPlace(), true)
  // Test a host-owned image target outside the locked game surface.
  assert.equal(await p.evaluate(() => {
    const host = document.createElement('img')
    host.style.cssText = 'position:fixed;left:6px;top:6px;width:32px;height:32px;z-index:2147483647'
    document.body.append(host)
    const reachable = document.elementFromPoint(20, 20) === host
    host.remove()
    return reachable
  }), true)
  await p.keyboard.press('Escape')
  await p.evaluate(() => {
    window.video.onRewarded()
    window.video.onRewarded()
    window.video.onClose()
  })
  await p.waitForSelector('#reward:disabled')
  assert.equal(await gold(p), '310')
  await p.evaluate(() => (window.cancel = true))
  await click(p, '[data-buy=reserve_500]')
  assert.equal(await p.textContent('#reserve'), '0')
  await p.evaluate(() => (window.cancel = false))
  await click(p, '[data-buy=royal_treasury]')
  assert.equal(await gold(p), '410')
  await click(p, '[data-buy=reserve_500]')
  assert.equal(await p.textContent('#reserve'), '500')
  await click(p, '#withdraw')
  assert.equal(await gold(p), '510')
  assert.equal(state.cloud.guardiansWallet.gold, 400)
  assert.equal(state.cloud.guardiansProgress.battle.gold, 510)
  state.failConsume = true
  await click(p, '[data-buy=reserve_500]')
  assert.equal(await p.textContent('#reserve'), '900')
  assert.equal(await p.locator('[data-buy=reserve_500]').count(), 0)
  assert.equal(state.consumed.length, 1)
  await p.setViewportSize({ width: 390, height: 844 })
  await shot(p, 'store-mobile-reserve')
  await p.close()

  state.failConsume = false
  p = await launch(full, state, { width: 390, height: 844 })
  assert.equal(await gold(p), '510')
  await open(p)
  assert.equal(await p.textContent('#reserve'), '900')
  assert.equal(state.consumed.length, 2)
  assert.ok(await p.locator('#reward').isDisabled())
  await click(p, '#restore')
  assert.equal(await gold(p), '510')
  await click(p, '[data-buy=no_ads]')
  assert.equal(await p.locator('.owned').count(), 2)
  await close(p)
  await click(p, '#level')
  assert.ok(await p.locator('[data-lvl="1"]').isDisabled())
  await close(p)
  await click(p, '#pause')
  await click(p, '.pause [data-action="2"]')
  await click(p, '.confirm .primary')
  assert.equal(await gold(p), '350')
  await open(p)
  await click(p, '#reward')
  assert.equal(await gold(p), '410')
  assert.ok(!(await logs(p)).includes('video'))
  await close(p)
  await p.setViewportSize({ width: 1280, height: 720 })
  await click(p, '#level')
  assert.ok(!(await logs(p)).includes('banner'))
  await p.close()
  console.log(
    'PASS · shop, dynamic prices, ads, cancellation, purchases, consume failure, cross-browser restore, free bonus',
  )

  const fresh = shop()
  p = await launch(full, fresh, { width: 375, height: 667 })
  await open(p)
  await shot(p, 'store-mobile')
  await p.setViewportSize({ width: 667, height: 375 })
  await shot(p, 'store-landscape')
  for (const [id, balance] of [
    ['reserve_100', 100],
    ['reserve_1500', 1600],
    ['reserve_4000', 5600],
  ]) {
    await click(p, '[data-buy=' + id + ']')
    assert.equal(await p.textContent('#reserve'), String(balance))
  }
  await p.close()
  p = await launch(full, fresh)
  await open(p)
  assert.equal(await p.textContent('#reserve'), '5600')
  assert.equal(fresh.consumed.length, 3)
  await p.close()

  // The ads-only build and the full build share the same progress format.
  // Save on a nearly finished battle, win it in Chromium, then load a new
  // browser context with only the remote data from the first session.
  const campaign = shop()
  const index = 9
  const length = Math.round(run(index, plans[index]).seconds * 60)
  let checkpoint
  run(index, plans[index], true, null, (g) => {
    if (g.frames === length - 12) checkpoint = snapshot(g)
  })
  assert.ok(checkpoint)
  campaign.cloud.guardiansProgress = { time: 1, stars: Array(index).fill(3), battle: checkpoint }
  p = await launch(lite, campaign)
  await click(p, '.home .primary')
  await p.waitForSelector('.dialog.won')
  for (let i = 0; i < 100 && !campaign.cloud.guardiansProgress.records?.[index]?.wins; i++)
    await p.waitForTimeout(50)
  assert.equal(campaign.cloud.guardiansProgress.records[index].wins, 1)
  assert.equal(campaign.cloud.guardiansProgress.records[index].best, length)
  assert.equal(campaign.cloud.guardiansProgress.stars[index], 3)
  await p.close()
  p = await launch(full, campaign, { width: 390, height: 844 })
  assert.equal(await p.textContent('#level small'), 'Уровень 11')
  await click(p, '#level')
  assert.equal(await p.locator('[data-lvl]:enabled').count(), 1)
  await click(p, '[data-turn="-1"]')
  await click(p, '#statsTab')
  assert.equal(await p.locator('tbody tr:last-child td:nth-child(3)').textContent(), '1/0')
  assert.equal(await p.locator('tbody tr:last-child td:nth-child(6)').textContent(), '20')
  await p.close()
  console.log('PASS · level 10 win, statistics, chapter unlock and cross-build cloud profile on mobile')

  const interrupted = shop()
  interrupted.cloud.guardiansWallet = { gold: 100, receipts: [] }
  interrupted.failDebit = true
  p = await launch(full, interrupted)
  await open(p)
  await click(p, '#withdraw')
  await p.locator('#resync').waitFor()
  assert.equal(await p.locator('#withdraw, .market .x').count(), 0)
  assert.ok(await p.locator('#resync').evaluate(el => el === document.activeElement))
  await p.keyboard.press('Escape')
  assert.ok(await p.isVisible('#resync'))
  assert.equal(interrupted.debitAttempts, 1)
  assert.equal(interrupted.cloud.guardiansWallet.gold, 100)
  interrupted.cloud.guardiansWallet.gold = 600
  interrupted.failDebit = false
  await p.locator('#resync').click()
  await click(p, '.home .primary')
  await p.waitForSelector('#marketBtn', { state:'visible' })
  await open(p)
  assert.equal(await p.textContent('#reserve'), '600')
  await p.close()

  const adsOnly = shop()
  const battle = new Game(0)
  battle.start()
  battle.lives = 1
  battle.towers = []
  battle.spawn(battle.queue.shift())
  battle.enemies[0].d = battle.road.len - 0.56
  adsOnly.cloud.guardiansProgress = { time: 1, stars: [], battle: snapshot(battle) }
  p = await launch(lite, adsOnly)
  await p.evaluate(() => (window.step = 91000))
  await click(p, '.home .primary')
  await p.waitForSelector('.dialog.lost')
  assert.ok(!(await logs(p)).includes('interstitial'))
  await click(p, '.lost [data-action="0"]')
  assert.ok(!(await logs(p)).includes('interstitial'))
  await click(p, '#pause')
  await p.locator('.pause').getByText('Бонусы', { exact: true }).click()
  assert.equal(await p.locator('.product,#restore').count(), 0)
  await shot(p, 'bonus-only')
  await click(p, '#reward')
  assert.equal(await gold(p), '310')
  await close(p)
  assert.ok(await p.isVisible('.dialog.pause'))
  assert.ok(!(await logs(p)).includes('payments'))
  await p.close()
  assert.deepEqual(errors, [])
  console.log(
    'PASS · ads-only game, no delayed interstitial after result, rewarded ad from pause, zero payment requests, mobile layouts',
  )
} finally {
  await browser.close()
  rmSync(root, { recursive: true, force: true })
}
