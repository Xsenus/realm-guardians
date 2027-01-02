import { patterns, addFinale } from './ancients.js'
import { legends, finaleFrames } from './legends.js'
import { tr } from './locale.js'

// A solar seal protects its bearer. A lunar seal covers the whole wave.
// All timing is recoverable from the regular duel timer, including pulses.
const silence = 30
const lands = [
  ['лугов','Meadows'],['дюн','Dunes'],['льдов','Ice'],['лесов','Woods'],['гор','Peaks'],
  ['морей','Seas'],['теней','Shadows'],['вулканов','Volcanoes'],['бурь','Storms'],['звёзд','Stars'],
]
const halls = [
  ['страж','Guard'],['охотник','Hunter'],['вестник','Herald'],['рыцарь','Knight'],
  ['певец','Singer'],['принц','Prince'],['хозяин','Master'],['король','King'],
]
// [reload, range] are evaluated separately. Patterns mark targets once,
// then the effect can respond to a tower's position, level or fire rate.
const near = (t,e) => (t.x-e.x)**2 + (t.z-e.z)**2 <= 16
const families = [
  ['lion','Лев','Lion','Львы','Lions',0xfdbf49,'#713117','Рык','Roar',
    'вблизи заряд замирает, вдали дальность −60%.','nearby reload stops, distant range −60%.',
    (n,i,t,e)=>near(t,e)?0:1,(n,i,t,e)=>near(t,e)?1:.4],
  ['bear','Медведь','Bear','Медведи','Bears',0xff9461,'#552b28','Топот','Stomp',
    'заряд замирает двумя толчками.','two shocks pause reload.',
    n=>n%15<10 ? 0 : 1],
  ['boar','Кабан','Boar','Кабаны','Boars',0xf3eb80,'#733927','Таран','Ram',
    'заряд замирает на первых ⅔ удара, затем дальность −80%.','reload stops, then range −80%.',
    n=>n<20 ? 0 : 1,n=>n<20 ? 1 : .2],
  ['croc','Крокодил','Crocodile','Крокодилы','Crocodiles',0xbadf42,'#1f5834','Хватка','Bite',
    'дальность падает с 80% до 10%.','range drops from 80% to 10%.',
    null,n=>.8-.7*n/29],
  ['bat','Крылан','Bat','Крыланы','Bats',0xe8a3ff,'#4d2a72','Сонар','Sonar',
    'две группы по очереди теряют дальность.','alternating targets lose sight.',
    null,(n,i)=>(n<20)===(i%2===0) ? .05 : 1],
  ['bee','Шмель','Bumblebee','Шмели','Bees',0xfdea53,'#5d3120','Пыльца','Pollen',
    'чем выше уровень, тем медленнее заряд.','higher ranks reload more slowly.',
    (n,i,t)=>(3-t.lvl)/4],
  ['octo','Спрут','Octopus','Спруты','Octopuses',0xff8a91,'#753151','Чернила','Ink',
    'дальность медленно возвращается с нуля.','range recovers slowly from zero.',
    null,n=>(n/29)**2],
  ['shark','Акула','Shark','Акулы','Sharks',0x66e8fa,'#173966','Прилив','Tide',
    'волна проходит по башням, снижая заряд и дальность.','a wave cuts reload and range in turn.',
    (n,i)=>.5-.5*Math.cos((n-i*5)*Math.PI/15),(n,i)=>.5+.45*Math.cos((n-i*5)*Math.PI/15)],
  ['tiger','Тигр','Tiger','Тигры','Tigers',0xff8945,'#482338','Охота','Hunt',
    'заряд −80%, при приближении босса падает до нуля.','reload −80%, then zero near the boss.',
    (n,i,t,e)=>near(t,e)?0:.2,()=>.7],
  ['panda','Панда','Panda','Панды','Pandas',0x91ed84,'#283146','Бамбук','Bamboo',
    'дальность −70%, заряд замирает в середине удара.','range −70%, reload stops midway.',
    n=>n>=10&&n<20 ? 0 : 1,()=>.3],
  ['rhino','Носорог','Rhino','Носороги','Rhinos',0x9dbaff,'#444365','Броня','Plating',
    'заряд замирает, дальность падает вдвое.','reload stops and range halves.',
    ()=>0,()=>.5],
  ['newt','Саламандра','Salamander','Саламандры','Salamanders',0xff7270,'#651d36','Жар','Scorch',
    'заряд и дальность сгорают вместе.','range and reload burn down together.',
    n=>.8*(1-n/29),n=>.9-.8*n/29],
  ['gargoyle','Горгулья','Gargoyle','Горгульи','Gargoyles',0xcdbbff,'#403968','Камень','Stone',
    'башни III замирают, остальные теряют 80% дальности.','rank III freezes, other ranks lose 80% range.',
    (n,i,t)=>t.lvl===3 ? 0 : 1,(n,i,t)=>t.lvl===3 ? 1 : .2],
  ['wasp','Оса','Wasp','Осы','Wasps',0xf1ff47,'#573126','Укус','Venom',
    'быстрые башни замирают, медленные теряют ⅔ заряда.','fast towers freeze, slow ones reload at ⅓.',
    (n,i,t)=>t.delay<.8 ? 0 : 1/3],
  ['squid','Кальмар','Squid','Кальмары','Squids',0x798ffe,'#2c2858','Завеса','Veil',
    'дальность −90%, заряд замирает через одну башню.','range −90%, every other tower stops.',
    (n,i)=>i%2,()=>.1],
  ['orca','Косатка','Orca','Косатки','Orcas',0x70fded,'#1b2a46','Бурун','Surge',
    'три волны гасят заряд и дальность.','three waves suppress range and reload.',
    n=>n%10<7 ? 0 : .45,n=>n%10<7 ? .2 : .8],
]
export const orders = families.map(([key,ru,en,ruAll,enAll])=>({key,label:tr(ru,en),plural:tr(ruAll,enAll)}))
const age = d => finaleFrames - d.active
const moves = [
  ['Заслон','Cover','щит 85% без замедления.','85% shield while not slowed.',
    'Лёд снимает защиту.','Frost cancels the shield.',{armour:(d,e)=>e.slow>0 ? 1 : .15}],
  ['След','Trail','без метки скорость ×2,4.','×2.4 speed unless marked.',
    'Руна пресечёт рывок.','Use a rune to stop the rush.',{pace:(d,e)=>e.mark>0 ? 1 : 2.4}],
  ['Прибой','Breaker','щит 80% и разгон каждые 0,5 с.','80% shield and a rush every 0.5s.',
    'Стреляйте между волнами.','Fire between pulses.',
    {armour:d=>age(d)%30<15 ? .2 : 1,pace:d=>age(d)%30<15 ? 2 : 1}],
  ['Нектар','Nectar','три лечения по 6%, пока нет яда.','three 6% heals unless poisoned.',
    'Яд остановит лечение.','Poison stops healing.',{mend:(d,e)=>e.poison>0 ? 0 : .06}],
  ['Осколки','Splinters','щит 95% слабеет каждые 0,5 с.','95% shield weakens every 0.5s.',
    'Отложите сильный залп.','Delay your heavy volley.',{armour:d=>.05+.2*Math.floor(age(d)/30)}],
  ['Прыжок','Leap','скорость ×4 в начале и конце.','×4 speed at the start and end.',
    'Замедлите отряд до прыжка.','Slow them before the leap.',{pace:d=>age(d)<30||d.active<=30 ? 4 : 1}],
  ['Зеркало','Reflection','щит 90% выше ⅔ здоровья, затем разгон ×2.','90% shield above ⅔ health, then ×2 speed.',
    'Встречайте рывок льдом.','Catch the rush with frost.',
    {armour:(d,e)=>e.hp>e.max*2/3 ? .1 : 1,pace:(d,e)=>e.hp<=e.max*2/3 ? 2 : 1}],
  ['Осада','Siege','растущий щит до 90% и рывок ×3 под конец.','shield grows to 90%, then a final ×3 dash.',
    'Нанесите урон сразу.','Hit early.',{armour:d=>1-.9*age(d)/149,pace:d=>d.active<=50 ? 3 : 1}],
]
export const eclipseRanks = families.map(([key,ru,en,,,light,metal,hit,enHit,text,enText,rate,sight],kind)=>{
  const tier = 16+kind
  const lunar = kind>=8
  const rules = moves.map(([, , , , , , skill])=>{
    const rule = {}
    for(const [prop,apply] of Object.entries(skill))
      rule[prop] = (d,e)=>lunar || e===d.enemy ? apply(d,e) : Number(prop!=='mend')
    return rule
  })
  const effect = fn => (d,i,n,t)=>d.active>finaleFrames ? fn(n,i,t,d.enemy) : 1
  const modify = {breakable:true}
  if(rate) modify.rate=effect(rate)
  if(sight) modify.sight=effect(sight)
  return legends.map(({map},i)=>{
    const region = Math.floor(i/8)
    const finale = (i+3*region+kind)%8
    const opening = (region+7*finale+kind)%10
    const [mark,enMark,zone,enZone,targets] = patterns[opening]
    const [move,enMove,endText,enEnd,tipRu,tipEn] = moves[finale]
    const [land,enLand] = lands[region]
    const [role,enRole] = halls[i%8]
    const name=tr(ru+' · '+role+' '+land,en+' · '+enRole+' of '+enLand)
    const first=tr(hit,enHit)+' · '+tr(mark,enMark)
    const last=tr(move,enMove)
    const start=tr(zone,enZone)+' — '+tr(text,enText)
    const end=(lunar ? tr('Вся волна','Wave') : tr('Босс','Boss'))+' — '+tr(endText,enEnd)
    const power={...modify,targets,rule:rules[finale]}
    addFinale(power,power.rule)
    const color='#'+(light-i*0x0100).toString(16).padStart(6,'0')
    const scale=lunar ? '#9ebfff' : '#ffe08a'
    return {tier,id:key+map,map,index:tier*80+i,metal,scale,color,name,first,last,opening,finale,start,end,power,
      skill:first+' → '+last,effect:start+tr(' Через 0,5 с ',' After 0.5s ')+end,
      tip:tr(tipRu,tipEn)+tr(' Метеорит по боссу разрушит печать.',' Hit the boss with a meteor to break the seal.'),
      duration:silence+finaleFrames}
  })
})
