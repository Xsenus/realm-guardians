import assert from 'node:assert/strict'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { execFileSync } from 'node:child_process'
import { launchBrowser, serveBuild } from './browser.mjs'
import { mockBridge, click, ready, acceptVK } from './vk-fixture.mjs'
import { notice } from '../server/vk-privacy.js'
import { checkTransition } from './vk-transition-test.mjs'

const root = mkdtempSync(join(tmpdir(), 'rg-vk-'))
const browser = await launchBrowser(['--enable-unsafe-swiftshader'])
const errors = []
async function checkMobileWeb(supportsOrders) {
  const page = await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true})
  page.on('pageerror',error => errors.push(error.message))
  await serveBuild(page,'https://game.test',root,errors)
  const state = { catalog:{reserve_100:1}, owned:[], sandbox:true, reserve:0, network:'vk', paid:false }
  const replies = {
    notice:notice({ publisher:{operator:'Студия',contact:'help@example.org'},vkAge:'12+' }),
    session:{token:'fixture',epoch:'fixture',revision:0,state}, state, save:{revision:1}, checkout:{item:'fixture'},
  }
  await page.route('**/api/vk/*',route => route.fulfill({json:replies[route.request().url().split('/').pop()]}))
  await page.route('https://container.test/',route => route.fulfill({contentType:'text/html',
    body:'<meta name="viewport" content="width=device-width"><style>body{margin:0}iframe{width:100%;height:100%;border:0}</style>'}))
  await page.goto('https://container.test/')
  await page.evaluate(supportsOrders => {
    window.calls = []
    window.addEventListener('message',event => {
      const { handler, params } = event.data
      if (!handler) return
      window.calls.push(handler)
      if (handler === 'SetSupportedHandlers' && !supportsOrders) return
      const reply = handler === 'SetSupportedHandlers' ? {supportedHandlers:['VKWebAppShowOrderBox']} :
        handler === 'VKWebAppShowOrderBox' ? {error_type:'client_error'} : {result:true}
      event.source.postMessage({type:handler+'Result',data:{...reply,request_id:params.request_id}},event.origin)
    })
    const frame = document.createElement('iframe')
    frame.src = 'https://game.test/index.html?vk_user_id=20&vk_app_id=3&sign=fixture&vk_platform=mobile_web'
    document.body.append(frame)
  },supportsOrders)
  const frame = page.frameLocator('iframe')
  await acceptVK(frame)
  await frame.locator('#boot').waitFor({state:'detached',timeout:60000})
  await frame.locator('.home .primary').click()
  if (supportsOrders) {
    await frame.locator('#marketBtn').click()
    await frame.locator('[data-buy=reserve_100]').click()
    await frame.locator('.notice').filter({hasText:/Проверьте оплату/}).waitFor()
    await frame.locator('#restore').click()
    await frame.locator('.notice').filter({hasText:/Покупки проверены/}).waitFor()
    assert.equal(await frame.locator('#reserve').textContent(),'0')
  } else assert.ok(await frame.locator('#marketBtn').isDisabled())
  assert.deepEqual(await page.evaluate(() => window.calls),['VKWebAppInit','SetSupportedHandlers',
    ...(supportsOrders ? ['VKWebAppShowOrderBox'] : [])])
  await page.close()
}
async function checkInterruptedAudio() {
  const page = await browser.newPage({ viewport:{ width:390,height:844 },isMobile:true,hasTouch:true })
  page.on('pageerror',error => errors.push(error.message))
  await serveBuild(page,'https://game.test',root,errors)
  await mockBridge(page,{failInit:true})
  await page.addInitScript(() => {
    const connect = AudioNode.prototype.connect
    AudioNode.prototype.connect = function(...args) {
      if (args[0] instanceof AudioDestinationNode) {
        const analyser = this.context.createAnalyser()
        const samples = new Float32Array(analyser.fftSize)
        connect.call(this,analyser)
        window.peak = () => {
          analyser.getFloatTimeDomainData(samples)
          return samples.reduce((max,x) => Math.max(max,Math.abs(x)),0)
        }
        window.audioTime = () => analyser.context.currentTime
      }
      return connect.apply(this,args)
    }
  })
  const terms = notice({publisher:{operator:'Студия',contact:'help@example.org'}})
  await page.route('**/api/vk/notice',route => route.fulfill({json:terms}))
  await page.goto('https://game.test/index.html?vk_user_id=23&vk_app_id=3&sign=fixture&vk_platform=mobile_android')
  await acceptVK(page)
  await click(page,'#vkDemo')
  await ready(page)
  await click(page,'.home .primary')
  await click(page,'#launch')
  for (let n=0;n<2;n++) {
    await page.waitForFunction(() => window.peak?.() > .001)
    const start = await page.evaluate(() => {
      window.emitVK('VKWebAppViewHide')
      return window.audioTime()
    })
    // Drain the analyser history using the audio clock, even on a busy CPU.
    await page.waitForFunction(t => window.audioTime() > t + .10,start)
    const result = await page.evaluate(async () => {
      let max = 0
      for (let i=0;i<12;i++) {
        max = Math.max(max,window.peak())
        await new Promise(resolve => setTimeout(resolve,25))
      }
      return [document.body.inert,max]
    })
    assert.deepEqual(result,[true,0])
    await page.evaluate(() => window.emitVK('VKWebAppViewRestore'))
    await page.waitForFunction(() => !document.body.inert && window.peak() > .001)
  }
  await page.close()
  console.log('VK failed Init: audible demo, zero hidden signal, restore twice OK')
}
try {
  execFileSync(process.platform === 'win32' ? 'python.exe' : 'python3', ['-m','zipfile','-e','release/vk-game.zip',root])
  for (const network of ['vk', 'ok']) {
    const viewport = network === 'ok' ? { width: 390, height: 844 } : { width: 1280, height: 720 }
    const page = await browser.newPage({ viewport })
    page.on('pageerror', (e) => errors.push(e.message))
    await serveBuild(page, 'https://game.test', root, errors)
    await mockBridge(page)
    if (network === 'ok') await page.clock.install()
    const calls = []
    const terms = notice({ publisher:{ operator:'Студия',contact:'help@example.org' },vkAge:'12+' })
    const state = { catalog: { reserve_100: 1, no_ads: 15 }, owned: [], sandbox: true, reserve: 0, network, paid: false }
    await page.route('**/api/vk/*', (route) => {
      const name = route.request().url().split('/').pop()
      calls.push(name)
      if (name === 'session' && network === 'vk') assert.equal(route.request().postDataJSON().consent,terms.version)
      const responses = { notice:terms, session: { epoch:'fixture',token: 'fixture', revision: 0, state }, state, save: { revision: 1 }, checkout: { item: 'fixture' } }
      return route.fulfill({ json: responses[name] })
    })
    await page.exposeFunction('order', () => ({ status: 'cancel' }))
    await page.goto('https://game.test/index.html?vk_user_id=20&vk_app_id=3&sign=fixture&vk_platform=mobile_android&vk_client=' + network)
    if (network === 'vk') {
      await page.locator('#vkEnter').waitFor()
      assert.ok(await page.isDisabled('#vkEnter'))
      assert.match(await page.innerText('.vkData strong'),/12\+/)
      await page.locator('#vkAgree').check()
      assert.ok(await page.isDisabled('#vkEnter'))
      await page.locator('#vkConsent').check()
      assert.ok(await page.isEnabled('#vkEnter'))
      await page.locator('#vkAgree').uncheck()
      assert.ok(await page.isDisabled('#vkEnter'))
      for (const id of ['vk-terms','vk-privacy','vkDecline']) {
        await page.locator('#'+id).click()
        assert.equal(await page.locator('#vkDemo').count(),0)
        await page.locator('#vkBack').click()
      }
      assert.equal(await page.locator('.vkData input:checked').count(),0)
      assert.deepEqual(calls,['notice'])
      await acceptVK(page)
    }
    await ready(page)
    assert.equal(await page.evaluate(() => window.calls[0]), 'VKWebAppInit')
    if (network === 'ok') {
      await page.locator('.home').getByRole('button',{name:'Магазин',exact:true}).click()
      assert.equal(await page.locator('#reward').count(),0)
      assert.ok(!await page.evaluate(() => window.calls.some(x => /Ads?$/u.test(x))))
      await click(page,'.market .x')
      await page.clock.fastForward(30_001)
    }
    await page.evaluate(() => window.emitVK('VKWebAppViewHide'))
    assert.equal(await page.evaluate(() => document.body.inert), true)
    await page.evaluate(() => {
      window.emitVK('VKWebAppViewRestore')
      window.emitVK('VKWebAppUpdateConfig', { insets: { top: 32 } })
    })
    assert.ok((await page.locator('#top').boundingBox()).y >= 31)
    assert.match(await page.textContent('.home .primary'), /Играть/)
    assert.match(await page.innerText('.home'), /Защитите замок · 6 волн/)
    assert.ok(await page.locator('#hud').evaluate(el => el.inert))
    for (const [name, view] of [['Кампания','campaign'], ['Башни','atlas'], ['Профиль','cabinet'],
      ['Магазин','market'], ['Звук','mixer'], ['Как играть','help']]) {
      await page.locator('.home').getByRole('button', {name, exact:true}).click()
      const screen = page.locator('.'+view)
      assert.doesNotMatch(await screen.innerText(),/Яндекс|RuStore|Robokassa|ЮKassa|https?:\/\//i)
      assert.doesNotMatch(await screen.innerText(),network === 'vk' ? /Одноклассники/ : /ВКонтакте/)
      assert.equal(await screen.locator('a[href]').count(),0)
      await click(page, '.' + view + ' .x')
      await page.locator('.home .primary').waitFor()
    }
    await click(page, '.home .primary')
    await click(page, '#skipIntro')
    assert.equal(await page.locator('#hud').evaluate(el => el.inert), false)
    if (network === 'vk') {
      await page.locator('#hint[data-coach]').waitFor()
      await click(page,'#hint button')
      assert.equal(await page.isVisible('#hint'),false)
    }
    const gold = async () => Number(await page.textContent('#gold'))
    let initial = await gold()
    await click(page, '#marketBtn')
    assert.equal(await page.locator('[data-buy=reserve_100]').textContent(), network === 'ok' ? '1 ОК' : '1 голос')
    assert.ok(await page.evaluate(() => document.querySelector('.market').scrollWidth <= document.querySelector('.market').clientWidth + 1))
    await page.screenshot({path:'test-results/' + network + '-market.png'})
    await click(page, '[data-buy=reserve_100]')
    await page.waitForFunction(() => document.querySelector('.notice').textContent.includes('не подтверждена'))
    assert.equal(await page.textContent('#reserve'), '0')
    if (network === 'vk') {
      assert.equal(await page.locator('#reward').count(),0)
      await click(page,'.market .x')
      await click(page,'#speed')
      await click(page,'#speed')
      await click(page,'#launch')
      await page.locator('#progress').waitFor()
      await page.locator('#launch').waitFor({ timeout:60000 })
      await click(page,'#marketBtn')
      initial = await gold()
    }
    await page.evaluate(() => { window.skip = true })
    await click(page, '#reward')
    assert.equal(await gold(), initial)
    await page.evaluate(() => { window.skip = false })
    await click(page, '#reward')
    assert.equal(await gold(), initial + 60)
    assert.ok(await page.isDisabled('#reward'))
    await click(page,'.market .x')
    // Pause before the first simulation frame. A slow renderer can otherwise
    // earn coins from enemy kills while the driver is waiting for the button.
    await page.evaluate(() => {
      document.querySelector('#launch').click()
      document.querySelector('#pause').click()
    })
    await page.getByRole('button',{name:'Главное меню'}).click()
    assert.match(await page.textContent('.home .primary'), /Продолжить бой/)
    assert.equal(await page.locator('.home .primary').evaluate(button => {
      button.click()
      return Number(document.querySelector('#gold').textContent)
    }), initial + 60)
    assert.ok(await page.isVisible('#progress'))
    await page.close()
    console.log(network, 'Bridge, visibility, insets, catalog, cancellation and video reward OK')
  }
  await checkMobileWeb(false)
  await checkMobileWeb(true)
  console.log('VK mobile web iframe: missing capabilities, rejected order and restore OK')
  await checkTransition(browser,root,errors)
  await checkInterruptedAudio()
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
  rmSync(root, { recursive: true, force: true })
}
