import { createHash, randomBytes } from 'node:crypto'
import { requireThat } from './auth.js'

const digest = value => createHash('sha256').update(value).digest('hex')
const random = () => randomBytes(32).toString('base64url')
const site = 'https://strazhi-rubezha.ru'
const sessionLife = 30 * 86400
const consent = 'web-2026-12-13'
const sessionName = '__Host-rg-login'
const flowName = '__Host-rg-flow'

export function webOrigin(req, checkOrigin = true) {
  const host = req.headers.host
  const local = /^127\.0\.0\.1:\d+$/.test(host)
  const origin = (local ? 'http://' : 'https://') + host
  requireThat(local || (req.headers['x-forwarded-proto'] === 'https' &&
    [site, 'https://strazhi-rubezha.online'].includes(origin)), 403)
  if (checkOrigin) requireThat(req.headers.origin === origin, 403)
  return origin
}
function cookie(req, name) {
  const key = name + '='
  return (req.headers.cookie || '').split(';').map(s => s.trim()).find(s => s.startsWith(key))?.slice(key.length)
}
const header = (name, id, age) => name + '=' + id + '; Path=/; Max-Age=' + age + '; Secure; HttpOnly; SameSite=Lax'

export async function webUser(db, req) {
  const auth = req.headers.authorization
  if (auth) {
    const token = /^Bearer ([A-Za-z0-9_-]{32})$/.exec(auth)?.[1]
    requireThat(token, 401)
    return 'web:' + digest(token)
  }
  const key = cookie(req, sessionName)
  requireThat(key && key.length === 43, 401)
  const { rows: [row] } = await db.query('SELECT player FROM guardians.web_sessions WHERE token_hash=$1 AND expires>now()', [digest(key)])
  requireThat(row, 401)
  if (req.headers['x-rg-profile']) requireThat(req.headers['x-rg-profile'] === row.player.slice(4),409)
  return row.player
}
export async function logout(db, req, res) {
  const key = cookie(req, sessionName)
  if (key) {
    if (req.headers['x-rg-profile'] && !req.headers.authorization) await webUser(db,req)
    await db.query('DELETE FROM guardians.web_sessions WHERE token_hash=$1', [digest(key)])
  }
  res.setHeader('Set-Cookie', header(sessionName, '', 0))
  return {}
}
export function identityConfig(env) {
  const ids = {}
  if (/^[a-f0-9]{32}$/.test(env.RG_YANDEX_CLIENT_ID || '')) ids.yandex = env.RG_YANDEX_CLIENT_ID
  if (/^[1-9]\d{1,15}$/.test(env.RG_VKID_CLIENT_ID || '')) ids.vk = ids.ok = env.RG_VKID_CLIENT_ID
  return ids
}

async function exchange(flow, params, request) {
  const code = params.get('code')
  requireThat(code && code.length <= 2048 && params.getAll('code').length === 1 && !params.has('error'))
  const yandex = flow.provider === 'yandex'
  const body = new URLSearchParams({
    grant_type: 'authorization_code', client_id: flow.client, code, code_verifier: flow.verifier,
  })
  if (!yandex) {
    const device = params.get('device_id')
    requireThat(device && device.length < 1024)
    body.set('device_id', device)
    body.set('redirect_uri', flow.callback)
    body.set('state', flow.state)
  }
  const fetchJSON = async (url, options) => {
    const response = await request(url, { ...options, signal: AbortSignal.timeout(8000), redirect:'error' })
    requireThat(response.ok, 502)
    return response.json()
  }
  const auth = await fetchJSON(yandex ? 'https://oauth.yandex.ru/token' : 'https://id.vk.ru/oauth2/auth',
    { method:'POST', body })
  requireThat(auth.access_token && !auth.error)
  let id = auth.user_id
  if (yandex) {
    const info = await fetchJSON('https://login.yandex.ru/info?format=json',
      { headers: { Authorization: 'OAuth ' + auth.access_token } })
    requireThat(info.client_id === flow.client)
    id = info.id
  } else {
    requireThat(!auth.state || auth.state === flow.state)
  }
  requireThat((typeof id === 'string' || Number.isSafeInteger(id)) && /^[1-9]\d{0,21}$/.test(id))
  // OK and VK are sign-in options of a single VK ID issuer. No matching by
  // name, email or an unverified id from a game iframe.
  const issuer = yandex ? 'yandex' : 'vkid'
  return { issuer, subject: digest([issuer, flow.client, id].join(':')) }
}

async function bind(pool, flow, { issuer, subject }) {
  const db = await pool.connect()
  try {
    await db.query('BEGIN')
    const { rows: [match] } = await db.query(
      'SELECT player FROM guardians.web_identities WHERE issuer=$1 AND subject=$2', [issuer, subject])
    if (flow.player && match) requireThat(match.player === flow.player, 409)
    const player = match?.player || flow.player || 'web:' + digest(random())
    if (!match && !flow.player)
      await db.query('INSERT INTO guardians.players(player,profile) VALUES ($1,$2)', [player,flow.profile])
    if (!match)
      await db.query('INSERT INTO guardians.web_identities(issuer,subject,player,provider,consent) VALUES($1,$2,$3,$4,$5)',
        [issuer,subject,player,flow.provider,consent])
    const key = random()
    await db.query('DELETE FROM guardians.web_sessions WHERE expires <= now()')
    await db.query("INSERT INTO guardians.web_sessions(token_hash,player,expires) VALUES ($1,$2,now()+interval '30 days')",
      [digest(key),player])
    await db.query('COMMIT')
    return key
  } catch (error) {
    await db.query('ROLLBACK')
    throw error
  } finally { db.release() }
}

export function createIdentity(pool, ids = {}, request = fetch) {
  const flows = new Map()
  return {
    providers: Object.keys(ids),
    async start(req, res, data, clean) {
      const origin = webOrigin(req)
      const { provider, mode } = data
      requireThat(origin !== 'https://strazhi-rubezha.online' &&
        ['yandex','vk','ok'].includes(provider) && ids[provider], 403)
      requireThat(data.consent === consent && ['link','login'].includes(mode))
      const player = mode === 'link' ? await webUser(pool,req) : null
      if (player) {
        const exists = await pool.query('SELECT 1 FROM guardians.players WHERE player=$1', [player])
        requireThat(exists.rowCount === 1,401)
      }
      for (const [key,f] of flows) if (f.expires < Date.now()) flows.delete(key)
      requireThat(flows.size < 256,429)
      const state = random(), verifier = random(), browser = random(), client = ids[provider]
      const ya = provider === 'yandex'
      const callback = origin + '/api/web/oauth/' + (ya ? 'yandex' : 'vk')
      const url = new URL(ya ? 'https://oauth.yandex.ru/authorize' : 'https://id.vk.ru/authorize')
      url.search = new URLSearchParams({ response_type:'code', client_id:client, redirect_uri:callback, state,
        code_challenge:createHash('sha256').update(verifier).digest('base64url'), code_challenge_method:'S256' })
      if (ya) url.searchParams.set('force_confirm','yes')
      if (provider === 'ok') url.searchParams.set('provider','ok_ru')
      flows.set(state, { provider, browser, player, client, verifier, callback, state,
        linkedSession: player && !req.headers.authorization, profile: player ? null : clean(data), expires: Date.now()+600000 })
      res.setHeader('Set-Cookie',header(flowName,browser,600))
      return { url:url.href }
    },
    async callback(req,res,path) {
      const origin = webOrigin(req,false)
      const params = new URL(req.url,origin).searchParams
      const state = params.get('state')
      const f = flows.get(state)
      let result = 'cancelled'
      try {
        requireThat(f && f.expires >= Date.now() && params.getAll('state').length === 1 &&
          f.browser === cookie(req,flowName) && f.callback === origin + path)
        flows.delete(state)
        res.setHeader('Set-Cookie',header(flowName,'',0))
        if (!params.has('error')) {
          if (f.linkedSession) requireThat(await webUser(pool,req) === f.player,409)
          const identity = await exchange(f,params,request)
          const key = await bind(pool,f,identity)
          res.setHeader('Set-Cookie',[header(flowName,'',0),header(sessionName,key,sessionLife)])
          result = 'success'
        }
      } catch (error) {
        result = error.status === 409 || error.code === '23505' ? 'conflict' : 'error'
      }
      res.writeHead(303, { Location:'/#identity-' + result, 'Content-Security-Policy':"default-src 'none'; frame-ancestors 'none'" })
      res.end()
    },
  }
}
