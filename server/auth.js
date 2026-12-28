import { createHash, createHmac, timingSafeEqual } from 'node:crypto'
import { passRubles, productIds, towerRubles } from '../src/products.js'

export const isID = (v) => typeof v === 'string' && /^[1-9]\d{0,19}$/.test(v)
export class Invalid extends Error {
  constructor(status = 400, vkCode = 11) {
    super('Invalid request')
    this.status = status
    this.vkCode = vkCode
  }
}
export function requireThat(condition, status, code) {
  if (!condition) throw new Invalid(status, code)
}
const bonuses = { no_ads: 15, royal_treasury: 10, reserve_100: 1, reserve_500: 4, reserve_1500: 9, reserve_4000: 20 }
// Pricing reference for the VK catalog only. Platform purchases are always in whole votes.
export const vkPrices = Object.freeze({
  campaign_pass: Math.round(passRubles / 7), tower_pass: Math.round(towerRubles / 7), ...bonuses,
})
export const okPrices = Object.freeze({
  campaign_pass: passRubles, tower_pass: towerRubles,
  ...Object.fromEntries(Object.entries(bonuses).map(([sku, votes]) => [sku, votes * 7])),
})
export function configuration(env) {
  const { VK_APP_ID: app, VK_APP_SECRET: secret, VK_PAYMENTS_MODE: mode = 'off' } = env
  requireThat(isID(app) && secret?.length >= 8 && ['off', 'test', 'live'].includes(mode))
  const testers = new Set((env.VK_TESTERS || '').split(',').map((v) => v.trim()).filter(Boolean))
  if (mode === 'test') requireThat(testers.size && [...testers].every((t) => /^(vk|ok):[1-9]\d{0,19}$/.test(t)))
  const ok = { app: env.OK_APP_ID, key: env.OK_APP_KEY, secret: env.OK_USE_VK_SECRET === '1' ? secret : env.OK_APP_SECRET }
  const catalog = mode === 'test' ? { vk: vkPrices } : {}
  if ((mode === 'test' && [...testers].some(t => t.startsWith('ok:'))) || (mode === 'live' && env.VK_PRICES_OK)) {
    requireThat(isID(ok.app) && ok.secret?.length >= 8 && (mode === 'test' || ok.key?.length >= 8))
    if (mode === 'test') catalog.ok = okPrices
  }
  if (mode === 'live') {
    for (const network of ['vk', 'ok']) {
      const value = env['VK_PRICES_' + network.toUpperCase()]
      if (!value) continue
      const list = JSON.parse(value)
      requireThat(productIds.every((id) => Number.isSafeInteger(list[id]) && list[id] > 0 && list[id] <= 10000))
      catalog[network] = Object.fromEntries(productIds.map((id) => [id, list[id]]))
      for (const id of ['campaign_pass', 'tower_pass']) {
        if (!Object.hasOwn(list, id)) continue
        const price = list[id]
        requireThat(Number.isSafeInteger(price) && price > 0 && price <= 10000)
        catalog[network][id] = price
      }
    }
    requireThat(catalog.vk || catalog.ok)
  }
  return { app, secret, mode, testers, catalog, ok }
}
function equal(a, b) {
  const bytes = Buffer.from(a || '')
  return bytes.length === Buffer.byteLength(b) && timingSafeEqual(bytes, Buffer.from(b))
}
function fields(body) {
  requireThat(typeof body === 'string' && body.length <= 16384)
  const result = Object.create(null)
  for (const [key, value] of new URLSearchParams(body)) {
    requireThat(!Object.hasOwn(result, key) && /^[a-zA-Z0-9_]+$/.test(key))
    result[key] = value
  }
  return result
}
function mac(secret, text) {
  return createHmac('sha256', secret).update(text).digest('base64url')
}
export function playerKey(app, network, uid, sandbox) {
  return [app, network, uid, sandbox ? 'test' : 'live'].join(':')
}
function identify(config, network, uid, okUid) {
  const eligible = network === 'vk' || isID(okUid)
  const sandbox = eligible && config.mode === 'test' && config.testers.has(network + ':' + uid)
  const player = playerKey(config.app, network, uid, sandbox)
  const catalog = eligible && (sandbox || config.mode === 'live') && config.catalog[network]
  return { player, sandbox, network, uid, okUid, catalog: catalog || {} }
}
export function openSession(config, launch) {
  const values = fields(launch)
  const query = Object.keys(values).filter((k) => k.startsWith('vk_')).sort()
    .map((k) => k + '=' + encodeURIComponent(values[k])).join('&')
  requireThat(equal(values.sign, mac(config.secret, query)), 401)
  const network = values.vk_client === 'ok' ? 'ok' : 'vk'
  // An OK launch can carry vk_ts in milliseconds. Verify the original signed string above.
  const milliseconds = network === 'ok' && /^\d{13}$/.test(values.vk_ts)
  const launchedAt = Number(values.vk_ts) * (milliseconds ? 1 : 1000)
  requireThat(values.vk_app_id === config.app && isID(values.vk_user_id) &&
    (milliseconds || /^\d{10}$/.test(values.vk_ts)) && Math.abs(Date.now() - launchedAt) <= 600_000, 401)
  const okUid = network === 'ok' && config.ok.app && values.vk_ok_app_id === config.ok.app &&
    isID(values.vk_ok_user_id) ? values.vk_ok_user_id : undefined
  const user = identify(config, network, values.vk_user_id, okUid)
  if (network === 'vk' && /iphone|ipad|ios/i.test(values.vk_platform)) {
    user.apple = true
    user.catalog = {}
  }
  return { user, token: issueToken(config,user) }
}
export function issueToken(config,user,epoch) {
  const binding = user.network === 'vk' ? (user.apple && epoch ? 'ios_' + epoch : epoch) : user.okUid
  const payload = user.player + ':' + config.mode + ':' + (Date.now() + 12 * 3600000) + (binding ? ':' + binding : '')
  return payload + '.' + mac(config.secret, 'session:' + payload)
}
export function authenticate(config, authorization) {
  const [prefix, token] = (authorization || '').split(' ')
  requireThat(prefix === 'Bearer' && token, 401)
  const [payload, signature] = token.split('.')
  requireThat(equal(signature, mac(config.secret, 'session:' + payload)), 401)
  const [app, network, uid, scope, mode, expires, binding] = payload.split(':')
  const user = identify(config, network, uid, network === 'ok' ? binding : undefined)
  if (network === 'vk' && binding) {
    user.epoch = binding.replace(/^ios_/,'')
    if (binding.startsWith('ios_')) user.catalog = {}
  }
  requireThat(app === config.app && config.mode === mode && Date.now() < Number(expires) &&
    playerKey(app, network, uid, scope === 'test') === user.player, 401)
  return user
}
function signedFields(body, secret, code) {
  const data = fields(body)
  const query = Object.keys(data).filter((k) => k !== 'sig').sort().map((k) => k + '=' + data[k]).join('')
  requireThat(secret && equal(data.sig, createHash('md5').update(query + secret).digest('hex')), 401, code)
  return data
}
// Test troubleshooting only. Never copy request values, field names, or identifiers into logs.
export function callbackShape(config, body, payment = false) {
  if (config.mode !== 'test' || !body) return ''
  let d
  try { d = fields(body) } catch { return 'malformed' }
  const id = value => !value ? 'missing' : value === '0' ? 'zero' : isID(value) ? 'number' : 'other'
  const product = value => !value ? 'missing' : /^rg_[a-f0-9]{32}$/.test(value) ? 'valid' :
    value.startsWith('rg_') && value.length < 35 ? 'short' : 'other'
  const channel = value => !value ? 'none' : /^(ok|vk)$/i.test(value) ? value.toLowerCase() : 'other'
  const yn = value => value ? 'yes' : 'no'
  if (payment) return [
    'method=' + yn(d.method === 'callbacks.payment'), 'uid=' + id(d.uid), 'txn=' + id(d.transaction_id),
    'item=' + product(d.product_code), 'amount=' + id(d.amount), 'key=' + yn(Boolean(d.application_key)),
    'extra=' + yn(d.extra_attributes && d.extra_attributes !== '{}'), 'option=' + yn(d.product_option),
    'currency=' + channel(d.currency), 'time=' + yn(/^\d{4}-\d\d-\d\d \d\d:\d\d(?::\d\d)?$/.test(d.transaction_time)),
  ].join(' ')
  return [
    'type=' + (d.notification_type === 'get_item_test' ? 'test' : d.notification_type === 'get_item' ? 'regular' : 'other'),
    'site=' + channel(d.site), 'client=' + channel(d.vk_client),
    'app=' + (d.app_id === config.app ? 'vk' : d.app_id && d.app_id === config.ok.app ? 'ok' : 'other'),
    'user=' + id(d.user_id), 'tester=' + yn(config.testers.has('ok:' + d.user_id)),
    'receiver=' + (d.receiver_id === d.user_id ? 'same' : id(d.receiver_id)),
    'order=' + id(d.order_id), 'safe=' + yn(Number.isSafeInteger(Number(d.order_id))), 'item=' + product(d.item),
  ].join(' ')
}
export function verifyCallback(config, body) {
  const data = signedFields(body, config.secret, 10)
  requireThat(isID(data.user_id) && data.user_id === data.receiver_id && /^rg_[a-f0-9]{32}$/.test(data.item))
  requireThat(/^(get_item|order_status_change)(_test)?$/.test(data.notification_type))
  // OK also sends its own application ID and an unnumbered quote to the VK endpoint.
  // Only the independent, signed callbacks.payment GET can complete this purchase.
  if (config.ok.app && data.app_id === config.ok.app && data.site?.toLowerCase() === 'ok') {
    requireThat(data.notification_type.startsWith('get_item') && config.ok.secret &&
      (data.order_id === undefined || data.order_id === '' || isID(data.order_id)))
  } else {
    requireThat(data.app_id === config.app && isID(data.order_id) && Number.isSafeInteger(Number(data.order_id)))
  }
  return data
}
export function okPayer(config, item, uid) {
  requireThat(isID(uid) && config.ok.secret)
  return mac(config.ok.secret, ['ok',config.ok.app,item,uid].join(':'))
}
export function verifyOK(config, query) {
  const data = signedFields(query, config.ok.secret, 104)
  requireThat(typeof data.application_key === 'string' && /^[a-zA-Z0-9_-]{8,128}$/.test(data.application_key) &&
    (config.ok.key ? data.application_key === config.ok.key : config.mode === 'test') &&
    !('session_key' in data) && !('access_token' in data) &&
    data.method === 'callbacks.payment' && isID(data.uid) && isID(data.transaction_id) &&
    /^\d{4}-\d\d-\d\d \d\d:\d\d(?::\d\d)?$/.test(data.transaction_time) &&
    /^rg_[a-f0-9]{32}$/.test(data.product_code) && /^[1-9]\d{0,4}$/.test(data.amount) &&
    (!data.currency || data.currency.toLowerCase() === 'ok') && !data.product_option &&
    (!data.extra_attributes || data.extra_attributes === '{}'))
  return data
}
