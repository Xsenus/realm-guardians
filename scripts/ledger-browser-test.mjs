// Unpack only the review ZIP made with RG_YANDEX_API_ORIGIN=https://ledger.test.
// This double tests the browser contract, never the server, credentials or real billing.
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { productIds } from '../src/products.js'
import { launchBrowser, serveBuild } from './browser.mjs'

const root = mkdtempSync(join(tmpdir(),'rg-ledger-'))
const browser = await launchBrowser(['--enable-unsafe-swiftshader'])
try {
  execFileSync('python3',['-m','zipfile','-e','build/game-server-review.zip',root])
  const page = await browser.newPage({viewport:{width:844,height:390},hasTouch:true})
  const errors = []
  page.on('pageerror',e=>errors.push(e.message))
  const sdk = `window.YaGames={init:async()=>({
    environment:{i18n:{lang:'ru'}},
    getPlayer:async({signed})=>({signature:signed?'fixture':''}),
    getPayments:async({signed})=>signed&&({
      getPurchases:async()=>({signature:'inventory'}),
      getCatalog:async()=>${JSON.stringify(productIds)}.map(id=>({
        id,priceValue:'40',priceCurrencyCode:'YAN',getPriceCurrencyImage:()=>'/products/no_ads.png'
      })),
      purchase:async({developerPayload,id})=>({signature:developerPayload+'/'+id}),
      consumePurchase:async token=>{window.consumed=token}
    })
  })}`
  await serveBuild(page,'https://game.test',root,errors,sdk)
  let reserve = 0, revision = 0, profile = null, purchases = 0
  await page.route('https://ledger.test/api/yandex/*',route=>{
    const request = route.request()
    const headers = {'Access-Control-Allow-Origin':'https://game.test','Access-Control-Allow-Headers':'content-type'}
    if (request.method()==='OPTIONS') return route.fulfill({headers,status:204})
    const data = request.postDataJSON()
    assert.equal(data.player,'fixture')
    const action = request.url().split('/').pop()
    const consume = []
    assert(['open','save','restore','purchase','withdraw'].includes(action))
    if (action!=='open') assert.equal(data.key,'test-user')
    if (action==='save' || action==='withdraw') {
      assert.equal(data.revision,revision)
      profile=data.profile
      revision++
      if (action==='withdraw') {
        reserve-=100
        profile.battle.gold+=100
        profile.battle.reinforcements+=100
      }
    }
    if (action==='purchase') {
      assert.equal(data.receipt,'rg1.test-user/reserve_500')
      purchases++
      reserve+=500
      consume.push('confirmed')
    }
    if (action==='restore') assert.equal(data.receipt,'inventory')
    return route.fulfill({headers,json:{key:'test-user',profile,revision,reserve,owned:[],consume}})
  })
  await page.goto('https://game.test/index.html')
  const shop = async () => {
    await page.locator('.home .primary').tap()
    await page.locator('#marketBtn').tap()
    assert.equal(await page.locator('[data-buy]').count(),6)
  }
  await shop()
  await page.locator('[data-buy=reserve_500]').tap()
  await page.waitForFunction(()=>window.consumed==='confirmed')
  await page.locator('#withdraw').tap()
  await page.locator('#reserve').filter({hasText:'400'}).waitFor()
  await page.reload()
  await shop()
  assert.equal(await page.textContent('#gold'),'350')
  assert.equal(await page.textContent('#reserve'),'400')
  assert.equal(purchases,1)
  assert.deepEqual(errors,[])
  console.log('PASS · review ZIP, simulated SDK and ledger, price list, consume, withdrawal, restore')
} finally {
  await browser.close()
  rmSync(root,{recursive:true,force:true})
}
