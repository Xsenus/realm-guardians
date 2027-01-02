// ALL-038. Run on Vite builds. One browser storage area, synthetic profiles, no network.
import assert from 'node:assert/strict'
import { join } from 'node:path'
import { createHash } from 'node:crypto'
import { launchBrowser } from './browser.mjs'
import { mockBridge, acceptVK, ready } from './vk-fixture.mjs'
import { notice } from '../server/vk-privacy.js'
import { Game } from '../src/game.js'
import { snapshot } from '../src/save.js'
import { mergeRecords } from '../src/progress.js'
import { checkpoint } from '../src/account.js'

const origin='https://switch.test', url=origin+'/index.html'
const code=id=>id.repeat(32)
const hash=id=>'guardians-profile-'+createHash('sha256').update(id).digest('hex')
const names={A:'Река', B:'Скала'}
function fixture(id,web=false) {
  const n=id==='A'?1:3
  const game=new Game(n)
  game.start()
  for(let i=0;i<18*n;i++)game.update(1/60)
  const profile={time:Date.now()-60000,stars:Array.from({length:100},(_,i)=>i<n?3:0),
    records:mergeRecords({0:{wins:n,kills:n*7}}),battle:snapshot(game)}
  if(web)profile.nickname=names[id]
  return {revision:10*n,profile}
}
async function start(browser,build) {
  const ctx=await browser.newContext({offline:true,reducedMotion:'reduce',serviceWorkers:'block',locale:'ru',viewport:{width:1280,height:720}})
  const errors=[]
  ctx.on('page',p=>p.on('pageerror',e=>errors.push(e.message)))
  ctx.setDefaultTimeout(25000)
  const root=join('build',build+(process.env.BEFORE?'-before':''))
  const api=fn=>ctx.route('**/*',async route=>{
    const req=route.request(), u=new URL(req.url()), path=u.pathname
    if(u.origin===origin) {
      if(path==='/sdk.js')return route.fulfill({contentType:'text/javascript',body:'window.YaGames={init:async()=>window.localSDK}'})
      if(!path.startsWith('/api/'))return route.fulfill({path:join(root,path)})
      try {
        const json=await fn(path,req)
        if(json)return route.fulfill({json})
      } catch(e){errors.push(e.message)}
    }
    errors.push('blocked '+path)
    return route.abort()
  })
  return {ctx,api,async done(){await ctx.close();assert.deepEqual(errors,[])}}
}
async function cabinet(p){
  await p.locator('.home button:has-text(\'Профиль\')').click()
  await p.locator('#nick').waitFor()
}
async function inspect(p,id,key,row,name) {
  await ready(p)
  if(!await p.locator('#nick').count())await cabinet(p)
  await p.waitForFunction(()=>document.querySelector('#profileName')?.textContent.includes('В облаке'))
  const saved=await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key)
  assert.ok(saved,'missing player slot '+id)
  assert.equal(saved.serverRevision,row.revision)
  assert.equal(checkpoint(saved),checkpoint(row.profile))
  const n=id==='A'?1:3
  assert.equal(await p.locator('.medals b').nth(2).innerText(),n+' / 100')
  const label=await p.innerText('.cabinet .kicker')
  assert.ok(label.includes('ID '+(row.id || key.slice(-8)).toUpperCase()),label)
  assert.equal(await p.inputValue('#nick'),name)
  assert.equal(await p.locator('.medals b').nth(1).innerText(),n*3+' / 300')
  console.log(id,label,'rev',row.revision??'SDK','stars',3*n,'frames',saved.battle.frames)
}
async function navigation(p,action){
  await Promise.all([p.waitForEvent('load'),action()])
  await ready(p)
}
async function login(p,id) {
  await cabinet(p)
  assert.equal(await p.inputValue('#nick'),'')
  await p.locator('details:has(#restoreCode) summary').click()
  assert.equal(await p.inputValue('#loginCode'),'')
  await p.fill('#loginCode',code(id))
  await navigation(p,()=>p.click('#login'))
}
async function logout(p) {
  await p.click('#signOut')
  await navigation(p,()=>p.click('#signOut'))
}
async function web(browser) {
  const {ctx,api,done}=await start(browser,'vk')
  const rows={},keys={}
  for(const id of ['A','B']){
    rows[id]={...fixture(id,true),id:'web-'+id,scope:'scope-'+id}
    keys[id]=hash('web:'+code(id))
  }
  const expected=structuredClone(rows)
  const ack=Promise.withResolvers()
  await api(async (path,req)=>{
    if(path==='/api/web/options')return {providers:[]}
    const h=req.headers(),id=['A','B'].find(i=>h.authorization==='Bearer '+code(i))
    const row=rows[id]
    assert.ok(row)
    if(path==='/api/web/session')return row
    assert.equal(h['x-rg-profile'],row.scope)
    if(path==='/api/web/rank')return {}
    if(path==='/api/web/save') {
      const {profile,revision}=req.postDataJSON()
      assert.equal(revision,row.revision)
      row.profile=profile
      row.revision++
      await ack.promise
      return {revision:row.revision}
    }
  })
  const p=await ctx.newPage()
  await p.goto(url)
  await ready(p)
  // Existing, newer local snapshot from before saveId/serverRevision.
  const legacy=structuredClone(rows.A.profile)
  legacy.time+=1000
  await p.evaluate(([k,v])=>localStorage.setItem(k,JSON.stringify(v)),[keys.A,legacy])
  await login(p,'A')
  await inspect(p,'A',keys.A,rows.A,names.A)
  const busy=await ctx.newPage()
  await busy.goto(url)
  await inspect(busy,'A',keys.A,rows.A,names.A)
  await busy.fill('#nick','Река 2')
  await busy.exposeFunction('acceptReply',()=>ack.resolve())
  await busy.evaluate(()=>window.addEventListener('storage',e=>{
    if(e.key==='realm-web-key' && !e.newValue)window.acceptReply()
  }))
  const response=busy.waitForResponse('**/api/web/save')
  await Promise.all([busy.waitForRequest('**/api/web/save'),busy.click('#rename button')])
  expected.A.profile.nickname='Река 2'
  expected.A.revision++
  await busy.fill('#nick','Черновик A')
  await p.bringToFront()
  await logout(p)
  assert.equal((await response).status(),200)
  console.log('A save acknowledged after logout')
  await login(p,'B')
  await inspect(p,'B',keys.B,rows.B,names.B)
  await busy.bringToFront()
  const leaked=await busy.locator('#nick:visible').count()>0 && await busy.inputValue('#nick')==='Черновик A'
  console.log('old tab shows A draft after B login:',leaked)
  if(!leaked) {
    assert.equal(await busy.locator('#profileName:visible, #nick:visible, #signOut:visible').count(),0)
    await busy.keyboard.press('Escape')
    await navigation(busy,()=>busy.click('#webReopen'))
    await inspect(busy,'B',keys.B,rows.B,names.B)
  }
  await busy.close()
  await p.bringToFront()
  await p.reload()
  await inspect(p,'B',keys.B,rows.B,names.B)
  await p.fill('#nick','Черновик B')
  await logout(p)
  await login(p,'A')
  await inspect(p,'A',keys.A,rows.A,'Река 2')
  for(const id of ['A','B']){
    assert.equal(checkpoint(rows[id].profile),checkpoint(expected[id].profile))
    assert.equal(rows[id].revision,expected[id].revision)
    const saved=await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),keys[id])
    assert.equal(checkpoint(saved),checkpoint(expected[id].profile))
  }
  await done()
  assert.equal(leaked,false,'stale A draft remains visible in the other tab')
}
// Provider boundary: the local adapter returns to the real identity callback.
// Two new players can independently skip the tutorial. Audio is device-wide.
async function session(browser) {
  const {ctx,api,done}=await start(browser,'vk')
  let current,logins=0
  const key=id=>hash('web:session:scope-'+id)
  const rows={}
  for(const id of ['A','B']){
    rows[id]={id:'test-'+id,scope:'scope-'+id,revision:4,linked:['yandex'],profile:{
      time:Date.now()-10000,nickname:names[id],stars:Array(100).fill(0),records:{},battle:snapshot(new Game(0))}}
  }
  await api((path,req)=>{
    assert.equal(req.headers().authorization,undefined)
    if(path==='/api/web/options')return {providers:['yandex'],operator:'Тест',contact:'fixture@example.test'}
    if(path==='/api/web/start'){
      assert.equal(req.postDataJSON().mode,'login')
      return {url:url+'?return='+ ++logins+'#identity-success'}
    }
    const row=rows[current]
    if(path==='/api/web/session')return row
    assert.equal(req.headers()['x-rg-profile'],row.scope)
    if(path==='/api/web/logout'||path==='/api/web/rank')return {}
  })
  const p=await ctx.newPage()
  await p.goto(url)
  await ready(p)
  const legacy=structuredClone(rows.A.profile)
  legacy.time+=1000
  legacy.battle.version=1
  for(const t of legacy.battle.towers)delete t.mod
  for(const field of ['frames','waveFrames','casts','builds','reinforcements','specialties'])delete legacy.battle[field]
  await p.evaluate(([k,v])=>localStorage.setItem(k,JSON.stringify(v)),[key('A'),legacy])
  for(const [i,id] of ['A','B','B','A'].entries()){
    if(i===2){
      await p.reload()
      await ready(p)
      await cabinet(p)
    }else{
      current=id
      await cabinet(p)
      assert.equal(await p.inputValue('#nick'),'')
      await p.check('.signins input')
      await navigation(p,()=>p.click('.signins button[value=yandex]'))
    }
    assert.equal(await p.inputValue('#nick'),names[id])
    assert.match(await p.innerText('.cabinet .kicker'),new RegExp('TEST-'+id+'$'))
    assert.equal(await p.locator('#copyKey').count(),0)
    await p.click('.cabinet .x')
    await p.click('.home button:has-text(\'Звук\')')
    if(!i){
      await p.fill('#music','26')
      await p.fill('#effects','68')
      await p.click('.mixer [data-action="0"]')
    }
    assert.equal(await p.inputValue('#music'),'26')
    assert.equal(await p.inputValue('#effects'),'68')
    assert.equal(await p.getAttribute('#sound','aria-pressed'),'false')
    await p.click('.mixer .primary')
    await p.click('.home .primary')
    const coach=await p.isVisible('#hint[data-coach] button')
    assert.equal(coach,i!==3)
    if(!i)await p.click('#hint button')
    const saved=await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key(id))
    assert.equal(checkpoint(saved),checkpoint(rows[id].profile))
    assert.equal(saved.serverRevision,4)
    console.log('session',id,'tutorial',coach,'muted 26/68','rev',saved.serverRevision)
    if(i===0 || i===2){
      await p.click('#playerBtn')
      await logout(p)
    }
  }
  assert.deepEqual(await p.evaluate(keys=>keys.map(k=>localStorage.getItem('realm-tutorial-'+k)),[key('A'),key('B')]),['"closed"',null])
  await done()
}
// VK and OK supply the user at launch. There is no in-game logout.
async function social(browser) {
  const {ctx,api,done}=await start(browser,'vk')
  await api((path,req)=>{
    if(path==='/api/vk/notice')return notice({publisher:{operator:'Тест',contact:'fixture@example.test'}})
    if(path==='/api/vk/session'){
      const q=new URLSearchParams(req.postDataJSON().launch)
      const network=q.get('vk_client'), id=q.get('vk_user_id')==='101'?'A':'B'
      return {...fixture(id),epoch:'epoch00'+id,token:'fixture-'+id,state:{network,owned:[],catalog:{},reserve:0}}
    }
  })
  const p=await ctx.newPage()
  await mockBridge(p)
  const keys=new Set()
  for(const network of ['vk','ok']){
    const nick={}
    for(const id of ['A','B','B','A']){
      const user=id==='A'?101:202
      const key=hash(network+':3:'+user+':live')+(network==='vk'?'-epoch00'+id:'')
      keys.add(key)
      await p.goto(url+'?vk_user_id='+user+'&vk_app_id=3&sign=fixture&vk_client='+network+'&vk_ts='+Math.floor(Date.now()/1000))
      if(network==='vk')await acceptVK(p)
      await inspect(p,id,key,fixture(id),nick[id]||'')
      assert.equal(await p.locator('#signOut').count(),0)
      if(!nick[id]){
        nick[id]=network+' '+names[id]
        await p.fill('#nick',nick[id])
        await p.click('#rename button')
      }
      await p.fill('#nick','Черновик '+id)
    }
  }
  assert.equal(keys.size,4)
  for(const key of keys)assert.ok(await p.evaluate(k=>localStorage.getItem(k),key))
  await done()
}
async function yandex(browser,mode) {
  const {ctx,api,done}=await start(browser,mode)
  const server=mode==='yandex-server', rows={A:fixture('A'),B:fixture('B')}
  const writes=[], nick={}
  let current='A'
  const key=id=>server?'yg-server-fixture'+id:hash('fixture'+id)
  await api((path,req)=>{
    if(path==='/api/yandex/open'){
      assert.equal(req.postDataJSON().player,current)
      return {...rows[current],key:'fixture'+current,reserve:0}
    }
  })
  const p=await ctx.newPage()
  await p.exposeFunction('readFixture',()=>({id:current,profile:rows[current].profile}))
  await p.exposeFunction('saveFixture',(id,data)=>{
    writes.push(id)
    rows[id].profile=data.guardiansProgress
  })
  await p.addInitScript(()=>{
    const handlers={}
    window.choose=event=>handlers[event]()
    window.localSDK={
      environment:{i18n:{lang:'ru'}},serverTime:()=>Date.UTC(2027,0,3),
      EVENTS:{ACCOUNT_SELECTION_DIALOG_OPENED:'open',ACCOUNT_SELECTION_DIALOG_CLOSED:'close'},
      on(event,fn){handlers[event]=fn},
      async getPlayer(){
        const {id}=await window.readFixture()
        return {signature:id,getUniqueID:()=> 'fixture'+id,isAuthorized:()=>true,
          getData:async()=>({guardiansProgress:(await window.readFixture()).profile}),
          setData:async data=>{
            await window.saveFixture(id,data)
            if(window.delayReply)await new Promise(resolve=>{window.finishSave=resolve})
          }}
      },
    }
  })
  await p.goto(url)
  let previous
  for(const id of ['A','B','B','A']){
    if(previous===id)await p.reload()
    else if(previous){
      const before=writes.length
      await p.evaluate(()=>{
        window.choose('open')
        window.finishSave?.()
      })
      assert.equal(await p.evaluate(()=>(document.querySelector('#gameControls')||document.body).inert),true)
      current=id
      await navigation(p,()=>p.evaluate(()=>window.choose('close')))
      assert.ok(writes.slice(before).every(w=>w===id),'write after SDK selection')
    }
    const row=fixture(id)
    if(!server)delete row.revision
    await inspect(p,id,key(id),row,nick[id]||'')
    if(!nick[id]){
      nick[id]=names[id]
      if(!server && id==='A')await p.evaluate(()=>{window.delayReply=true})
      await p.fill('#nick',nick[id])
      await p.click('#rename button')
      if(!server && id==='A')await p.waitForFunction(()=>!!window.finishSave)
    }
    await p.fill('#nick','Черновик '+id)
    previous=id
  }
  for(const id of ['A','B'])assert.equal(checkpoint(rows[id].profile),checkpoint(fixture(id).profile))
  await done()
}
const browser=await launchBrowser(['--enable-unsafe-swiftshader','--disable-background-networking','--host-resolver-rules=MAP * ~NOTFOUND'])
try {
  const modes=process.argv.slice(2)
  for(const mode of modes.length?modes:['web','session','social','yandex-ads','yandex','yandex-server']){
    console.log(mode)
    if(mode==='web')await web(browser)
    else if(mode==='session')await session(browser)
    else if(mode==='social')await social(browser)
    else await yandex(browser,mode)
    console.log('PASS',mode)
  }
} finally {await browser.close()}
