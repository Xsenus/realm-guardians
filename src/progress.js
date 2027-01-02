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
// Keep the original save keys, including the first crown.
const groups = ['lord','legend','titan','dragon','spider','crab','phoenix','mage',
  'wolf','stag','owl','turtle','scorpion','mantis','ray','engine',
  'lion','bear','boar','croc','bat','bee','octo','shark','tiger','panda','rhino','newt','gargoyle','wasp','squid','orca']
const winsKey = groups.map(k=>k+'Wins')
const bestKey = groups.map(k=>k+'Best')
const crownKey = groups.map(k=>k==='legend' ? 'crown' : k+'Crown')
const valid = n => Number.isSafeInteger(n) && n > 0 && n < 1e9
export function tierUnlocked(record, tier) {
  if (!tier) return true
  if (record?.sigil !== 1 || !Number.isInteger(tier) || tier < 1 || tier >= groups.length) return false
  for (let k=1; k<tier; k++) if (!valid(record[winsKey[k]])) return false
  return true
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
      r.lordWins = Math.max(1, ...sealed.map(s => s.lordWins).filter(valid))
      const times = sealed.map(s => s.lordBest).filter(valid)
      if (times.length) r.lordBest = Math.min(...times)
      for (let tier = 1; tier < groups.length; tier++) {
        const wins = winsKey[tier], best = bestKey[tier], crown = crownKey[tier]
        const champions = sealed.filter(s => valid(s[wins]) && tierUnlocked(s,tier))
        if (!champions.length || !tierUnlocked(r,tier)) break
        r[wins] = Math.max(...champions.map(s => s[wins]))
        const times = champions.map(s => s[best]).filter(valid)
        if (times.length) r[best] = Math.min(...times)
        if (champions.some(s => s[crown] === 1)) r[crown] = 1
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
  const tier = g.rival?.tier ?? 0
  const victory = win && g.trophy && tierUnlocked(old, tier)
  const wins = winsKey[tier], time = bestKey[tier]
  const count = old[wins] ?? Number(!tier && !!old.sigil)
  g.newSigil = !!(victory && !count)
  const trophies = {}
  if (victory) {
    trophies[wins] = count + 1
    if (!tier) trophies.sigil = 1
    if (g.duelTime && (!old[time] || old[time] > g.duelTime)) trophies[time] = g.duelTime
    if (tier && g.perfectWard && g.lives === 20) trophies[crownKey[tier]] = 1
  }
  records[i] = {
    ...old,
    ...trophies,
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
export function victories(records, r) {
  const record = records[r.map-1]
  return record?.[winsKey[r.tier ?? 0]] ?? Number(!r.tier && !!record?.sigil)
}
export function lordRecord(records, r) {
  const record = records[r.map - 1]
  const tier = r.tier ?? 0
  return { rival: r, wins: victories(records,r),
    best: record?.[bestKey[tier]], ...(tier && { crown: record?.[crownKey[tier]] === 1 }) }
}
export function lordRanking(records, rivals) {
  return rivals.map(r => lordRecord(records, r)).sort((a, b) => b.wins - a.wins || (a.best ?? Infinity) - (b.best ?? Infinity) || a.rival.map - b.rival.map)
}
// Count distinct opponents. Replaying a favourite fight must never
// displace a player’s most complete maps.
export function mapRanking(records, rivals) {
  const maps = new Map()
  for (const r of rivals) {
    if (!maps.has(r.map)) maps.set(r.map, { map:r.map, won:0, total:0, crowns:0, next:null, last:r })
    const row = maps.get(r.map)
    const { wins, crown } = lordRecord(records, r)
    row.total++
    if (wins) row.won++
    else if (!row.next || row.next.tier > r.tier) row.next = r
    if (crown) row.crowns++
    if (row.last.tier < r.tier) row.last = r
  }
  return [...maps.values()].sort((a,b) => b.won-a.won || b.crowns-a.crowns || a.map-b.map)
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
