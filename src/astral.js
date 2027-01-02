import { tr } from './locale.js'
import { patterns } from './ancients.js'
import { legends } from './legends.js'

// The two windows do not overlap. Both are derived from the warning
// countdown so restoring a battle does not reset a player's choice.
export const stasisStart=168, stasisFrames=36
export const stasisReady=(r,d)=>r.astral && d.warning<=stasisStart && d.warning>stasisStart-stasisFrames
const finish=48
export const skies=[
  ['comets','Кометы','Comets','комет','Comets','Хвост','Tail','#155478','#f5ffff',0x82e0ff,
    'Дальность падает. Ближе к концу гаснет заряд.', 'Range falls. Reload fades near the end.'],
  ['nebula','Туманность','Nebula','тумана','Mist','Дымка','Veil','#89395f','#ffe4fa',0xff92cc,
    'Башни плохо видят вдаль, затем медленнее стреляют.', 'Short sight gives way to slower reload.'],
  ['quasar','Квазары','Quasars','квазаров','Quasars','Вспышка','Flash','#803f1d','#fff3b1',0xffbd69,
    'Сначала почти гаснет заряд, затем дальность.', 'Reload collapses, then range.'],
  ['orbit','Орбиты','Orbits','орбит','Orbits','Виток','Loop','#216656','#dcfff7',0x67ffc2,
    'Башни через одну теряют заряд или дальность.', 'Alternating targets lose reload or range.'],
  ['pulsar','Пульсары','Pulsars','пульсаров','Pulsars','Импульс','Pulse','#52419c','#ece1ff',0xce92fe,
    'Три вспышки мешают зарядке и прицеливанию.', 'Three flashes disrupt reload and range.'],
  ['aurora','Сияние','Aurora','сияния','Aurora','Перелив','Ripple','#326638','#f9ffbf',0xcaff72,
    'Пока заряд слабеет, дальность восстанавливается.', 'Reload fades while range recovers.'],
  ['meteor','Болиды','Meteors','болидов','Meteors','Обстрел','Barrage','#802f34','#ffdfab',0xff8476,
    'Каждые 0,1 с удар переходит на соседнюю цель.', 'Every 0.1s the impact switches between targets.'],
  ['abyss','Бездна','Abyss','бездны','Abyss','Воронка','Vortex','#313366','#bbeffe',0xada7fe,
    'Подавляет обе характеристики сильнее в середине удара.', 'Both penalties peak halfway through.'],
].map(([key,ru,en,title,titleEn,skill,skillEn,metal,scale,light,text,textEn],i)=>({
  key,label:tr(ru,en),title:tr(title,'of '+titleEn),skill:tr(skill,skillEn),metal,scale,light,text:tr(text,textEn),counter:108-i*6,
}))

// Each creature changes which targets are vulnerable or when a strike peaks.
const forms=[
  ['cobra','Кобра','Cobra','Кобры','Cobras','Укус','Bite','Ближним достаётся сильнее.','Stronger up close.',(n,i,t,e)=>1/(1+.08*Math.hypot(t.x-e.x,t.z-e.z))],
  ['jelly','Медуза','Jelly','Медузы','Jellies','Шлейф','Trail','Чем дальше, тем опаснее.','Stronger at range.',(n,i,t,e)=>Math.min(1,.38+.065*Math.hypot(t.x-e.x,t.z-e.z))],
  ['wyvern','Виверна','Wyvern','Виверны','Wyverns','Коготь','Talon','Бьёт дважды.','Strikes twice.',n=>n%18<12?1:.25],
  ['jackal','Шакал','Jackal','Шакалы','Jackals','Охота','Hunt','Выбирает скорострельные башни для усиленного удара.','Hits rapid fire harder.',(n,i,t)=>Math.min(1,.32+.33/t.delay)],
  ['beetle','Скарабей','Scarab','Скарабеи','Scarabs','Таран','Ram','Сильнее против улучшений.','Stronger against upgrades.',(n,i,t)=>.4+.2*t.lvl],
  ['griffin','Грифон','Griffin','Грифоны','Griffins','Пике','Dive','Набирает силу к концу.','Grows stronger.',n=>.35+.65*n/35],
  ['nautilus','Наутилус','Nautilus','Наутилусы','Nautiluses','Спираль','Spiral','Мощность меняется по цепочке.','Power ripples along the chain.',(n,i)=>.7+.3*Math.cos(.18*n+i)],
  ['manticore','Мантикора','Manticore','Мантикоры','Manticores','Шипы','Spines','Первым целям достаётся сильнее.','First targets take the brunt.',(n,i)=>Math.max(.4,1-i*.11)],
]
export const astralOrders=skies.flatMap((s,sky)=>forms.map(([key,ru,en,plural,pluralEn],form)=>({
  sky,form,key:s.key+key,label:tr(ru,en)+' · '+s.label,plural:tr(plural,pluralEn),
})))
// Rules are shared by combat and the effects layer. Only living enemies
// benefit from a pulse. A meteor aimed at the central seal ends both phases.
const endings=[
  ['Полюса','Poles','Босс защищён впереди свиты, иначе ускоряется.','Lord shields in front of escorts, otherwise rushes.',
    'Сначала уберите отставших.','Clear trailing escorts first.',
    {armour:(d,e,g)=>e===d.enemy&&g.enemies.some(a=>a.hp>0&&a.d<e.d)?.12:1,
      pace:(d,e,g)=>e===d.enemy&&!g.enemies.some(a=>a.hp>0&&a.d<e.d)?3.2:1}],
  ['Разбег','Takeoff','Незамедленные враги разгоняются до ×4.','Unslowed enemies accelerate up to ×4.',
    'Поставьте ледяную башню у поворота.','Use frost at a bend.',
    {pace:(d,e)=>e.slow>0?1:4-d.active/18}],
  ['Перекат','Roll','Щит прикрывает то раненых, то здоровых.','Shield switches between wounded and healthy.',
    'Атакуйте без щита.','Hit exposed targets.',
    {armour:(d,e)=>(e.hp<e.max*.7)===(d.active>24)?.08:1}],
  ['Линька','Moult','Без метки враги дважды лечатся на 6%.','Unmarked enemies heal twice by 6%.',
    'Метка рун блокирует лечение.','Rune marks block healing.',
    {mend:(d,e)=>e.mark>0?0:.06}],
  ['Отскок','Bounce','Защита 92% в начале и конце. В середине рывок.','92% armour at both ends. Rush in the middle.',
    'Приберегите залп до рывка.','Time a volley for the rush.',
    {armour:d=>d.active>32||d.active<=16?.08:1,pace:d=>d.active<=32&&d.active>16?3.5:1}],
  ['Ядро','Core','Без яда у босса щит, свита ускорена.','Unpoisoned lord has armour and speeds escorts.',
    'Отравите босса.','Poison the lord.',
    {armour:(d,e)=>e===d.enemy&&e.poison<=0?.06:1,pace:(d,e)=>e!==d.enemy&&d.enemy.poison<=0?2.5:1}],
  ['Шлейф','Wake','За спиной босса свита ускоряется, впереди получает щит.','Escorts rush behind the lord and shield ahead.',
    'Бейте метеоритом по авангарду.','Meteor the vanguard.',
    {armour:(d,e)=>e.d>d.enemy.d?.1:1,pace:(d,e)=>e.d<d.enemy.d?3:1}],
  ['Погоня','Chase','Босс ускоряется при потере здоровья. У свиты щит без метки.','Lord gains speed as health drops. Unmarked escorts shield.',
    'Наложите метки и замедлите босса.','Mark the wave and slow the lord.',
    {armour:(d,e)=>e!==d.enemy&&e.mark<=0?.15:1,pace:(d,e)=>e===d.enemy?4-3*e.hp/e.max:1}],
]
function penalty(sky,range,n,i){
  const f=n/35
  switch(sky){
    case 0:return range?1-.32*f:.5+.5*f
    case 1:return range?1-f*.63:.37+f*.42
    case 2:return range===(n>=18)?1:.28
    case 3:return range===(i%2===0)?1:.25
    case 4:return n%12<8?1:.23
    case 5:return range?1-.8*f:.2+.8*f
    case 6:return (i+Math.floor(n/6))%2===0?1:.38
    default:return 1-.7*Math.abs(2*f-1)
  }
}
const names=['Айра','Борей','Кастор','Дельта','Элара','Фен','Гелия','Ригель','Тея','Юна']
const latin=['Aira','Boreas','Castor','Delta','Elara','Fen','Helia','Rigel','Thea','Yuna']
export const astralRanks=astralOrders.map(({sky,form,key,label},group)=>{
  const tier=64+group
  const {metal,scale,light,title,counter,text,skill}=skies[sky]
  const [,ru,en,,,hit,hitEn,how,howEn,strength]=forms[form]
  const apply=range=>(d,i,n,t)=>{
    if(d.active<=finish)return 1
    return Math.max(.04,1-strength(n,i,t,d.enemy)*penalty(sky,range,n,i))
  }
  const rate=apply(false),sight=apply(true)
  return legends.map(({map},i)=>{
    const opening=(Math.floor(i/8)+3*group)%10, finale=(i+opening*3+group)%8
    const [mark,enMark,zone,enZone,targets]=patterns[opening]
    const [move,moveEn,endRu,endEn,tipRu,tipEn,rule]=endings[finale]
    const power={rate,sight,targets,rule,breakable:true}
    if(rule.armour)power.damage=(d,e,n,g)=>d.active>finish?n:n*rule.armour(d,e,g)
    if(rule.pace)power.speed=(d,e,g)=>d.active>finish?1:rule.pace(d,e,g)
    if(rule.mend)power.tick=(g,d)=>{
      if(d.active===36||d.active===12)for(const e of g.enemies)
        if(e.hp>0)e.hp=Math.min(e.max,e.hp+e.max*rule.mend(d,e))
    }
    const name=tr(names[opening],latin[opening])+' '+(finale+1)+' · '+tr(ru,en)+' '+title
    const first=tr(hit,hitEn)+' · '+tr(mark,enMark)
    const last=tr(move,moveEn)
    const start=tr(zone,enZone)+'. '+text+' '+tr(how,howEn)
    const end=tr(endRu,endEn)
    const color='#'+(light-form*0x010000-i*256).toString(16).padStart(6,'0')
    return {tier,id:key+map,index:tier*80+i,map,sky,form,astral:true,opening,finale,counter,finish,duration:finish+36,
      name,first,last,start,end,color,scale,metal,power,skill:skill+' · '+first+' → '+last,effect:label+'. '+start+' '+end,
      tip:tr(tipRu,tipEn)+tr(' Голубая зона замедляет волну, золотая бьёт босса.',' Blue slows the wave, gold strikes the lord.')}
  })
})
