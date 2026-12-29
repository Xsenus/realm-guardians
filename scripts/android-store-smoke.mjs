import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
import { launchBrowser, serveBuild } from './browser.mjs'
import { androidRubles } from '../src/products.js'

const origin = 'http://127.0.0.1:38473'
const browser = await launchBrowser(['--use-angle=swiftshader','--enable-unsafe-swiftshader'])
const page = await browser.newPage({ viewport:{width:844,height:390}, hasTouch:true, isMobile:true })
page.setDefaultTimeout(7000)
page.setDefaultNavigationTimeout(45000)
const errors = []
page.on('pageerror', error => errors.push(error.message))
await mkdir('test-results/android-shop',{recursive:true})
const capture = name => page.screenshot({path:'test-results/android-shop/'+name+'.png',animations:'disabled'})

async function checkStoreForm() {
  const store = await browser.newPage({viewport:{width:568,height:320},hasTouch:true,isMobile:true})
  store.setDefaultNavigationTimeout(45000)
  store.on('pageerror',error=>errors.push(error.message))
  await serveBuild(store,origin,'build/android',errors)
  await store.addInitScript(prices => {
    window.opened = []
    window.ordered = false
    window.granted = false
    window.Capacitor = {
      PluginHeaders:[
        {name:'RuStoreGame',methods:['channel','browser','show'].map(name=>({name,rtype:'promise'}))},
        {name:'CapacitorHttp',methods:[{name:'post',rtype:'promise'}]},
      ],
      nativePromise:async (plugin,method,params) => {
        if (plugin==='RuStoreGame' && method==='channel') return {channel:'store'}
        if (plugin==='RuStoreGame' && method==='browser') {
          window.opened.push(params.url)
          return {}
        }
        if (plugin==='CapacitorHttp' && method==='post' && params.data.channel==='live') {
          const base = 'https://strazhi-rubezha.ru/api/rustore/'
          if (params.url===base+'state') return {status:200,data:{
            publisher:{operator:'Example',contact:'help@example.org'},provider:'yookassa',
            prices,accepting:true,test:false,known:window.ordered,reserve:0,
            owned:window.granted?['no_ads']:[],pending:window.ordered && !window.granted?['no_ads']:[],
          }}
          const {sku,rubles,email,savedCode,terms} = params.data
          if (params.url===base+'checkout' && sku==='no_ads' && rubles===prices.no_ads &&
              email==='qa@example.org' && savedCode===true && terms==='rustore-1') {
            window.ordered = true
            return {status:200,data:{status:'pending',url:'https://yookassa.ru/mock'}}
          }
        }
        window.opened.push('unexpected')
        throw Error('Unexpected native call')
      },
    }
  },androidRubles)
  await store.goto(origin+'/index.html')
  await store.locator('.home [data-action]').filter({hasText:'Магазин'}).tap({timeout:45000})
  await store.getByRole('button',{name:'Загрузить цены и проверить покупки'}).tap()
  await store.locator('[data-buy="no_ads"]').waitFor()
  assert.equal(await store.locator('.androidTools [type=password]').count(),1)
  assert.equal(await store.locator('[data-buy]').count(),8)
  await store.locator('[data-buy="no_ads"]').tap()
  const form = store.locator('.androidOrder')
  assert.equal(await form.locator('strong').textContent(),'Разовый платёж '+androidRubles.no_ads+' ₽ через ЮKassa')
  const privacy = store.getByRole('button',{name:'Политика конфиденциальности'})
  await privacy.tap()
  await store.getByRole('button',{name:'Условия покупки и возврата'}).tap()
  const next = store.getByRole('button',{name:'Перейти к оплате'})
  await next.tap()
  assert.equal(await store.evaluate(()=>window.ordered),false)
  await form.locator('[type=email]').fill('qa@example.org')
  assert.equal(await form.locator('[type=checkbox]').count(),2)
  for (const field of ['savedCode','terms']) {
    await next.tap()
    assert.equal(await store.evaluate(()=>window.ordered),false)
    await form.locator('[name='+field+']').check()
  }
  assert(await store.locator('#offers').evaluate(el=>el.scrollWidth<=el.clientWidth+1))
  await next.tap()
  await store.waitForFunction(()=>window.opened.includes('https://yookassa.ru/mock'))
  await store.locator('#restore').waitFor()
  assert.equal(await store.locator('.product.purchased').count(),0)
  assert.equal(await store.locator('.androidTools [type=password]').count(),0)
  await store.evaluate(()=>{window.granted=true})
  await store.locator('#restore').tap()
  await store.locator('.product.purchased').waitFor()
  await privacy.tap()
  const base = 'https://strazhi-rubezha.ru/api/rustore/'
  assert.deepEqual(await store.evaluate(()=>window.opened),[base+'privacy',base+'terms','https://yookassa.ru/mock',base+'privacy'])
  // An interrupted withdrawal must not lock the privacy or consent controls.
  await store.evaluate(()=>{
    localStorage.setItem('rg-android-store-transfer',JSON.stringify(crypto.randomUUID()))
    localStorage.setItem('rg-android-store-ads-1','true')
  })
  await store.reload()
  await store.locator('.home [data-action]').filter({hasText:'Магазин'}).tap({timeout:45000})
  await store.getByRole('button',{name:'Повторить перевод'}).waitFor()
  await store.getByText('Настройки рекламы',{exact:true}).tap()
  await store.getByRole('button',{name:'Запретить рекламу'}).tap()
  await store.getByText('Показы отключены на этом устройстве.').waitFor()
  assert.equal(await store.evaluate(()=>localStorage.getItem('rg-android-store-ads-1')),'false')
  assert.equal(await store.locator('[data-buy]').count(),0)
  assert.equal(await store.locator('.androidTools [type=password]').count(),0)
  await privacy.tap()
  assert.deepEqual(await store.evaluate(()=>window.opened),[base+'privacy'])
  await store.close()
  console.log('PASS Android store fixture: documents, required fields, pending order and confirmed restore')
}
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
  await page.close()
  await checkStoreForm()
  assert.deepEqual(errors,[])
  console.log('PASS Android demo: consent, reward, 8 items, repeat, reserve, reload and narrow layouts')
} catch (error) {
  // Never capture the purchase code or e-mail from the checkout fixture.
  if (!page.isClosed()) await capture('error').catch(()=>{})
  console.error(errors.slice(0,3))
  throw error
} finally {
  await browser.close()
}
