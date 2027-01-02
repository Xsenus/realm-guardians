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

test('restore after a lost reply credits one settled pack and restores permanent rights',async()=>{
  const config={app:'fixture',secret,profileId:p=>p.id,isSettled:p=>p.paid===true}
  let reserve=0
  const receipts=new Map()
  const db={async query(sql,values){
    if(sql.startsWith('INSERT INTO guardians.players'))return {}
    if(sql.startsWith('SELECT revision,profile') || sql.startsWith('SELECT reserve'))return {rows:[{reserve}]}
    if(sql.startsWith('INSERT INTO guardians.yandex_receipts')){
      const [app,key,player,sku]=values
      assert.equal(app,config.app)
      if(receipts.has(key))return {rowCount:0}
      receipts.set(key,{player,sku})
      return {rowCount:1}
    }
    if(sql.startsWith('SELECT player,sku'))return {rows:[receipts.get(values[1])]}
    if(sql.startsWith('UPDATE guardians.players SET reserve=')){reserve+=values[1];return {}}
    assert.fail('unexpected storage operation')
  }}
  const proof=data=>sign(data,Math.floor(Date.now()/1000))
  const player=proof({id:'A'})
  const {key}=await yandexRequest(db,config,'open',{player})
  const sku='reserve_100'
  const pack={product:{id:sku},token:'pack',developerPayload:'rg1.'+key,paid:true}
  const buy=entry=>yandexRequest(db,config,'purchase',{player,key,sku,receipt:proof(entry)})
  for(const bad of [{paid:false},{developerPayload:'rg1.B'},{product:{id:'reserve_500'}}])
    await assert.rejects(buy({...pack,...bad}))
  assert.equal(receipts.size,0)
  await buy(pack) // Committed. The client receives no reply.
  assert.equal((await yandexRequest(db,config,'open',{player})).reserve,100)
  const permanent={...pack,token:'pass',product:{id:'no_ads'}}
  for(let i=0;i<2;i++){
    const restored=await yandexRequest(db,config,'restore',{player,key,receipt:proof([pack,permanent])})
    assert.deepEqual(restored,{added:0,reserve:100,owned:['no_ads'],consume:['pack']})
  }
  assert.equal(receipts.size,1)
  assert.equal(reserve,100)
})
