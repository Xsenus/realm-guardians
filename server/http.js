import { yandexRequest } from './yandex.js'
import { createIdentity, webOrigin } from './identity.js'
import { checkoutService } from './checkout.js'
import { androidShop } from './rustore.js'
import { androidDocument } from './rustore-docs.js'
import { web } from './web.js'
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname } from 'node:path'
import { authenticate, callbackShape, Invalid, openSession, requireThat } from './auth.js'
import { callback, checkout, load, okPayment, save, state, withdraw } from './store.js'
import { acceptProfile, documentPage, eraseProfile, notice, profileLimit, withProfile } from './vk-privacy.js'

const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.png': 'image/png', '.txt': 'text/plain' }
const allowed = /^\/(index\.html|licenses\.txt|products\/[a-z0-9_]+\.png|assets\/cover-[\w-]+\.png|assets\/[a-zA-Z0-9_-]+\.(?:css|js|woff2?))$/
async function serve(res, path) {
  const file = path === '/' ? '/index.html' : path
  requireThat(allowed.test(file), 404)
  const data = await readFile(new URL('../build/vk' + file, import.meta.url)).catch(() => null)
  requireThat(data, 404)
  res.setHeader('Content-Type', types[extname(file)])
  if (file.startsWith('/assets/')) res.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
  res.end(data)
}
async function readBody(req, form) {
  const type = req.headers['content-type']?.split(';')[0]?.trim()
  requireThat(type === (form ? 'application/x-www-form-urlencoded' : 'application/json'), 415)
  let size = 0
  const chunks = []
  for await (const chunk of req) {
    size += chunk.length
    requireThat(size <= (form ? 16384 : 524288), 413)
    chunks.push(chunk)
  }
  const text = Buffer.concat(chunks).toString('utf8')
  if (form) return text
  try {
    const data = JSON.parse(text)
    if (data && typeof data === 'object' && !Array.isArray(data)) return data
  } catch { /* invalid request */ }
  throw new Invalid()
}
async function api(req, path, pool, config, res, identity, payments, android, limit) {
  requireThat(req.method === 'POST', 405)
  const form = path === '/api/vk/callback'
  const data = await readBody(req, form)
  if (path.startsWith('/api/rustore/')) return android.api(req,path,data)
  if (path === '/api/web/receipts') {
    requireThat(!req.headers.origin && !req.headers.cookie,403)
    return payments.receipts(req.headers.authorization,data)
  }
  if (path === '/api/web/notify') return payments.notify(data)
  if (path.startsWith('/api/web/')) return web(pool, req, path, data, res, identity, payments, config.publisher)
  if (form) {
    try {
      return await callback(pool, config, data)
    } catch (error) {
      if (config.mode === 'test' && data) console.warn('Store POST rejected', error instanceof Invalid ? error.vkCode : 2,
        callbackShape(config, data))
      throw error
    }
  }
  if (path === '/api/vk/session') {
    const { user, token } = openSession(config, data.launch)
    limit(user,true)
    if (user.network === 'vk') return acceptProfile(pool,config,user,data.consent)
    return { token, contact: config.publisher?.contact, ...(await load(pool, user)) }
  }
  const user = authenticate(config, req.headers.authorization)
  limit(user)
  return withProfile(pool,config,user,db => {
    switch (path) {
      case '/api/vk/state': return state(db, user, data.item)
      case '/api/vk/save': return save(db, user, data)
      case '/api/vk/withdraw': return withdraw(db, user, data)
      case '/api/vk/checkout': return checkout(db, config, user, data)
      case '/api/vk/erase': return eraseProfile(db,user,data)
      default: throw new Invalid(404)
    }
  })
}
export function gameServer(pool, config) {
  const limit = profileLimit()
  const identity = createIdentity(pool,config.providers,config.request)
  const payments = checkoutService(pool,config.payment,config.request)
  const android = androidShop(pool,config,payments)
  return createServer({ requestTimeout: 15000, headersTimeout: 10000 }, async (req, res) => {
    const path = req.url.split('?')[0]
    res.setHeader('Referrer-Policy', 'no-referrer')
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.setHeader('Cache-Control', 'no-store')
    res.setHeader('Content-Type', 'application/json; charset=utf-8')
    try {
      if (path.startsWith('/api/yandex/')) {
        const channel = config.yandex
        requireThat(channel && channel.origin && channel.origin === req.headers.origin,403)
        res.setHeader('Access-Control-Allow-Origin',channel.origin)
        res.setHeader('Vary','Origin')
        if (req.method === 'OPTIONS') {
          res.setHeader('Access-Control-Allow-Methods','POST')
          res.setHeader('Access-Control-Allow-Headers','Content-Type')
          res.statusCode = 204
          return res.end()
        }
        requireThat(req.method === 'POST' && !req.headers.cookie,405)
        const result = await yandexRequest(pool,channel,path.slice('/api/yandex/'.length),await readBody(req,false))
        return res.end(JSON.stringify(result))
      }
      if (['/api/vk/notice','/api/vk/privacy','/api/vk/terms'].includes(path)) {
        requireThat(req.method === 'GET' || req.method === 'HEAD',405)
        if (path === '/api/vk/notice') return res.end(JSON.stringify(notice(config)))
        res.setHeader('Content-Type','text/html; charset=utf-8')
        res.setHeader('Content-Security-Policy',"default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'")
        return res.end(documentPage(config,path.split('/').pop()))
      }
      if (req.method === 'GET' && path === '/api/rustore/pay') return android.page(res)
      if (['/api/rustore/terms','/api/rustore/privacy','/api/rustore/return'].includes(path)) {
        requireThat(req.method === 'GET' || req.method === 'HEAD',405)
        res.setHeader('Content-Type','text/html; charset=utf-8')
        res.setHeader('Content-Security-Policy',"default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'")
        return res.end(androidDocument(path.slice(path.lastIndexOf('/')+1),config.publisher,config.android?.mode))
      }
      if (path === '/api/ok/callback') {
        requireThat(req.method === 'GET' && req.url.includes('?'))
        await okPayment(pool, config, req.url.slice(req.url.indexOf('?') + 1))
        return res.end('true')
      }
      if (path.startsWith('/api/web/robokassa/')) {
        requireThat(!webOrigin(req,false).endsWith('.online'),403)
        requireThat(req.method === 'POST',405)
        const action = path.slice('/api/web/robokassa/'.length)
        requireThat(['result','success','fail'].includes(action),404)
        const body = await readBody(req,true)
        if (action === 'result') {
          const ack = await payments.result(body)
          res.setHeader('Content-Type','text/plain; charset=utf-8')
          return res.end(ack)
        }
        // The browser is not a payment authority. Drop all return fields
        // (including signatures) and let the game refresh its own session.
          res.writeHead(303,{ Location:await android.browserReturn(body) ? '/api/rustore/return' :
            action === 'success' ? '/#web-purchase' : '/#web-cancel' })
        return res.end()
      }
      if (req.method === 'GET' && ['/api/web/oauth/yandex','/api/web/oauth/vk'].includes(path))
        return await identity.callback(req,res,path)
      if (req.method === 'GET' || req.method === 'HEAD') return await serve(res, path)
      res.end(JSON.stringify(await api(req, path, pool, config, res, identity, payments,android,limit)))
    } catch (error) {
      const known = error instanceof Invalid
      if (!known) console.error('Unexpected game service error', error.code || 'internal')
      if (path === '/api/ok/callback') {
        const code = !known ? 2 : error.status === 401 ? 104 : 1001
        if (config.mode === 'test' && req.url.includes('?')) console.warn('OK payment rejected',code,
          callbackShape(config,req.url.slice(req.url.indexOf('?')+1),true))
        res.setHeader('Invocation-error',String(code))
        res.end(JSON.stringify({ error_code:code, error_msg:code === 2 ? 'Service unavailable' :
          code === 104 ? 'Invalid signature' : 'Invalid payment', error_data:null }))
      } else if (path === '/api/vk/callback') {
        if (config.mode === 'test' && known && [405,413,415].includes(error.status)) console.warn('Store POST format',error.status)
        res.end(JSON.stringify({ error: { error_code: known ? error.vkCode : 2,
          error_msg: known ? 'Rejected' : 'Retry later', critical: known } }))
      } else {
        res.statusCode = known ? error.status : 503
        if (res.statusCode === 429) res.setHeader('Retry-After','60')
        res.end('{"error":"unavailable"}')
      }
    }
  })
}
