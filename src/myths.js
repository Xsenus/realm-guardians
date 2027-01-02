import { patterns, addFinale } from './ancients.js'
import { legends, finaleFrames } from './legends.js'
import { tr } from './locale.js'

// A family has one way to disrupt towers, ten target formations and eight
// different follow-ups. All timing derives from the saved simulation clock.
const lands = [
  ['рощи','Grove','#3ad790'], ['оазиса','Oasis','#ffbe54'],
  ['льда','Frost','#6ed5ff'], ['чащи','Thicket','#b1dc4b'],
  ['пещер','Cavern','#c094fa'], ['прилива','Tide','#39ebd7'],
  ['сумерек','Dusk','#fc75b6'], ['лавы','Lava','#ff884e'],
  ['бури','Storm','#709aff'], ['затмения','Eclipse','#ed94ff'],
]
const silk = {
  key:'spider', metal:'#36214f', light:0xaaffdc,
  names:'Ткач Ловец Прядильщик Крестовик Охотник Скакун Тарантул Паук',
  titles:'Weaver Trapper Spinner Orbweaver Hunter Jumper Tarantula Spider',
  move:tr('Сеть','Web'), hit:tr('скорость перезарядки 20%.','reload at 20%.'),
  rate:() => .2,
}
const reef = {
  key:'crab', metal:'#832d26', light:0xffe6ad,
  names:'Рак Щитоносец Краб Отшельник Стригун Болотник Дробитель Король',
  titles:'Lobster Defender Crab Hermit Snapper Lurker Crusher King',
  move:tr('Захват','Grip'), hit:tr('дальность и темп ×0,5.','half range and fire rate.'),
  rate:() => .5, sight:() => .5,
}
const fire = {
  key:'phoenix', metal:'#a32c44', light:0xffbc8a,
  names:'Сокол Коршун Ястреб Орёл Беркут Кондор Сапсан Феникс',
  titles:'Falcon Kite Hawk Eagle Aquila Condor Peregrine Phoenix',
  move:tr('Блик','Flare'), hit:tr('дальность падает с 60% до 10%.','range falls from 60% to 10%.'),
  sight:t => .6 - .5*t,
}
const astral = {
  key:'mage', metal:'#20204d', light:0xb8c3ff,
  names:'Ведун Алхимик Чародей Пророк Оракул Заклинатель Мистик Архимаг',
  titles:'Seer Alchemist Sorcerer Prophet Oracle Invoker Mystic Archmage',
  move:tr('Сбой','Flux'), hit:tr('две паузы по ⅓ с.','freeze twice for ⅓ s.'),
  rate:t => Math.round(t*59)%30 < 20 ? 0 : 1,
}
const isBoss = (d,e) => e === d.enemy
const escort = (d,e) => !isBoss(d,e)
const inFront = (d,e) => e.d > d.enemy.d
const behind = (d,e) => e.d < d.enemy.d
const near = (d,e) => Math.abs(e.d-d.enemy.d) < 3
const weak = (d,e) => e.hp <= e.max/2
const pulses = d => (finaleFrames - d.active)%50 < 24
const rising = d => (finaleFrames - d.active)/(finaleFrames-1)
const shield = (when, absorb) => ({ armour:(d,e) => when(d,e) ? 1-absorb : 1 })
const speed = (when, factor) => ({ pace:(d,e) => when(d,e) ? factor : 1 })
const heal = (when, portion, purge = false) => ({ mend:(d,e) => when(d,e) ? portion : 0, purge })
const wardTip = tr('Пробейте защиту метеоритом.','Strike through armour with a meteor.')
const iceTip = tr('Поставьте лёд перед поворотом.','Use frost before a bend.')
const healTip = tr('Добейте раненых до вспышки лечения.','Finish the wounded before a healing flash.')
const fireTip = tr('Усильте последний рубеж у замка.','Reinforce the last bend by the castle.')
const poisonTip = tr('Замените яд прямым уроном.','Use direct damage instead of poison.')

silk.spells = [
  ['Кокон','Cocoon','Паук гасит 85% урона, пока на нём нет яда.','Spider blocks 85% damage unless poisoned.',{armour:(d,e)=>isBoss(d,e)&&e.poison<=0 ? .15 : 1},tr('Держите паука под ядом.','Keep the spider poisoned.')],
  ['Выводок','Brood','Свита позади паука втрое быстрее.','Rear escorts triple their speed.',speed(behind,3),iceTip],
  ['Линька стаи','Shedding','Трижды лечит свиту на 12% и снимает яд.','Purges poison and heals escorts 12% three times.',heal(escort,.12,true),poisonTip],
  ['Засада','Ambush','Паук с половиной сил делает три рывка.','At half health the spider lunges three times.',speed((d,e)=>isBoss(d,e)&&weak(d,e)&&pulses(d),3.2),iceTip],
  ['Шёлк','Silk','Свита в трёх шагах от паука гасит 85% урона.','Nearby escorts deflect 85% damage.',shield((d,e)=>escort(d,e)&&near(d,e),.85),wardTip],
  ['Охота','Hunt','Паук вдвое быстрее, пока впереди есть враги.','Spider doubles speed behind the vanguard.',{pace:(d,e,g)=>isBoss(d,e)&&g.enemies.some(a=>a.hp>0&&inFront(d,a))?2:1},fireTip],
  ['Вязь','Weave','Три вспышки защищают отряд позади паука.','Three flashes protect the rear guard.',shield((d,e)=>behind(d,e)&&pulses(d),1),wardTip],
  ['Нить жизни','Lifeline','Трижды лечит паука и соседей на 5%.','Heals spider and nearby units 5% three times.',heal(near,.05),healTip],
]
reef.spells = [
  ['Отлив','Ebb','Передовой отряд разгоняется до ×3.','Vanguard ramps up to triple speed.',{pace:(d,e)=>inFront(d,e)?1+2*rising(d):1},fireTip],
  ['Раковина','Shell','Защита краба падает с 95% до нуля.','Crab armour fades from 95% to zero.',{armour:(d,e)=>isBoss(d,e) ? .05+.95*rising(d) : 1},tr('Сохраните залп до конца защиты.','Save a volley for the end of the shield.')],
  ['Прибой','Surf','Трижды лечит передовой отряд на 20%.','Heals the vanguard 20% three times.',heal(inFront,.2),fireTip],
  ['Клешни','Pincers','При половине сил краб гасит весь урон в трёх вспышках.','At half health the crab blocks hits in three pulses.',shield((d,e)=>isBoss(d,e)&&weak(d,e)&&pulses(d),1),wardTip],
  ['Строй','Formation','Бойцы вдали от краба гасят 80% урона.','Distant troops absorb 80% damage.',shield((d,e)=>!near(d,e),.8),wardTip],
  ['Буруны','Breakers','Краб и его соседи трижды ускоряются вдвое.','Crab and nearby troops double speed three times.',speed((d,e)=>near(d,e)&&pulses(d),2),iceTip],
  ['Жемчуг','Pearls','Краб трижды сбрасывает яд и лечится на 4%.','Crab purges poison and heals 4% three times.',heal(isBoss,.04,true),poisonTip],
  ['Панцири','Carapaces','Свита без замедления гасит 90% урона.','Unslowed escorts absorb 90% damage.',shield((d,e)=>escort(d,e)&&e.slow<=0,.9),iceTip],
]
fire.spells = [
  ['Восход','Sunrise','Феникс разгоняется до тройной скорости.','Phoenix accelerates to triple speed.',{pace:(d,e)=>isBoss(d,e)?1+2*rising(d):1},iceTip],
  ['Искры','Sparks','Вся свита трижды ускоряется втрое.','Escorts surge at triple speed three times.',speed((d,e)=>escort(d,e)&&pulses(d),3),fireTip],
  ['Пепел','Ashes','Трижды лечит отстающих на 24%.','Heals trailing units 24% three times.',heal(behind,.24),healTip],
  ['Возрождение','Rebirth','При половине сил феникс лечится на 12% за вспышку.','At half health the phoenix heals 12% per pulse.',heal((d,e)=>isBoss(d,e)&&weak(d,e),.12),healTip],
  ['Оперение','Plumage','Феникс гасит 80% урона, пока у него больше половины сил.','Phoenix blocks 80% damage above half health.',shield((d,e)=>isBoss(d,e)&&!weak(d,e),.8),wardTip],
  ['Зарево','Afterglow','Вдали от феникса враги бегут вдвое быстрее.','Distant troops double their speed.',speed((d,e)=>!near(d,e),2),fireTip],
  ['Жар','Blaze','Горящие перья гасят до 90% урона по свите.','Escort armour grows to 90%.',{armour:(d,e)=>escort(d,e)?1-.9*rising(d):1},wardTip],
  ['Факел','Torch','Феникс и передовой отряд трижды сбрасывают яд и лечатся на 3%.','Phoenix and vanguard purge poison and heal 3% three times.',heal((d,e)=>!behind(d,e),.03,true),poisonTip],
]
astral.spells = [
  ['Отражение','Reflection','Щит скачет между магом и свитой каждые полсекунды.','Shield alternates every half second between mage and escorts.',shield((d,e)=>isBoss(d,e)===(Math.floor((finaleFrames-d.active)/30)%2===0),1),wardTip],
  ['Портал','Portal','Враги за магом разгоняются до ×3,5.','Rear troops accelerate to ×3.5.',{pace:(d,e)=>behind(d,e)?1+2.5*rising(d):1},iceTip],
  ['Сияние','Radiance','Трижды лечит всю волну на 6% и снимает яд.','Purges poison and heals the wave 6% three times.',heal(()=>true,.06,true),poisonTip],
  ['Сумрак','Gloaming','При половине сил любой враг ускоряется втрое.','Any enemy at half health triples speed.',speed(weak,3),iceTip],
  ['Песочные часы','Hourglass','Маг ускоряется втрое, затем постепенно замедляется.','Mage starts at triple speed and slows down.',{pace:(d,e)=>isBoss(d,e)?3-2*rising(d):1},iceTip],
  ['Печать','Rune','Передовой отряд трижды получает полную защиту.','Vanguard blocks all tower hits three times.',shield((d,e)=>inFront(d,e)&&pulses(d),1),wardTip],
  ['Звездопад','Starfall','Трижды лечит далёких врагов на 30%.','Heals distant troops 30% three times.',heal((d,e)=>!near(d,e),.3),healTip],
  ['Барьер','Barrier','Замедленные враги гасят 95% урона.','Slowed troops deflect 95% damage.',shield((d,e)=>e.slow>0,.95),tr('Оставьте участок дороги без льда.','Leave part of the road frost-free.')],
]
// Introductory lessons must actually show the conditional second spell.
for (const [family, indices] of [[silk,[5]],[reef,[0,2,4]],[fire,[5]],[astral,[5,6]]])
  for (const index of indices) family.spells[index][4].scout = true
fire.spells[3][4].health = 550
fire.spells[4][4].health = 910
astral.spells[7][4].frost = true

export const mythFamilies = [silk,reef,fire,astral].map((family,f) => {
  const tier = 4+f
  const names = tr(family.names,family.titles).split(' ')
  return legends.map(({map},i)=>{
    const region = Math.floor(i/8)
    const [ru,en,scale] = lands[region]
    const kind = names[i%8]
    const name = tr(kind+' '+ru,en+' '+kind)
    const finale = (i+3*region+tier)%8
    const opening = (region+7*finale+tier)%10
    const [strike,strikeEn,area,areaEn,targets] = patterns[opening]
    const [move,moveEn,text,textEn,rule,tip] = family.spells[finale]
    const first = family.move+' · '+tr(strike,strikeEn)
    const last = tr(move,moveEn)
    const start = tr(area,areaEn)+' — '+family.hit
    const end = tr(text,textEn)
    const color = '#'+(family.light-region*0x010200-(i%8)*0x020103).toString(16).padStart(6,'0')
    const power = {targets,rule}
    for (const key of ['rate','sight']) if (family[key])
      power[key] = d => d.active > finaleFrames ? family[key]((finaleFrames+60-d.active)/59) : 1
    addFinale(power,rule)
    return { tier, id:family.key+map, map, index:tier*80+i, metal:family.metal, scale, color,
      name, first, last, opening, finale, start, end, skill:first+' → '+last,
      effect:start+tr(' Через 1 с ', ' After 1s ')+end, tip, duration:60+finaleFrames, power }
  })
})
