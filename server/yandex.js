import { createHash, createHmac, timingSafeEqual } from 'node:crypto'
import { productIds, quantity } from '../src/products.js'
import { requireThat } from './auth.js'
import { save, transaction, withdraw } from './store.js'

const hash = text => createHash('sha256').update(text).digest('hex')

// HMAC is computed over the decoded JSON bytes, before parsing or re-encoding.
// One secret per app. The host must confirm the player and settlement fields
// for its SDK contract. No production channel is configured in start.js.
export function signedData(secret, signature, now = Math.floor(Date.now() / 1000)) {
  requireThat(typeof signature === 'string' && signature.length <= 524288, 401)
  const parts = signature.split('.')
  requireThat(parts.length === 2, 401)
  const [mac, message] = parts.map(value => {
    const bytes = Buffer.from(value, 'base64')
    requireThat(bytes.length && bytes.toString('base64') === value, 401)
    return bytes
  })
  const expected = createHmac('sha256', secret).update(message).digest()
  requireThat(mac.length === expected.length && timingSafeEqual(mac, expected), 401)
  let payload
  try { payload = JSON.parse(new TextDecoder('utf-8', {fatal:true}).decode(message)) }
  catch { requireThat(false, 401) }
  requireThat(payload?.algorithm === 'HMAC-SHA256' && Number.isSafeInteger(payload.issuedAt) &&
    payload.issuedAt >= now - 300 && payload.issuedAt <= now + 30 && payload.data != null, 401)
  return payload.data
}

export async function yandexRequest(pool, config, action, body) {
  requireThat(config?.app && config.secret?.length && typeof config.profileId === 'function' &&
    typeof config.isSettled === 'function', 503)
  const { app, secret } = config
  const identity = signedData(secret, body.player)
  requireThat(!Array.isArray(identity) && typeof identity === 'object', 401)
  const uid = config.profileId(identity)
  requireThat(typeof uid === 'string' && uid.length > 0 && uid.length <= 512, 401)
  const key = hash(JSON.stringify([app, uid]))
  const player = 'yg:' + key
  const user = { player }
  if (action === 'open') {
    await pool.query('INSERT INTO guardians.players(player) VALUES ($1) ON CONFLICT DO NOTHING', [player])
    const {rows:[row]} = await pool.query(
      'SELECT revision,profile,reserve FROM guardians.players WHERE player=$1', [player])
    return { ...row, key:player.slice(3) }
  }
  requireThat(body.key === key, 403)
  if (action === 'save') return save(pool, user, body)
  if (action === 'withdraw') return withdraw(pool, user, body)
  requireThat(action === 'restore' || action === 'purchase',404)
  const data = signedData(secret, body.receipt)
  requireThat(Array.isArray(data) === (action === 'restore'))
  const entries = action === 'restore' ? data : [data]
  requireThat(entries.length <= 1800)
  const items = entries.map(entry => {
    requireThat(entry?.developerPayload === 'rg1.' + key && config.isSettled(entry) === true, 403)
    return { productID:entry.product?.id, purchaseToken:entry.token }
  })
  requireThat(action !== 'purchase' || items[0].productID === body.sku)
  requireThat(items.every(p => productIds.includes(p?.productID) &&
    typeof p.purchaseToken === 'string' && p.purchaseToken.length > 0 && p.purchaseToken.length <= 4096))
  const unique = new Map(items.map(p => [p.purchaseToken,p]))
  requireThat(unique.size === items.length)
  return transaction(pool, async db => {
    const {rows:[row]} = await db.query(
      'SELECT reserve FROM guardians.players WHERE player=$1 FOR UPDATE', [player])
    requireThat(row,409)
    let added = 0
    const consume = []
    const owned = []
    for (const {productID:sku,purchaseToken:token} of items) {
      if (!quantity(sku)) {
        owned.push(sku)
        continue
      }
      const key = hash(token)
      const result = await db.query(
        'INSERT INTO guardians.yandex_receipts(app,receipt_hash,player,sku) VALUES ($1,$2,$3,$4) ON CONFLICT DO NOTHING',
        [app,key,player,sku])
      if (result.rowCount) added += quantity(sku)
      else {
        const {rows:[prior]} = await db.query(
          'SELECT player,sku FROM guardians.yandex_receipts WHERE app=$1 AND receipt_hash=$2', [app,key])
        requireThat(prior?.player === player && prior.sku === sku,409)
      }
      consume.push(token)
    }
    if (added) await db.query('UPDATE guardians.players SET reserve=reserve+$2 WHERE player=$1', [player,added])
    // transaction() completes COMMIT before the HTTP response is sent.
    return {reserve:row.reserve + added,owned,consume,added}
  })
}
