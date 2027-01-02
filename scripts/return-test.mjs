// Exercise actual builds in isolated browser contexts. Never access the production host.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdirSync } from 'node:fs'
import { launchBrowser, serveBuild } from './browser.mjs'
import { Game } from '../src/game.js'
import { snapshot } from '../src/save.js'

const browser = await launchBrowser(['--enable-unsafe-swiftshader'])
const errors = []
const origin = 'https://return.test'
const save = 'realm-battle-v1'
const load = async page => {
  await page.goto(origin+'/index.html')
  await page.locator('#boot').waitFor({state:'detached'})
}
async function client(root = 'dist', sdk) {
  const page = await browser.newPage({viewport:{width:390,height:844},hasTouch:true,reducedMotion:'reduce'})
  page.setDefaultTimeout(45000)
  page.on('pageerror', error => errors.push(error.message))
  await serveBuild(page,origin,root,errors,sdk)
  return page
}
mkdirSync('test-results/return',{recursive:true})
async function checkArchiveConflict() {
  // Two isolated browsers share only the simulated web server's revision.
  const cloud = { scope:'archive-test', revision:4, profile:{
    time:1, stars:[3,...Array(99).fill(0)], records:{}, battle:snapshot(new Game(0)),
  } }
  async function device() {
    const page = await client('build/vk')
    await page.addInitScript(() => {
      localStorage.setItem('realm-web-key','session')
      Date.now = () => Date.UTC(2027,0,3) + Math.floor(performance.now())
    })
    await page.route('**/api/web/*', route => {
      const method = route.request().url().split('/').pop()
      if (method === 'options') return route.fulfill({json:{}})
      if (method === 'session') return route.fulfill({json:cloud})
      if (method !== 'save') return route.abort()
      const {revision,profile} = route.request().postDataJSON()
      if (revision !== cloud.revision) return route.fulfill({status:409,json:{}})
      cloud.profile = profile
      return route.fulfill({json:{revision:++cloud.revision}})
    })
    await load(page)
    return page
  }
  const laptop = await device()
  const other = new Game(1)
  other.start()
  const original = JSON.stringify({...cloud.profile,battle:snapshot(other)})
  const key = await laptop.evaluate(raw => {
    const slot = Object.keys(localStorage).find(k => k.startsWith('guardians-profile-'))
    localStorage.setItem(slot + ':locked:test',raw)
    return slot + ':locked:test'
  },original)
  const campaign = laptop.locator('.home').getByRole('button',{name:'Кампания',exact:true})
  const resume = laptop.getByRole('button',{name:/Архив · карта 2/})
  await campaign.click()
  await resume.waitFor()
  const phone = await device()
  await phone.locator('.home .primary').click()
  const advanced = phone.waitForResponse('**/api/web/save')
  await phone.locator('#launch').click()
  assert.equal((await advanced).status(), 200)
  assert.equal(cloud.revision, 5)
  await phone.close()
  laptop.on('dialog', d => d.accept())
  const rejected = laptop.waitForResponse('**/api/web/save')
  await resume.click()
  assert.equal((await rejected).status(), 409)
  await laptop.locator('#profileName').filter({hasText:'Конфликт'}).waitFor({state:'attached'})
  await laptop.reload()
  await laptop.locator('#boot').waitFor({state:'detached'})
  assert.equal(await laptop.evaluate(k => localStorage.getItem(k),key), original)
  assert.equal(await laptop.evaluate(k => JSON.parse(localStorage.getItem(k.split(':locked:')[0])).battle.index,key), 0)
  await campaign.click()
  const retry = laptop.waitForResponse('**/api/web/save')
  await resume.click()
  assert.equal((await retry).status(), 200)
  assert.equal(cloud.profile.battle.index, 1)
  assert.equal(await laptop.evaluate(k => localStorage.getItem(k),key), original)
  await laptop.close()
}
try {
  const p = await client()
  const shot = name => p.screenshot({path:'test-results/return/'+name+'.jpg',quality:91})
  await load(p)
  await shot('new')
  const sizes = [[320,568],[390,844],[768,1024],[844,390],[1440,900],[1152,720]]
  for (const [width,height] of sizes) {
    await p.setViewportSize({width,height})
    const overflow = await p.locator('.home').evaluate(el => {
      const r = el.querySelector('.primary').getBoundingClientRect()
      return r.left < 0 || r.right > innerWidth || r.top < 0 || r.bottom > innerHeight ||
        el.scrollWidth > el.clientWidth + 1 || [...el.querySelectorAll('button')].some(b=>b.scrollWidth>b.clientWidth+1)
    })
    assert(!overflow, 'Menu overflow '+width+'x'+height)
  }
  await p.setViewportSize({width:390,height:844})
  await p.locator('.home .primary').tap()
  await p.keyboard.press('m')
  await p.keyboard.press('Space')
  await p.waitForFunction(key=>JSON.parse(localStorage.getItem(key)).phase==='wave',save)
  await p.keyboard.press('p')
  await p.getByRole('button',{name:'Главное меню'}).tap()
  const read = () => p.evaluate(key=>localStorage.getItem(key),save)
  const before = await read()
  await p.reload()
  await p.getByRole('button',{name:/Продолжить бой/}).waitFor()
  await shot('resume')
  assert.deepEqual(JSON.parse(await read()), JSON.parse(before))
  assert.equal(await p.locator('#sound').getAttribute('aria-pressed'),'false')
  await p.getByRole('button',{name:'Как играть'}).tap()
  await p.keyboard.press('Escape')
  await p.locator('.home').getByRole('button',{name:'Звук',exact:true}).tap()
  await p.keyboard.press('Escape')
  assert.equal(await read(),before)
  const cdp = await p.context().newCDPSession(p)
  const samples = []
  await p.locator('.home').getByRole('button',{name:'Башни',exact:true}).tap()
  for (let i=0;i<25;i++) {
    await p.evaluate(() => {
      document.querySelector('[data-preview]').click()
      document.querySelector('.preview .x').click()
    })
    if ((i+1)%5===0) {
      await cdp.send('HeapProfiler.collectGarbage')
      const {nodes,jsEventListeners} = await cdp.send('Memory.getDOMCounters')
      const {usedSize} = await cdp.send('Runtime.getHeapUsage')
      samples.push({nodes,jsEventListeners,usedSize})
    }
  }
  console.log('Preview cycles 5–25 after GC',JSON.stringify(samples))
  await p.keyboard.press('Escape')
  await p.locator('.home .primary').tap()
  await p.evaluate(key=>localStorage.setItem(key,'{"version":99}'),save)
  await p.keyboard.press('p')
  assert.equal(await read(),'{"version":99}')
  await p.reload()
  await p.getByRole('button',{name:'Играть без сохранения'}).click()
  await p.locator('.home .primary').tap()
  await p.locator('#launch').tap()
  await p.keyboard.press('p')
  assert.equal(await read(),'{"version":99}')
  await p.close()
  const denied = await client()
  await denied.addInitScript(() => {
    Storage.prototype.setItem = () => { throw new DOMException('Full','QuotaExceededError') }
  })
  await load(denied)
  assert.match(await denied.innerText('#homeSave'),/Не сохранено/)
  await denied.locator('.home .primary').click()
  await denied.locator('#launch').click()
  await denied.close()
  const blocked = await client()
  await blocked.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {get(){ throw new DOMException('Denied','SecurityError') }})
  })
  await load(blocked)
  assert.match(await blocked.innerText('#homeSave'),/Не сохранено/)
  await blocked.locator('.home .primary').click()
  await blocked.locator('#launch').click()
  await blocked.close()
  const sdk = `window.YaGames = {init:async()=>({
    environment:{i18n:{lang:'en'}},on(){throw Error('missing event')},
    features:{LoadingAPI:{ready(){throw Error('telemetry')}},GameplayAPI:{start(){return Promise.reject(Error('offline'))}}}
  })}`
  const portal = await client('build/yandex-ads',sdk)
  await load(portal)
  await portal.locator('.home .primary').click()
  await portal.locator('#launch').click()
  await portal.waitForFunction(key=>JSON.parse(localStorage.getItem(key)).phase==='wave',save)
  await portal.close()
  const slot = 'guardians-profile-' + createHash('sha256').update('archive-test').digest('hex')
  const archive = await client('build/yandex-ads', `window.YaGames = {init:async()=>({
    environment:{i18n:{lang:'en'}},getPlayer:async()=>({
      getUniqueID:()=> 'archive-test',getData:async()=>({}),setData:async()=>{},
    }),
  })}`)
  const locked = new Game(1)
  locked.start()
  await archive.addInitScript(({slot,battle}) => {
    if (!localStorage.getItem(slot))
      localStorage.setItem(slot,JSON.stringify({time:1,battle,stars:[],records:{}}))
  }, {slot,battle:snapshot(locked)})
  let prompts = 0
  archive.on('dialog', d => ++prompts === 2 ? d.dismiss() : d.accept())
  const readProfile = () => archive.evaluate(key => JSON.parse(localStorage.getItem(key)), slot)
  await load(archive)
  assert.equal((await readProfile()).battle.index, 0)
  await archive.reload()
  await archive.locator('.home .primary').waitFor()
  assert.equal(prompts, 1)
  const unchanged = await readProfile()
  await archive.reload()
  await archive.locator('.home .primary').waitFor()
  assert.deepEqual(await readProfile(), unchanged)
  assert.equal(await archive.evaluate(k => Object.keys(localStorage).filter(x => x.startsWith(k + ':locked:')).length, slot), 1)
  await archive.getByRole('button',{name:'Campaign',exact:true}).click()
  const resume = archive.getByRole('button',{name:/Archive · map 2/})
  assert.equal(await resume.count(), 0)
  const current = new Game(0)
  current.start()
  await archive.evaluate(({slot,battle}) => {
    const data = JSON.parse(localStorage.getItem(slot))
    data.stars[0] = 3
    data.battle = battle
    localStorage.setItem(slot,JSON.stringify(data))
  }, {slot,battle:snapshot(current)})
  await archive.reload()
  await archive.locator('#boot').waitFor({state:'detached'})
  await archive.getByRole('button',{name:'Campaign',exact:true}).click()
  await resume.click()
  assert.equal((await readProfile()).battle.index, 0)
  await resume.click()
  const restored = await readProfile()
  assert.equal(restored.battle.index, 1)
  assert.equal(restored.battle.wave, 1)
  assert.equal(restored.stars[0], 3)
  assert.deepEqual(await archive.evaluate(k => Object.keys(localStorage).filter(x => x.startsWith(k + ':locked:'))
    .map(x => JSON.parse(localStorage.getItem(x)).battle.index).sort(), slot), [0,1])
  await archive.close()
  await checkArchiveConflict()
  assert.deepEqual(errors,[])
  console.log('PASS · menu, resume, keyboard, mute, preview, stale tab, unknown snapshot, quota, SDK failures, archive conflict and retry')
} finally {
  await browser.close()
}
