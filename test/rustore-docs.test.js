import { test } from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { gameServer } from '../server/http.js'
import { androidDocument } from '../server/rustore-docs.js'
import { androidRubles } from '../src/products.js'

test('Android public pages stay readable with sales off and no database or payment requests', async t => {
  const publisher = { operator:'Example & Studio', contact:'help@example.org' }
  const server = gameServer(null,{publisher,providers:{},android:null})
  server.listen(0,'127.0.0.1')
  await once(server,'listening')
  t.after(()=>server.close())
  const base = 'http://127.0.0.1:'+server.address().port+'/api/rustore/'
  for (const page of ['terms','privacy','return']) {
    const url = base+page
    const res = await fetch(url)
    assert.equal(res.status,200)
    assert.equal(res.headers.get('content-type'),'text/html; charset=utf-8')
    assert.equal(res.headers.get('cache-control'),'no-store')
    const body = await res.text()
    assert.equal(body,androidDocument(page,publisher))
    if (page!=='return') assert.match(body,/Example &amp; Studio/)
    assert.match(body,/help@example.org/)
    assert(!body.includes('undefined'))
    assert(body.includes('/api/rustore/'+(page==='privacy'?'terms':'privacy')))
    if (page==='return') {
      assert.match(body,/Восстановить покупки/)
      assert.match(body,/не подтверждает оплату/)
      assert.equal(await (await fetch(url+'?status=success&order=ignored')).text(),body)
    }
    if (page==='terms') {
      assert.match(body,/пока закрыт/)
      for (const value of Object.values(androidRubles)) assert(body.includes('<b>'+value+' ₽</b>'))
    }
    const head = await fetch(url,{method:'HEAD'})
    assert.equal(head.status,200)
    assert.equal(await head.text(),'')
    assert.equal((await fetch(url,{method:'POST'})).status,405)
  }
  assert.equal((await fetch(base+'pay')).status,404)
  assert.equal((await fetch(base+'state',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'})).status,404)
})

test('Payment mode and public labels are explicit, private fields never leak',()=>{
  const publisher={operator:'<script>bad</script>',contact:'a+b@example.org',other:'private-token'}
  const testPage=androidDocument('terms',publisher,'test')
  assert.match(testPage,/Тестовая касса/)
  assert.match(testPage,/a%2Bb@example.org/)
  assert.doesNotMatch(testPage,/<script>|private-token/)
  assert.doesNotMatch(androidDocument('terms',publisher,'live'),/пока закрыт|Тестовая касса/)
  assert.doesNotMatch(androidDocument('privacy'),/undefined/)
})
