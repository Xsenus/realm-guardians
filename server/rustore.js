import { createHash, randomBytes } from 'node:crypto'
import { androidRubles, quantity } from '../src/products.js'
import { requireThat } from './auth.js'

const requestId = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/
const root = 'https://strazhi-rubezha.ru/api/rustore/'

// These flags never enable the website cashier on their own.
export function androidConfig(env, config) {
  const mode = env.RG_RUSTORE_SALES || 'off'
  if (mode === 'off') return null
  requireThat(['test','live'].includes(mode) && config.publisher?.operator && config.publisher?.contact)
  if (mode === 'test') {
    const hash = env.RG_RUSTORE_TEST_HASH
    requireThat(/^[a-f0-9]{64}$/.test(hash || ''))
    const { payment } = config
    const provider = payment?.rk?.sandbox ? payment.rk : payment
    requireThat(provider?.sandbox && provider.shop && payment?.rk?.mode !== 'live')
    provider.androidTester = 'rustore:test:' + hash
    return { mode, tester:provider.androidTester }
  }
  requireThat(config.payment?.rk?.mode === 'live' || config.payment?.sandbox === false)
  return { mode }
}

// The wallet is derived from confirmed invoices, less durable 100-coin transfers.
// Each refund removes its original benefit, even when it arrived after a retry.
async function inventory(db, player) {
  const {rows} = await db.query(
    "SELECT sku,status,count(*)::int AS units FROM guardians.web_orders WHERE player=$1 " +
    "AND status IN ('paid','creating','pending') GROUP BY sku,status", [player])
  const {rows:[state]} = await db.query(
    'SELECT EXISTS(SELECT 1 FROM guardians.players WHERE player=$1) AS known, ' +
    '(SELECT count(*)::int FROM guardians.transfers WHERE player=$1) AS spent', [player])
  let balance = -100 * state.spent
  const owned = [], pending = []
  for (const {sku,status,units} of rows) {
    if (status !== 'paid') pending.push(sku)
    else if (quantity(sku)) balance += units * quantity(sku)
    else owned.push(sku)
  }
  return { known:state.known, owned, pending, reserve:Math.max(0,balance), refundReview:balance < 0 }
}

async function debit(pool, player, id) {
  const db = await pool.connect()
  try {
    await db.query('BEGIN')
    requireThat((await db.query('SELECT player FROM guardians.players WHERE player=$1 FOR UPDATE',[player])).rowCount,403)
    const again = await db.query('SELECT 1 FROM guardians.transfers WHERE player=$1 AND request_id=$2',[player,id])
    if (!again.rowCount) {
      await db.query('SELECT id FROM guardians.web_orders WHERE player=$1 FOR UPDATE',[player])
      requireThat((await inventory(db,player)).reserve >= 100,409)
      await db.query('INSERT INTO guardians.transfers(player,request_id,revision) VALUES ($1,$2,0)',[player,id])
    }
    const result = await inventory(db,player)
    await db.query('COMMIT')
    return result
  } catch (error) {
    await db.query('ROLLBACK')
    throw error
  } finally { db.release() }
}

export function androidShop(db, config, payments) {
  const policy = config.android
  const forms = new Map()
  // Keep the signed receipt and e-mail out of URLs, history and the game WebView.
  // A short-lived handle is carried in the fragment, then redeemed once by POST.
  function handoff(form) {
    const key = randomBytes(24).toString('hex')
    requireThat(forms.size < 512,503)
    forms.set(key,form)
    setTimeout(() => forms.delete(key),180000).unref()
    return root + 'pay#' + key
  }
  return {
    terms(res) {
      requireThat(policy,404)
      const {operator,contact} = config.publisher
      res.setHeader('Content-Type','text/plain; charset=utf-8')
      res.end([
        'Стражи рубежа · Android · условия покупки rustore-1',
        policy.mode === 'test' ? 'Тестовая касса. Реальных списаний нет.' : 'Разовая покупка за рубли без подписки.',
        'Продавец — '+operator+'. По вопросам оплаты, возврата и персональных данных пишите на '+contact+'.',
        'Состав покупки и итоговая сумма указаны перед оплатой. Проверьте сумму в браузере. Платёжные данные вводятся у оператора платежа. Игра не получает данные карты.',
        'После подтверждения оплаты сервером нажмите «Восстановить покупки». Постоянные права и остаток резерва привязаны к коду покупок Android. Карты и ход боя хранятся локально. Перенесённые в бой монеты действуют до окончания боя.',
        'Сохраните секретный код отдельно. С ним можно расходовать резерв. Для обращения достаточно номера платежа, суммы и даты. Не присылайте код покупок и данные карты. Возврат отменяет соответствующую покупку. Если часть монет уже использована, потребуется сверка.',
        'Для выдачи и восстановления хранятся хеш кода, сведения о заказах и переводах в бой. Почта нужна для чека. При выборе Робокассы адрес передаётся ей, при оплате через ЮKassa он хранится в зашифрованном виде до отметки об отправке чека или отмены. Для исправления или удаления данных обратитесь к продавцу.',
      ].join('\n\n'))
    },
    async browserReturn(body) {
      const fields = new URLSearchParams(body)
      const id = fields.get('Shp_order')
      const inv = fields.get('InvId')
      if (!/^[0-9]{14}$/.test(inv || '') || !requestId.test(id || '')) return false
      const result = await db.query("SELECT 1 FROM guardians.web_orders WHERE id=$1 AND payment_id=$2 AND player LIKE 'rustore:%'",[id,'rk:'+inv])
      return result.rowCount === 1
    },
    page(res) {
      requireThat(policy,404)
      const nonce = randomBytes(16).toString('hex')
      res.setHeader('Content-Type','text/html; charset=utf-8')
      res.setHeader('Content-Security-Policy',"default-src 'none'; script-src 'nonce-"+nonce+"'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'")
      res.end('<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Стражи рубежа</title><p>Переход к оплате…</p>' +
        '<script nonce="'+nonce+'">(async()=>{try{const key=location.hash.slice(1);history.replaceState(null,"",location.pathname);' +
        'const r=await fetch("/api/rustore/form",{method:"POST",credentials:"omit",headers:{"Content-Type":"application/json"},body:JSON.stringify({key})});' +
        'if(!r.ok)throw Error();const f=document.createElement("form");f.method="POST";f.action="https://auth.robokassa.ru/Merchant/Index.aspx";' +
        'for(const [k,v] of Object.entries(await r.json())){const i=document.createElement("input");i.type="hidden";i.name=k;i.value=v;f.append(i)}' +
        'document.body.append(f);f.submit()}catch{document.querySelector("p").textContent="Ссылка истекла. Вернитесь в игру и откройте заказ снова."}})()</script></html>')
    },
    async api(req, path, data) {
      requireThat(policy && path.startsWith('/api/rustore/'),404)
      if (path === '/api/rustore/form') {
        const form = forms.get(data.key)
        requireThat(form && req.headers.origin === 'https://strazhi-rubezha.ru',403)
        forms.delete(data.key)
        return form
      }
      const code = /^Bearer ([a-f0-9]{32})$/.exec(req.headers.authorization || '')?.[1]
      requireThat(code && data.channel === policy.mode && !req.headers.cookie,403)
      const player = 'rustore:'+policy.mode+':'+createHash('sha256').update(code).digest('hex')
      requireThat(policy.mode === 'live' || player === policy.tester,403)
      const route = payments.route(player)
      requireThat(route && route.test === (policy.mode === 'test'),403)
      const info = { ...route, publisher:config.publisher, prices:androidRubles }
      if (path === '/api/rustore/state') {
        if (data.restore === true) await payments.reconcileAndroid(player)
        return { ...info, ...await inventory(db,player) }
      }
      requireThat(typeof data.requestId === 'string' && requestId.test(data.requestId))
      if (path === '/api/rustore/withdraw')
        return { ...info, ...await debit(db,player,data.requestId) }
      requireThat(path === '/api/rustore/checkout',404)
      requireThat(data.provider === route.provider && data.test === route.test && route.accepting &&
        typeof data.sku === 'string' && Object.hasOwn(androidRubles,data.sku) && data.rubles === androidRubles[data.sku] &&
        data.terms === 'rustore-1' && data.savedCode === true,409)
      const before = await inventory(db,player)
      requireThat(!before.owned.includes(data.sku) && !(before.refundReview && quantity(data.sku)),409)
      await db.query('INSERT INTO guardians.players(player) VALUES($1) ON CONFLICT DO NOTHING',[player])
      const order = await payments.begin(player,{...data,terms:route.provider === 'robokassa' ? 'web-rk-1':'web-sale-1'})
      return {status:order.status,url:order.robokassa ? handoff(order.robokassa) : order.url}
    },
  }
}
