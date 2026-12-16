import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
import { launchBrowser, serveBuild } from './browser.mjs'
import { androidRubles } from '../src/products.js'

const origin = 'http://127.0.0.1:38473'
const browser = await launchBrowser(['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
const page = await browser.newPage({ viewport:{width:844,height:390}, hasTouch:true, isMobile:true })
page.setDefaultTimeout(7000)
const errors = []
page.on('pageerror', error => errors.push(error.message))
await mkdir('test-results/android-shop',{recursive:true})
const capture = name => page.screenshot({path:'test-results/android-shop/'+name+'.png'})
try {
  await page.addInitScript(() => {
    window.shows = []
    window.Capacitor = {
      PluginHeaders:[{name:'RuStoreGame',methods:['channel','show','browser'].map(name => ({name,rtype:'promise'}))}],
      nativePromise:async (_,method,options) => {
        if (method === 'channel') return {channel:'demo'}
        if (method !== 'show') throw Error('Unexpected external call')
        window.shows.push(options)
        return {shown:true,rewarded:true}
      },
    }
  })
  await serveBuild(page,origin,'build/android',errors)
  await page.goto(origin+'/index.html',{waitUntil:'domcontentloaded'})
  const shop = async () => {
    await page.waitForSelector('#boot',{state:'detached',timeout:45000})
    await page.locator('.home [data-action]').filter({hasText:'Магазин'}).tap({timeout:15000})
  }
  const buy = id => page.locator('[data-buy="'+id+'"]')
  const confirm = () => page.getByText('Получить без списания',{exact:true}).tap()
  await shop()
  await page.getByText(/^Тестовый магазин/).waitFor()
  await capture('shop')
  for (const [id,rubles] of Object.entries(androidRubles)) assert.equal((await buy(id).innerText()).trim(),rubles+' ₽')
  await buy('tower_pass').tap()
  await capture('order')
  await page.getByText('Отмена',{exact:true}).tap()
  assert.equal(await page.locator('.product.purchased').count(),0)
  await page.locator('#reward').tap()
  await page.getByText('Разрешить рекламу',{exact:true}).tap()
  await page.locator('#reward').tap()
  await page.getByText(/К бою добавлено 60/).waitFor()
  assert.deepEqual(await page.evaluate(() => window.shows),[{rewarded:true,consent:true}])
  for (const id of [...Object.keys(androidRubles),'reserve_100']) {
    await buy(id).tap()
    await confirm()
    await page.locator('.offers-list').waitFor()
  }
  assert.equal(await page.locator('.product.purchased').count(),4)
  await page.locator('#withdraw').tap()
  await page.getByText(/Из резерва взято 100/).waitFor()
  await page.reload({waitUntil:'domcontentloaded'})
  await shop()
  await page.locator('.product.purchased').first().waitFor()
  assert.equal(await page.locator('.product.purchased').count(),4)
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('rg-android-demo-demo')).reserve),6100)
  for (const width of [568,844,1280]) {
    await page.setViewportSize({width,height:width===568?320:width===844?390:720})
    assert(await page.locator('#offers').evaluate(el => el.scrollWidth<=el.clientWidth+1))
    await capture('restored-'+width)
  }
  assert.deepEqual(errors,[])
  console.log('PASS Android demo: consent, reward, 8 items, repeat, reserve, reload and narrow layouts')
} catch (error) {
  await capture('error')
  console.error(errors.slice(0,3),(await page.locator('body').innerText()).slice(0,350))
  throw error
} finally {
  await browser.close()
}
