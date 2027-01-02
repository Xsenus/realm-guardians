import { randomBytes } from 'node:crypto'
import { quantity, socialProducts as productIds } from '../src/products.js'
import { Invalid, okPayer, playerKey, requireThat, verifyCallback, verifyOK } from './auth.js'

const titles = {
  campaign_pass: 'Все главы навсегда',
  tower_pass: 'Все башни и улучшения навсегда',
  no_ads: 'Без рекламы в игре', royal_treasury: 'Королевская казна',
  reserve_100: '100 монет в резерв', reserve_500: '500 монет в резерв',
  reserve_1500: '1500 монет в резерв', reserve_4000: '4000 монет в резерв',
}
export async function transaction(pool, work) {
  // The VK profile lock already owns the transaction for nested operations.
  if (!pool.connect) return work(pool)
  const db = await pool.connect()
  try {
    await db.query('BEGIN')
    const result = await work(db)
    await db.query('COMMIT')
    return result
  } catch (error) {
    await db.query('ROLLBACK')
    if (error.code === '23505') throw new Invalid(409)
    throw error
  } finally {
    db.release()
  }
}
// Both providers can settle an order once its signed quote has been bound.
// The player key namespaces the app, network and test/live scope.
const awaitingQuote = `paid_at IS NULL AND order_id IS NOT NULL
  AND created_at > now() - interval '90 minutes'`
export async function state(db, user, item = null) {
  const { rows: [row] } = await db.query(
    "SELECT p.reserve, ARRAY(SELECT sku FROM guardians.orders WHERE player=p.player AND paid_at IS NOT NULL " +
    "AND refunded_at IS NULL AND sku IN ('no_ads','royal_treasury','campaign_pass','tower_pass')) AS owned, " +
    `ARRAY(SELECT DISTINCT sku FROM guardians.orders WHERE player=p.player AND ${awaitingQuote} ORDER BY sku) AS awaiting, ` +
    'EXISTS (SELECT 1 FROM guardians.orders WHERE player=p.player AND item=$2 AND paid_at IS NOT NULL ' +
    'AND refunded_at IS NULL) AS paid FROM guardians.players p WHERE player=$1', [user.player, item])
  requireThat(row, 401)
  return { ...row, catalog: user.catalog, sandbox: user.sandbox, network: user.network }
}
export async function load(db, user) {
  await db.query('INSERT INTO guardians.players(player) VALUES ($1) ON CONFLICT DO NOTHING', [user.player])
  const { rows: [data] } = await db.query('SELECT revision,profile FROM guardians.players WHERE player=$1', [user.player])
  return { ...data, state: await state(db, user) }
}

function validateProfile({ revision, profile }) {
  requireThat(Number.isSafeInteger(revision) && revision >= 0 && Number.isSafeInteger(profile?.time) &&
    Array.isArray(profile.stars) && typeof profile.records === 'object' &&
    (profile.battle === null || (typeof profile.battle === 'object' && !Array.isArray(profile.battle))))
  // Save games are user content. Never read a purchase or a balance from a save.
  return { time: profile.time, records: profile.records, stars: profile.stars, battle: profile.battle }
}
export async function save(db, user, data) {
  return commitProfile(db, user.player, data, validateProfile(data))
}

// A lost reply can be acknowledged without repeating the update. Never
// acknowledge a different player, snapshot or intervening revision.
export async function commitProfile(db, player, { revision, profile: { saveId } }, profile) {
  if (typeof saveId === 'string' && /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(saveId)) profile.saveId = saveId
  const { rows: [row] } = await db.query('UPDATE guardians.players SET profile=$2, revision=revision+1, ' +
    'updated_at=now() WHERE player=$1 AND revision=$3 RETURNING revision', [player, profile, revision])
  if (row) return row
  requireThat(profile.saveId, 409)
  const { rows: [ack] } = await db.query(
    'SELECT revision FROM guardians.players WHERE player=$1 AND profile=$2::jsonb AND revision=$3',
    [player, profile, revision + 1])
  requireThat(ack, 409)
  return ack
}
export async function withdraw(pool, user, data) {
  const profile = validateProfile(data)
  const battle = profile.battle
  requireThat(/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(data.requestId) &&
    Number.isSafeInteger(battle?.gold) && battle.gold >= 0 &&
    Number.isSafeInteger(battle.reinforcements ?? 0) && (battle.reinforcements ?? 0) >= 0)
  return transaction(pool, async (db) => {
    const { rows: [player] } = await db.query('SELECT revision,reserve FROM guardians.players WHERE player=$1 FOR UPDATE', [user.player])
    const { rows: [previous] } = await db.query('SELECT revision FROM guardians.transfers WHERE player=$1 AND request_id=$2', [user.player, data.requestId])
    if (previous) {
      requireThat(previous.revision === player.revision && previous.revision === data.revision + 1, 409)
      return player
    }
    requireThat(player.revision === data.revision, 409)
    requireThat(player.reserve >= 100, 422)
    battle.gold += 100
    battle.reinforcements = (battle.reinforcements ?? 0) + 100
    const { rows: [next] } = await db.query('UPDATE guardians.players SET profile=$2,revision=revision+1,' +
      'reserve=reserve-100,updated_at=now() WHERE player=$1 RETURNING revision,reserve', [user.player, profile])
    await db.query('INSERT INTO guardians.transfers(player,request_id,revision) VALUES ($1,$2,$3)', [user.player, data.requestId, next.revision])
    return next
  })
}
export async function checkout(pool, config, user, { sku, price }) {
  requireThat(productIds.includes(sku) && user.catalog[sku], 403)
  requireThat(user.catalog[sku] === price, 409)
  return transaction(pool, async (db) => {
    await db.query('SELECT player FROM guardians.players WHERE player=$1 FOR UPDATE', [user.player])
    const existing = await state(db, user)
    requireThat(!existing.owned.includes(sku), 422)
    requireThat(!existing.awaiting?.includes(sku), 423)
    requireThat(!quantity(sku) || existing.reserve >= 0, 422)
    const recent = await db.query("SELECT 1 FROM guardians.orders WHERE player=$1 AND created_at>now()-interval '1 minute' LIMIT 15", [user.player])
    requireThat(recent.rowCount < 15, 429)
    const item = 'rg_' + randomBytes(16).toString('hex')
    await db.query('INSERT INTO guardians.orders(item,player,app,network,sandbox,sku,price) VALUES ($1,$2,$3,$4,$5,$6,$7)',
      [item, user.player, config.app, user.network, user.sandbox, sku, price])
    if (user.network === 'ok') {
      await db.query('INSERT INTO guardians.ok_payments(item,ok_app,payer_hash,sandbox) VALUES ($1,$2,$3,$4)',
        [item, config.ok.app, okPayer(config,item,user.okUid), user.sandbox])
    }
    return { item }
  })
}
export async function callback(pool, config, body) {
  const data = verifyCallback(config, body)
  const okQuote = data.app_id === config.ok.app && data.site?.toLowerCase() === 'ok'
  const testEvent = data.notification_type.endsWith('_test')
  return transaction(pool, async (db) => {
    const { rows: [order] } = await db.query(
      "SELECT *,created_at>now()-interval '30 minutes' AS fresh,created_at>now()-interval '90 minutes' AS within_retry " +
      "FROM guardians.orders WHERE item=$1 FOR UPDATE", [data.item])
    // A native OK quote may be get_item even for a tester. The signed session
    // that created this one-time checkout already fixed its scope and payer.
    const quoteId = okQuote && !data.order_id ? 'ok:' + data.item : data.order_id
    requireThat(order && order.app === config.app &&
      (okQuote ? order.network === 'ok' && (!testEvent || order.sandbox) : order.sandbox === testEvent) &&
      (!data.site || data.site.toLowerCase() === order.network) &&
      (!data.vk_client || data.vk_client === order.network) &&
      (!order.order_id || order.order_id === quoteId), 400, 20)
    const { sku, price, player, id, sandbox } = order
    const info = data.notification_type.startsWith('get_item')
    const ok = order.network === 'ok'
    // Only the OK GET callback may settle an OK order. get_item can use
    // either the linked VK identifier or the signed OK account identifier.
    if (ok) requireThat(info && config.ok.secret,400,20)
    // After erasure only acknowledge signed retries/refunds of this exact paid
    // order. A closed ledger has no VK identity and cannot receive a grant.
    const closed = !ok && player.startsWith('closed:')
    if (closed) requireThat(!info && order.paid_at,400,20)
    else if (okQuote || player !== playerKey(config.app, order.network, data.user_id, sandbox)) {
      requireThat(ok && (await db.query('SELECT 1 FROM guardians.ok_payments WHERE item=$1 AND ok_app=$2 AND payer_hash=$3',
        [order.item,config.ok.app,okPayer(config,order.item,data.user_id)])).rowCount === 1,400,20)
    }
    if (info || !order.paid_at) {
      // Allow an extra hour for VK to retry confirmation of an already bound order.
      requireThat((info ? order.fresh : order.within_retry) && !order.refunded_at && config.mode === (sandbox ? 'test' : 'live') &&
        (!sandbox || config.testers.has(order.network + ':' + player.split(':')[2])), 400, 20)
    }
    if (info) {
      requireThat(!order.paid_at, 400, 20)
      if (!order.order_id) {
        // Two tabs may both have received an item before either dialog opened.
        await db.query('SELECT player FROM guardians.players WHERE player=$1 FOR UPDATE', [player])
        const other = await db.query(`SELECT 1 FROM guardians.orders WHERE player=$1 AND sku=$2
          AND ((${awaitingQuote}) OR ($3 AND paid_at IS NOT NULL AND refunded_at IS NULL)) LIMIT 1`,
          [player, sku, !quantity(sku)])
        requireThat(!other.rowCount, 400, 20)
      }
      await db.query('UPDATE guardians.orders SET order_id=$2 WHERE id=$1', [id, quoteId])
      return { response: { title: titles[sku], price, item_id: ok ? order.item : sku } }
    }
    // VK may echo the unique checkout item instead of the SKU returned by get_item.
    // Both must refer to this locked order. Never use item_id to choose a grant.
    const matchesItem = data.item_id === sku || (order.network === 'vk' && data.item_id === order.item)
    requireThat(matchesItem && data.item_price === String(price) && order.order_id === data.order_id)
    requireThat(data.status === 'chargeable' || data.status === 'refunded')
    const refund = data.status === 'refunded'
    requireThat(refund ? order.paid_at : !order.refunded_at)
    if (refund ? !order.refunded_at : !order.paid_at) {
      await db.query('SELECT player FROM guardians.players WHERE player=$1 FOR UPDATE', [player])
      // The unique index also prevents two parallel purchases of the same permanent benefit.
      await db.query(refund ? 'UPDATE guardians.orders SET refunded_at=now() WHERE id=$1'
        : 'UPDATE guardians.orders SET paid_at=now() WHERE id=$1', [id])
      if (!closed && quantity(sku)) await db.query('UPDATE guardians.players SET reserve=reserve+$2 WHERE player=$1',
        [player, (refund ? -1 : 1) * quantity(sku)])
    }
    return { response: { order_id: Number(data.order_id), app_order_id: id } }
  })
}

export async function okPayment(pool,config,query) {
  const data = verifyOK(config,query)
  return transaction(pool,async db => {
    const { rows:[order] } = await db.query(
      "SELECT o.*,p.payer_hash,p.transaction_id,o.created_at>now()-interval '90 minutes' AS fresh " +
      "FROM guardians.orders o JOIN guardians.ok_payments p USING(item) WHERE o.network='ok' AND o.item=$1 " +
      "AND o.app=$2 AND p.ok_app=$3 AND p.sandbox=o.sandbox FOR UPDATE OF o,p", [data.product_code,config.app,config.ok.app])
    requireThat(order && order.order_id && !order.refunded_at && data.amount === String(order.price) &&
      order.payer_hash === okPayer(config,order.item,data.uid))
    if (order.paid_at) {
      requireThat(order.transaction_id === data.transaction_id)
      return
    }
    requireThat(order.fresh && !order.transaction_id && config.mode === (order.sandbox ? 'test' : 'live') &&
      (!order.sandbox || config.testers.has('ok:' + order.player.split(':')[2])))
    await db.query('SELECT player FROM guardians.players WHERE player=$1 FOR UPDATE',[order.player])
    await db.query('UPDATE guardians.ok_payments SET transaction_id=$2 WHERE item=$1',[order.item,data.transaction_id])
    await db.query('UPDATE guardians.orders SET paid_at=now() WHERE id=$1',[order.id])
    if (quantity(order.sku)) await db.query('UPDATE guardians.players SET reserve=reserve+$2 WHERE player=$1',
      [order.player,quantity(order.sku)])
  })
}
