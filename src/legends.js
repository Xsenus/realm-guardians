import { tr } from './locale.js'

// A legend has a two-part attack. Both halves use the simulation clock,
// so a save needs only the target pads and the existing duel timers.
export const openingFrames = 120
export const finaleFrames = 150
const names = [
  ['Златорог','Зоряна','Ловчий','Дубрава','Копейщик','Ратмир','Соловей','Бастион'],
  ['Мираж','Бедуин','Гюрза','Кварц','Фараон','Шакал','Сфинкс','Солнцеворот'],
  ['Вьюга','Мамонт','Белый клык','Борей','Кристалл','Северина','Торос','Седой волк'],
  ['Вереск','Дриада','Шмель','Омела','Моховик','Ивушка','Лотос','Терновник'],
  ['Опал','Кузнец гор','Базальт','Кобальт','Рунописец','Сталагмит','Оникс','Адамант'],
  ['Мурена','Капитан','Нарвал','Бриз','Кракен','Сирена','Скат','Посейдон'],
  ['Сумрак','Сновидец','Мотылёк','Химера','Фантом','Ночь','Призрак','Малахит'],
  ['Поршень','Латунник','Турбина','Дирижёр','Компас','Хронометр','Зодчий','Динамо'],
  ['Саламандра','Плавильщик','Зола','Обсидиан','Горнило','Командор','Пирит','Вулкан'],
  ['Пульсар','Сверхновая','Астролябия','Горизонт','Персей','Туманность','Квазар','Бесконечность'],
]
const english = [
  ['Goldhorn','Daybreak','Falconer','Oakheart','Lancer','Ratmir','Nightingale','Bastion'],
  ['Mirage','Nomad','Viper','Quartz','Pharaoh','Jackal','Sphinx','Solstice'],
  ['Blizzard','Mammoth','White Fang','Boreas','Prism','Winter Queen','Hummock','Grey Wolf'],
  ['Heather','Dryad','Bumblebee','Mistletoe','Mossback','Willow','Lotus','Blackthorn'],
  ['Opal','Highsmith','Basalt','Cobalt','Runesmith','Stalagmite','Onyx','Diamond'],
  ['Moray','Captain','Narwhal','Breeze','Kraken','Siren','Stingray','Poseidon'],
  ['Twilight','Dreamer','Moth','Chimera','Phantom','Dusk','Wraith','Malachite'],
  ['Piston','Brassguard','Turbine','Conductor','Compass','Chronometer','Architect','Dynamo'],
  ['Salamander','Smelter','Ashen','Obsidian','Crucible','Commander','Pyrite','Volcano'],
  ['Pulsar','Supernova','Astrolabe','Horizon','Perseus','Nebula','Quasar','Infinity'],
]
const metals = ['#82401c','#803249','#284785','#125047','#623374','#214368','#3e2364','#733820','#781e2d','#213262']
const inks = ['#ffe19f','#ffc988','#9de7ff','#92ffb9','#dca7ff','#87fff0','#ee9aff','#ffdf68','#ff9a71','#baa9ff']
const front = ts => ts.slice(0, Math.ceil(ts.length / 2))
const distance = (a,b) => Math.hypot(a.x - b.x, a.z - b.z)

// The opening targets are locked at the warning. Bringing a new tower
// online during the warning remains a viable response to a marked pad.
const openings = [
  [tr('Заслон','Rampart'), tr('Две ближайшие башни теряют ¾ дальности.', 'Two nearest towers lose ¾ range.'),
    ts => ts.slice(0,2), null, () => .25],
  [tr('Песок','Sand'), tr('По очереди глушит три башни.', 'Stuns three towers in sequence.'),
    ts => ts.slice(0,3), (d,i,t) => Number(i !== Math.floor(t * d.targets.length / openingFrames))],
  [tr('Иней','Rime'), tr('Ближние башни постепенно застывают.', 'Near towers gradually freeze.'),
    front, (d,i,t) => Math.max(0,1 - t / 90)],
  [tr('Пыльца','Pollen'), tr('Глушит башни рядом с соседями.', 'Disables clustered towers.'),
    ts => ts.filter(a => ts.some(b => a !== b && distance(a,b) < 3.9)), () => 0],
  [tr('Глыба','Boulder'), tr('Глушит самую дорогую башню.', 'Stuns the most expensive tower.'),
    ts => ts.sort((a,b) => b.spent - a.spent).slice(0,1), () => 0],
  [tr('Волна','Tide'), tr('Дальние башни теряют ⅔ темпа.', 'Far towers lose ⅔ fire rate.'),
    ts => ts.slice(Math.floor(ts.length / 2)), () => 1 / 3],
  [tr('Сумерки','Twilight'), tr('Дальность всех башен мерцает.', 'All tower ranges flicker.'),
    ts => ts, null, d => d.active % 40 < 20 ? .32 : .8],
  [tr('Шестерня','Cog'), tr('Чётные и нечётные позиции стреляют по очереди.', 'Odd and even positions take turns firing.'),
    ts => ts, (d,i,t) => (i + Math.floor(t / 30)) % 2],
  [tr('Перегрев','Overheat'), tr('Быстрые башни теряют ¾ темпа.', 'Rapid towers lose ¾ fire rate.'),
    ts => ts.filter(t => t.delay < 1), () => .25],
  [tr('Орбита','Orbit'), tr('Стреляют только ближайшая и самая дальняя башни.', 'Only the nearest and farthest towers fire.'),
    ts => ts.slice(1,-1), () => 0],
]
const near = (d,e) => e !== d.enemy && distance(e,d.enemy) <= 5
const finales = [
  [tr('Натиск','Charge'), tr('Удваивает скорость.', 'Doubles speed.'),
    tr('Замедлите рывок у следующего поворота.', 'Slow the charge at the next bend.'),
    { speed: (d,e) => e === d.enemy ? 2 : 1 }],
  [tr('Купол','Dome'), tr('Снижает урон по ближайшей свите на 80%.', 'Nearby escorts take 80% less damage.'),
    tr('Метеорит проходит сквозь купол.', 'Meteor passes through the dome.'),
    { damage: (d,e,n) => near(d,e) ? n * .2 : n }],
  [tr('Таран','Ram'), tr('Каждый удар башни толкает босса вперёд.', 'Tower hits push the lord forward.'),
    tr('Пушки бьют редко и сильно. Избегайте яда.', 'Use heavy cannons and avoid poison.'),
    { damage(d,e,n,g) {
      if (e === d.enemy) {
        e.d = Math.max(e.d, Math.min(g.road.len - 1, e.d + .14))
        ;[e.x,e.z] = g.road.at(e.d)
      }
      return n
    } }],
  [tr('Погоня','Pursuit'), tr('Раненые враги бегут на 75% быстрее.', 'Wounded enemies gain 75% speed.'),
    tr('Добивайте раненых залпом у замка.', 'Finish the wounded at the castle.'),
    { speed: (d,e) => e.hp < e.max ? 1.75 : 1 }],
  [tr('Латы','Armour'), tr('Каждые полсекунды меняется защита босса и свиты.', 'Protection alternates every half second.'),
    tr('Ударьте метеоритом по тому, кто сейчас под щитом.', 'Use meteor on the shielded target.'),
    { damage: (d,e,n) => plated(d,e) ? n * .15 : n }],
  [tr('Сбор','Rally'), tr('Отставшие мчатся втрое быстрее.', 'Stragglers triple their speed.'),
    tr('Ловите отряд взрывом, когда он соберётся.', 'Blast the group as it bunches up.'),
    { speed: (d,e) => e.d < d.enemy.d ? 3 : 1 }],
  [tr('Пульс','Pulse'), tr('Дважды лечит всю волну на 4%.', 'Heals the wave twice by 4%.'),
    tr('Уберите слабых врагов до первого импульса.', 'Clear weaker troops before the pulse.'),
    { tick(g,d) {
      if (d.active === 120 || d.active === 60)
        for (const e of g.enemies) if (e.hp > 0) e.hp = Math.min(e.max, e.hp + e.max * .04)
    } }],
  [tr('Завеса','Veil'), tr('Прячет босса от башен на расстоянии свыше двух клеток.', 'Hides from towers beyond two spaces.'),
    tr('Займите площадки вплотную к дороге.', 'Build beside the road.'),
    { hidden: (d,e,t) => e === d.enemy && distance(t,e) > 2 }],
]
export const plated = (d,e) => (e === d.enemy) === (Math.floor((finaleFrames - d.active) / 30) % 2 === 0)
export const legendBonus = (map, tier = 1) => 1 + map / 1000 + (tier <= 15 ? tier * .02 : .30 + Math.min(16,tier-15)*.01 + Math.min(32,Math.max(0,tier-31))*.0035 + Math.max(0,tier-63)*.002)
export const legends = names.flatMap((row,chapter) => row.map((ru,slot) => {
  const number = chapter * 8 + slot
  const map = chapter * 10 + Math.floor(slot / 4) * 5 + slot % 4 + 2
  // Rotate the openings through the chapters. Each pair occurs once.
  const finale = (slot + chapter) % 8
  const opening = (chapter + 3 * finale) % 10
  const [first, start, targets, rate, sight] = openings[opening]
  const [last, end, tip, second] = finales[finale]
  const name = tr(ru,english[chapter][slot])
  const color = '#' + (parseInt(inks[chapter].slice(1),16) - slot * 0x020103).toString(16).padStart(6,'0')
  const power = {
    targets,
    rate: (d,i,age) => rate && d.active > finaleFrames ? rate(d,i,age) : 1,
    sight: d => sight && d.active > finaleFrames ? sight(d) : 1,
  }
  if (second.speed) power.speed = (d,e) => d.active <= finaleFrames ? second.speed(d,e) : 1
  if (second.damage) power.damage = (d,e,n,g) => d.active <= finaleFrames ? second.damage(d,e,n,g) : n
  if (second.hidden) power.hidden = (d,e,t) => d.active <= finaleFrames && second.hidden(d,e,t)
  if (second.tick) power.tick = second.tick
  return { id: 'legend' + map, legend: true, tier: 1, index: 80 + number, map, name,
    color, metal: metals[chapter], opening, finale, first, last, start, end,
    skill: first + ' → ' + last, duration: openingFrames + finaleFrames, power,
    effect: tr('Сначала', 'First') + ' · ' + start + tr(' Через 2 с', ' After 2s') + ' · ' + end, tip }
}))
