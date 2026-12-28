// Play the last frames of a real first-map solution in the shipped client.
import assert from 'node:assert/strict'
import { run } from './strategy.mjs'
import plans from './plans.mjs'
import { snapshot } from '../src/save.js'
import { serveBuild } from './browser.mjs'
import { mockBridge, ready, acceptVK } from './vk-fixture.mjs'
import { notice } from '../server/vk-privacy.js'

export async function checkTransition(browser,root,errors) {
  let battle
  const result = run(0,plans[0])
  run(0,plans[0],true,null,(game,wave)=>{
    if (wave === game.level.waves && game.frames === Math.round(result.seconds*60)-14) battle = snapshot(game)
  })
  assert.ok(battle)
  const page = await browser.newPage({ viewport:{ width:844,height:390 },reducedMotion:'reduce' })
  page.on('pageerror',error=>errors.push(error.message))
  await serveBuild(page,'https://game.test',root,errors)
  await mockBridge(page)
  await page.addInitScript(() => {
    const now = Date.now()
    window.applied = 0
    Date.now = () => now + window.applied
    window.ads = []
    window.AndroidBridge.VKWebAppShowNativeAds = raw => {
      const payload = JSON.parse(raw)
      const layer = document.querySelector('#vkTransition')
      window.ads.push({ format:payload.ad_format,loading:layer?.innerText,visible:layer?.getBoundingClientRect().width })
      setTimeout(()=>window.emitVK('VKWebAppShowNativeAdsResult',{ result:true,request_id:payload.request_id }),25)
    }
  })
  const state = { catalog:{},owned:[],reserve:0,network:'vk',sandbox:false }
  const responses = {
    notice:notice({publisher:{operator:'Студия',contact:'help@example.org'}}),
    session:{token:'test',epoch:'fixture',revision:1,state,profile:{time:10,stars:[],records:{},battle}},
    state,save:{revision:2},
  }
  let available = false
  await page.route('**/api/vk/*',route => {
    const name = route.request().url().split('/').pop()
    if (!available) return route.fulfill({status:503,json:{}})
    return route.fulfill({json:responses[name]})
  })
  await page.goto('https://game.test/index.html?vk_user_id=20&vk_app_id=3&sign=fixture&vk_client=vk')
  await page.locator('#vkRetry').waitFor()
  assert.equal(await page.locator('#vkDemo,.home').count(),0)
  available = true
  await page.locator('#vkRetry').click()
  await acceptVK(page)
  await ready(page)
  await page.locator('.home .primary').click()
  await page.locator('.won').waitFor()
  assert.deepEqual(await page.evaluate(()=>window.ads),[])
  await page.evaluate(()=>{ window.applied = 91_000 })
  await page.locator('.won .primary').click()
  await page.locator('#launch').waitFor()
  assert.deepEqual(await page.evaluate(()=>window.ads),[{ format:'interstitial',loading:'Загружаем…',visible:844 }])
  assert.equal(await page.locator('#vkTransition').count(),0)
  assert.equal(await page.evaluate(()=>document.body.inert),false)
  await page.close()
  console.log('VK notice recovery, saved battle, victory and visible ad transition OK')
}
