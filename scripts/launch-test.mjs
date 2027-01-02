// Launch the actual packages under a path prefix. All SDK, Bridge and API calls stay local.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { launchBrowser } from './browser.mjs'
import { acceptVK, mockBridge, ready } from './vk-fixture.mjs'
import { notice } from '../server/vk-privacy.js'

const root = mkdtempSync(join(tmpdir(), 'guardians-launch-'))
const origin = 'https://launch.test'
const browser = await launchBrowser(['--enable-unsafe-swiftshader'])
const errors = []
const policy = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; media-src 'self' data: blob:; object-src 'none'; base-uri 'none'"
const sdk = `window.calls = []
window.YaGames = {async init() {
  calls.push('init')
  return {environment:{i18n:{lang:navigator.language}}, features:{
    LoadingAPI:{ready(){calls.push(document.getElementById('boot') ? 'early' : 'ready')}},
    GameplayAPI:{start(){calls.push('play')}}
  }}
}}`

function unpack(zip) {
  const dir = join(root, zip.split('/').pop())
  execFileSync('python3', ['-m','zipfile','-e',zip,dir])
  return dir
}

async function check(name, dir, mobile = false, locale = 'ru-RU') {
  const vk = name === 'vk' || name === 'ok'
  const yandex = name.startsWith('yandex')
  const viewport = mobile ? {width:390,height:844} : {width:1280,height:720}
  const page = await browser.newPage({locale,viewport,isMobile:mobile,hasTouch:mobile,reducedMotion:'reduce'})
  page.setDefaultTimeout(45000)
  page.on('pageerror', error => errors.push(error.message))
  await page.addInitScript(() => {
    window.violations = []
    document.addEventListener('securitypolicyviolation', e => window.violations.push(e.effectiveDirective))
  })
  if (vk) await mockBridge(page)
  const state = {catalog:{},owned:[],sandbox:true,reserve:0,network:name,paid:false}
  const api = {
    options:{providers:[]}, notice:notice({publisher:{operator:'Студия',contact:'help@example.org'},vkAge:'12+'}),
    session:{token:'fixture',epoch:'fixture',revision:0,state}, state, save:{revision:1},
  }
  const html = readFileSync(join(dir,'index.html'),'utf8')
  const assets = {
    js: html.match(/data-entry="\.\/([^"]+)"/)[1],
    css: html.match(/rel="stylesheet"[^>]*href="\.\/([^"]+)"/)[1],
    launcher: html.match(/type="module"[^>]*src="\.\/([^"]+)"/)[1],
  }
  const cases = ['js','css']
  if (name === 'yandex') cases.push('launcher')
  if (name === 'vk') {
    // The lazy Bridge stylesheet already has a retry in the game's boot().catch().
    const css = readdirSync(join(dir,'assets')).find(file => /^vk-.*\.css$/.test(file))
    assert(css)
    assets.bridge = 'assets/' + css
    cases.push('bridge')
  }
  const requests = []
  let fault, failures = 0, delayed = false
  await page.route('**/*', async route => {
    const url = new URL(route.request().url())
    const path = url.pathname
    if (url.origin === origin) {
      if (yandex && path === '/sdk.js') return route.fulfill({contentType:'text/javascript',body:sdk})
      if (path.startsWith('/api/')) {
        const response = api[path.split('/').pop()]
        if (response) return route.fulfill({json:response})
      }
      if (path.startsWith('/game/')) {
        const file = path.slice(6)
        requests.push(file)
        if (name === 'yandex' && file === assets.css && !delayed) {
          delayed = true
          await new Promise(resolve => setTimeout(resolve, 550))
        }
        if (file === fault) {
          fault = null
          failures++
          return route.fulfill({status:503,body:'Unavailable',contentType:'text/plain'})
        }
        const headers = file === 'index.html' ? {'Content-Security-Policy':policy} : {}
        return route.fulfill({path:join(dir,file),headers})
      }
    }
    errors.push('Unexpected request ' + path)
    return route.abort()
  })
  const query = vk ? 'vk_user_id=20&vk_app_id=3&sign=fixture&vk_client=' + name : 'fixture=1'
  const url = origin + '/game/index.html?' + query + '#resume'
  const battle = () => page.evaluate(() => {
    const key = Object.keys(localStorage).find(k => /^(realm-battle-v1$|yg-local-guest$|guardians-profile-)/.test(k))
    const value = JSON.parse(localStorage.getItem(key))
    return value?.battle ?? value
  })
  const home = async () => {
    if (name === 'vk') await acceptVK(page)
    await ready(page)
    await page.locator('.home .primary').waitFor()
    assert.deepEqual(await page.evaluate(() => window.violations), [])
    const calls = await page.evaluate(() => window.calls)
    if (yandex) assert.deepEqual(calls, ['init','ready'])
    if (vk) assert.equal(calls.filter(x => x === 'VKWebAppInit').length, 1)
  }
  await page.goto(url)
  await home()
  if (name === 'yandex') {
    assert(delayed)
    assert.equal(requests.filter(file => file === assets.css).length,1)
    console.log('PASS yandex delayed CSS, first start without manual retry')
  }
  await page.locator('.home .primary').click()
  await page.locator('#launch').click()
  await page.locator('#pause').click()
  await page.getByRole('button',{name:/Главное меню|Main menu/}).click()
  const saved = await battle()
  assert.equal(saved.phase,'wave')
  assert.equal(saved.wave,1)
  for (const kind of cases) {
    requests.length = 0
    failures = 0
    fault = assets[kind]
    // The HTML-only fallback can preserve a launch query without executing any script.
    if (kind === 'launcher') await page.goto(url.split('#')[0])
    else await page.reload()
    const retry = page.locator(kind === 'bridge' ? '#boot button.primary' : '#assetRetry')
    await retry.waitFor({timeout:15000})
    assert.equal(failures,1)
    assert.equal(requests.filter(x => x === assets[kind]).length,1)
    assert.equal(await page.locator('#boot button,#assetRetry').count(),1)
    if (kind === 'css' || kind === 'launcher') assert(!requests.includes(assets.js))
    if (kind !== 'launcher') {
      assert.match(await page.innerText('#boot span'), locale === 'en-US' ? /Could not load/ : /Не удалось (загрузить|открыть)/)
      assert.equal(await retry.innerText(), locale === 'en-US' ? 'Retry' : 'Повторить')
    }
    assert.equal(await page.locator('.home').count(),0)
    assert.deepEqual(await page.evaluate(() => [...window.violations, ...(window.calls || [])]),[])
    assert.deepEqual(await battle(),saved)
    const box = await retry.boundingBox()
    assert(box.x >= 0 && box.y >= 0 && box.x + box.width <= viewport.width && box.y + box.height <= viewport.height)
    if (yandex) await page.screenshot({path:'test-results/launch/' + name + '-' + kind + '.png'})
    const before = page.url()
    await Promise.all([page.waitForEvent('framenavigated'), mobile ? retry.tap() : retry.click()])
    await home()
    assert.equal(page.url(),before)
    assert.equal(requests.filter(x => x === assets[kind]).length,2)
    assert.match(await page.innerText('.home .primary'),/Продолжить бой|Resume battle/)
    assert.deepEqual(await battle(),saved)
    console.log('PASS',name,viewport.width,locale,kind,'one 503, manual retry, CSP, saved wave')
  }
  await page.close()
}

try {
  mkdirSync('test-results/launch',{recursive:true})
  if (process.argv.includes('--extra')) {
    await check('yandex-server',unpack('build/game-server-review.zip'),true)
    await check('android','build/android',true)
  } else {
    await check('yandex',unpack('release/game.zip'))
    await check('yandex-ads',unpack('release/game-ads-only.zip'),true,'en-US')
    await check('static','dist',true)
    const site = unpack('release/vk-game.zip')
    await check('web',site)
    await check('vk',site)
    await check('ok',site,true)
  }
  assert.deepEqual(errors,[])
} finally {
  await browser.close()
  rmSync(root,{recursive:true,force:true})
}
