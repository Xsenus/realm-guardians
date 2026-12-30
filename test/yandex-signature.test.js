import { createHmac, randomBytes } from 'node:crypto'
import test from 'node:test'
import assert from 'node:assert/strict'
import { signedData, yandexRequest } from '../server/yandex.js'

const secret = randomBytes(32)
const now = 1800000000
function sign(data, issuedAt = now, algorithm = 'HMAC-SHA256') {
  const bytes = Buffer.from(JSON.stringify({data, issuedAt, algorithm}, null, 2))
  const mac = createHmac('sha256', secret).update(bytes).digest('base64')
  return mac + '.' + bytes.toString('base64')
}

test('Yandex verifies the original UTF-8 bytes for a single payment and a list', () => {
  const order = {product:{id:'reserve_500',title:'Монеты'},token:'test'}
  for (const data of [order, [order], []]) assert.deepEqual(signedData(secret,sign(data),now),data)
})

test('Yandex rejects malformed signatures, different game keys and stale proof', () => {
  const signed = sign([])
  for (const input of ['',null,signed+'.',sign([],now-301),sign([],now+31),sign([],now,'invalid')]) {
    assert.throws(()=>signedData(secret,input,now),{status:401})
  }
  assert.throws(()=>signedData(randomBytes(32),signed,now),{status:401})
})

test('Yandex requires explicit SDK mappings before opening the ledger', async () => {
  await assert.rejects(yandexRequest(null,{app:'example',secret},'open',{}),{status:503})
})
