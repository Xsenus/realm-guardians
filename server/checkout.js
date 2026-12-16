import { randomUUID } from 'node:crypto'
import { receiptConfig, receiptQueue, sealReceipt } from './receipts.js'
import { robokassaConfig, robokassaResult, startRobokassa, names } from './robokassa.js'
import { requireThat } from './auth.js'
import { passRubles, towerRubles, androidRubles, quantity } from '../src/products.js'

const prices = new Map([['campaign_pass',passRubles],['tower_pass',towerRubles]])
const androidPrices = new Map(Object.entries(androidRubles))
const catalogue = player => player.startsWith('rustore:') ? androidPrices : prices
// The catalogue is for new checkouts. Existing orders have a price snapshot
// constrained by the database, including previously published prices.
const validOrder = o => androidPrices.has(o.sku) && Number.isSafeInteger(o.rubles) && o.rubles > 0
const returnUrl = 'https://strazhi-rubezha.ru/#web-purchase'
const paymentId = /^[a-f0-9-]{32,40}$/i

export function paymentConfig(env) {
  const yk = yookassaConfig(env)
  const rk = robokassaConfig(env)
  return rk ? { ...yk, rk } : yk
}

function yookassaConfig(env) {
  const owner = receiptConfig(env)
  const { RG_YK_LIVE_SHOP: merchant, RG_YK_LIVE_KEY: secret, RG_YK_LIVE_SALES: sales } = env
  if (merchant || secret || sales) {
    requireThat(owner && /^[1-9]\d{1,15}$/.test(merchant || '') && /^live_\S{10,}$/.test(secret || '') &&
      ['attended','always'].includes(sales) && merchant !== env.RG_YK_TEST_SHOP)
    return {shop:merchant,key:secret,owner,sales,sandbox:false}
  }
  const { RG_YK_TEST_SHOP: shop, RG_YK_TEST_KEY: key, RG_YK_TEST_PROFILE: tester } = env
  if (!shop && !key && !tester) return owner ? {owner,sandbox:true} : null
  requireThat(/^[1-9]\d{1,15}$/.test(shop || '') && /^test_\S{10,}$/.test(key || '') &&
    /^[0-9a-f]{64}$/.test(tester || ''))
  return { shop, key, owner, sandbox:true, tester:'web:' + tester }
}

export function checkoutService(pool, config, request = fetch) {
  const yk = yookassaService(pool, config, request)
  const rk = config?.rk
  const active = rk?.mode === 'live'
  const useRK = player => active || Boolean(rk?.sandbox && (player === rk.tester || player === rk.androidTester))
  const testShop = player => useRK(player) ? (rk.sandbox ? rk.shop : null) :
    (yk.enabled(player) && !yk.live ? config.shop : null)
  return {
    ...yk,
    live:active || yk.live,
    provider:active ? 'robokassa' : 'yookassa',
    accepting:() => active || yk.accepting(),
    enabled:player => useRK(player) || yk.enabled(player),
    result:body => robokassaResult(pool,rk,body,androidPrices),
    route(player) {
      if (useRK(player)) return {provider:'robokassa', test:rk.sandbox, accepting:true}
      if (yk.enabled(player)) return {provider:'yookassa', test:!yk.live, accepting:!yk.live || yk.accepting()}
      return null
    },
    begin(player,data) {
      if (useRK(player)) return startRobokassa(pool,rk,player,data,catalogue(player))
      return yk.begin(player,data)
    },
    async history(player) {
      const shop = testShop(player)
      const { rows } = await pool.query(
        "SELECT sku,rubles,status,created_at AS created, " +
        "CASE WHEN shop LIKE 'rk:%' THEN 'robokassa' ELSE 'yookassa' END AS provider " +
        "FROM guardians.web_orders WHERE player=$1 AND sandbox=$2 AND (NOT sandbox OR shop=$3) " +
        "ORDER BY created_at DESC,id DESC LIMIT 20", [player,Boolean(shop),shop])
      return { test:Boolean(shop), items:rows.filter(validOrder) }
    },
    async access(player,refresh = false) {
      const robot = useRK(player)
      const shop = testShop(player)
      const test = Boolean(shop)
      if (!robot && test) return yk.access(player,refresh)
      // During migration continue verifying earlier YooKassa purchases, including refunds.
      // Test profiles have their own isolated inventory.
      if (refresh && !test && yk.live) await yk.access(player,true)
      const { rows } = await pool.query(
        "SELECT status,sku,rubles FROM guardians.web_orders WHERE player=$1 AND sandbox=$2 " +
        "AND (NOT sandbox OR shop=$3) AND status IN ('paid','pending','creating')",
        [player,test,shop])
      const owned = rows.filter(o => o.status === 'paid' && validOrder(o)).map(o => o.sku)
      if (!robot && !yk.live) return { checkout:false,owned }
      const status = ['pending','creating','paid'].find(s => rows.some(o => o.status === s))
      return { checkout:true, provider:robot ? 'robokassa':'yookassa', live:!test,
        accepting:robot || yk.accepting(),status:status || 'none',owned }
    },
  }
}

function yookassaService(pool, config, request) {
  const live = config?.sandbox === false
  const enabled = player => Boolean(config?.shop && (live || config.tester === player || config.androidTester === player))
  const accepting = () => live && (config.sales === 'always' || Date.now() - config.owner.lastSeen < 30000)
  async function call(id, order) {
    requireThat(config && (!id || paymentId.test(id)),403)
    const price = order.rubles.toFixed(2)
    const headers = { Authorization:'Basic ' + Buffer.from(config.shop + ':' + config.key).toString('base64') }
    const options = { method:'GET', headers, redirect:'error', signal:AbortSignal.timeout(6500) }
    if (!id) {
      headers['Idempotence-Key'] = order.id
      headers['Content-Type'] = 'application/json'
      options.method = 'POST'
      options.body = JSON.stringify({
        amount:{ value:price,currency:'RUB' }, capture:true,
        confirmation:{ type:'redirect',return_url:order.player.startsWith('rustore:') ? 'https://strazhi-rubezha.ru/api/rustore/return' : returnUrl },
        description: names[order.sku],
        metadata:{ order_id:order.id,sku:order.sku },
      })
    }
    const response = await request('https://api.yookassa.ru/v3/payments' + (id ? '/' + id : ''),options)
    requireThat(response.ok,502)
    const payment = await response.json()
    requireThat(paymentId.test(payment.id || '') && (!id || payment.id === id) &&
      payment.recipient?.account_id === config.shop && payment.test === config.sandbox &&
      payment.amount?.value === price && payment.amount?.currency === 'RUB' &&
      payment.metadata?.order_id === order.id && payment.metadata?.sku === order.sku,502)
    return payment
  }
  async function sync(order, create) {
    requireThat(enabled(order.player) && order.shop === config.shop && order.sandbox === config.sandbox && validOrder(order),403)
    if (create) requireThat(order.rubles === catalogue(order.player).get(order.sku),409)
    if (!order.payment_id) {
      requireThat(create,409)
      // Never recreate an ambiguous charge beyond the provider's idempotency window.
      requireThat(Date.now() - order.created_at.getTime() < 23 * 3600000,409)
    }
    const p = await call(order.payment_id,order)
    const refunded = p.refunded_amount
    if (refunded) requireThat(refunded.currency === 'RUB' && /^\d+\.\d{2}$/.test(refunded.value),502)
    const status = refunded && Number(refunded.value) > 0 ? 'refunded' :
      p.status === 'succeeded' && p.paid === true ? 'paid' :
        p.status === 'canceled' ? 'canceled' : 'pending'
    // Concurrent polls and duplicate callbacks cannot reopen a refund or revert a grant.
    const { rows:[saved] } = await pool.query(
      "UPDATE guardians.web_orders SET payment_id=$2, status=CASE WHEN status IN ('refunded','canceled') " +
      "OR (status='paid' AND $3 <> 'refunded') THEN status ELSE $3 END, " +
      "paid_at=CASE WHEN $3='paid' THEN coalesce(paid_at,now()) ELSE paid_at END, " +
      "receipt_box=CASE WHEN $3='refunded' OR ($3='canceled' AND status<>'paid') THEN NULL ELSE receipt_box END, " +
      "receipt_tag=CASE WHEN $3 IN ('paid','refunded','canceled') THEN NULL ELSE receipt_tag END, updated_at=now() " +
      "WHERE id=$1 AND (payment_id IS NULL OR payment_id=$2) RETURNING status",
      [order.id,p.id,status])
    requireThat(saved,409)
    if (create && saved.status === 'pending' && p.confirmation?.type === 'redirect') {
      const url = new URL(p.confirmation.confirmation_url)
      requireThat(['https://yoomoney.ru','https://yookassa.ru'].includes(url.origin) && !url.username && !url.password,502)
      return { ...saved,url:url.href }
    }
    return saved
  }

  const current = async (player,sku) => (await pool.query(
    "SELECT * FROM guardians.web_orders WHERE player=$1 AND shop=$2 AND sandbox=$4 AND sku=$3 " +
    "AND (status IN ('pending','creating') OR (status='paid' AND NOT $5))", [player,config.shop,sku,config.sandbox,!!quantity(sku)])).rows[0]
  return {
    enabled, live, accepting,
    async reconcileAndroid(player) {
      if (!enabled(player)) return
      const result = await pool.query("SELECT * FROM guardians.web_orders WHERE player=$1 AND shop=$2 AND sandbox=$3 " +
        "AND status IN ('pending','paid') AND payment_id IS NOT NULL ORDER BY (status='pending') DESC, updated_at ASC LIMIT $4",
      [player,config.shop,config.sandbox,androidPrices.size])
      // One open order per SKU. Restore all outstanding purchases together, while
      // keeping the usual four-request budget for rechecking older payments.
      const orders = result.rows.filter((row,i) => i < 4 || row.status === 'pending')
      await Promise.all(orders.map(row => sync(row,false)))
    },
    receipts(auth,data) { return receiptQueue(pool,config?.owner,live ? config : null,auth,data) },
    async access(player, refresh = false) {
      if (!enabled(player)) return { checkout:false,owned:[] }
      const orders = await Promise.all([...prices.keys()].map(async sku => {
        const row = await current(player,sku)
        const status = row?.payment_id && refresh ? (await sync(row,false)).status : row?.status
        return {sku,status}
      }))
      const status = ['pending','creating','paid','refunded','canceled'].find(s => orders.some(o => o.status === s))
      return { checkout:true, live, accepting:accepting(), status:status || 'none', owned:orders.filter(o => o.status === 'paid').map(o => o.sku) }
    },
    async begin(player, data) {
      requireThat(enabled(player),403)
      const list = catalogue(player)
      requireThat(list.has(data.sku) && data.rubles === list.get(data.sku) && data.test === config.sandbox,409)
      requireThat(!live || accepting(),423)
      const id = player.startsWith('rustore:') ? data.requestId : randomUUID()
      const contact = live ? sealReceipt(config.owner,config,data,id) : null
      const inserted = await pool.query("INSERT INTO guardians.web_orders(id,shop,sandbox,player,sku,rubles,receipt_box,receipt_tag) " +
        "SELECT $1,$2,$3,$4,$5,$6,$7,$8 WHERE EXISTS (SELECT 1 FROM guardians.players WHERE player=$4) " +
        "ON CONFLICT DO NOTHING RETURNING *",
        [id,config.shop,config.sandbox,player,data.sku,data.rubles,contact?.box,contact?.tag])
      const row = inserted.rows[0] || await current(player,data.sku)
      requireThat(row && row.status !== 'paid',409)
      if (live && !inserted.rowCount)
        requireThat(row.receipt_tag === sealReceipt(config.owner,config,data,row.id).tag,422)
      return sync(row,true)
    },
    async notify(data) {
      requireThat(config?.shop && data.type === 'notification' &&
        ['payment.succeeded','payment.canceled','refund.succeeded'].includes(data.event),400)
      const id = data.event === 'refund.succeeded' ? data.object?.payment_id : data.object?.id
      requireThat(paymentId.test(id || ''),400)
      const { rows:[order] } = await pool.query(
        'SELECT * FROM guardians.web_orders WHERE payment_id=$1 AND shop=$2 AND sandbox=$3', [id,config.shop,config.sandbox])
      // Never trust amount, status, player, or receipt data from an inbound request.
      if (order) await sync(order,false)
      return {}
    },
  }
}
