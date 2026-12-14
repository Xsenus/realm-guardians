import { createHash, createHmac, createPublicKey, publicEncrypt, timingSafeEqual } from 'node:crypto'
import { requireThat } from './auth.js'

export function receiptConfig(env) {
  if (!env.RG_RECEIPT_PUBLIC && !env.RG_RECEIPT_AUTH) return null
  requireThat(/^[a-f0-9]{64}$/.test(env.RG_RECEIPT_AUTH || ''))
  const key = createPublicKey({key:Buffer.from(env.RG_RECEIPT_PUBLIC,'base64'),type:'spki',format:'der'})
  requireThat(key.asymmetricKeyType === 'rsa' && key.asymmetricKeyDetails.modulusLength === 3072)
  return { key, hash:Buffer.from(env.RG_RECEIPT_AUTH,'hex'), lastSeen:0 }
}

export function receiptEmail(data, terms) {
  requireThat(data.terms === terms && typeof data.email === 'string')
  const email = data.email.trim()
  const [user,domain,...rest] = email.split('@')
  requireThat(email.length <= 254 && user && user.length <= 64 && !rest.length &&
    /^[A-Za-z0-9_+.%'-]+$/.test(user) && !user.startsWith('.') && !user.endsWith('.') && !user.includes('..') &&
    domain && domain.includes('.') && domain.split('.').every(p =>
      /^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/i.test(p)))
  return email
}

// Only the owner's Windows account has the decryption key for YooKassa orders.
export function sealReceipt(owner, shop, data, order) {
  const email = receiptEmail(data,'web-sale-1')
  const box = publicEncrypt({key:owner.key,oaepHash:'sha256',oaepLabel:Buffer.from(order)},Buffer.from(email))
  const tag = createHmac('sha256',shop.key).update(order+'\n'+email).digest('hex')
  return {box:box.toString('base64'),tag}
}

export async function receiptQueue(pool, owner, live, auth, data) {
  const token = /^Bearer ([a-zA-Z0-9_-]{43})$/.exec(auth || '')?.[1]
  requireThat(owner && token && timingSafeEqual(owner.hash,createHash('sha256').update(token).digest()),403)
  if (!live) return {active:false,items:[]}
  if (data.sent !== undefined) {
    requireThat(typeof data.sent === 'string' && /^[a-f0-9-]{36}$/.test(data.sent))
    const done = await pool.query(
      "UPDATE guardians.web_orders SET receipt_sent_at=coalesce(receipt_sent_at,now()),receipt_box=NULL,receipt_tag=NULL " +
      "WHERE shop=$1 AND NOT sandbox AND id=$2 AND status='paid' RETURNING id", [live.shop,data.sent])
    requireThat(done.rowCount === 1,409)
  }
  const result = await pool.query(
    "SELECT id,sku,rubles,payment_id,receipt_box,paid_at FROM guardians.web_orders " +
    "WHERE shop=$1 AND NOT sandbox AND status='paid' AND receipt_sent_at IS NULL ORDER BY paid_at LIMIT 100",[live.shop])
  owner.lastSeen=Date.now()
  return {active:true,items:result.rows}
}
