import { legendBonus } from './legends.js'
import { tr } from './locale.js'
import { rivalAt, encounter, tickDuel, ward, towerRate, sight, pace, resist, canopy, fury, furyThreshold, mirrorTarget } from './rivals.js'
import { flights, isNew, newStats, newMods, rankFor, resolveMagic } from './roster.js'
import { forecast, outage, reinforcements } from './weather.js'
import { goldPrice } from './holiday.js'
import { makePath } from './routes.js'
export { makePath } from './routes.js'
import { levels } from './campaign.js'
export { levels } from './campaign.js'

export const stats = {
  archer: {
    name: tr('Стрелок', 'Archer'),
    color: '#b3ed59',
    desc: tr('Быстро атакует одну цель', 'Fires rapidly at a single target'),
    cost: 70,
    range: 3.45,
    damage: 12,
    delay: 0.46,
  },
  cannon: {
    name: tr('Пушка', 'Cannon'),
    color: '#ffb44e',
    desc: tr('Взрыв наносит урон по площади', 'Deals area damage on impact'),
    cost: 110,
    range: 3.15,
    damage: 39,
    delay: 1.65,
  },
  frost: {
    name: tr('Лёд', 'Frost'),
    color: '#53e8ff',
    desc: tr('Замедляет врагов на 45%', 'Slows enemies by 45%'),
    cost: 90,
    range: 3.25,
    damage: 17,
    delay: 0.87,
  },
  storm: {
    name: tr('Гроза', 'Storm'),
    color: '#db93ff',
    desc: tr('Молния поражает до трёх целей', 'Chains lightning through up to three targets'),
    cost: 140,
    range: 3.35,
    damage: 27,
    delay: 1.05,
  },
  venom: {
    name: tr('Яд', 'Venom'),
    color: '#aff364',
    desc: tr('Яд наносит ещё 75% урона в секунду в течение 3 с. Выбирает неотравленных', 'Deals an extra 75% damage per second for 3s. Prefers unpoisoned targets'),
    cost: 105,
    range: 3.6,
    damage: 19,
    delay: 1.03,
  },
  solar: {
    name: tr('Солнце', 'Sun'),
    color: '#ffe392',
    desc: tr('Луч бьёт самого живучего врага. Дальний бой', 'Fires a long-range beam at the enemy with the most health'),
    cost: 155,
    range: 4.75,
    damage: 88,
    delay: 1.72,
  },
  quake: {
    name: tr('Вулкан', 'Volcano'),
    color: '#ff977b',
    desc: tr('Удар по всем врагам вокруг башни', 'Hits all enemies around the tower'),
    cost: 130,
    range: 2.82,
    damage: 36,
    delay: 1.43,
  },
  rune: {
    name: tr('Руна', 'Rune'),
    color: '#ffa2e3',
    desc: tr('Метка на 4 с усиливает весь урон по цели на 35%. Метки не суммируются', 'Marks a target for 4s, increasing all damage it takes by 35%. Marks do not stack'),
    cost: 100,
    range: 3.72,
    damage: 15,
    delay: 0.76,
  },
  prism: {
    name: tr('Призма', 'Prism'),
    color: '#84fff1',
    desc: tr('Разделяет луч между тремя врагами в зоне действия', 'Splits a beam between three enemies in range'),
    cost: 135,
    range: 3.6,
    damage: 21,
    delay: 0.91,
  },
  chrono: {
    name: tr('Хронос', 'Chronos'),
    color: '#ffcd7b',
    desc: tr('Отматывает путь врага на 1,6. Вожаков — на 0,4. Повторный откат через 3 с', 'Rewinds enemies by 1.6 units, or 0.4 for bosses. Rewind cooldown is 3s'),
    cost: 150,
    range: 3.26,
    damage: 34,
    delay: 1.49,
  },
  moon: {
    name: tr('Луна', 'Moon'),
    color: '#b8b1ff',
    desc: tr('Выбирает раненого врага. Чем меньше у него здоровья, тем выше урон, вплоть до двойного', 'Targets wounded enemies. Damage rises as health falls, up to double'),
    cost: 125,
    range: 4.08,
    damage: 32,
    delay: 0.89,
  },
  salute: {
    name: tr('Салют', 'Flare'),
    color: '#ff9ea3',
    desc: tr('Праздничный залп по группе в радиусе 1,85. Центр взрыва получает ещё 50% урона', 'Blasts a group within 1.85 units. Deals 50% more damage at the center'),
    cost: 165,
    range: 3.89,
    damage: 49,
    delay: 1.96,
  },
  ...newStats,
}
export const mods = {
  archer: [
    [tr('Шквал', 'Barrage'), tr('Интервал выстрелов −35%', 'Cuts the time between shots by 35%')],
    [tr('Охотник', 'Hunter'), tr('Двойной урон латникам и вожакам', 'Double damage to guards and bosses')],
  ],
  cannon: [
    [tr('Картечь', 'Grapeshot'), tr('Радиус взрыва 2,1 вместо 1,42', 'Increases the blast radius from 1.42 to 2.1')],
    [tr('Контузия', 'Concussion'), tr('Взрыв замедляет на 45% на 1,3 с', 'Slows enemies by 45% for 1.3s')],
  ],
  frost: [
    [tr('Метель', 'Blizzard'), tr('Холод в радиусе 1,8 от цели', 'Chills enemies within 1.8 units of the target')],
    [tr('Мерзлота', 'Permafrost'), tr('Замедление на 70% вместо 45%', 'Increases the slow from 45% to 70%')],
  ],
  storm: [
    [tr('Разряд', 'Discharge'), tr('До 5 целей, урон по цепи снижается на 10%', 'Hits up to five targets, losing 10% damage per jump')],
    [tr('Перегрузка', 'Overload'), tr('Главной цели двойной урон', 'Double damage to the first target')],
  ],
  venom: [
    [tr('Споры', 'Spores'), tr('Яд переходит на врагов в радиусе 1,6', 'Spreads poison to enemies within 1.6 units')],
    [tr('Токсин', 'Toxin'), tr('Урон от яда удваивается', 'Doubles poison damage')],
  ],
  solar: [
    [tr('Зенит', 'Zenith'), tr('Дальность +1,5 и урон +20%', 'Adds 1.5 range and 20% damage')],
    [tr('Казнь', 'Execute'), tr('Двойной урон целям ниже 50% здоровья', 'Double damage to enemies below 50% health')],
  ],
  quake: [
    [tr('Магма', 'Magma'), tr('Удар замедляет всех на 1 с', 'Slows all enemies hit for 1s')],
    [tr('Кальдера', 'Caldera'), tr('Радиус +0,85', 'Adds 0.85 range')],
  ],
  rune: [
    [tr('Эхо', 'Echo'), tr('Ставит метку на врагов в радиусе 1,9', 'Marks enemies within 1.9 units')],
    [tr('Печать', 'Seal'), tr('Метка усиливает урон на 85% вместо 35%', 'Marks increase damage by 85% instead of 35%')],
  ],
  prism: [
    [tr('Спектр', 'Spectrum'), tr('Расщепляет луч на пять целей', 'Splits the beam between five targets')],
    [tr('Фокус', 'Focus'), tr('На 80% больше урона первой цели', 'Deals 80% more damage to the first target')],
  ],
  chrono: [
    [tr('Отлив', 'Ebb'), tr('Удваивает расстояние отката', 'Doubles rewind distance')],
    [tr('Час пик', 'Rush Hour'), tr('Замедляет группу в радиусе 2 на 1,7 с', 'Slows enemies within 2 units for 1.7s')],
  ],
  moon: [
    [tr('Жатва', 'Harvest'), tr('Добивание приносит ещё 3 монеты', 'Earn 3 extra coins for a killing blow')],
    [tr('Близнецы', 'Twins'), tr('Второй полумесяц бьёт ещё одну цель с силой 70%', 'A second crescent hits another target for 70% damage')],
  ],
  salute: [
    [tr('Созвездие', 'Constellation'), tr('Радиус взрыва увеличен до 2,55', 'Increases the blast radius to 2.55')],
    [tr('Гранд-финал', 'Grand Finale'), tr('Тройной урон в центре взрыва вместо полуторного', 'Deals triple damage at the center instead of 1.5×')],
  ],
  ...newMods,
}
export const types = Object.keys(stats)
export function towerStats(type, lvl = 1, mod = 0) {
  const b = stats[type]
  return {
    ...b,
    mod,
    damage: Math.round(b.damage * [1, 1.78, 2.85][lvl - 1]),
    range:
      b.range +
      0.31 * (lvl - 1) +
      (type === 'quake' && mod === 2 ? 0.85 : type === 'solar' && mod === 1 ? 1.5 : 0),
    delay: b.delay * (1 - 0.07 * (lvl - 1)) * (type === 'archer' && mod === 1 ? 0.65 : 1),
    upgrade: Math.round((b.cost * [0.85, 1.3, 0][lvl - 1]) / 5) * 5,
  }
}
export const sellPrice = (tower) => Math.floor(tower.spent * 0.7)
export const shotDuration = (type) => flights[type] ?? (type === 'salute' ? 0.53 : type === 'cannon' ? 0.32 : 0.175)

export const units = {
  goblin: [65, 1.36, 8, 1],
  runner: [44, 2.12, 7, 1],
  guard: [162, 1.02, 13, 2],
  mage: [96, 1.58, 11, 2],
  boss: [420, 0.86, 50, 6],
}
export function waveUnits(level, wave) {
  const n = level.index,
    w = wave,
    final = w === level.baseWaves || w === level.waves,
    count = n < 10 ? 7 + w * 2 + Math.floor(n * 0.75) : 14 + Math.floor(w * 1.35) + Math.floor((n - 10) / 9)
  const queue = []
  for (let i = 0; i < count; i++) {
    let k = 'goblin'
    if (w + n >= 2 && i % 4 === 2) k = 'runner'
    if (w + n >= 3 && i % 5 === 0) k = 'guard'
    if (w + n >= 4 && i % 6 === 3) k = 'mage'
    if (
      (final && i === Math.floor(count * 0.6)) ||
      (n >= 5 && w === 4 && i === 3) ||
      (n >= 8 && final && i === 1)
    )
      k = 'boss'
    if (n >= 10) {
      const pos = (i + 2 * w + n) % 12
      if (k !== 'boss' && (pos === 7 || (n >= 45 && pos === 8)))
        k = ['mage', 'guard', 'runner'][Math.floor(n / 2) % 3]
      if (k !== 'boss' && level.traits.includes('elite') && i >= count * 0.35 && i <= count * 0.63)
        k = i % 2 ? 'mage' : 'guard'
      if (
        (w % 4 === 0 && i === Math.floor(count * 0.72)) ||
        (final && n >= 40 && i === count - 2) ||
        (n >= 70 && w >= 7 && i === 5) ||
        (n >= 90 && (w === 2 || w >= 9) && i === Math.floor(count * 0.43))
      )
        k = 'boss'
    }
    queue.push(k)
  }
  if (w > level.baseWaves) queue.splice(Math.floor(count / 2), 0, ...reinforcements(level, w))
  return queue
}
export function health(type, n, w, factor = levels[n].strength) {
  if (n >= 10) {
    const l = levels[n],
      t = (Math.min(w, l.baseWaves) - 1 + Math.max(0, w - l.baseWaves) * 0.68) / (l.baseWaves - 1)
    const gain = 1 + 1.72 * t + 2.35 * t * t
    return Math.round(
      units[type][0] * factor * gain * (type === 'boss' && l.traits.includes('giants') ? 1.35 : 1),
    )
  }
  return Math.round(units[type][0] * factor * (1 + 0.31 * (w - 1) + 0.021 * (w - 1) ** 2))
}
const meteorRadius = 2.55
const inRange = (a, b, r) => (a.x - b.x) ** 2 + (a.z - b.z) ** 2 <= r * r

export class Game {
  constructor(index, emit = () => {}, sale = false, tier = 0) {
    this.sale = sale
    this.level = levels[index]
    this.rival = rivalAt(index, tier)
    this.duel = null
    // Sequential campaign simulations have cleared the previous maps.
    // Live play replaces this with the actual number of different wins.
    this.setAccess(index)
    this.road = makePath(this.level.path)
    this.emit = emit
    this.gold = this.level.startGold
    this.traits = new Set(this.level.traits)
    this.frames = 0
    this.waveFrames = 0
    this.intermission = 420
    this.event = null
    this.casts = 0
    this.builds = 0
    this.specialties = 0
    this.reinforcements = 0
    this.lives = 20
    this.wave = 0
    this.kills = 0
    this.phase = 'ready'
    this.towers = []
    this.enemies = []
    this.queue = []
    this.shots = []
    this.cooldown = 0
    this.level.built.forEach(([id, type]) => this.build(id, type, true))
  }
  setAccess(clears, pass = false) {
    this.clears = clears
    this.allTowers = pass
  }
  rank(type) {
    return rankFor(type, this.clears, this.allTowers)
  }
  price(type) {
    return goldPrice(stats[type].cost, this.sale)
  }
  upgradePrice(t) {
    return goldPrice(t.upgrade, this.sale)
  }
  build(id, type, free = false) {
    if (
      !types.includes(type) ||
      !Number.isInteger(id) ||
      !this.level.pads[id] ||
      this.towers.some((t) => t.id === id) ||
      (!free && (!this.rank(type) || this.gold < this.price(type)))
    )
      return false
    const [x, z] = this.level.pads[id],
      cost = this.price(type)
    const t = {
      type,
      id,
      x,
      z,
      lvl: 1,
      timer: 0,
      spent: cost,
      discounts: Number(this.sale),
      ...towerStats(type),
    }
    this.towers.push(t)
    if (!free) {
      this.gold -= cost
      this.builds++
      this.emit('build', t)
    }
    return true
  }
  upgrade(t) {
    if (!this.towers.includes(t) || t.lvl >= this.rank(t.type) || this.gold < this.upgradePrice(t)) return false
    const price = this.upgradePrice(t)
    this.gold -= price
    t.spent += price
    if (this.sale) t.discounts |= 1 << t.lvl
    Object.assign(t, towerStats(t.type, ++t.lvl))
    this.emit('upgrade', t)
    return true
  }
  specialize(t, choice) {
    if (!this.towers.includes(t) || t.lvl !== 3 || t.mod || ![1, 2].includes(choice)) return false
    this.specialties++
    Object.assign(t, towerStats(t.type, 3, choice))
    this.emit('upgrade', t)
    return true
  }
  sell(t) {
    if (!this.towers.includes(t)) return
    this.gold += sellPrice(t)
    this.towers.splice(this.towers.indexOf(t), 1)
    this.emit('sell', t)
  }
  get weather() {
    const event = this.event
    return this.phase === 'wave' && event && this.waveFrames >= event.start && this.waveFrames < event.end ? event : null
  }
  countdown() {
    if (this.phase === 'ready' && this.wave && --this.intermission <= 0) this.start()
  }
  start() {
    if (this.phase !== 'ready') return
    this.phase = 'wave'
    this.wave++
    this.intermission = 420
    this.event = forecast(this.level, this.wave)
    this.waveFrames = 0
    this.queue = this.drill ? ['boss', 'guard', 'guard'] : waveUnits(this.level, this.wave)
    this.leaderSlot = this.wave === this.level.waves ? this.queue.indexOf('boss') : -1
    this.rivalSlot = this.rival ? this.leaderSlot : -1
    this.timer = 0.1
    this.total = this.queue.length
    this.spawned = 0
    this.emit('start')
  }
  ward() {
    return ward(this)
  }
  get silenced() {
    return !!this.duel?.active && this.rival.id === 'silence'
  }
  spawn(type, special = false, leader = special) {
    const [, speed, gold, damage] = units[type],
      n = this.level.index,
      w = this.wave
    const max = health(type, n, w)
    const [x, z] = this.road.at(0)
    const e = { type, x, z, d: 0, slow: 0, hp: max, max, speed: speed * (1 + n * 0.018), gold, damage }
    Object.assign(e, { rewind: 0, poison: 0, venom: 0, mark: 0, expose: 0, deep: 0 })
    if (n >= 10) {
      e.speed = speed * (1.24 + (n - 10) * 0.0064)
      if (this.traits.has('sprint') && (type === 'runner' || type === 'mage')) e.speed *= 1.22
      if (this.traits.has('siege')) e.damage = type === 'boss' ? 10 : damage + 1
      if (n >= 90 && type === 'boss') e.damage = 20
      if (type !== 'boss') e.gold = Math.max(4, Math.round(gold * (0.9 - (n - 10) * 0.003)))
    }
    if (this.drill?.scout && this.spawned === 1) {
      e.speed = units.runner[1]
      e.hp = e.max = 350
    }
    if (leader) this.leader = e
    if (special) {
      e.rival = this.rival
      if (e.rival.tier) e.hp = e.max = Math.ceil(max * legendBonus(e.rival.map,e.rival.tier))
      if (this.drill?.health) e.hp = e.max = this.drill.health
      if (this.drill?.wounded) e.max = e.hp * 2
      this.duel = encounter(e)
    }
    this.spawned++
    this.enemies.push(e)
    this.emit('spawn', e)
  }
  hurt(e, damage, spell = false) {
    if (e.hp <= 0) return
    if (!spell && this.traits.has('armor') && (e.type === 'guard' || e.type === 'boss')) damage *= 0.77
    if (!spell && this.weather?.code === 'a') damage *= 0.75
    if (e.mark > 0) damage *= 1 + e.expose
    const power = this.duel?.active && this.rival.power
    if (!spell && power?.damage) damage = power.damage(this.duel, e, damage, this)
    if (e === this.duel?.enemy) damage = resist(this, damage, spell)
    else if (canopy(this, e)) damage *= .5
    e.hp -= damage
    if (e.hp <= 0) {
      if (e === this.duel?.enemy) {
        e.gold += this.duel.stash
        this.duelTime = Math.max(1, this.duel.age)
        // Killing the lord during a warning also prevents that attack.
        if (e.rival.tier && this.duel.casts === this.duel.blocked + Number(!!this.duel.warning))
          this.perfectWard = true
        this.duel = null
        this.trophy = true
      } else power?.loss?.(this.duel, this)
      this.gold += e.gold
      this.kills++
      this.emit('kill', e)
    } else this.emit('hit', e)
  }
  get spellCooldown() {
    return this.traits.has('eclipse') ? 32 : 24
  }
  spell(x, z) {
    if (this.cooldown > 0 || this.phase !== 'wave' || this.silenced) return false
    this.cooldown = this.spellCooldown
    this.casts++
    const target = { x, z }
    this.emit('spell', target)
    this.shots.push({
      type: 'meteor',
      target,
      time: 0.44,
      damage:
        110 *
        (1 +
          0.24 * Math.min(10, this.level.index) +
          0.032 * Math.max(0, this.level.index - 10) +
          0.18 * this.wave),
    })
    return true
  }
  slow(e, duration, deep = false) {
    if (this.duel?.active && e === this.duel.enemy && this.rival.id === 'purge') return
    const time = duration * (e.type === 'boss' ? 0.46 : 1) * (this.traits.has('chill') ? 0.5 : 1)
    e.slow = Math.max(e.slow, time)
    if (deep) e.deep = Math.max(e.deep, time)
  }
  impact(shot) {
    const { target, type, damage, mod = 0 } = shot
    if (type === 'meteor' && this.duel?.active) {
      this.rival.power?.meteor?.(this.duel)
      if (this.rival.power?.breakable && inRange(target,this.duel.enemy,meteorRadius)) {
        this.duel.active = 0
        if (this.drill?.seal) this.drill.broken = true
        this.emit('sealBreak',this.duel)
      }
    }
    if (isNew(type)) {
      resolveMagic(this, shot)
    } else if (type === 'salute') {
      for (const e of this.enemies)
        if (inRange(target, e, mod === 1 ? 2.55 : 1.85)) {
          if (e !== target && e.hp > 0) shot.chain.push(e)
          this.hurt(e, e === target ? damage * (mod === 2 ? 3 : 1.5) : damage)
        }
    } else if (type === 'cannon' || type === 'meteor') {
      const radius = type === 'meteor' ? meteorRadius : mod === 1 ? 2.1 : 1.42
      for (const e of this.enemies)
        if (inRange(target, e, radius)) {
          if (type === 'cannon' && e !== target && e.hp > 0) shot.chain.push(e)
          this.hurt(e, damage, type === 'meteor')
          if (mod === 2) this.slow(e, 1.3)
        }
    } else {
      const crit = type === 'archer' && mod === 2 && (target.type === 'guard' || target.type === 'boss')
      this.hurt(target, crit ? 2 * damage : damage)
      if (type === 'frost') {
        this.slow(target, 2.05, mod === 2)
        if (mod === 1)
          for (const other of this.enemies) if (inRange(target, other, 1.8)) {
            this.slow(other, 2.05)
            if (other !== target && other.hp > 0) shot.chain.push(other)
          }
      }
    }
    this.emit('impact', shot)
  }
  attack(t) {
    let target = null,
      best = -Infinity
    const range = (this.weather?.code === 'f' ? t.range * 0.8 : t.range) * sight(this, t)
    const { type, mod, damage } = t
    const power = this.duel?.active && this.rival.id
    const rule = power && this.rival.power
    for (const e of this.enemies) {
      if (e.hp <= 0 || !inRange(e, t, range)) continue
      if (rule?.hidden?.(this.duel,e,t)) continue
      if (power === 'burrow' && e === this.duel.enemy) continue
      if (power === 'hush' && inRange(e, t, 2)) continue
      if (power === 'taunt' && e === this.duel.enemy) {
        target = e
        break
      }
      let score = e.d
      if (type === 'moon') score = (1 - e.hp / e.max) * 1000 + e.d * 0.01
      if (type === 'chrono' && e.rewind > 0) score -= 150
      if (type === 'solar' || type === 'void') score = e.hp
      if (type === 'wisp') score = e.speed * 1000 + e.d
      if (type === 'phoenix') score = -e.hp + e.d * 0.001
      if (type === 'lotus') score += 150 * (Number(e.mark > 0) + Number(e.poison > 0) + Number(e.slow > 0))
      if (type === 'venom' && e.poison > 0) score -= 150
      if (type === 'rune' && e.mark > 0) score -= 150
      if (rule?.priority) score = rule.priority(this.duel,e)
      if (score > best) {
        target = e
        best = score
      }
    }
    if (!target) return
    t.timer = t.delay
    const chain = [target],
      time = shotDuration(type)
    const s = { type, tower: t, lvl: t.lvl, target, chain, mod, time, duration: time, damage }
    if (type === 'prism' || type === 'moon') {
      const limit = type === 'prism' ? (mod === 1 ? 5 : 3) : mod === 2 ? 2 : 1
      if (limit > 1) {
        const others = this.enemies.filter((e) => e !== target && e.hp > 0 && inRange(t, e, range))
        others.sort((a, b) => (type === 'moon' ? a.hp / a.max - b.hp / b.max : b.d - a.d))
        chain.push(...others.slice(0, limit - 1))
      }
      for (const [i, e] of chain.entries()) {
        const factor = type === 'moon' ? (2 - e.hp / e.max) * (i ? 0.7 : 1) : mod === 2 && !i ? 1.8 : 1
        if (type === 'moon' && mod === 1) e.gold += 3
        this.hurt(e, damage * factor)
        if (type === 'moon' && mod === 1 && e.hp > 0) e.gold -= 3
      }
    } else if (type === 'chrono') {
      if (target.rewind <= 0) {
        s.before = { x: target.x, z: target.z }
        target.rewind = 3
        target.d = Math.max(0, target.d - (target.type === 'boss' ? 0.4 : 1.6) * (mod === 1 ? 2 : 1))
        ;[target.x, target.z] = this.road.at(target.d)
      }
      if (mod === 2) for (const e of this.enemies) if (e.hp > 0 && inRange(e, target, 2)) {
        if (e !== target) chain.push(e)
        this.slow(e, 1.7)
      }
      this.hurt(target, damage)
    } else if (type === 'storm') {
      const cap = mod === 1 ? 5 : 3
      for (const e of this.enemies)
        if (chain.length < cap && e !== target && e.hp > 0 && inRange(chain.at(-1), e, 2.55)) chain.push(e)
      chain.forEach((e, i) => this.hurt(e, damage * (mod === 2 && !i ? 2 : 1 - (mod === 1 ? 0.1 : 0.18) * i)))
    } else if (type === 'solar') {
      this.hurt(target, damage * (mod === 1 ? 1.2 : mod === 2 && target.hp < target.max * 0.5 ? 2 : 1))
    } else if (type === 'quake') {
      for (const e of this.enemies)
        if (inRange(e, t, range)) {
          if (e !== target && e.hp > 0) chain.push(e)
          this.hurt(e, damage)
          if (mod === 1) this.slow(e, 1)
        }
    } else if (type === 'venom' || type === 'rune') {
      for (const e of this.enemies)
        if (e === target || (mod === 1 && inRange(e, target, type === 'rune' ? 1.9 : 1.6))) {
          if (e !== target) chain.push(e)
          if (type === 'venom') {
            const dps = damage * (mod === 2 ? 1.5 : 0.75)
            if (e.poison <= 0 || dps >= e.venom) {
              e.poison = 3
              e.venom = dps
            }
          } else {
            const bonus = mod === 2 ? 0.85 : 0.35
            if (e.mark <= 0 || bonus >= e.expose) {
              e.mark = 4
              e.expose = bonus
            }
          }
        }
      this.hurt(target, damage)
    } else this.shots.push(s)
    if (this.duel?.active) rule?.fired?.(this.duel,t)
    this.emit('fire', s)
  }
  raging(enemy) {
    return this.leader === enemy && !this.drill && enemy.hp < enemy.max * furyThreshold(this.level.index) / 100 && enemy.slow <= 0
  }
  update(dt) {
    if (this.phase !== 'wave') return
    this.frames++
    this.waveFrames++
    const weather = this.weather, code = weather?.code
    if (this.duel) tickDuel(this)
    const power = this.duel?.active && this.rival.id
    this.cooldown = Math.max(0, this.cooldown - dt * (power === 'time' ? 0.5 : 1))
    this.timer -= dt
    if (this.timer <= 0 && this.queue.length) {
      this.spawn(this.queue.shift(), this.spawned === this.rivalSlot, this.spawned === this.leaderSlot)
      this.timer +=
        this.level.index >= 10
          ? (0.78 - 0.014 * this.wave - 0.0014 * this.level.index) / (this.traits.has('swarm') ? 1.2 : 1)
          : Math.max(0.47, 1.08 - this.wave * 0.048 - this.level.index * 0.034)
    }
    // Pick a single partner before movement so the pair cannot switch
    // mid-step and the rest of the wave need no further nearest searches.
    const partner = power === 'binary' ? mirrorTarget(this) ?? null : null
    for (const e of this.enemies) {
      if (e.hp <= 0) continue
      if (e.poison > 0) {
        const dose = e.venom * Math.min(e.poison, dt)
        if (power === 'spores' && e === this.duel?.enemy) e.hp = Math.min(e.max, e.hp + dose)
        else this.hurt(e, dose)
        e.poison = Math.max(0, e.poison - dt)
        if (e.hp <= 0) continue
      }
      e.rewind = Math.max(0, e.rewind - dt)
      e.mark = Math.max(0, e.mark - dt)
      e.deep = Math.max(0, e.deep - dt)
      e.slow -= dt
      if (code === 'r') e.hp = Math.min(e.max, e.hp + e.max * dt * 0.02)
      const raging = this.raging(e)
      e.d += e.speed * dt * (code === 'h' ? 1.25 : 1) * (code === 'm' ? 1 : e.deep > 0 ? 0.3 : e.slow > 0 ? 0.55 : 1) *
        pace(this, e, partner) * (raging ? 1 + fury(this.level.index) : 1)
      this.road.at(e.d,e)
      if (e.d >= this.road.len - 0.55) {
        e.hp = 0
        if (e === this.duel?.enemy) this.duel = null
        this.lives = Math.max(0, this.lives - e.damage)
        this.emit('leak', e)
        if (!this.lives) {
          this.phase = 'lost'
          this.emit('lose')
          return
        }
      }
    }
    // Stable compaction preserves impact order without copying both
    // lists every simulation step. A frozen volley keeps its full time.
    let pending = 0
    for (const s of this.shots) {
      if (power === 'gravity' && s.type !== 'meteor' && this.duel) {
        this.shots[pending++] = s
        continue
      }
      s.time -= dt * (this.duel?.active && s.type !== 'meteor' ? this.rival.power?.flight ?? 1 : 1)
      if (s.time > 0) this.shots[pending++] = s
      else this.impact(s)
    }
    this.shots.length = pending
    for (const t of this.towers) {
      if (outage(t, this.towers, weather)) continue
      const rate = towerRate(this, t)
      if (!rate) continue
      t.timer = Math.max(0, t.timer - dt * (code === 'd' ? 0.7 : 1) * rate)
      if (t.timer > 0) continue
      this.attack(t)
    }
    let living = 0
    for (const e of this.enemies) if (e.hp > 0) this.enemies[living++] = e
    this.enemies.length = living
    if (!this.queue.length && !this.enemies.length) {
      this.shots = []
      if (this.wave === this.level.waves) {
        this.phase = 'won'
        this.emit('win')
      } else {
        this.phase = 'ready'
        this.gold += 45
        this.cooldown = Math.max(0, this.cooldown - 6)
        this.emit('wave')
      }
    }
  }
}
