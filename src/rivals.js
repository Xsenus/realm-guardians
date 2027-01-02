import { astralRanks, stasisReady, stasisStart } from './astral.js'
import { elementRanks, counterReady } from './elements.js'
import { eclipseRanks } from './eclipse.js'
import { clanRanks } from './clans.js'
import { mythFamilies } from './myths.js'
import { stoneLords, skyLords } from './ancients.js'
import { legends, finaleFrames } from './legends.js'
import { orders, closest } from './orders.js'
import { tr } from './locale.js'

// The accent and metal colours are shared by the model,
// battlefield, attack and seal. Durations are simulation frames at 60 Hz.
const roster = [
  ['ice', '#74edff', '#305cb0', 180, tr('Инея', 'Rime'), tr('Ледяной плен', 'Deep freeze'),
    tr('Замораживает ближайшую башню на 3 с.', 'Freezes the nearest tower for 3s.'),
    tr('Прикройте первую башню второй на том же повороте.', 'Cover the first tower with a second one on the same bend.')],
  ['ruin', '#ffad51', '#9c3924', 120, tr('Громолом', 'Rampart Breaker'), tr('Обвал', 'Demolition'),
    tr('Разбивает самую дорогую башню. За 2 с она отстроится сама.', 'Smashes your costliest tower. It rebuilds itself in 2s.'),
    tr('Распределите улучшения. Обломки сохраняют все уровни.', 'Spread upgrades around. The ruins keep all upgrades.')],
  ['time', '#d2a3ff', '#6441b3', 240, tr('Орион', 'Orion'), tr('Пески времени', 'Sands of time'),
    tr('На 4 с вдвое замедляет перезарядку башен и метеора.', 'Halves tower and meteor recharge for 4s.'),
    tr('Запустите метеор до удара и замедлите отряд льдом.', 'Cast early and slow the column with frost.')],
  ['venom', '#c4ff55', '#37842e', 300, tr('Морница', 'Blight'), tr('Ядовитая мгла', 'Toxic fog'),
    tr('На 5 с отравляет башни вокруг цели. Они теряют дальность и скорость.', 'Poisons towers around the target for 5s, reducing range and fire rate.'),
    tr('Оставляйте больше трёх клеток между огневыми точками.', 'Leave more than three spaces between towers.')],
  ['aegis', '#ffe77b', '#a16e2a', 300, tr('Аурей', 'Aureus'), tr('Золотой щит', 'Gilded shield'),
    tr('На 5 с создаёт щит на 8% здоровья.', 'Gains an 8% health shield for 5s.'),
    tr('Прямое попадание метеора пробивает щит.', 'Hit the shield with a meteor to break it.')],
  ['rush', '#ff7459', '#b12930', 180, tr('Огнегрив', 'Embermane'), tr('Рывок', 'Charge'),
    tr('На 3 с ускоряется вдвое.', 'Doubles speed for 3s.'),
    tr('Ставьте ледяные башни дальше по дороге.', 'Set frost towers further down the road.')],
  ['storm', '#8daaff', '#373ba5', 180, tr('Грозовей', 'Thunderwing'), tr('Цепная молния', 'Chain lightning'),
    tr('По очереди глушит три ближайшие башни на секунду каждую.', 'Stuns the three closest towers in turn for 1s each.'),
    tr('Дальнобойные башни на второй линии стреляют без помех.', 'Cover the front with long-range towers from the rear.')],
  ['mist', '#98ffe3', '#276581', 300, tr('Мглистый', 'The Veiled'), tr('Мираж', 'Mirage'),
    tr('На 5 с сокращает дальность башен с радиусом от 4 на треть.', 'Cuts range by a third for 5s on towers with range 4 or more.'),
    tr('Поставьте башни ближнего боя у дороги.', 'Build short-range towers beside the road.')],
  ['bloom', '#ff9bac', '#b3366c', 72, tr('Шиповница', 'Briarheart'), tr('Цветение', 'Bloom'),
    tr('Исцеляет свиту в радиусе 5 на 25% здоровья.', 'Heals escorts within 5 spaces for 25% health.'),
    tr('Добивайте раненых залпом до цветения.', 'Finish wounded enemies with a volley before the bloom.')],
  ['gravity', '#9bbaff', '#4b2587', 150, tr('Нокс', 'Nox'), tr('Сингулярность', 'Singularity'),
    tr('На 2,5 с останавливает обычные снаряды в полёте.', 'Suspends ordinary projectiles in mid-air for 2.5s.'),
    tr('Молнии, лучи и метеор проходят сквозь поле.', 'Lightning, beams and meteors pierce the field.')],
  ['shell', '#ffc588', '#ac5228', 240, tr('Кремень', 'Flint'), tr('Каменная кожа', 'Stone hide'),
    tr('На 4 с вдвое ослабляет удары слабее 80.', 'Halves hits under 80 damage for 4s.'),
    tr('Используйте мощные одиночные удары пушек.', 'Use high-damage cannon strikes.')],
  ['silence', '#ff82f6', '#88368f', 240, tr('Безмолвная', 'Hush'), tr('Печать тишины', 'Mute'),
    tr('Запрещает призывать метеор на 4 с.', 'Seals the meteor for 4s.'),
    tr('Запустите метеор, пока заполняется шкала атаки.', 'Launch the meteor while the attack bar fills.')],
  ['purge', '#e3feff', '#397798', 240, tr('Белый вихрь', 'White Gale'), tr('Очищение', 'Cleanse'),
    tr('Сбрасывает яд, метки и лёд. На 4 с защищён от замедления.', 'Clears poison, marks and frost. Resists slows for 4s.'),
    tr('Наложите новую метку сразу после очищения.', 'Mark the boss again just after the cleanse.')],
  ['blink', '#e285ff', '#632f94', 60, tr('Скиталец', 'Riftwalker'), tr('Разлом', 'Rift'),
    tr('Перемещается на 2,5 клетки вперёд.', 'Blinks 2.5 spaces down the road.'),
    tr('Цельтесь за разлом или дождитесь появления.', 'Aim beyond the rift or wait for the landing.')],
  ['pack', '#ffe471', '#a76614', 240, tr('Рог Зари', 'Dawnhorn'), tr('Боевой клич', 'Rally'),
    tr('На 4 с ускоряет свиту в радиусе 5 на 40%.', 'Speeds up escorts within 5 spaces by 40% for 4s.'),
    tr('Замедлите передний край колонны массовым льдом.', 'Use area frost on the front of the column.')],
  ['drain', '#ff627d', '#881938', 90, tr('Алый князь', 'Crimson Prince'), tr('Жатва', 'Harvest'),
    tr('Похищает у свиты до 6% своего здоровья.', 'Drains escorts to regain up to 6% health.'),
    tr('Уничтожьте свиту до жатвы.', 'Destroy the escorts before the harvest.')],
  ['night', '#a499ff', '#443478', 180, tr('Сумеречник', 'Nightfall'), tr('Затмение', 'Eclipse'),
    tr('Гасит башни через одну на 3 с. Стороны чередуются.', 'Shuts down every other pad for 3s, alternating sides.'),
    tr('Стройте на соседних площадках. Следите за метками.', 'Build on consecutive pads. Watch the marks.')],
  ['thief', '#ffd73c', '#975624', 90, tr('Скупец', 'The Hoarder'), tr('Дань', 'Tribute'),
    tr('Забирает до 40 монет за удар. Возвращает всё при гибели.', 'Steals up to 40 gold per strike. Drops the hoard on defeat.'),
    tr('Потратьте золото на улучшения до удара.', 'Spend gold on upgrades before the strike.')],
  ['roots', '#75ff93', '#31724c', 270, tr('Корнедуб', 'Elder Oak'), tr('Живые корни', 'Root wave'),
    tr('Пускает кольцо корней, оплетающее башни на пути.', 'Sends out a ring of roots that binds towers in its path.'),
    tr('Разместите башни на разном расстоянии от цели.', 'Place towers at different distances from the target.')],
  ['void', '#ff79c2', '#612557', 300, tr('Пожиратель звёзд', 'Star Eater'), tr('Чёрное солнце', 'Dark sun'),
    tr('На 5 с поглощает 10% урона за каждую башню III рядом, до 60%.', 'Absorbs 10% damage per nearby tier III tower for 5s, up to 60%.'),
    tr('Разнесите башни III и пробивайте тьму метеором.', 'Space out tier III towers and pierce the darkness with meteors.')],
  // New lords are inserted between the existing maps. Their indices are
  // appended so artwork, scores and prior records keep stable identities.
  ['surf', '#52d9ff', '#205781', 75, tr('Бурун', 'Whitecap'), tr('Прибой', 'Breaker'),
    tr('Переносит свиту на 1,5 клетки вперёд.', 'Sweeps nearby escorts 1.5 spaces forward.'),
    tr('Накройте метеоритом место приземления свиты.', 'Aim your meteor where the escorts will land.')],
  ['kiln', '#ff8152', '#982f1b', 270, tr('Углежог', 'Cinder'), tr('Печь', 'Furnace'),
    tr('Жар движется вместе с ним и втрое замедляет башни вблизи.', 'Carries heat that cuts nearby fire rates to a third.'),
    tr('Прикрывайте дорогу с расстояния больше трёх клеток.', 'Cover the road from over three spaces away.')],
  ['canopy', '#87e87f', '#27674f', 240, tr('Чащобник', 'Wildwood'), tr('Полог', 'Canopy'),
    tr('Снижает урон по ближайшей свите вдвое на 4 с.', 'Halves damage to nearby escorts for 4s.'),
    tr('Пока свита укрыта, цельтесь в самого владыку.', 'Target the unprotected lord while the escorts take cover.')],
  ['well', '#f694ff', '#784294', 120, tr('Звездочёт', 'Stargazer'), tr('Звёздный долг', 'Star debt'),
    tr('Добавляет 5 с к перезарядке метеорита.', 'Adds 5s to meteor recharge.'),
    tr('Запустите метеорит перед ударом. Задержка не превысит обычную перезарядку.', 'Cast just before impact. The delay cannot exceed the normal cooldown.')],
  ['mirror', '#87faee', '#275291', 270, tr('Зеркальник', 'Mirror Knight'), tr('Отражение', 'Reflection'),
    tr('Переносит половину урона на ближайшего спутника.', 'Diverts half of incoming damage to the nearest escort.'),
    tr('Устраните свиту или бейте по площади.', 'Clear the escorts or use area attacks.')],
  ['gong', '#ffbd71', '#785236', 80, tr('Медный глас', 'Brass Voice'), tr('Набат', 'Toll'),
    tr('Всем башням приходится заново заряжать выстрел.', 'Forces every tower to reload from scratch.'),
    tr('Смешайте быстрые башни с медленными пушками.', 'Mix fast towers in with slow cannons.')],
  ['wax', '#fff4a8', '#b48f37', 300, tr('Янтарник', 'Amber'), tr('Три грани', 'Three facets'),
    tr('Три кристалла поглощают по одному удару.', 'Three crystals absorb one hit each.'),
    tr('Снимайте кристаллы быстрыми выстрелами. Метеорит их обходит.', 'Shatter crystals with rapid shots. Meteor bypasses them.')],
  ['lone', '#b8c2fa', '#414679', 210, tr('Серый охотник', 'Grey Hunter'), tr('Засада', 'Ambush'),
    tr('Глушит одинокие башни без соседей в радиусе 4.', 'Disables isolated towers with no neighbours within 4 spaces.'),
    tr('Ставьте башни парами.', 'Build towers in pairs.')],
  ['anvil', '#fd9572', '#84544c', 255, tr('Булат', 'Steelheart'), tr('Закалка', 'Tempering'),
    tr('Ограничивает каждый удар башни до 45 урона.', 'Caps each tower hit at 45 damage.'),
    tr('Пока броня раскалена, используйте яд и метеорит.', 'Use poison and meteor while the armour is hot.')],
  ['burrow', '#efc77a', '#7b4428', 135, tr('Пескорой', 'Dune Diver'), tr('Подкоп', 'Burrow'),
    tr('Уходит под дорогу. Башни временно теряют цель.', 'Dives underground and escapes direct targeting.'),
    tr('Следите за песчаным следом и бейте метеоритом.', 'Track the sand trail and hit it with a meteor.')],
  ['hush', '#9c75ff', '#423593', 270, tr('Слепой глаз', 'Blind Eye'), tr('Слепая зона', 'Blind spot'),
    tr('Башни перестают замечать врагов ближе двух клеток.', 'Towers cannot target enemies closer than two spaces.'),
    tr('Перекройте ближние зоны соседними башнями.', 'Use neighbouring towers to cover each blind spot.')],
  ['gust', '#acfaff', '#31798e', 65, tr('Буревестник', 'Gale Rider'), tr('Шквал', 'Squall'),
    tr('Сбивает залп, который находится в полёте.', 'Sweeps ordinary projectiles out of the air.'),
    tr('Лучевые башни и метеорит не боятся шквала.', 'Beam towers and meteor ignore the gust.')],
  ['echo', '#ff72a1', '#883957', 180, tr('Пересмешник', 'Mimic'), tr('Резонанс', 'Resonance'),
    tr('Отключает самый распространённый тип башен на 3 с.', 'Disables your most common tower type for 3s.'),
    tr('Сочетайте разные виды оружия на каждом повороте.', 'Mix weapon types at each bend.')],
  ['feast', '#d2ff7b', '#447734', 90, tr('Пирующий', 'Feaster'), tr('Пир', 'Banquet'),
    tr('Лечится на 2% за каждую соседнюю башню, до 10%.', 'Regains 2% per nearby tower, up to 10%.'),
    tr('Держите дистанцию и стреляйте издалека.', 'Leave space beside the road and fire from afar.')],
  ['taunt', '#f46b51', '#972144', 260, tr('Дуэлянт', 'Duelist'), tr('Вызов', 'Challenge'),
    tr('Вынуждает все башни в радиусе стрелять по нему.', 'Draws the fire of every tower in range.'),
    tr('Остановите ушедшую вперёд свиту метеоритом.', 'Catch the escaping escorts with meteor.')],
  ['relay', '#b8fc67', '#5b7c27', 240, tr('Гонец', 'Courier'), tr('Эстафета', 'Relay'),
    tr('Чем больше свиты рядом, тем он быстрее. До +60%.', 'Gains speed for each nearby escort, up to 60%.'),
    tr('Разбейте плотную группу взрывом пушки.', 'Break up the group with cannon splash.')],
  ['pulse', '#eff0ff', '#66628f', 300, tr('Маятник', 'Pendulum'), tr('Такт', 'Cadence'),
    tr('Каждую вторую секунду невосприимчив к выстрелам.', 'Negates tower hits every other second.'),
    tr('Бейте, когда кольцо гаснет. Метеорит пробивает его всегда.', 'Strike as the ring dims. Meteor always pierces it.')],
  ['ransom', '#ffcb45', '#996323', 240, tr('Меняла', 'Coinbinder'), tr('Выкуп', 'Ransom'),
    tr('Пока у вас есть 100 монет, защищён от половины урона.', 'Halves damage while you hold at least 100 gold.'),
    tr('Вложите монеты в башни прямо во время атаки.', 'Spend gold on towers while the spell is active.')],
  ['spores', '#66eba6', '#227958', 300, tr('Споровик', 'Sporekeeper'), tr('Споры', 'Spores'),
    tr('Вместо урона яд восстанавливает ему здоровье.', 'Converts poison damage into healing.'),
    tr('Поддержите ядовитые башни огнём и молниями.', 'Pair poison towers with fire and lightning.')],
  ['comet', '#ff92df', '#652c85', 300, tr('Комета', 'Comet'), tr('Падение', 'Freefall'),
    tr('Разгоняется в течение 5 с. Лёд сбрасывает разгон.', 'Accelerates for 5s. Frost resets the acceleration.'),
    tr('Цепочка ледяных башен остановит набор скорости.', 'Use a line of frost towers to cancel the speed build-up.')],
]
function mapFor(index) {
  if (index < 40) return index % 20 * 5 + (index < 20 ? 5 : 3)
  return Math.floor((index - 40) / 2) * 5 + (index % 2 ? 4 : 2)
}
export const rivals = [...roster, ...orders].map(([id, color, metal, duration, name, skill, effect, tip, power], index) =>
  ({ id, color, metal, duration, name, skill, effect, tip, power, index, tier: 0, map: mapFor(index) }))
export const furyThreshold = index => 20 + Math.floor(index / 5)
export const ranks = [rivals, legends, stoneLords, skyLords, ...mythFamilies, ...clanRanks, ...eclipseRanks, ...elementRanks, ...astralRanks]
export const allRivals = ranks.flat()
const byMap = ranks.map(list => new Map(list.map(r => [r.map - 1,r])))
export const rivalAt = (index, tier = 0) => byMap[Number(tier)]?.get(index) ?? null
export const fury = index => (index + 1) / 500
const intervals = [590,560,540,520,510,504,498,492,490,488,486,484,482,480,478,476,
  ...eclipseRanks.map((_,i)=>475-i), ...elementRanks.map((_,i)=>459-i), ...astralRanks.map((_,i)=>427-i)]
export const cadence = (index, tier = 0) => intervals[Number(tier)] - index
export const windup = 180
export const firstCast = 24
export const bounty = 75
export function encounter(enemy) {
  enemy.gold += bounty
  return { enemy, age: 0, next: firstCast, interval: cadence(enemy.rival.map - 1, enemy.rival.tier), charge: 0, facets: 0, boost: 0, warning: 0, active: 0, targets: [], casts: 0,
    blocked: 0, shield: 0, stash: 0, x: enemy.x, z: enemy.z }
}
const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
const escort = (d, e) => e !== d.enemy && e.hp > 0 && distance(e, d.enemy) <= 5
function mostCommon(towers) {
  const counts = new Map()
  for (const t of towers) counts.set(t.type, (counts.get(t.type) || 0) + 1)
  return [...counts].sort((a, b) => b[1] - a[1])[0]?.[0]
}
function aim(game, d) {
  const towers = [...game.towers].sort((a, b) => distance(a, d.enemy) - distance(b, d.enemy))
  const id = game.rival.id
  if (id === 'ruin') towers.sort((a, b) => b.spent - a.spent)
  const target = ['roots', 'venom'].includes(id) ? towers[0] ?? d.enemy : d.enemy
  d.x = target.x
  d.z = target.z
  if (game.rival.power) {
    d.targets = game.rival.power.targets?.(towers).map(t => t.id) ?? []
    return
  }
  const popular = id === 'echo' && mostCommon(towers)
  const area = {
    echo: t => t.type === popular,
    lone: t => !towers.some(other => other !== t && distance(t, other) <= 4),
    gong: () => true,
    hush: () => true,
    kiln: t => distance(t, d.enemy) <= 3,
    feast: t => distance(t, d.enemy) <= 4,
    venom: t => distance(t, d) <= 3,
    night: t => t.id % 2 === d.casts % 2,
    mist: t => t.range >= 4,
    time: () => true,
    void: t => t.lvl === 3 && distance(t, d.enemy) <= 5,
    roots: t => distance(t, d) <= 9,
  }[id]
  d.targets = (area ? towers.filter(area) : towers.slice(0, id === 'storm' ? 3 : ['ruin', 'ice'].includes(id) ? 1 : 0)).map(t => t.id)
}
function strike(game, d) {
  const boss = d.enemy
  d.active = game.rival.duration
  const id = game.rival.id
  game.rival.power?.strike?.(game,d)
  if (id === 'surf') for (const e of game.enemies) if (escort(d, e)) {
    e.d += Math.max(0, Math.min(1.5, game.road.len - 2 - e.d))
    ;[e.x, e.z] = game.road.at(e.d)
  }
  if (id === 'gong') for (const t of game.towers) t.timer = t.delay
  if (id === 'well') game.cooldown = Math.min(game.spellCooldown, game.cooldown + 5)
  if (id === 'wax') d.facets = 3
  if (id === 'gust') game.shots = game.shots.filter(s => s.type === 'meteor')
  if (id === 'feast') {
    d.targets = game.towers.filter(t => distance(t, boss) <= 4).map(t => t.id)
    const n = d.targets.length
    boss.hp = Math.min(boss.max, boss.hp + Math.min(5, n) * boss.max * .02)
  }
  if (id === 'aegis') d.shield = Math.ceil(boss.max * 0.08)
  if (id === 'purge') boss.poison = boss.slow = boss.deep = boss.mark = 0
  if (id === 'blink') {
    d.x = boss.x
    d.z = boss.z
    boss.d += Math.max(0, Math.min(2.5, game.road.len - 3 - boss.d))
    ;[boss.x, boss.z] = game.road.at(boss.d)
  }
  let taken = 0
  if (id === 'thief') {
    taken = Math.min(40, game.gold)
    d.stash += taken
    game.gold -= taken
  }
  if (id === 'bloom' || id === 'drain') {
    let want = Math.min(boss.max - boss.hp, boss.max * 0.06)
    for (const e of game.enemies) {
      if (!escort(d, e)) continue
      if (id === 'bloom') e.hp = Math.min(e.max, e.hp + e.max * 0.25)
      else {
        const take = Math.min(want, e.hp * 0.4)
        e.hp -= take
        boss.hp = Math.min(boss.max, boss.hp + take)
        want -= take
      }
    }
  }
  game.emit('rivalStrike', { ...d, taken })
}
export function tickDuel(game) {
  const d = game.duel
  d.age++
  if (d.active) {
    d.active--
    if (!d.active) {
      d.charge = d.shield = d.facets = d.boost = 0
      if (game.rival.tier) game.emit('legendEnd', d)
    } else if (game.rival.tier && d.active === (game.rival.finish ?? finaleFrames)) game.emit('legendFinale', d)
  }
  if (d.active) game.rival.power?.tick?.(game,d)
  if (d.active && game.rival.id === 'comet') d.boost = d.enemy.slow > 0 ? 0 : d.boost + 1
  if (d.active && game.rival.id === 'relay') {
    d.boost = 0
    for (const e of game.enemies) if (escort(d, e)) d.boost = Math.min(6, d.boost + 1)
  }
  if (d.warning) {
    if (!--d.warning) strike(game, d)
    else if (game.rival.astral && d.warning===stasisStart) game.emit('stasisReady',d)
    else if (d.warning===game.rival.counter) game.emit('counterReady',d)
  } else if (d.age >= d.next && !(game.drill && (d.blocked || game.drill.broken))) {
    aim(game, d)
    d.warning = windup
    d.casts++
    d.next = d.age + (game.drill ? 492 : d.interval)
    game.emit('rivalWarn', d)
  }
}
export function ward(game) {
  const d = game.duel
  if (!d?.warning || game.phase !== 'wave') return false
  const reflected = !!counterReady(game.rival,d)
  const chilled = !!stasisReady(game.rival,d)
  if (chilled) {
    for (const e of game.enemies) if (e.hp>0) game.slow(e,1.8,true)
    if (game.drill) game.drill.chilled=true
  } else if (reflected) {
    // Reflected energy cannot end a wave between simulation steps.
    const loss = Math.min(d.enemy.hp-1, d.enemy.max*(game.rival.astral?.04:.02))
    if (loss>0) d.enemy.hp -= loss
    if (game.drill) game.drill.countered = true
  }
  d.warning = 0
  d.blocked++
  game.gold += 25
  game.emit('ward', d, reflected, chilled)
  return true
}
export function towerRate(game, t) {
  const d = game.duel
  if (!d?.active) return 1
  if (game.rival.id === 'kiln') return distance(t, d.enemy) <= 3 ? 1 / 3 : 1
  const i = d.targets.indexOf(t.id)
  if (i < 0) return 1
  const elapsed = game.rival.duration - d.active
  if (game.rival.power?.rate) return game.rival.power.rate(d, i, elapsed, t, game)
  switch (game.rival.id) {
    case 'time': return 0.5
    case 'venom': return 0.6
    case 'storm': return Math.floor(elapsed / 60) === i ? 0 : 1
    case 'roots': return Math.abs(distance(t, d) - elapsed / 30) < 1.3 ? 0 : 1
    case 'echo': case 'lone': case 'ice': case 'ruin': case 'night': return 0
    default: return 1
  }
}
export function sight(game, t) {
  const d = game.duel
  if (!d?.active) return 1
  const i = d.targets.indexOf(t.id)
  if (i<0) return 1
  if (game.rival.power?.sight) return game.rival.power.sight(d,i,game.rival.duration-d.active,t)
  return game.rival.id === 'mist' ? 2 / 3 : game.rival.id === 'venom' ? 0.72 : 1
}
export function pace(game, e, partner) {
  const d = game.duel
  if (!d?.active) return 1
  if (game.rival.power?.speed) return game.rival.power.speed(d, e, game, partner)
  if (d.enemy === e && game.rival.id === 'comet') return 1 + d.boost / 200
  if (d.enemy === e && game.rival.id === 'relay') return 1 + d.boost / 10
  if (game.rival.id === 'rush' && d.enemy === e) return 2
  if (game.rival.id === 'pack' && escort(d, e)) return 1.4
  return 1
}
export function canopy(game, e) {
  return game.duel?.active && game.rival.id === 'canopy' && escort(game.duel, e)
}
export const mirrorTarget = game => closest(game, game.duel)
export const invulnerableBeat = game => Math.floor((game.rival.duration - game.duel.active) / 60) % 2 === 0
export function resist(game, damage, spell) {
  const d = game.duel
  if (!d.active) return damage
  const { id } = game.rival
  if (id === 'mirror') {
    const defender = mirrorTarget(game)
    if (defender) {
      const transfer = Math.min(damage / 2, defender.hp)
      game.hurt(defender, transfer, spell)
      damage -= transfer
    }
  }
  if (!spell && id === 'wax' && d.facets) {
    if (!--d.facets) d.active = 0
    return 0
  }
  if (!spell && id === 'anvil') return Math.min(45, damage)
  if (!spell && id === 'pulse' && invulnerableBeat(game)) return 0
  if (id === 'ransom' && game.gold >= 100) return damage / 2
  if (d.shield) {
    if (spell) d.shield = 0
    const absorb = Math.min(d.shield, damage)
    d.shield -= absorb
    if (!d.shield) d.active = 0
    return damage - absorb
  }
  if (!spell && game.rival.id === 'shell' && damage < 80) return damage / 2
  if (!spell && game.rival.id === 'void') return damage * (1 - 0.1 * Math.min(6, d.targets.length))
  return damage
}
