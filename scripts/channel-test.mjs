// Offline acceptance for the three dedicated Vite builds. No deploy or real SDK host.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { launchBrowser } from './browser.mjs'
import { acceptVK, mockBridge, ready } from './vk-fixture.mjs'
import { notice } from '../server/vk-privacy.js'
import { checkpoint } from '../src/account.js'
import { save } from '../server/store.js'

const origin='https://game.test'
const names=['vk-game','ok-game','web']
for (const mode of names) {
  const dir='build/'+mode
  const files=readdirSync(dir,{recursive:true,withFileTypes:true}).filter(f=>f.isFile())
  const all=files.filter(f=>/\.(?:js|css|html|txt)$/.test(f.name))
    .map(f=>readFileSync(join(f.parentPath,f.name),'utf8')).join('\n')
  assert.doesNotMatch(all,/YaGames\.init|RuStoreGame|\/sdk\.js|https?:\/\/[\w.-]+\.test\b|sourceMappingURL=|\/api\/(rustore|yandex)\//)
  for (const marker of ['VKWebAppInit','VKWebAppShowNativeAds','@vkontakte/vk-bridge','/api/vk/'])
    assert.equal(all.includes(marker),mode!=='web',mode+' '+marker)
  for (const marker of ['realm-web-key','auth.robokassa.ru','strazhi-rubezha.ru/shop','.online/recover'])
    assert.equal(all.includes(marker),mode==='web',mode+' '+marker)
  console.log('PASS files',mode,files.length)
}

const errors=[]
const browser=await launchBrowser(['--enable-unsafe-swiftshader','--disable-background-networking','--host-resolver-rules=MAP * ~NOTFOUND'])
const context=await browser.newContext({offline:true,serviceWorkers:'block',locale:'ru',viewport:{width:1280,height:720}})
context.setDefaultTimeout(35000)
const rows={vk:{revision:4},ok:{revision:14}}
const slot=network=>'guardians-profile-'+createHash('sha256').update(network+':3:20:live').digest('hex')+
  (network==='vk'?'-sample-vk':'')
async function launch(mode,network,platform='mobile_android',failInit=false) {
  const p=await context.newPage()
  p.on('pageerror',e=>errors.push(e.message))
  if(network)await mockBridge(p,{failInit})
  if(network==='ok' && platform!=='mobile_android')await p.clock.install()
  const calls=[]
  await p.route('**/*',async route=>{
    const req=route.request(),url=new URL(req.url()),path=url.pathname
    if(url.origin!==origin){errors.push('external request');return route.abort()}
    if(!path.startsWith('/api/'))return route.fulfill({path:join('build',mode,path)})
    calls.push(path)
    if(!network && mode==='web' && path==='/api/web/options')return route.fulfill({json:{providers:[]}})
    if(network && mode===network+'-game' && !failInit){
      const row=rows[network],token='fixture-'+network
      if(network==='vk' && path==='/api/vk/notice')
        return route.fulfill({json:notice({publisher:{operator:'Тест',contact:'qa@example.test'}})})
      if(path==='/api/vk/session'){
        // An existing reserve keeps the shop available for inspection even
        // when this platform cannot advertise or start a new order.
        const state={network,owned:['campaign_pass'],reserve:100,sandbox:false,catalog:{reserve_100:7}}
        return route.fulfill({json:{...row,token,epoch:'sample-vk',state}})
      }
      if(path==='/api/vk/save'){
        assert.equal(req.headers().authorization,'Bearer '+token)
        const ack=await save({async query(sql,[player,data,rev]){
          assert.match(sql,/^UPDATE guardians.players SET profile=/)
          assert.equal(player,network)
          assert.equal(rev,row.revision)
          row.profile=structuredClone(data)
          return {rows:[{revision:++row.revision}]}
        }},{player:network},req.postDataJSON())
        return route.fulfill({json:ack})
      }
    }
    errors.push(path)
    return route.abort()
  })
  const query=network?'?vk_client='+network+'&vk_user_id=20&vk_app_id=3&sign=fixture&vk_platform='+platform+'&vk_ts='+Math.floor(Date.now()/1000):''
  await p.goto(origin+'/index.html'+query)
  if(failInit || (network?network+'-game':'web')!==mode){
    await p.locator('#boot button').waitFor()
    assert.match(await p.innerText('#boot'),/Повторить/)
    assert.deepEqual(calls,[])
    assert.equal(await p.locator('#homeSave,#nick,#loginCode').count(),0)
    await p.close()
    console.log('PASS blocked',mode,network,failInit?'failed init':'wrong wrapper')
    return
  }
  if(network==='vk')await acceptVK(p)
  await ready(p)
  if(network)await p.waitForFunction(()=>document.querySelector('#profileName').textContent.includes('В облаке'))
  return p
}
try {
  for(const net of ['vk','ok']){
    const mode=net+'-game',row=rows[net]
    const p=await launch(mode,net)
    await p.click('.home .primary')
    if(await p.isVisible('#hint button'))await p.click('#hint button')
    const saved=p.waitForResponse('**/api/vk/save')
    await p.evaluate(()=>{
      document.querySelector('#launch').click()
      document.querySelector('#pause').click()
    })
    assert.equal((await saved).status(),200)
    await p.waitForFunction(()=>document.querySelector('#profileName').textContent.includes('В облаке'))
    assert.equal(row.profile.battle.wave,1)
    const expected=structuredClone(row)
    await p.close()
    const q=await launch(mode,net,'mobile_iphone')
    assert.match(await q.innerText('.home .primary'),/Продолжить бой/)
    const local=await q.evaluate(k=>JSON.parse(localStorage.getItem(k)),slot(net))
    assert.equal(local.serverRevision,expected.revision)
    assert.equal(checkpoint(local),checkpoint(expected.profile))
    await q.locator('.home').getByRole('button',{name:'Профиль',exact:true}).click()
    assert.match(await q.innerText('.cabinet'),/Все главы открыты навсегда/)
    assert.equal(await q.locator('#loginCode,#signOut').count(),0)
    await q.click('.cabinet .x')
    if(net==='ok')await q.clock.fastForward(31000)
    await q.locator('.home').getByRole('button',{name:'Магазин',exact:true}).click()
    await q.locator('.market').waitFor()
    assert.equal(await q.textContent('#reserve'),'100')
    assert.equal(await q.locator('[data-buy]').count(),0)
    if(net==='ok')assert.equal(await q.locator('#reward').count(),0)
    assert.deepEqual(row,expected)
    await q.close()
    console.log('PASS resumed',net,'revision',expected.revision,'rights retained, iOS checkout absent')
  }
  // Unknown platform values must not opt into the Android WebView path.
  for(const platform of ['web','mobile_android_ok']){
    const page=await launch('ok-game','ok',platform)
    await page.clock.fastForward(31000)
    await page.locator('.home').getByRole('button',{name:'Магазин',exact:true}).click()
    await page.locator('.market').waitFor()
    assert.equal(await page.textContent('#reserve'),'100')
    assert.equal(await page.locator('#reward,[data-buy]').count(),0)
    assert.ok(!await page.evaluate(()=>window.calls.some(c=>/Ads?$|OrderBox$/.test(c))))
    await page.close()
    console.log('PASS OK',platform,'no native ads or checkout after delay')
  }
  const web=await launch('web')
  await web.locator('.home').getByRole('button',{name:'Профиль',exact:true}).click()
  assert.equal(await web.locator('#loginCode').count(),1)
  assert.doesNotMatch(await web.innerText('.cabinet'),/Все главы открыты навсегда/)
  await web.close()
  await launch('ok-game','ok','mobile_android',true)
  await launch('ok-game','vk')
  await launch('vk-game','ok')
  await launch('vk-game',null)
  await launch('web','vk')
  assert.deepEqual(errors,[])
} finally { await browser.close() }
