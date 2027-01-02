import { isNew } from './roster.js'
import { previousStrength } from './tuning.js'
import { forecast } from './weather.js'
import { windup, firstCast, ranks } from './rivals.js'
import { goldPrice } from './holiday.js'
import { Game, health, levels, stats, towerStats, types, waveUnits, shotDuration } from './game.js'

const saveTower = ({ type, id, lvl, timer, mod, discounts }) => ({ type, id, lvl, timer, mod, discounts })
const saveEnemy = ({ type, d, hp, slow, deep, poison, venom, mark, expose, rewind }) => ({
  type,
  d,
  hp,
  slow,
  deep,
  poison,
  venom,
  mark,
  expose,
  rewind,
})

export function snapshot(game) {
  const { phase, wave, gold, lives, kills, cooldown, towers, enemies } = game
  if (phase !== 'ready' && phase !== 'wave') return null

  // A projectile can outlive its target or its tower. Keep these objects for
  // impact calculations without putting them back on the battlefield.
  const targets = [...enemies]
  const shots = game.shots.map(({ type, target, tower, time, damage, origin, mod }) => {
    if (type === 'meteor') return { type, time, x: target.x, z: target.z }
    if (!targets.includes(target)) targets.push(target)
    const source = towers.indexOf(tower)
    const { x, z, h = 1.6 } = origin ?? tower
    return {
      type,
      time,
      damage,
      mod,
      origin: { x, z, h },
      tower: source < 0 ? saveTower(tower) : source,
      target: targets.indexOf(target),
    }
  })
  return {
    version: 2,
    balance: 22,
    ...(game.rival?.legend && { legend: true }),
    ...(game.rival?.tier > 1 && { tier: game.rival.tier }),
    ...(game.perfectWard && { perfectWard: true }),
    sale: game.sale,
    waveFrames: game.waveFrames,
    intermission: game.intermission,
    frames: game.frames,
    builds: game.builds,
    casts: game.casts,
    specialties: game.specialties,
    reinforcements: game.reinforcements,
    treasury: game.treasury === true,
    bonusWave: game.bonusWave ?? -1,
    index: game.level.index,
    phase,
    wave,
    gold,
    lives,
    kills,
    cooldown,
    timer: game.timer ?? 0,
    spawned: game.spawned ?? 0,
    towers: towers.map(saveTower),
    enemies: targets.map(saveEnemy),
    shots,
    ...(game.leader?.hp > 0 && !game.duel && { leader: targets.indexOf(game.leader) }),
    ...(game.duel && { duel: { ...game.duel, targets: [...game.duel.targets], enemy: targets.indexOf(game.duel.enemy) } }),
    ...(game.trophy && { trophy: true, ...(game.duelTime && { duelTime: game.duelTime }) }),
  }
}

function check(ok) {
  if (!ok) throw new Error('Invalid game save')
}
function number(value, min, max) {
  check(Number.isFinite(value) && value >= min && value <= max)
  return value
}
function integer(value, min, max) {
  check(Number.isInteger(value))
  return number(value, min, max)
}
function list(value, max) {
  check(Array.isArray(value) && value.length <= max)
  return value
}

function readTower({ id, type, lvl, timer, mod, discounts }, pads) {
  check(types.includes(type))
  integer(id, 0, pads.length - 1)
  integer(lvl, 1, 3)
  number(timer, 0, stats[type].delay)
  mod = integer(mod ?? 0, 0, lvl === 3 ? 2 : 0)
  discounts = integer(discounts ?? 0, 0, 2 ** lvl - 1)
  let spent = goldPrice(stats[type].cost, discounts & 1)
  for (let n = 1; n < lvl; n++) spent += goldPrice(towerStats(type, n).upgrade, discounts & (1 << n))
  const [x, z] = pads[id]
  return { id, type, lvl, timer, spent, discounts, x, z, ...towerStats(type, lvl, mod) }
}

function readShot(game, s, targets) {
  const { type, time } = s
  if (type === 'meteor') {
    check(game.spell(number(s.x, -1000, 1000), number(s.z, -1000, 1000)))
    const shot = game.shots.at(-1)
    shot.time = number(time, Number.MIN_VALUE, shot.time)
    return
  }
  const { damage } = s
  const tower =
    typeof s.tower === 'number'
      ? game.towers[integer(s.tower, 0, game.towers.length - 1)]
      : readTower(s.tower, game.level.pads)
  check(type === tower.type && (isNew(type) || ['archer', 'cannon', 'frost', 'salute'].includes(type)))
  // Upgrading while a projectile is in flight does not change its damage.
  const lvl = [1, 2, 3].find(rank => rank <= tower.lvl && towerStats(type, rank).damage === damage)
  check(lvl !== undefined)
  const target = targets[integer(s.target, 0, targets.length - 1)]
  const { x, z, h } = s.origin
  number(x, -20, 20)
  number(z, -20, 20)
  number(h, 0, 10)
  const duration = shotDuration(type)
  number(time, Number.MIN_VALUE, duration)
  const mod = integer(s.mod ?? 0, 0, 2)
  check(!mod || mod === tower.mod)
  game.shots.push({ type, tower, lvl, mod, target, chain: [target], time, duration, damage, origin: { x, z, h } })
}

export function restore(data, emit = () => {}) {
  try {
    check([1, 2].includes(data.version) && typeof emit === 'function')
    check(data.legend == null || data.legend === true)
    if (data.tier != null) check(!data.legend && Number.isInteger(data.tier) && data.tier >= 2 && data.tier < ranks.length)
    const tier = data.tier ?? (data.legend ? 1 : 0)
    const game = new Game(integer(data.index, 0, levels.length - 1), undefined, false, tier)
    if (tier) check(game.rival?.tier === tier)
    if (data.perfectWard != null) {
      check(data.perfectWard === true && tier && data.trophy)
      game.perfectWard = true
    }
    game.sale = data.sale === true
    const { level } = game
    const ready = data.phase === 'ready'
    check(ready || data.phase === 'wave')
    game.phase = data.phase
    game.wave = integer(data.wave, ready ? 0 : 1, ready ? level.waves - 1 : level.waves)
    for (const key of ['frames', 'builds', 'casts', 'specialties', 'reinforcements'])
      game[key] = integer(data[key] ?? 0, 0, 1e8)
    game.waveFrames = integer(data.waveFrames ?? 0, 0, game.frames)
    game.event = forecast(level, game.wave)
    game.intermission = integer(data.intermission ?? 420, 1, 420)
    game.treasury = data.treasury === true
    game.bonusWave = integer(data.bonusWave ?? -1, -1, game.wave)
    game.gold = integer(data.gold, 0, 100000000)
    game.lives = integer(data.lives, 1, 20)
    game.kills = integer(data.kills, 0, 1000)

    game.towers = []
    const occupied = new Set()
    for (const entry of list(data.towers, level.pads.length)) {
      const tower = readTower(entry, level.pads)
      check(!occupied.has(tower.id))
      occupied.add(tower.id)
      game.towers.push(tower)
    }

    // The queue depends only on the map, wave and spawn count. Rebuild it
    // from game rules and use the same rules to recover enemy stats.
    const roster = game.wave ? waveUnits(level, game.wave) : []
    const spawned = integer(data.spawned, ready ? roster.length : 0, roster.length)
    const available = roster.slice(0, spawned)
    game.leaderSlot = game.wave === level.waves ? roster.indexOf('boss') : -1
    game.rivalSlot = game.rival ? game.leaderSlot : -1
    if (data.leader != null) {
      // A save from before the expansion may already contain the
      // ordinary leader on one of the newly assigned maps.
      check(!tier && (!game.rival || game.rival.power) && !data.duel && !data.trophy && game.leaderSlot >= 0 && spawned > game.leaderSlot)
      integer(data.leader, 0, data.enemies.length - 1)
    }
    const duel = data.duel
    if (duel || data.trophy) check(game.rivalSlot >= 0 && spawned > game.rivalSlot)
    if (data.trophy) {
      check(!duel && data.trophy === true && game.kills > 0)
      game.trophy = true
      if (data.duelTime != null) game.duelTime = integer(data.duelTime, 1, game.waveFrames)
    }
    const targets = []
    game.spawned = 0
    for (const { type, d, hp, slow, deep, poison, venom, mark, expose, rewind } of list(
      data.enemies,
      ready ? 0 : spawned,
    )) {
      const slot = available.indexOf(type)
      check(slot !== -1)
      available.splice(slot, 1)
      const special = duel?.enemy === targets.length
      const leader = special || data.leader === targets.length
      if (leader) check(type === 'boss' && hp > 0)
      game.spawn(type, special, leader)
      const enemy = game.enemies.at(-1)
      enemy.d = number(d, 0, game.road.len)
      ;[enemy.x, enemy.z] = game.road.at(d)
      const old = data.balance == null && previousStrength[level.index]
      const max = old ? health(type, level.index, game.wave, old) : enemy.max
      enemy.hp = number(hp, -4000, max)
      if (old && hp > 0) enemy.hp = (hp / max) * enemy.max
      enemy.slow = number(slow, -300, 2.05)
      enemy.deep = number(deep ?? 0, 0, 2.05)
      enemy.poison = number(poison ?? 0, 0, 3)
      enemy.venom = number(venom ?? 0, 0, 100)
      enemy.rewind = number(rewind ?? 0, 0, 3)
      enemy.mark = number(mark ?? 0, 0, 4)
      enemy.expose = number(expose ?? 0, 0, 0.85)
      targets.push(enemy)
    }
    game.enemies = targets.filter((e) => e.hp > 0)
    game.queue = roster.slice(spawned)
    check(ready || game.enemies.length + game.queue.length > 0)
    if (game.wave) {
      game.spawned = spawned
      game.total = roster.length
      game.timer = number(data.timer, -300, 2)
    } else {
      delete game.spawned
      check(data.timer === 0)
    }
    // A gravity field can hold several volleys at once.
    for (const shot of list(data.shots, ready ? 0 : game.rival?.id === 'gravity' ? 512 : 64)) readShot(game, shot, targets)
    for (const target of targets) check(target.hp > 0 || game.shots.some((s) => s.target === target))
    if (duel) {
      const d = game.duel
      check(d?.enemy.hp > 0)
      d.age = integer(duel.age, 0, game.waveFrames)
      // Saves made before per-map timing keep their original rhythm.
      const castInterval = duel.interval ?? 570
      check(castInterval === d.interval || (!tier && castInterval === 570))
      d.interval = castInterval
      const limit = { scarab: 60, chisel: 1, ore: 5, gear: 2, flint: 10, rift: 1 }[game.rival.id] ?? 0
      d.charge = number(duel.charge ?? 0, 0, duel.active ? limit : 0)
      check(game.rival.id === 'ore' || Number.isInteger(d.charge))
      d.facets = integer(duel.facets ?? 0, 0, game.rival.id === 'wax' ? 3 : 0)
      d.boost = integer(duel.boost ?? 0, 0, game.rival.id === 'comet' ? 300 : game.rival.id === 'relay' ? 6 : 0)
      d.next = integer(duel.next, d.age + 1, d.age + castInterval)
      d.casts = integer(duel.casts, 0, 1 + Math.floor(d.age / castInterval))
      check(d.next === firstCast + d.casts * castInterval)
      d.blocked = integer(duel.blocked, 0, d.casts)
      d.warning = integer(duel.warning, 0, windup)
      d.active = integer(duel.active, 0, game.rival.duration)
      const elapsed = d.age - (d.next - castInterval)
      if (d.warning) check(!d.active && d.warning === windup - elapsed && d.blocked < d.casts)
      if (d.active) check(d.active === game.rival.duration + windup - elapsed && d.blocked < d.casts)
      d.shield = number(duel.shield, 0, game.rival.id === 'aegis' ? Math.ceil(d.enemy.max * 0.08) : 0)
      if (d.shield) check(d.active > 0)
      d.stash = integer(duel.stash, 0, game.rival.id === 'thief' ? 40 * d.casts : 0)
      d.x = number(duel.x, -100, 100)
      d.z = number(duel.z, -100, 100)
      d.targets = list(duel.targets, level.pads.length).map(id => integer(id, 0, level.pads.length - 1))
      check(new Set(d.targets).size === d.targets.length)
    }
    game.casts = data.casts ?? 0
    game.cooldown = number(data.cooldown, 0, game.spellCooldown)
    game.emit = emit
    return game
  } catch {
    return null
  }
}
