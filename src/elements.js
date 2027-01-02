import { tr } from './locale.js'
import { legends } from './legends.js'
import { patterns } from './ancients.js'

// Each school uses different timing and strikes a different part of a tower.
// The remaining warning time is sufficient to replay a counter after loading.
export const schools = [
  ['ember','Огонь','Fire','Пламя','Flame','#77233b','#ffca54',0xff9051],
  ['surf','Вода','Water','Прилив','Tide','#194a78','#a0faff',0x69caff],
  ['briar','Лес','Forest','Терновник','Briar','#155045','#f0f579',0x8bef74],
  ['volt','Гроза','Storm','Разряд','Volt','#463182','#ffaaff',0xd8adff],
].map(([key,ru,en,crest,mark,metal,scale,light],i)=>({
  key,label:tr(ru,en),crest:tr(crest,mark),metal,scale,light,counter:126-i*18,
}))
const roles = [
  ['guard','Щит','Shield','Щиты','Shields','Блок','Brace','Постоянный эффект','Steady effect',()=>1],
  ['axe','Секира','Axe','Секиры','Axes','Рубка','Cleave','Два удара','Two hits',n=>n%18<13?1:.1],
  ['seer','Оракул','Oracle','Оракулы','Oracles','Морок','Haze','Сила растёт','Growing power',n=>(n+1)/36],
  ['bow','Стрелок','Archer','Стрелки','Archers','Град','Hail','Цели чередуются','Alternating targets',(n,i)=>(n<18)===(i%2===0)?1:.15],
  ['smith','Кузнец','Smith','Кузнецы','Smiths','Ковка','Forge','Сильнее на дорогих башнях','Stronger on costly towers',(n,i,t)=>Math.min(1,.4+t.spent/550)],
  ['saber','Клинок','Blade','Клинки','Blades','Выпад','Lunge','Сильнее вблизи','Stronger at close range',(n,i,t,e)=>Math.min(1,Math.max(.25,1.3-Math.hypot(t.x-e.x,t.z-e.z)/10))],
  ['lance','Копьё','Lance','Копья','Lances','Прокол','Pierce','Сильнее на дальнобойных башнях','Stronger on long-range towers',(n,i,t)=>Math.min(1,t.range/6)],
  ['bell','Звонарь','Ringer','Звонари','Ringers','Набат','Toll','Три волны','Three surges',n=>.55+.45*Math.cos(Math.PI*n/6)],
]
export const orders=schools.flatMap((s,school)=>roles.map(([id,ru,en,plural,pluralEn],role)=>({
  key:s.key+id,school,role,label:tr(ru,en)+' · '+s.label,plural:tr(plural,pluralEn),
})))
const disruptions=[
  tr('мешает перезарядке','disrupts reload'),
  tr('может сократить дальность на 90%','cuts range by up to 90%'),
  tr('ослабляет заряд и дальность','weakens reload and range'),
  tr('каждые 0,15 с чередует помехи заряду и дальности','alternates reload and range penalties every 0.15s'),
]
const finish=108
const moves=[
  ['Панцирь','Carapace','Пока босс не замедлен, щит поглощает 90% урона.','Boss shield 90% unless slowed.',
    'Замедлите босса льдом.','Slow the boss with frost.',{armour:(d,e)=>e===d.enemy&&e.slow<=0 ? .1 : 1}],
  ['Форсаж','Sprint','Отряд ускоряется втрое в начале и конце.','Wave sprints ×3 at the start and end.',
    'Замедлите отряд заранее.','Slow the wave in advance.',{pace:d=>d.active>81||d.active<=27?3:1}],
  ['Прикрытие','Screen','Свита получает щит 85% и ускоряется вдвое.','Escorts gain an 85% shield and double speed.',
    'Ударьте метеоритом по свите.','Hit escorts with a meteor.',{armour:(d,e)=>e===d.enemy?1:.15,pace:(d,e)=>e===d.enemy?1:2}],
  ['Источник','Spring','Враги без яда лечатся дважды на 8%.','Unpoisoned enemies heal twice by 8%.',
    'Яд блокирует лечение.','Poison prevents healing.',{mend:(d,e)=>e.poison>0?0:.08}],
  ['Отлив','Ebb','Щит босса слабеет, скорость растёт до ×3.','Boss shield fades, speed builds to ×3.',
    'Приберегите залп до ослабления щита.','Save a volley for the fading shield.',
    {armour:(d,e)=>e===d.enemy?1-.9*d.active/finish:1,pace:(d,e)=>e===d.enemy?3-2*d.active/finish:1}],
  ['Смена','Relay','Щит 90% переходит от босса к свите каждые 0,3 с.','90% shield alternates between lord and escorts every 0.3s.',
    'Стреляйте по открытой цели.','Fire at unshielded targets.',
    {armour:(d,e)=>(e===d.enemy)===(Math.floor((finish-d.active)/18)%2===0) ? .1 : 1}],
  ['Засада','Ambush','Враги без метки ускоряются в 2,5 раза.','Unmarked enemies rush at ×2.5 speed.',
    'Ставьте руны у дороги.','Place runes near the road.',{pace:(d,e)=>e.mark>0?1:2.5}],
  ['Бастион','Rampart','У раненых ниже 50% щит 95%, остальные ускоряются вдвое.','Under half health gain a 95% shield, others rush at ×2 speed.',
    'Добивайте раненых метеоритом.','Finish wounded enemies with a meteor.',
    {armour:(d,e)=>e.hp*2<e.max ? .05 : 1,pace:(d,e)=>e.hp*2>=e.max?2:1}],
]
const regions=['Рассвета','Песков','Инея','Рощи','Скал','Рифа','Тумана','Лавы','Неба','Затмения']
const lands=['Dawn','Sands','Rime','Groves','Cliffs','Reefs','Mist','Lava','Skies','Eclipse']
const names=['Аур','Бран','Вел','Грим','Даэн','Зен','Ивар','Кай']
const titles=['Aur','Bran','Vel','Grim','Daen','Zen','Ivar','Kai']
export const counterFrames=36
export const counterReady=(r,d)=>r.counter && d.warning<=r.counter && d.warning>r.counter-counterFrames
export const elementRanks=orders.map(({school,role,key},group)=>{
  const tier=32+group
  const {metal,scale,light,crest,counter}=schools[school]
  const [,ru,en,,,hit,hitEn,how,howEn,strength]=roles[role]
  const interfere=(range)=>(d,i,n,t)=>{
    if(d.active<=finish)return 1
    const weight=strength(n,i,t,d.enemy)
    if(school===0)return range?1:1-weight
    if(school===1)return range?1-.9*weight:1
    if(school===2)return 1-(range ? .6 : .65)*weight
    return range===(n%18>=9)?1-weight:1
  }
  const rate=interfere(false),sight=interfere(true)
  return legends.map(({map},i)=>{
    const region=Math.floor(i/8), slot=i%8
    const finale=(slot+region*3+group)%8
    const opening=(region+finale*3+group)%10
    const [mark,enMark,zone,enZone,targets]=patterns[opening]
    const [move,moveEn,text,textEn,tipRu,tipEn,rule]=moves[finale]
    const power={rate,sight,targets,rule,breakable:true}
    if(rule.armour)power.damage=(d,e,n)=>d.active>finish?n:n*rule.armour(d,e)
    if(rule.pace)power.speed=(d,e)=>d.active>finish?1:rule.pace(d,e)
    if(rule.mend)power.tick=(g,d)=>{
      if(d.active===81||d.active===27)for(const e of g.enemies)
        if(e.hp>0)e.hp=Math.min(e.max,e.hp+e.max*rule.mend(d,e))
    }
    const name=tr(names[slot]+' · '+ru+' '+regions[region],titles[slot]+' · '+en+' of '+lands[region])+' · '+crest
    const first=tr(hit,hitEn)+' · '+tr(mark,enMark)
    const last=tr(move,moveEn)
    const start=tr(zone,enZone)+'. '+crest+' '+disruptions[school]+'. '+tr(how,howEn)+'.'
    const end=tr(text,textEn)
    const color='#'+(light-role*0x020001-i*256).toString(16).padStart(6,'0')
    return {tier,id:key+map,map,index:tier*80+i,metal,scale,color,name,first,last,opening,finale,start,end,power,
      skill:crest+' · '+first+' → '+last,effect:start+' '+end,
      tip:tr(tipRu,tipEn)+tr(' Оберег в золотой зоне наносит ответный удар.',' Ward in the gold zone to counterattack.'),
      duration:144,finish,counter,school,role}
  })
})
