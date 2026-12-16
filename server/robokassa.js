import { createHash, randomInt, randomUUID, timingSafeEqual } from 'node:crypto'
import { requireThat } from './auth.js'
import { receiptEmail } from './receipts.js'

// One shop per installation. The sandbox is available only to a named web profile.
// 'drain' processes late results without routing new orders to Robokassa.
export function robokassaConfig(env) {
  const { RG_RK_LOGIN: login, RG_RK_MODE: mode, RG_RK_TEST_PROFILE: profile } = env
  if (!mode || mode === 'off') return null
  const sandbox = mode === 'test'
  requireThat(['test','live','drain'].includes(mode) && /^[a-zA-Z0-9_.-]{1,100}$/.test(login || ''))
  if (sandbox) requireThat(/^[a-f0-9]{64}$/.test(profile || ''))
  if (mode === 'live') requireThat(env.RG_RK_SMZ === 'confirmed')
  const prefix = sandbox ? 'RG_RK_TEST_' : 'RG_RK_LIVE_'
  const first = env[prefix+'PASSWORD1'], second = env[prefix+'PASSWORD2']
  requireThat([first,second].every(v => typeof v === 'string' && /^\S{8,256}$/.test(v)) && first !== second)
  for (const key of [env.RG_RK_TEST_PASSWORD1,env.RG_RK_TEST_PASSWORD2]) {
    if (key) requireThat(key !== env.RG_RK_LIVE_PASSWORD1 && key !== env.RG_RK_LIVE_PASSWORD2)
  }
  return { login, shop:'rk:'+login, first, second, sandbox, mode, tester:sandbox ? 'web:'+profile : null }
}

const hash = parts => createHash('sha256').update(parts.join(':'),'utf8').digest('hex')
export const names = {
  tower_pass:'Стражи рубежа. Доступ ко всем башням и улучшениям',
  campaign_pass:'Стражи рубежа. Доступ ко всем главам',
  no_ads:'Стражи рубежа. Отключение рекламы',
  royal_treasury:'Стражи рубежа. Королевская казна',
  ...Object.fromEntries([100,500,1500,4000].map(n => ['reserve_'+n,'Стражи рубежа. Резерв '+n+' монет'])),
}

function form(config, row, email) {
  const InvId = row.payment_id.slice(3)
  const Description = names[row.sku]
  const OutSum = row.rubles.toFixed(2)
  // First encoding is part of the signature. The browser applies the second
  // when it POSTs the form. The tax regime comes from the SMZ merchant account.
  const Receipt = encodeURIComponent(JSON.stringify({
    items:[{name:Description,quantity:1,sum:row.rubles,tax:'none'}],
  }))
  const SignatureValue = hash([config.login,OutSum,InvId,Receipt,config.first,'Shp_order='+row.id])
  return { MerchantLogin:config.login, OutSum, InvId, Description, Email:email,
    Encoding:'utf-8', Culture:'ru', IsTest:config.sandbox ? '1':'0', Shp_order:row.id, Receipt, SignatureValue }
}

export async function startRobokassa(pool, config, player, data, prices) {
  requireThat(config.mode === 'live' || (config.sandbox && (player === config.tester || player === config.androidTester)),403)
  requireThat(data.test === config.sandbox && prices.has(data.sku) && data.rubles === prices.get(data.sku),409)
  const email = receiptEmail(data,'web-rk-1')
  const id = player.startsWith('rustore:') ? data.requestId : randomUUID()
  const payment = 'rk:'+randomInt(10000000000000,100000000000000)
  // shop_active_sku is global across processors. Reuse an unpaid invoice even if
  // a second tab submitted concurrently. Never reuse an old YooKassa invoice.
  const insert = await pool.query(
    "INSERT INTO guardians.web_orders (id,shop,sandbox,player,sku,rubles,payment_id,status) " +
    "SELECT $1,$2,$3,$4,$5,$6,$7,'pending' WHERE EXISTS (SELECT 1 FROM guardians.players WHERE player=$4) " +
    'ON CONFLICT DO NOTHING RETURNING *',
    [id,config.shop,config.sandbox,player,data.sku,data.rubles,payment])
  const row = insert.rows[0] || (await pool.query(
    "SELECT * FROM guardians.web_orders WHERE player=$1 AND shop=$2 AND sandbox=$3 AND sku=$4 AND status='pending'",
    [player,config.shop,config.sandbox,data.sku])).rows[0]
  requireThat(row && row.rubles === data.rubles && /^rk:\d{14}$/.test(row.payment_id),409)
  return { status:'pending', robokassa:form(config,row,email) }
}

function signedFields(body) {
  const values = new Map()
  for (const [key,value] of new URLSearchParams(body)) {
    const name = key.toLowerCase()
    if (name.startsWith('shp_')) requireThat(key === 'Shp_order')
    if (!['outsum','invid','signaturevalue','shp_order','istest'].includes(name)) continue
    requireThat(!values.has(name))
    values.set(name,value)
  }
  const { outsum:sum, invid:inv, signaturevalue:signature, shp_order:id, istest:test } = Object.fromEntries(values)
  requireThat(/^[1-9]\d{0,8}(?:\.0{1,6})?$/.test(sum || '') && /^[1-9]\d{13}$/.test(inv || '') &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(id || '') &&
    /^[0-9a-f]{64}$/i.test(signature || ''))
  return { sum,inv,signature,id,test }
}

export async function robokassaResult(pool, config, body, prices) {
  requireThat(config,404)
  const { sum,inv,signature,id,test } = signedFields(body)
  // Verify the exact string received (e.g. 599.000000), not a formatted number.
  const expected = hash([sum,inv,config.second,'Shp_order='+id])
  requireThat(timingSafeEqual(Buffer.from(expected,'hex'),Buffer.from(signature,'hex')),403)
  requireThat(test === undefined || test === (config.sandbox ? '1':'0'),403)
  const { rows:[row] } = await pool.query(
    'SELECT player,sku,rubles,status FROM guardians.web_orders WHERE id=$1 AND shop=$2 AND sandbox=$3 AND payment_id=$4',
    [id,config.shop,config.sandbox,'rk:'+inv])
  requireThat(row && (!config.sandbox || row.player === config.tester || row.player === config.androidTester) &&
    prices.has(row.sku) && row.rubles === Number(sum),409)
  // Only ResultURL can grant access. Never claim receipt delivery here.
  // A late retry must not resurrect a refunded payment or change its timestamps.
  if (row.status === 'pending') {
    const saved = await pool.query(
      "UPDATE guardians.web_orders SET status='paid',paid_at=now(),updated_at=now() " +
      "WHERE id=$1 AND status='pending' AND payment_id=$2 AND shop=$3 AND sandbox=$4 AND rubles=$5",
      [id,'rk:'+inv,config.shop,config.sandbox,row.rubles])
    if (!saved.rowCount) {
      const again = await pool.query('SELECT status FROM guardians.web_orders WHERE id=$1',[id])
      requireThat(['paid','refunded'].includes(again.rows[0]?.status),409)
    }
  } else requireThat(['paid','refunded'].includes(row.status),409)
  return 'OK'+inv
}
