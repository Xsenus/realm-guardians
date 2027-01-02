import { tr } from './locale.js'
import { finaleFrames, legends } from './legends.js'

// The map determines the material. The pattern and the second skill rotate
// independently so each formation appears in every encounter family.
const realms = [
  ['кедра','Cedar','медный','Copper','#7a412b','#75d861','#fff491'],
  ['бархана','Dune','янтарный','Amber','#804321','#f88b32','#ffe488'],
  ['фьорда','Fjord','полярный','Polar','#204271','#6099e8','#abffff'],
  ['корней','Root','лесной','Sylvan','#174939','#19b07c','#c3ff78'],
  ['утёса','Cliff','аметистовый','Amethyst','#462450','#9970e1','#efacff'],
  ['рифа','Reef','морской','Ocean','#163955','#29bec9','#90fbff'],
  ['мрака','Gloom','сумрачный','Twilight','#391c58','#c146af','#ffafe1'],
  ['кремня','Flintstone','стальной','Steel','#464058','#d6a960','#ffffa0'],
  ['кратера','Crater','огненный','Blazing','#63242b','#ef5723','#ffbd6d'],
  ['космоса','Cosmos','звёздный','Astral','#262452','#655cd9','#d0baff'],
]
const titans = [
  ['Страж','Warden'],['Молот','Hammer'],['Исполин','Colossus'],['Оплот','Bastion'],
  ['Глас','Voice'],['Часовой','Sentry'],['Кулак','Fist'],['Хранитель','Keeper'],
]
const dragons = [
  ['Змей','Serpent'],['Клык','Fang'],['Вихрь','Whirlwind'],['Коготь','Talon'],
  ['Василиск','Basilisk'],['Ящер','Drake'],['Виверна','Wyvern'],['Дракон','Dragon'],
]
export const impactFrames = 90
// Towers arrive in order of distance. Lock the targets before the wind-up,
// including tie breaks, so the warning always matches the eventual hit.
export const patterns = [
  ['Клещи','Pincers','Ближняя и дальняя башни','Nearest and farthest towers', ts => ts.filter((_,i) => !i || i === ts.length - 1)],
  ['Разлом','Fault','Башни на одной линии','Aligned towers', ts => ts.filter(t => Math.abs(t.x - ts[0].x) < 1.6)],
  ['Срез','Sever','Башни с самой большой дальностью','Longest-range towers', ts => ts.sort((a,b) => b.range - a.range).slice(0,2)],
  ['Каскад','Cascade','Каждая вторая башня от босса','Alternate towers from the boss', ts => ts.filter((_,i) => !(i % 2))],
  ['Пролом','Breach','Самые медленные башни','Slowest towers', ts => ts.sort((a,b) => b.delay - a.delay).slice(0,2)],
  ['Ловушка','Trap','Ближайшая башня и её соседи','Nearest tower and neighbours', ts => ts.filter(t => Math.hypot(t.x - ts[0].x,t.z - ts[0].z) < 4.5)],
  ['Тиски','Vice','Самая дешёвая и дорогая башни','Cheapest and costliest towers', ts => ts.sort((a,b) => a.spent-b.spent).filter((_,i) => !i || i === ts.length-1)],
  ['Рубеж','Frontier','Три дальние башни','Three farthest towers', ts => ts.slice(-3)],
  ['Клеймо','Brand','Башни типа ближайшей','Towers of the nearest type', ts => ts.filter(t => t.type === ts[0].type)],
  ['Венец','Diadem','Башни высшего ранга на поле','Highest tier on the field', ts => {
    const top = Math.max(...ts.map(t => t.lvl))
    return ts.filter(t => t.lvl === top)
  }],
]
const ahead = (d,e) => e.d > d.enemy.d
const boss = (d,e) => d.enemy === e
const wounded = e => e.hp <= e.max * .5
const rushing = d => (finaleFrames - d.active) % 50 < 20
const heal = (e,fraction) => {
  if (e.hp > 0) e.hp = Math.min(e.max, e.hp + fraction * e.max)
}
// The last column also drives the on-field glyph. Damage modifiers apply
// to towers only. A meteor remains a reliable counter to every shield.
const stone = [
  ['Бастион','Bulwark','Враги впереди получают лишь ¼ урона.','Enemies in front take ¼ damage.',
    'Цельтесь метеоритом в передний отряд.','Aim a meteor at the vanguard.',
    { armour: (d,e) => ahead(d,e) ? .25 : 1 }],
  ['Панцирь','Carapace','Босс отражает 90% урона, пока идёт без замедления.','An unslowed boss deflects 90% damage.',
    'Лёд снимает защиту титана.','Frost removes the armour.',
    { armour: (d,e) => boss(d,e) && e.slow <= 0 ? .1 : 1 }],
  ['Гул','Rumble','Свита ускоряется на 90% рядом с боссом.','Escorts gain 90% speed near the boss.',
    'Поставьте ледяную башню у поворота.','Place frost at a bend.',
    { pace: (d,e) => !boss(d,e) && Math.abs(e.d - d.enemy.d) < 3 ? 1.9 : 1 }],
  ['Жила','Vein','Раненые ниже половины сил лечатся трижды.','Troops at half health or less heal three times.',
    'Добивайте слабых до лечебного импульса.','Finish the weak before a healing pulse.',
    { mend: (d,e) => wounded(e) ? .09 : 0 }],
  ['Караул','Watch','Босс под щитом, пока впереди есть враги.','Vanguard shields the boss.',
    'Сначала уничтожьте передовой отряд.','Clear the vanguard first.',
    { armour: (d,e,g) => boss(d,e) && g.enemies.some(a => a.hp > 0 && ahead(d,a)) ? .2 : 1 }],
  ['Перекат','Momentum','Титан трижды бросается вперёд.','The titan surges forward three times.',
    'Замедлите титана перед первым броском.','Slow the titan before the first surge.',
    { pace: (d,e) => boss(d,e) && rushing(d) ? 2.8 : 1 }],
  ['Кузня','Forge','Защита босса нарастает с 0 до 90%.','Armour builds from 0 to 90%.',
    'Сохраните метеорит до конца ковки.','Save a meteor for the final armour.',
    { armour: (d,e) => boss(d,e) ? .1 + .9 * d.active / finaleFrames : 1 }],
  ['Лавина','Avalanche','Вся волна набирает скорость до ×2.','The wave builds to double speed.',
    'Сдерживайте врагов несколькими ледяными башнями.','Stagger frost towers along the road.',
    { pace: d => 2 - d.active / finaleFrames }],
]
const sky = [
  ['Пике','Dive','Босс втрое быстрее до потери половины здоровья.','Boss triples speed above half health.',
    'Сосредоточьте огонь у портала.','Concentrate fire near the portal.',
    { pace: (d,e) => boss(d,e) && !wounded(e) ? 3 : 1 }],
  ['Линька','Moult','Босс трижды снимает яд и лечится на 2%.','Boss purges poison and heals 2% three times.',
    'Сделайте ставку на прямые попадания.','Focus on direct hits.',
    { mend: (d,e) => boss(d,e) ? .02 : 0, purge: true }],
  ['Шквал','Squall','Передовые бойцы ускоряются вдвое.','The vanguard doubles speed.',
    'Ставьте пушки у последних поворотов.','Place cannons at the last bends.',
    { pace: (d,e) => ahead(d,e) ? 2 : 1 }],
  ['Чешуя','Scales','Босс с половиной сил поглощает 85% урона.','Boss at half health absorbs 85% damage.',
    'Добейте дракона метеоритом.','Finish the dragon with a meteor.',
    { armour: (d,e) => boss(d,e) && wounded(e) ? .15 : 1 }],
  ['Миражи','Mirages','Щит прикрывает отставших на 90%.','Rear guard takes 90% less damage.',
    'Дождитесь, пока свита обгонит дракона.','Wait for the escorts to pass the dragon.',
    { armour: (d,e) => e.d < d.enemy.d ? .1 : 1 }],
  ['Попутный ветер','Tailwind','Враги без замедления бегут на 60% быстрее.','Unslowed enemies gain 60% speed.',
    'Покройте дорогу замедлением.','Keep the road under frost.',
    { pace: (d,e) => e.slow <= 0 ? 1.6 : 1 }],
  ['Огни','Beacons','Трижды лечит свиту вокруг себя на 18%.','Three healing pulses restore nearby escorts by 18%.',
    'Уничтожьте свиту до сближения с драконом.','Clear escorts before they reach the dragon.',
    { mend: (d,e) => !boss(d,e) && Math.abs(e.d - d.enemy.d) < 4 ? .18 : 0 }],
  ['Взмах','Wingbeat','Три взмаха гасят удары башен по всей волне.','Three wingbeats deflect tower hits on the wave.',
    'Ударьте метеоритом во время взмаха.','Cast a meteor during a wingbeat.',
    { armour: d => rushing(d) ? 0 : 1 }],
]
export function addFinale(power, rule) {
  if (rule.armour) power.damage = (d,e,n,g) => d.active <= finaleFrames ? n * rule.armour(d,e,g) : n
  if (rule.pace) power.speed = (d,e,g) => d.active <= finaleFrames ? rule.pace(d,e,g) : 1
  if (rule.mend) power.tick = (g,d) => {
    if (d.active <= finaleFrames && d.active % 50 === 25) for (const e of g.enemies) {
      const fraction = rule.mend(d,e)
      if (!fraction) continue
      if (rule.purge) e.poison = e.venom = 0
      heal(e,fraction)
    }
  }
}
function faction(tier) {
  const dragon = tier === 3
  return legends.map(({ map },i) => {
    const chapter = Math.floor(i / 8)
    const finale = (i + chapter * 3 + tier) % 8
    const opening = (chapter + finale * 7 + tier) % 10
    const [noun,en,adjective,english,metal,scale,light] = realms[chapter]
    const [kind,kindEn] = (dragon ? dragons : titans)[i % 8]
    const title = kind === 'Виверна' ? adjective.slice(0,-2)+'ая' : adjective
    const name = dragon ? tr(title[0].toUpperCase()+title.slice(1)+' '+kind.toLowerCase(),english+' '+kindEn)
      : tr(kind+' '+noun,en+' '+kindEn)
    const [strike,strikeEn,area,areaEn,targets] = patterns[opening]
    const first = tr(strike,strikeEn)
    const start = tr(area,areaEn) + (dragon ? tr(' теряют 80% дальности.', ' lose 80% range.') : tr(' не стреляют.', ' stop firing.'))
    const [lastRu,lastEn,endRu,endEn,tipRu,tipEn,rule] = (dragon ? sky : stone)[finale]
    const last = tr(lastRu,lastEn)
    const end = tr(endRu,endEn)
    const color = '#' + (parseInt(light.slice(1),16) - (i%8)*0x020103 - (dragon ? 0x091202 : 0)).toString(16).padStart(6,'0')
    const power = { targets, rule,
      rate: d => !dragon && d.active > finaleFrames ? 0 : 1,
      sight: d => dragon && d.active > finaleFrames ? .2 : 1 }
    addFinale(power, rule)
    return { tier, id: (dragon ? 'dragon' : 'titan') + map, map, index: tier*80+i,
      metal, scale, color, name, first, last, opening, finale, start, end, skill:first+' → '+last,
      effect:start + tr(' Через 1,5 с ', ' After 1.5s ') + end, tip:tr(tipRu,tipEn), duration:impactFrames + finaleFrames, power }
  })
}
export const stoneLords = faction(2)
export const skyLords = faction(3)
