export const count = 100
export const starCount = (lives) => (lives === 20 ? 3 : lives >= 10 ? 2 : lives > 0 ? 1 : 0)
const validStar = (value) => value === 1 || value === 2 || value === 3
export function mergeStars(local, remote) {
  return Array.from({ length: count }, (_, i) =>
    Math.max(validStar(local?.[i]) ? local[i] : 0, validStar(remote?.[i]) ? remote[i] : 0),
  )
}
export function frontier(stars) {
  for (let i = 0; i < count; i++) if (!validStar(stars[i])) return i
  return count - 1
}
export function accessible(stars, index) {
  return Number.isInteger(index) && index >= 0 && index <= frontier(stars)
}
export function mergeRecords(a, b) {
  const records = {}
  for (let i = 0; i < count; i++) {
    if (!a?.[i] && !b?.[i]) continue
    const r = (records[i] = {})
    for (const field of [
      'wins',
      'defeats',
      'kills',
      'wave',
      'lives',
      'best',
      'builds',
      'casts',
      'specialties',
      'clean',
    ]) {
      const numbers = [a, b]
        .map((s) => s?.[i]?.[field])
        .filter((n) => Number.isSafeInteger(n) && n > 0 && n < 1e9)
      r[field] = numbers.length ? (field === 'best' ? Math.min(...numbers) : Math.max(...numbers)) : 0
    }
  }
  return records
}
export function recordResult(records, stars, g) {
  if (!['won', 'lost'].includes(g.phase) || g.recorded) return false
  const i = g.level.index
  const old = records[i] || {}
  const win = g.phase === 'won',
    frames = g.frames
  const best = win && frames > 0 && (!old.best || frames < old.best)
  records[i] = {
    wins: (old.wins || 0) + Number(win),
    defeats: (old.defeats || 0) + Number(!win),
    kills: (old.kills || 0) + g.kills,
    wave: Math.max(old.wave || 0, g.wave),
    lives: Math.max(old.lives || 0, win ? g.lives : 0),
    best: best ? frames : old.best || 0,
    builds: (old.builds || 0) + g.builds,
    casts: (old.casts || 0) + g.casts,
    specialties: (old.specialties || 0) + g.specialties,
    clean: (old.clean || 0) + Number(win && !g.treasury && !g.reinforcements && !(g.bonusWave >= 0)),
  }
  if (win) stars[i] = Math.max(stars[i] || 0, starCount(g.lives))
  g.recorded = true
  return best
}
export function summary(records, stars) {
  const sum = (k) => Object.values(records).reduce((a, b) => a + (b[k] || 0), 0)
  return {
    wins: sum('wins'),
    defeats: sum('defeats'),
    kills: sum('kills'),
    clean: sum('clean'),
    casts: sum('casts'),
    builds: sum('builds'),
    specialties: sum('specialties'),
    completed: stars.filter(Boolean).length,
    total: stars.reduce((a, b) => a + (b || 0), 0),
  }
}
export function duration(frames) {
  if (!frames) return '—'
  const sec = Math.ceil(frames / 60)
  return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0')
}
