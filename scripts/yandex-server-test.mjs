// Only the disposable PostgreSQL 17 test database, loopback and synthetic SDK data.
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { createHmac, createHash, randomBytes, randomUUID } from 'node:crypto'
import pg from 'pg'
import { gameServer } from '../server/http.js'
import { YandexAccount } from '../src/yandex-account.js'
import { launchBrowser } from './browser.mjs'
import { join } from 'node:path'

const { PGHOST, PGPORT, PGDATABASE, PGUSER } = process.env
assert.deepEqual([PGHOST,PGPORT,PGDATABASE,PGUSER],
  ['127.0.0.1','5433','realm_guardians_vk_test','realm_guardians_vk_test_app'])
const pool = new pg.Pool({password:process.env.PGPASSWORD, connectionTimeoutMillis:3000,statement_timeout:5000})
delete process.env.PGPASSWORD
const app = randomUUID()
const origin = 'https://portal.test'
const secret = randomBytes(32)
const playerKey = uid => createHash('sha256').update(JSON.stringify([app,uid])).digest('hex')
const sign = (type, uid, items, status='fixture-paid') => {
  const entries = items?.map(p=>({token:p.purchaseToken, product:{id:p.productID},
    developerPayload:'rg1.' + playerKey(uid), status}))
  const data = type === 'player' ? {fixtureUid:uid} : type === 'purchase' ? entries[0] : entries
  const bytes = Buffer.from(JSON.stringify({algorithm:'HMAC-SHA256',issuedAt:Math.floor(Date.now()/1000),data}))
  return {signature:createHmac('sha256',secret).update(bytes).digest('base64') + '.' + bytes.toString('base64')}
}
const server = gameServer(pool,{yandex:{origin,app,secret,
  profileId:profile=>profile.fixtureUid, isSettled:entry=>entry.status === 'fixture-paid',
}})
const pack = 'reserve_500'
const receipt = (productID = pack) => ({productID,purchaseToken:randomUUID()})
const profile = {time:10,stars:[],records:{},battle:{gold:250}}
let browser
try {
  const {rows:[db]} = await pool.query(`SELECT current_database() AS db,current_user AS role,
    host(inet_server_addr()) AS host,inet_server_port() AS port,current_setting('server_version_num')::int AS version,
    has_schema_privilege('guardians','CREATE') AS ddl`)
  assert.deepEqual([db.db,db.role,db.host,db.port,Math.trunc(db.version/10000),db.ddl],
    [PGDATABASE,PGUSER,PGHOST,5433,17,false])
  server.listen(0,'127.0.0.1')
  await once(server,'listening')
  const base = 'http://127.0.0.1:'+server.address().port
  const send = (url,options) => fetch(url,{...options,headers:{...options.headers,origin}})
  const keys = new Map()
  const post = async (action,body,code=200) => {
    const response = await send(base+'/api/yandex/'+action,{method:'POST',
      headers:{'Content-Type':'application/json'},body:JSON.stringify({key:keys.get(body.player),...body})})
    assert.equal(response.status,code,action)
    const result = await response.json()
    if (action === 'open' && code === 200) keys.set(body.player,result.key)
    return result
  }
  const player = sign('player','a').signature
  const other = sign('player','b').signature
  await post('open',{player:'unsigned'},401)
  await post('open',{player})
  await post('open',{player:other})
  const first = receipt()
  const buy = {player,sku:pack,receipt:sign('purchase','a',[first]).signature}
  await post('purchase',{...buy,player:other},403)
  await post('purchase',{...buy,key:playerKey('b')},403)
  await post('purchase',{...buy,receipt:sign('purchase','a',[first],'waiting').signature},403)
  await post('purchase',{...buy,receipt:sign('restore','a',[first]).signature},400)
  await post('restore',buy,400)
  assert.equal((await post('open',{player})).reserve,0)
  await post('purchase',{...buy,sku:'reserve_100'},400)
  const replies = await Promise.all(Array.from({length:8},()=>post('purchase',buy)))
  assert.equal(replies.reduce((sum,row)=>sum+row.added,0),500)
  await post('restore',{player:other,receipt:sign('restore','b',[receipt(),first]).signature},409)
  assert.equal((await post('open',{player:other})).reserve,0)
  const debit = {player,revision:0,requestId:randomUUID(),profile}
  const [a,b] = await Promise.all([post('withdraw',debit),post('withdraw',debit)])
  assert.deepEqual(a,b)
  assert.equal(a.reserve,400)
  await post('withdraw',{...debit,requestId:randomUUID()},409)
  await post('save',{player,revision:0,profile},409)
  assert.equal((await post('open',{player})).profile.battle.gold,350)
  console.log('PASS Yandex ledger: 8 duplicate grants, rollback, idempotent transfer, stale device, isolated profiles')

  const inventory = []
  const sdk = {
    getPlayer:async opts => { assert.equal(opts.signed,true);return {signature:player} },
    getPayments:async opts => {
      assert.equal(opts.signed,true)
      return {
        getCatalog:async()=>[{id:pack,priceCurrencyCode:'YAN',priceValue:40,getPriceCurrencyImage:()=>''}],
        getPurchases:async()=>sign('restore','a',[...inventory]),
        purchase:async opts=>{
          assert.deepEqual(opts,{id:pack,developerPayload:'rg1.' + playerKey('a')})
          const p=receipt();inventory.push(p);return sign('purchase','a',[p])},
        consumePurchase:async token=>{
          const row = await post('open',{player})
          assert.equal(row.reserve,800)
          assert.equal(token,inventory[0].purchaseToken)
          inventory.shift()
        },
      }
    },
  }
  const left = new YandexAccount(sdk,base,async (url,options)=>{
    const response = await send(url,options)
    if (url.endsWith('withdraw')) throw Error('lost reply')
    return response
  })
  const right = new YandexAccount(sdk,base,send)
  await Promise.all([left.open(),right.open()])
  await assert.rejects(left.withdraw(profile),/lost reply/)
  assert.equal(await right.buy(pack),'ok')
  assert.equal(await left.withdraw(profile),false)
  assert.equal(await right.withdraw(profile).catch(()=>false),false)
  assert.equal(right.conflict,true)
  const fresh = new YandexAccount(sdk,base,send)
  await fresh.open()
  assert.equal(fresh.reserve,800)
  assert.equal(inventory.length,0)
  console.log('PASS two Yandex clients: lost response, concurrent top-up and no stale debit')

  const delayed = []
  let attempts = 0
  const interrupted = new YandexAccount({
    getPlayer:async()=>sign('player','interrupted'),
    getPayments:async()=>({
      getCatalog:async()=>[{id:pack,priceCurrencyCode:'YAN',priceValue:40,getPriceCurrencyImage:()=>''}],
      getPurchases:async()=>sign('restore','interrupted',delayed),
      purchase:async()=>{
        attempts++
        delayed.push(receipt())
        throw Error('SDK response lost after payment')
      },
      consumePurchase:async token=>{
        assert.equal(token,delayed[0].purchaseToken)
        const row = await post('open',{player:sign('player','interrupted').signature})
        assert.equal(row.reserve,500)
        delayed.shift()
      },
    }),
  },base,send)
  await interrupted.open()
  assert.equal(await interrupted.buy(pack),'pending')
  assert.equal(await interrupted.buy(pack),'unavailable')
  assert.equal(attempts,1)
  await interrupted.refresh()
  await interrupted.refresh()
  assert.equal(interrupted.pending,false)
  assert.equal(interrupted.reserve,500)
  assert.equal(delayed.length,0)
  console.log('PASS lost SDK reply: one purchase, one server credit and two restores')

  if (process.argv.includes('--browser')) {
    browser = await launchBrowser()
    const page = await browser.newPage({viewport:{width:390,height:844},hasTouch:true})
    const errors = []
    page.on('pageerror',e=>errors.push(e.message))
    const user = sign('player','browser')
    const restore = sign('restore','browser',[])
    const bought = sign('purchase','browser',[receipt()])
    await page.route('**/*',async route=>{
      const req = route.request()
      const url = new URL(req.url())
      if (url.origin === 'https://ledger.test' && url.pathname.startsWith('/api/yandex/')) {
        const res = await send(base+url.pathname,{method:req.method(),headers:{'Content-Type':'application/json'},body:req.postData()})
        return route.fulfill({status:res.status,headers:Object.fromEntries(res.headers),body:await res.text()})
      }
      if (url.origin !== origin) {errors.push(url.origin);return route.abort()}
      if (url.pathname === '/sdk.js') return route.fulfill({contentType:'text/javascript',body:`
        window.YaGames={init:async()=>({
          serverTime:()=>Date.UTC(2027,0,3),environment:{i18n:{lang:'ru'}},getPlayer:async()=>(${JSON.stringify(user)}),
          getPayments:async()=>({
            getCatalog:async()=>['no_ads','royal_treasury','reserve_100','reserve_500','reserve_1500','reserve_4000'].map(id=>({
              id,priceValue:'40',priceCurrencyCode:'YAN',getPriceCurrencyImage:()=>'/products/no_ads.png'})),
            getPurchases:async()=>(${JSON.stringify(restore)}),
            purchase:async()=>(${JSON.stringify(bought)}),
            consumePurchase:async()=>{window.consumed=true}
          })
        })}
      `})
      const file = join('build/yandex-server',url.pathname)
      return route.fulfill({path:file})
    })
    await page.goto(origin+'/index.html')
    await page.locator('.home .primary').click()
    await page.locator('#marketBtn').click()
    assert.equal(await page.locator('[data-buy]').count(),6)
    await page.locator('[data-buy=reserve_500]').click()
    await page.waitForFunction(()=>window.consumed)
    await page.locator('#reserve').filter({hasText:'500'}).waitFor()
    await page.locator('#withdraw').click()
    await page.locator('#reserve').filter({hasText:'400'}).waitFor()
    await page.reload()
    await page.locator('.home .primary').click()
    await page.locator('#marketBtn').click()
    await page.locator('#reserve').filter({hasText:'400'}).waitFor()
    assert.equal(await page.textContent('#gold'),'350')
    assert.deepEqual(errors,[])
    console.log('PASS signed-store fixture in Chromium: six items, purchase, transfer and reload')
  }
} finally {
  await browser?.close()
  server.close()
  await pool.end()
}
