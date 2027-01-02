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
// A purchase or a bonus can exactly offset an upgrade before the first wave.
export function hasBattleProgress(game) {
  if (game.phase === 'won' || game.phase === 'lost') return false
  const { level, towers } = game
  return game.wave > 0 || game.builds > 0 || game.reinforcements > 0 || game.bonusWave === 0 ||
    game.gold !== level.startGold + (game.treasury ? 100 : 0) ||
    towers.length !== level.built.length ||
    towers.some(({ id, type, lvl }) => lvl !== 1 || !level.built.some(([pad, name]) => pad === id && name === type))
}
export function mergeRecords(a, b) {
  const records = {}
  for (let i = 0; i < count; i++) {
    if (!a?.[i] && !b?.[i]) continue
    const r = (records[i] = {})
    // A legacy seal proves at least one victory, but tells us nothing
    // about the duration of that duel. Never infer it from whole-map time.
    const sealed = [a, b].map(s => s?.[i]).filter(entry => entry?.sigil === 1)
    if (i % 5 !== 0 && sealed.length) {
      r.sigil = 1
      const valid = n => Number.isSafeInteger(n) && n > 0 && n < 1e9
      r.lordWins = Math.max(1, ...sealed.map(s => s.lordWins).filter(valid))
      const times = sealed.map(s => s.lordBest).filter(valid)
      if (times.length) r.lordBest = Math.min(...times)
      const champions = sealed.filter(s => valid(s.legendWins))
      if (champions.length) {
        r.legendWins = Math.max(...champions.map(s => s.legendWins))
        const records = champions.map(s => s.legendBest).filter(valid)
        if (records.length) r.legendBest = Math.min(...records)
        if (champions.some(s => s.crown === 1)) r.crown = 1
      }
    }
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
  if (!['won', 'lost'].includes(g.phase) || g.recorded || g.drill) return false
  const i = g.level.index
  const old = records[i] || {}
  const win = g.phase === 'won',
    frames = g.frames
  const best = win && frames > 0 && (!old.best || frames < old.best)
  const legend = g.rival?.legend
  const victory = win && g.trophy
  g.newSigil = !!(victory && !(legend ? old.legendWins : old.sigil))
  const defeated = victory && !legend
  const conquered = victory && legend
  const legendWins = (old.legendWins || 0) + Number(!!conquered)
  const legendBest = conquered && g.duelTime && (!old.legendBest || g.duelTime < old.legendBest) ? g.duelTime : old.legendBest
  const crown = old.crown || (conquered && g.perfectWard && g.lives === 20)
  const lordWins = (old.lordWins ?? Number(!!old.sigil)) + Number(!!defeated)
  const lordBest = defeated && g.duelTime && (!old.lordBest || g.duelTime < old.lordBest) ? g.duelTime : old.lordBest
  records[i] = {
    ...(legendWins && { legendWins }),
    ...(legendBest && { legendBest }),
    ...(crown && { crown: 1 }),
    ...(lordWins && { sigil: 1, lordWins }),
    ...(lordBest && { lordBest }),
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
export function lordRecord(records, r) {
  const record = records[r.map - 1]
  if (r.legend) return { rival: r, wins: record?.legendWins || 0, best: record?.legendBest, crown: record?.crown === 1 }
  return { rival: r, wins: record?.lordWins ?? Number(!!record?.sigil), best: record?.lordBest }
}
export function lordRanking(records, rivals) {
  return rivals.map(r => lordRecord(records, r)).sort((a, b) => b.wins - a.wins || (a.best ?? Infinity) - (b.best ?? Infinity) || a.rival.map - b.rival.map)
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
