import assert from 'node:assert/strict'
import { mkdirSync } from 'node:fs'
import { launchBrowser, serveBuild } from './browser.mjs'

const browser = await launchBrowser(['--enable-unsafe-swiftshader'])
const page = await browser.newPage({ hasTouch:true, isMobile:true, viewport:{width:390,height:844} })
const errors = []
page.on('pageerror', error => errors.push(error.message))
page.setDefaultTimeout(15000)
mkdirSync('test-results', {recursive:true})
const settle = () => page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))))
const tap = async selector => {
  await page.locator(selector).tap()
  await settle()
}
const box = s => page.locator(s).boundingBox()
const cap = name => page.screenshot({path:'test-results/ui-' + name + '.jpg', quality:91})
const sizes = [[320,568],[360,640],[375,667],[390,844],[430,932],[768,1024],
  [430,430],[480,500],[600,640],[768,768],[568,320],[667,375],[700,390],[701,390],
  [844,390],[915,412],[820,650],[1024,768],[1280,720],[1366,768],[1920,1080]]
async function viewport(width,height) {
  await page.setViewportSize({width,height})
  await settle()
}
async function checkHud() {
  const issues = await page.evaluate(() => {
    const issues = []
    const ids = ['level','resources','controls','holiday','playerBtn','shopBtn','spell','shop','launch','progress']
    const boxes = () => ids.map(id=>[id,document.getElementById(id).getBoundingClientRect()]).filter(([,r])=>r.width)
    const measure = () => {
      const items = boxes()
      for (const [i,[id,r]] of items.entries()) {
        if (r.x < 0 || r.y < 0 || r.right > innerWidth+0.5 || r.bottom > innerHeight+0.5) issues.push(id+' clipped')
        for (let j=0;j<i;j++) {
          const [name,s] = items[j]
          if (Math.min(r.right,s.right)-Math.max(r.left,s.left)>-1 &&
            Math.min(r.bottom,s.bottom)-Math.max(r.top,s.top)>-1) issues.push(name+' touches '+id)
        }
      }
      return items.map(([,r])=>[r.x,r.y,r.width,r.height])
    }
    const before = measure()
    const selectors = ['#gold','#wave span','#wave b','#lives','#profileName']
    const nodes = selectors.map(s=>document.querySelector(s))
    const text = nodes.map(el=>el.textContent)
    const label = nodes.at(-1)
    if (label.textContent.startsWith('Гость') && label.scrollWidth>label.clientWidth+1) issues.push('guest save status truncated')
    nodes.forEach((el,i)=>{ el.textContent = ['12560','19','19','1','ДлинноеИмяИгрока · Сохранение…'][i] })
    if (JSON.stringify(before)!==JSON.stringify(measure())) issues.push('counter size changed')
    nodes.forEach((el,i)=>{ el.textContent = text[i] })
    return issues
  })
  assert.deepEqual(issues,[],JSON.stringify(page.viewportSize())+' '+issues)
}
async function checkSheet() {
  const issues = await page.evaluate(()=>{
    const d = document.querySelector('.dialog')
    const sheet = d.querySelector('.sheet')
    const button = d.querySelector('.x')
    const issues = []
    if(sheet.clientWidth+2 < sheet.scrollWidth) issues.push('horizontal overflow '+(sheet.scrollWidth-sheet.clientWidth))
    if(sheet.clientHeight<70) issues.push('no scroll area')
    const r = button.getBoundingClientRect()
    sheet.scrollTop = sheet.scrollHeight
    if(button.getBoundingClientRect().y!==r.y || r.width<31 || r.height<31 ||
      !button.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))) issues.push('close button')
    sheet.scrollTop = 0
    return [d.className,issues]
  })
  assert.deepEqual(issues[1],[],issues[0]+' '+JSON.stringify(page.viewportSize())+' '+issues[1])
}
try {
  await serveBuild(page,'https://ui.test','build/vk',errors)
  await page.route('**/api/web/options',route=>route.fulfill({json:{providers:[]}}))
  await page.addInitScript(()=>{Date.now=()=>Date.UTC(2026,11,14)})
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.goto('https://ui.test/index.html')
  await page.waitForSelector('#boot',{state:'detached',timeout:45000})
  await tap('.home .primary')
  assert.equal(await page.locator('.card.locked').count(),16)
  const cards = () => page.locator('.card:visible').evaluateAll(list=>list.map(b=>b.dataset.type))
  const first = ['archer','cannon','frost','storm']
  assert.deepEqual(await cards(),first)
  await tap('#swapPrev')
  assert.deepEqual(await cards(),['wisp','lotus','phoenix','void'])
  await tap('#swap')
  assert.deepEqual(await cards(),first)
  await tap('#swap')
  assert.deepEqual(await cards(),['venom','grove','solar','quake'])
  await tap('[data-type=venom]')
  await checkSheet()
  await tap('.preview .x')
  assert.equal(await page.locator('.card.locked').count(),16)
  await tap('#swapPrev')
  for (const [w,h] of sizes) {
    await viewport(w,h)
    await checkHud()
  }
  console.log('PASS HUD',sizes.length,'viewports, counters, long nickname and seasonal badge')
  const arrow = await box('#swap')
  await page.keyboard.press('ArrowLeft')
  await settle()
  assert.deepEqual(await cards(),['phoenix','void'])
  assert.deepEqual(await box('#swap'),arrow)
  await page.keyboard.press('ArrowRight')
  await settle()
  assert.deepEqual(await cards(),[...first,'venom','grove'])
  console.log('PASS tray order, previous, next, wrapping and fixed arrow positions')
  for (const [width,height] of [[390,844],[568,320],[320,568],[844,390],[1280,720]]) {
    await viewport(width,height)
    await cap('hud-'+width)
    await tap('#playerBtn')
    await checkSheet()
    if (width!==568) assert.ok(await page.locator('.cabinet .sheet').evaluate(s=>s.scrollHeight<=s.clientHeight+1),'guest profile scroll '+width)
    const old = await box('#rename button')
    await page.fill('#nick','Лесной страж')
    await tap('#rename button')
    assert.equal(await page.textContent('#feedback'),'Имя изменено')
    assert.ok(Math.abs((await box('#rename button')).y-old.y)<1,'rename moved controls')
    await tap('#profileShop')
    await checkSheet()
    assert.match(await page.textContent('.storeMode'),/Оплата пока недоступна/)
    assert.equal(await page.locator('#webBuy,#towerBuy').count(),0)
    const prices = await page.locator('.passPreview strong').evaluateAll(items=>items.map(e=>{
      const {right,top}=e.getBoundingClientRect()
      return {right,top}
    }))
    assert.equal(prices.length,2)
    assert.ok(Math.abs(prices[0].right-prices[1].right)<1 || Math.abs(prices[0].top-prices[1].top)<1,'shop price alignment')
    if (width!==568) assert.ok(await page.locator('.market .sheet').evaluate(s=>s.scrollHeight<=s.clientHeight+1),'shop scroll '+width)
    await tap('.market .x')
    await tap('#level')
    await checkSheet()
    const tab = await box('#statsTab')
    await cap('maps-'+width)
    await tap('#statsTab')
    await checkSheet()
    assert.ok(Math.abs((await box('#statsTab')).y-tab.y)<1,'statistics moved tab')
    await tap('#chapter')
    await tap('[data-chapter="9"]')
    await tap('#mapTab')
    assert.equal(await page.locator('[data-lvl]').count(),10)
    await tap('.campaign .x')
    await tap('#scout')
    const portrait = page.locator('.scout .unit img').first()
    await portrait.evaluate(img => img.decode())
    assert.equal(await portrait.evaluate(img => getComputedStyle(img).transform), 'none')
    if (width === 390) await cap('scout')
    await checkSheet()
    await tap('.scout .x')
    await tap('#pause')
    await checkSheet()
    const columns = await page.locator('.pause .button svg').evaluateAll(items=>new Set(items.map(e=>Math.round(e.getBoundingClientRect().left))).size)
    assert.equal(columns,height<=500 ? 2 : 1,'pause icons '+width)
    await cap('pause-'+width)
    for (const [action,mode] of [[6,'atlas'],[7,'mixer'],[8,'help']]) {
      await tap('.pause [data-action="'+action+'"]')
      await checkSheet()
      if (mode==='atlas') {
        assert.equal(await page.locator('[data-preview]').count(),20)
        await page.locator('.atlas article').first().tap({position:{x:120,y:16}})
        await page.waitForSelector('.preview .theatre')
        await tap('.preview .x')
        await tap('[data-preview=phoenix]')
        await tap('[data-stage="4"]')
        await page.waitForTimeout(300)
        await checkSheet()
        assert.equal(await page.locator('.theatre canvas').count(),2)
        await cap('phoenix-'+width)
        await tap('.browse button:last-child')
        await tap('[data-stage="5"]')
        assert.match(await page.textContent('.stageInfo'),/Затмение/)
        await checkSheet()
        await cap('void-'+width)
        await tap('.preview .x')
        await page.waitForSelector('[data-preview=phoenix]')
      }
      if (mode==='mixer') {
        const first = await page.textContent('#skipTrack')
        await tap('#skipTrack')
        assert.notEqual(await page.textContent('#skipTrack'),first)
        await page.locator('#music').fill('46')
        await page.locator('#effects').fill('32')
      }
      await tap('.'+mode+' .x')
    }
    await tap('.pause .primary')
    console.log('PASS touch, modal scrolling, campaign, profile, shop, scout, atlas, mixer, help',width)
  }
  await tap('[data-type=archer]')
  await page.touchscreen.tap(700,223)
  await page.touchscreen.tap(700,223)
  await page.waitForSelector('#upgrade')
  for(const [w,h] of [[390,844],[844,390],[568,320],[320,568],[1280,720]]) {
    await viewport(w,h)
    const r=await box('#inspect')
    assert.ok(r.x>=0 && r.y>=(await box('#playerBtn')).y && r.x+r.width<=w+1 &&
      r.y+r.height<=(await box('#shop')).y,'tower panel '+w)
  }
  await tap('#upgrade')
  await tap('#upgrade')
  await tap('[data-mod="1"]')
  await tap('#inspect .x')
  await tap('#launch')
  await page.waitForSelector('#progress')
  await checkHud()
  await tap('#pause')
  await viewport(390,844)
  await tap('.pause .primary')
  await checkHud()
  assert.deepEqual(errors,[])
  console.log('PASS tower upgrade, specialization, rotation, battle and resume')
} finally { await browser.close() }
