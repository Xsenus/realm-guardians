import { patterns, addFinale } from './ancients.js'
import { legends, finaleFrames } from './legends.js'
import { tr } from './locale.js'

// A short disruption followed by a manoeuvre. Both phases use duel.active,
// including the position within pulses after loading a suspended duel.
export const disruption = 42
const sites = [
  ['долины','Valley','#52c67c'],['песков','Sands','#ffc661'],['тундры','Tundra','#78ddff'],
  ['дубравы','Oakwood','#aada42'],['глубин','Depths','#a681fa'],['пролива','Strait','#49e9e9'],
  ['полуночи','Midnight','#dd80ec'],['жерла','Caldera','#ff7750'],['грозы','Thunder','#87a2ff'],
  ['пустоты','Abyss','#e885ff'],
]
const lock = () => 0
const clans = [
  ['wolf','Вой','Howl','перезарядка падает до нуля.','reload slows to a halt.',t=>.65*(1-t),null,
    '#293654',0x9fe5ff,'Следопыт Зверолов Ловчий Охотница Гончая Волчица Хищник Волк','Tracker Trapper Hound Huntress Lurcher She-wolf Predator Wolf'],
  ['stag','Тернии','Thorns','заряд 40%, рядом с боссом 0%.','reload at 40%, or zero near the boss.',null,null,
    '#50322c',0xffdc86,'Оленёнок Лось Марал Прыгун Рогач Лесовик Сохатый Олень','Fawn Elk Wapiti Hart Antler Forester Moose Stag'],
  ['owl','Дрёма','Slumber','теряют дальность двумя волнами.','range dims in two waves.',null,t=>.5+.45*Math.cos(4*Math.PI*t),
    '#3a2560',0xe8c5ff,'Сыч Неясыть Сплюшка Сова Сипуха Полярник Ушастик Филин','Owlet Tawny Scops Owl Barnowl Snowy Long-ear Eagleowl'],
  ['turtle','Купол','Dome','дальность ¼, заряд вдвое медленнее.','¼ range and half reload speed.',()=>.5,()=>.25,
    '#13504b',0x86ffbe,'Пловец Остров Громада Волна Скала Утёс Крепость Черепаха','Swimmer Island Massif Wave Rock Crag Fortress Turtle'],
  ['scorpion','Жало','Sting','заряд постепенно восстанавливается с нуля.','reload recovers from zero.',t=>t*t,null,
    '#702742',0xffa4aa,'Шип Игла Укол Хвост Палач Клещ Боец Скорпион','Thorn Needle Sting Tail Executioner Pincer Fighter Scorpion'],
  ['mantis','Серп','Sickle','по очереди прекращают стрельбу.','take turns firing.',null,null,
    '#244421',0xd1ff81,'Жнец Дозорный Резак Косарь Мечник Рубака Дуэлянт Богомол','Reaper Sentinel Cutter Scythe Fencer Slasher Duelist Mantis'],
  ['ray','Водоворот','Vortex','сначала −90% дальности, затем −90% скорости заряда.','lose range, then reload speed.',t=>t<.5 ? 1 : .1,t=>t<.5 ? .1 : 1,
    '#203365',0x76ffff,'Парус Луч Ныряльщик Планер Плавник Манта Странник Скат','Sail Beam Diver Glider Fin Manta Wanderer Ray'],
  ['engine','Разряд','Discharge','заряд остановлен, дальность −90%.','lose range and cannot reload.',lock,()=>.1,
    '#4c3142',0xffb965,'Механик Медник Двигатель Сталевар Механизм Молотобоец Автомат Колосс','Mechanic Tinker Engine Smelter Machine Striker Automaton Colossus'],
]
// Each clan specialises in a different formation. The final manoeuvre
// applies only to its members, and changes as enemies pass one another.
const groups = [
  ['Свита','Escorts',(d,e)=>d.enemy!==e],
  ['Авангард','Vanguard',(d,e)=>e.d>d.enemy.d],
  ['Арьергард','Rear guard',(d,e)=>e.d<d.enemy.d],
  ['Босс','Boss',(d,e)=>e===d.enemy],
  ['Босс и соседи','Boss and neighbours',(d,e)=>Math.abs(e.d-d.enemy.d)<3],
  ['Дальние враги','Distant foes',(d,e)=>Math.abs(e.d-d.enemy.d)>=3],
  ['Босс и бойцы сзади','Boss and rear guard',(d,e)=>e.d<=d.enemy.d],
  ['Вся волна','Entire wave',()=>true],
]
const time = d => finaleFrames - d.active
const meteor = tr('Пробейте щит метеоритом.','Pierce the shield with a meteor.')
const frost = tr('Лёд у поворота сдержит рывок.','Use frost on a bend to stop the rush.')
const moves = [
  ['Прорыв','Breakout','рывок ×3, затем щит 70%.','triple speed, then 70% armour.',frost,
    { pace:d=>time(d)<75 ? 3 : 1, armour:d=>time(d)<75 ? 1 : .3 }],
  ['Закалка','Tempering','щит 90%, затем рывок ×2.','90% armour, then double speed.',meteor,
    { armour:d=>time(d)<75 ? .1 : 1, pace:d=>time(d)<75 ? 1 : 2 }],
  ['Натиск','Onslaught','каждые 0,5 с меняют щит на рывок.','switch between shield and rush every 0.5s.',frost,
    { pace:d=>time(d)%60<30 ? 1 : 2.8, armour:d=>time(d)%60<30 ? .15 : 1 }],
  ['Регенерация','Regrowth','лечение 4% трижды и разгон до ×2.','heal 4% three times and accelerate to ×2.',frost,
    { pace:d=>1+time(d)/149, mend:()=>.04 }],
  ['Погоня','Pursuit','ускорение ×2,5 без яда, с ядом щит 50%.','×2.5 speed, or 50% armour if poisoned.',
    tr('Сбейте разгон ядом, добейте метеоритом.','Use poison to stop the rush, then a meteor.'),
    { pace:(d,e)=>e.poison>0 ? 1 : 2.5, armour:(d,e)=>e.poison>0 ? .5 : 1 }],
  ['Перегрев','Overheat','щит 85% тает, скорость растёт до ×3.','85% shield fades as speed rises to ×3.',frost,
    { armour:d=>.15+.85*time(d)/149, pace:d=>1+2*time(d)/149 }],
  ['Импульс','Impulse','три рывка под полным щитом.','three invulnerable dashes.',meteor,
    { pace:d=>time(d)%50<20 ? 3 : 1, armour:d=>time(d)%50<20 ? 0 : 1 }],
  ['Резерв','Reserves','щит 75% до потери ½ сил, затем скорость ×2.','75% armour above half health, then double speed.',meteor,
    { armour:(d,e)=>e.hp>e.max/2 ? .25 : 1, pace:(d,e)=>e.hp<=e.max/2 ? 2 : 1 }],
]
export const clanRanks = clans.map(([key,hit,hitEn,description,en,rate,sight,metal,light,ruNames,enNames],c)=>{
  const tier = c+8
  const names = tr(ruNames,enNames).split(' ')
  const [who,whoEn,member] = groups[c]
  const rules = moves.map(([, , , , , skill])=>{
    const rule = {scout:[1,2,5].includes(c)}
    for (const prop of ['armour','pace','mend']) if (skill[prop])
      rule[prop] = (d,e) => member(d,e) ? skill[prop](d,e) : Number(prop!=='mend')
    return rule
  })
  return legends.map(({map},i)=>{
    const region = Math.floor(i/8)
    const [ruSite,enSite,scale] = sites[region]
    const finale = (i+region*3+c+5)%8
    const opening = (region+3*finale+c)%10
    const [strike,strikeEn,area,areaEn,targets] = patterns[opening]
    const [move,moveEn,text,textEn,tip] = moves[finale]
    const first = tr(hit,hitEn)+' · '+tr(strike,strikeEn)
    const last = tr(move,moveEn)
    const name = tr(names[i%8]+' '+ruSite,enSite+' '+names[i%8])
    const start = tr(area,areaEn)+' — '+tr(description,en)
    const end = tr(who,whoEn)+' — '+tr(text,textEn)
    const duration = disruption + finaleFrames
    const rule = rules[finale]
    const power = {targets,rule}
    if (rate) power.rate = d=>d.active>finaleFrames ? rate((duration-d.active)/(disruption-1)) : 1
    if (sight) power.sight = d=>d.active>finaleFrames ? sight((duration-d.active)/(disruption-1)) : 1
    if (key==='stag') power.rate = (d,i,age,t)=>d.active<=finaleFrames ? 1 : Math.hypot(t.x-d.enemy.x,t.z-d.enemy.z)<5 ? 0 : .4
    if (key==='mantis') power.rate = (d,i,age)=>d.active>finaleFrames && (Math.floor(age/14)+i)%2===0 ? 0 : 1
    addFinale(power,rule)
    const color='#'+(light-i*0x0102).toString(16).padStart(6,'0')
    return {tier,id:key+map,map,index:tier*80+i,metal,scale,color,name,first,last,opening,finale,start,end,
      skill:first+' → '+last,effect:start+tr(' Через 0,7 с ',' After 0.7s ')+end,tip,duration,power}
  })
})
