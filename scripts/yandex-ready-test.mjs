// Run directly against an existing Yandex upload ZIP. All requests stay inside Playwright.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, sep } from 'node:path'
import { launchBrowser } from './browser.mjs'

const [file='release/game.zip',...selected]=process.argv.slice(2)
const cases=['fast','delay','script-delay','reject-retry','missing','empty','late','script-late','paused','overlap','hidden','mobile']
const root=mkdtempSync(join(tmpdir(),'yg-ready-'))
const origin='https://r20.test', url=origin+'/game/index.html'
const button='.home .primary'
// Capture the state synchronously inside ready(), before Playwright can auto-wait for input.
function install({name,button}){
  const trace=window.trace=[]
  const log=window.log=(event,details={})=>trace.push({event,ms:Math.round(performance.now()),...details})
  const handlers={}
  window.api=event=>{ log(event); handlers[event]() }
  window.hide=hidden=>{
    Object.defineProperty(document,'hidden',{configurable:true,value:hidden})
    log(hidden?'hidden':'shown')
    document.dispatchEvent(new Event('visibilitychange'))
  }
  if(name==='hidden')window.hide(true)
  const sdk={
    environment:{i18n:{lang:'ru'}},
    serverTime:()=>Date.UTC(2027,0,3),
    on(event,handler){handlers[event]=handler},
    async getPlayer(){
      log('player')
      if(name==='paused'||name==='overlap')await new Promise(resolve=>{window.releasePlayer=resolve})
      return {getUniqueID:()=> 'synthetic-r20',getData:async()=>({}),setData:async()=>{}}
    },
    features:{
      LoadingAPI:{ready(){
        const b=document.querySelector(button)
        const rect=b?.getBoundingClientRect()
        const x=rect && rect.left+rect.width/2, y=rect && rect.top+rect.height/2
        const hit=rect && document.elementFromPoint(x,y)
        const unlocked=!!(b && !b.disabled && !b.closest('[inert],[hidden]') && b.contains(hit) &&
          b.checkVisibility({opacityProperty:true,visibilityProperty:true}) && typeof b.onclick==='function')
        log('ready',{loader:!!document.querySelector('#boot'),hidden:document.hidden,inert:document.body.inert,
          unlocked,x,y,hit:hit?.tagName,fonts:document.fonts.status})
        if(name==='fast' && unlocked){
          hit.click()
          log('inline-click',{field:document.querySelector('#modal').hidden && !document.querySelector('#hud').inert})
        }
      }},
      GameplayAPI:{start(){log('start')},stop(){log('stop')}}
    }
  }
  window.makeSDK=()=>({async init(){
    log('init')
    if(name==='reject-retry' && !sessionStorage.retried){
      sessionStorage.retried='yes'
      log('reject')
      throw Error('synthetic failure')
    }
    if(name==='empty')return null
    if(name==='delay'||name==='late')await new Promise(resolve=>{window.releaseInit=resolve})
    log('resolved')
    return sdk
  }})
}

async function check(browser,name){
  const mobile=name==='mobile'
  const p=await browser.newPage({locale:'ru-RU',viewport:mobile?{width:390,height:844}:{width:1280,height:720},
    reducedMotion:'reduce',isMobile:mobile,hasTouch:mobile,serviceWorkers:'block',offline:true})
  p.setDefaultTimeout(26000)
  const errors=[], result={name,requests:0}
  p.on('pageerror',err=>errors.push(err.message))
  const script=Promise.withResolvers()
  const trace=()=>p.evaluate(()=>window.trace)
  const events=async()=> (await trace()).map(e=>e.event)
  const ready=()=>p.waitForFunction(()=>window.trace.some(e=>e.event==='ready'))
  const boot=()=>p.waitForFunction(()=>!document.querySelector('#boot'))
  await p.addInitScript(install,{name,button})
  await p.route('**/*',async r=>{
    const u=new URL(r.request().url())
    if(u.origin===origin && u.pathname==='/sdk.js'){
      result.requests++
      if(name==='missing')return r.abort('failed')
      if(name==='script-delay'||name==='script-late')await script.promise
      return r.fulfill({contentType:'text/javascript',body:'window.YaGames=window.makeSDK()'})
    }
    if(u.origin===origin && u.pathname.startsWith('/game/')){
      const path=join(root,u.pathname.slice(6))
      if(path.startsWith(root+sep) && existsSync(path))return r.fulfill({path})
    }
    errors.push('blocked unexpected resource: '+u.pathname)
    return r.abort()
  })
  try {
    await p.goto(url,{waitUntil:'commit'})
    if(name==='script-delay'){
      await p.waitForFunction(()=>document.querySelector('#boot') && !document.querySelector('#assetRetry'))
      await p.waitForTimeout(300)
      assert.deepEqual(await events(),[])
      script.resolve()
    }
    if(name==='delay'||name==='late'){
      await p.waitForFunction(()=>window.releaseInit)
      await p.waitForTimeout(800)
      assert.deepEqual(await events(),['init'])
      assert.ok(await p.locator('#boot').isVisible())
      assert.equal(await p.locator(button).count(),0)
      if(name==='delay')await p.evaluate(()=>window.releaseInit())
    }
    if(['reject-retry','missing','empty','late','script-late'].includes(name)){
      await p.waitForFunction(()=>document.querySelector('#boot button.primary')||!document.querySelector('#boot'))
      result.promptMs=await p.evaluate(()=>Math.round(performance.now()))
      result.prompt=await p.locator('#boot button').allTextContents()
      assert.deepEqual(result.prompt,['Повторить','Играть локально'])
      if(name==='missing')assert.ok(result.promptMs<9500,'script failed but we waited for the init timeout')
      if(name==='late'||name==='script-late')assert.ok(result.promptMs>=9900,'abandoned a pending SDK before timeout')
      assert.ok(!(await events()).some(e=>['ready','player','start'].includes(e)))
      if(name==='reject-retry'){
        result.firstDocument=await trace()
        assert.deepEqual(await events(),['init','reject'])
        await Promise.all([p.waitForEvent('framenavigated'),p.locator('#boot button.primary').click()])
      } else {
        await p.locator('#boot button:not(.primary)').click()
        await boot()
        if(name==='late')await p.evaluate(()=>window.releaseInit())
        if(name==='script-late'){
          script.resolve()
          await p.waitForFunction(()=>!!window.YaGames)
        }
        await p.locator(button).click()
        await p.waitForTimeout(250)
        assert.equal(await p.locator('#launch').isVisible(),true)
        assert.deepEqual(await events(),name==='late'?['init','resolved']:['missing','script-late'].includes(name)?[]:['init'])
        assert.equal(await p.locator('#marketBtn').isDisabled(),true)
        assert.equal(result.requests,1)
        return
      }
    }
    if(name==='paused'||name==='overlap'){
      await p.waitForFunction(()=>window.releasePlayer)
      await p.evaluate(()=>{window.api('game_api_pause');window.releasePlayer()})
      await boot()
      result.blocked=await trace()
      assert.ok(await p.evaluate(()=>document.querySelector('#gameControls').inert && !document.body.inert))
      if(name==='overlap'){
        await p.evaluate(()=>{window.hide(true);window.api('game_api_resume')})
        result.stillHidden=await trace()
        await p.evaluate(()=>window.hide(false))
      } else await p.evaluate(()=>window.api('game_api_resume'))
    }
    if(name==='hidden'){
      await boot()
      result.blocked=await trace()
      await p.evaluate(()=>window.hide(false))
    }
    await ready()
    const at=(await trace()).find(e=>e.event==='ready')
    assert.equal(at.loader,false,'ready with loader')
    assert.equal(at.hidden,false,'ready in background')
    assert.equal(at.inert,false,'ready with inert controls')
    assert.equal(at.unlocked,true,'first action is not reachable at ready')
    for(const group of [result.blocked,result.stillHidden])if(group)assert.ok(!group.some(e=>e.event==='ready'))
    if(name==='fast'){
      assert.equal((await trace()).find(e=>e.event==='inline-click')?.field,true)
    } else {
      assert.ok(!(await events()).includes('start'))
      if(mobile)await p.touchscreen.tap(at.x,at.y)
      else await p.mouse.click(at.x,at.y)
    }
    await p.waitForFunction(()=>window.trace.some(e=>e.event==='start'))
    assert.ok(await p.locator('#launch').isVisible())
    assert.ok(await p.evaluate(()=>document.querySelector('#modal').hidden && !document.querySelector('#hud').inert))
    await p.evaluate(()=>{
      window.api('game_api_pause')
      window.api('game_api_pause')
      window.dispatchEvent(new Event('blur'))
      window.hide(true)
      window.api('game_api_resume')
      window.hide(false)
    })
    assert.equal((await events()).filter(e=>e==='start').length,1)
    await p.evaluate(()=>{
      window.dispatchEvent(new Event('focus'))
      window.api('game_api_resume')
      window.dispatchEvent(new Event('pagehide'))
      window.dispatchEvent(new Event('pageshow'))
    })
    assert.deepEqual((await events()).filter(e=>['init','resolved','player','ready','start','stop'].includes(e)),
      ['init','resolved','player','ready','start','stop','start','stop','start'])
    assert.equal(result.requests,name==='reject-retry'?2:1)
  } catch(e) {
    result.failure=e.message
  } finally {
    script.resolve()
    result.trace=await trace().catch(()=>[])
    result.errors=errors
    result.pass=!result.failure && !errors.length
    console.log(JSON.stringify(result))
    if(!result.pass)process.exitCode=1
    await p.close()
  }
}
let browser
try {
  execFileSync('python3',['-B','-m','zipfile','-e',file,root])
  const html=readFileSync(join(root,'index.html'),'utf8')
  assert.equal(html.match(/src="\/sdk\.js"/g)?.length,1)
  assert.ok(html.indexOf('src="/sdk.js"')<html.indexOf('type="module"'))
  assert.ok(!existsSync(join(root,'sdk.js')))
  browser=await launchBrowser(['--enable-unsafe-swiftshader','--disable-background-networking','--host-resolver-rules=MAP * ~NOTFOUND'])
  console.log(JSON.stringify({file,sha256:createHash('sha256').update(readFileSync(file)).digest('hex'),browser:browser.version()}))
  for(const name of selected.length?selected:cases){
    assert.ok(cases.includes(name))
    await check(browser,name)
  }
} finally {
  await browser?.close()
  rmSync(root,{recursive:true,force:true})
}
