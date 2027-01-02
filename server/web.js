import { randomBytes, createHash } from 'node:crypto'
import { requireThat, Invalid } from './auth.js'
import { webOrigin, webUser, logout } from './identity.js'
import { mergeStars, mergeRecords, compactRecords } from '../src/progress.js'

// A recovery key gives full access to its own web account, never to a
// signed platform session. Keep keys and authorization headers out of logs.
function clean(data) {
  const p = data.profile
  requireThat(p && Number.isSafeInteger(p.time) && Array.isArray(p.stars) &&
    (p.battle === null || (typeof p.battle === 'object' && !Array.isArray(p.battle))))
  const nickname = typeof p.nickname === 'string' && /^[\p{L}0-9 _-]{1,18}$/u.test(p.nickname)
    ? p.nickname.trim() : ''
  const stars = mergeStars(p.stars)
  const profile = { time: p.time, stars, nickname, records: compactRecords(mergeRecords(p.records)), battle: p.battle,
    rating: stars.reduce((a,b) => a + 100 * b, 0) }
  requireThat(Buffer.byteLength(JSON.stringify(profile)) <= 131072, 413)
  return profile
}

// Only these two public labels may leave the server. Never expose the environment.
export function publicDetails(env, loginEnabled) {
  const operator = env.RG_PUBLIC_OPERATOR?.trim()
  const contact = env.RG_PUBLIC_CONTACT?.trim()
  if (!operator && !contact && !loginEnabled) return {}
  requireThat(contact && contact.length <= 254 && /^[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+$/.test(contact))
  if (!operator && !loginEnabled) return { contact }
  requireThat(operator && operator.length <= 160 && !/[<>\r\n]/.test(operator))
  return { operator, contact }
}

export async function web(db, req, path, data, res, identity, payments, publisher) {
  const origin = webOrigin(req)
  const main = !origin.endsWith('.online')
  if (path === '/api/web/options') {
    const providers = origin.endsWith('.online') ? [] : identity.providers
    const details = main && (providers.length || payments.live) ? publisher : {}
    return {providers,...details,...(main && payments.live ? {live:true,provider:payments.provider,accepting:payments.accepting()} : {})}
  }
  if (path === '/api/web/start') return identity.start(req,res,data,clean)
  if (path === '/api/web/logout') return logout(db,req,res)
  if (path === '/api/web/create') {
    const token = randomBytes(24).toString('base64url')
    const player = 'web:' + createHash('sha256').update(token).digest('hex')
    await db.query('INSERT INTO guardians.players(player,profile) VALUES ($1,$2)', [player, clean(data)])
    return { token }
  }
  const player = await webUser(db,req)
  if (path === '/api/web/checkout') {
    requireThat(main,403)
    if (payments.live) requireThat(req.headers['x-rg-profile'] === player.slice(4),409)
    return payments.begin(player,data)
  }
  if (path === '/api/web/purchases') {
    if (data.history === true) {
      requireThat(main,403)
      requireThat(req.headers['x-rg-profile'] === player.slice(4),409)
      return payments.history(player)
    }
    return payments.access(player,true)
  }
  if (path === '/api/web/save') {
    requireThat(Number.isSafeInteger(data.revision) && data.revision >= 0)
    const { rows: [row] } = await db.query('UPDATE guardians.players SET profile=$2, revision=revision+1,' +
      'updated_at=now() WHERE player=$1 AND revision=$3 RETURNING revision', [player, clean(data), data.revision])
    requireThat(row, 409)
    return row
  }
  if (path === '/api/web/session' || path === '/api/web/rank') {
    const { rows: [row] } = await db.query('SELECT profile,revision FROM guardians.players WHERE player=$1', [player])
    requireThat(row, 401)
    if (path.endsWith('/session')) {
      const { rows } = await db.query('SELECT provider FROM guardians.web_identities WHERE player=$1',[player])
      return { ...row, id:player.slice(4,12), scope:player.slice(4),
        linked:rows.map(r => r.provider), ...await payments.access(player), ...(!main ? {checkout:false,live:false} : {}) }
    }
    const { rows: [rank] } = await db.query(
      "SELECT (1 + count(*) FILTER (WHERE (profile->>'rating')::int > $1))::int AS place, " +
      "count(*)::int AS total FROM guardians.players WHERE player LIKE 'web:%' AND (profile->>'rating')::int > 0",
      [row.profile.rating])
    return { ...rank, rating: row.profile.rating, place: row.profile.rating ? rank.place : null }
  }
  throw new Invalid(404)
}
