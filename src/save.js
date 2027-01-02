import { isNew } from './roster.js'
import { previousStrength } from './tuning.js'
import { forecast } from './weather.js'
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
  }
}

function check(ok) {
  if (!ok) throw new Error('Invalid game save')
}

export function archiveKeys(storage, slot) {
  const keys = []
  for (let i = 0; i < storage.length; i++) {
    const key = storage.key(i)
    if (key?.startsWith(slot + ':locked:')) keys.push(key)
  }
  return keys
}

export function archiveBattle(storage, slot, expected, { stars, records, battle }) {
  check(storage.getItem(slot) === expected && restore(battle))
  const copy = JSON.stringify({ stars, records, battle })
  // Repeated attempts after a failed swap must not fill the storage quota.
  const existing = archiveKeys(storage, slot).find(key => storage.getItem(key) === copy)
  const key = existing ?? slot + ':locked:' + crypto.randomUUID()
  if (!existing) {
    check(storage.getItem(key) === null)
    storage.setItem(key, copy)
  }
  check(storage.getItem(key) === copy && storage.getItem(slot) === expected)
}

export function availableBattles(storage, slot, unlocked) {
  const copies = []
  for (const key of archiveKeys(storage, slot)) {
    try {
      const raw = storage.getItem(key)
      const saved = restore(JSON.parse(raw)?.battle)
      if (saved && unlocked(saved.level.index))
        copies.push({ key, raw, index: saved.level.index, wave: saved.wave })
    } catch { /* Ignore a damaged copy without hiding other battles. */ }
  }
  return copies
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
    const game = new Game(integer(data.index, 0, levels.length - 1))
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
    const targets = []
    game.spawned = 0
    for (const { type, d, hp, slow, deep, poison, venom, mark, expose, rewind } of list(
      data.enemies,
      ready ? 0 : spawned,
    )) {
      const slot = available.indexOf(type)
      check(slot !== -1)
      available.splice(slot, 1)
      game.spawn(type)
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
    for (const shot of list(data.shots, ready ? 0 : 64)) readShot(game, shot, targets)
    for (const target of targets) check(target.hp > 0 || game.shots.some((s) => s.target === target))
    game.casts = data.casts ?? 0
    game.cooldown = number(data.cooldown, 0, game.spellCooldown)
    game.emit = emit
    return game
  } catch {
    return null
  }
}
