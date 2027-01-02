// Local VK gallery. Seed only a simulation checkpoint, never a real profile.
import assert from 'node:assert/strict'
import { mkdirSync } from 'node:fs'
import { launchBrowser, serveBuild } from './browser.mjs'
import { mockBridge, acceptVK, ready } from './vk-fixture.mjs'
import { notice } from '../server/vk-privacy.js'
import { run } from './strategy.mjs'
import plans from './plans.mjs'
import { snapshot } from '../src/save.js'

const browser = await launchBrowser(['--enable-unsafe-swiftshader'])
const errors = []
mkdirSync('promo/vk',{recursive:true})
try {
  for (const [index, wave] of [[0,4],[12,6],[20,8],[58,9],[99,15]]) {
    let battle
    run(index,plans[index],true,(game,n)=>{
      if (n===wave) battle=snapshot(game)
    })
    assert.ok(battle)
    const page=await browser.newPage({viewport:{width:1200,height:600},reducedMotion:'reduce'})
    page.setDefaultTimeout(60000)
    page.on('pageerror',e=>errors.push(e.message))
    await serveBuild(page,'https://vk.test','build/vk',errors)
    await mockBridge(page)
    const state={catalog:{},owned:[],reserve:0,network:'vk',paid:false}
    const profile={time:1,stars:Array(index).fill(3),records:{},battle}
    const responses={
      notice:notice({publisher:{operator:'Студия',contact:'help@example.org'}}),
      session:{epoch:'gallery',token:'fixture',revision:0,state,profile},
      state, save:{revision:1},
    }
    await page.route('**/api/vk/*',route=>route.fulfill({json:responses[route.request().url().split('/').pop()]}))
    await page.goto('https://vk.test/index.html?vk_user_id=20&vk_app_id=3&sign=fixture&vk_client=vk')
    await acceptVK(page)
    await ready(page)
    await page.locator('.home .primary').click()
    assert.equal(await page.innerText('#level small'),'Уровень '+(index+1))
    await page.locator('#launch').click()
    await page.waitForFunction(() => {
      const key = Object.keys(localStorage).find(k=>k.startsWith('guardians-profile-'))
      return JSON.parse(localStorage.getItem(key))?.battle?.spawned >= 4
    })
    const path='promo/vk/map-'+(index+1)+'.jpg'
    await page.mouse.move(0,0)
    await page.screenshot({path,quality:94})
    console.log(path)
    await page.close()
  }
  assert.deepEqual(errors,[])
} finally {
  await browser.close()
}
