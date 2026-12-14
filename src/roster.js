// Required number of different completed maps for building, level II and level III.
export const unlocks = {
  archer:[0,0,0], cannon:[0,0,0], frost:[0,1,2], storm:[0,3,4],
  venom:[1,4,8], solar:[3,6,10], quake:[5,7,10], rune:[6,8,10],
  prism:[9,12,15], chrono:[14,17,20], moon:[18,21,24], salute:[22,26,29],
  grove:[2,5,9], gale:[11,15,19], bell:[25,28,32], tide:[33,37,41],
  wisp:[42,46,50], lotus:[51,56,61], phoenix:[62,68,74], void:[75,83,90],
}
export const rankFor = (type, clears, pass = false) =>
  pass ? 3 : unlocks[type].filter(required => required <= clears).length
// A build requires rank I. Higher ranks, purchases and gold never move a card.
export const towerOrder = Object.keys(unlocks).sort((a,b) => unlocks[a][0] - unlocks[b][0])
export function rewardsAt(clears) {
  return Object.entries(unlocks).flatMap(([type, steps]) => {
    const i = steps.indexOf(clears)
    return i < 0 ? [] : [{type,rank:i+1}]
  })
}
export const newStats = {
  grove: { name:'Терн', cost:100, range:3.25, damage:21, delay:1.08, color:'#87ed67',
    desc:'Семя опутывает цель корнями и замедляет её на 70% на 1 с' },
  gale: { name:'Вихрь', cost:125, range:3.78, damage:33, delay:1.28, color:'#76faff',
    desc:'Серпы ветра задевают врагов на 3 единицы пути позади цели с силой 65%' },
  bell: { name:'Звон', cost:130, range:3.66, damage:41, delay:1.42, color:'#ffd05c',
    desc:'Звуковая волна бьёт цель и врагов в кольце на расстоянии от 0,8 до 2,3 от неё' },
  tide: { name:'Прилив', cost:145, range:4.1, damage:38, delay:1.2, color:'#62bbff',
    desc:'Волна наносит двойной урон на последней трети пути к замку' },
  wisp: { name:'Огонёк', cost:140, range:3.8, damage:26, delay:0.88, color:'#83ffce',
    desc:'Дух летит к самому быстрому врагу. Попадание ускоряет возврат метеорита на 0,35 с' },
  lotus: { name:'Лотос', cost:160, range:3.6, damage:36, delay:1.02, color:'#ff8ad4',
    desc:'Лепестки наносят ещё 40% урона за каждый эффект на цели — яд, холод или метку' },
  phoenix: { name:'Феникс', cost:185, range:4.22, damage:66, delay:1.57, color:'#ff8250',
    desc:'Ищет раненых. Если цель погибла, вспышка наносит 120% урона в радиусе 1,9' },
  void: { name:'Бездна', cost:205, range:4.45, damage:65, delay:1.84, color:'#cf91ff',
    desc:'Ищет самого живучего. Сфера отнимает дополнительно 5% текущего здоровья, не больше базового урона' },
}
export const newMods = {
  grove:[['Чаща','Корни замедляют и соседей в радиусе 1,65'],['Колючки','Тройной урон уже замедленной цели']],
  gale:[['Шквал','След ветра тянется на 5,5 вдоль дороги'],['Смерч','Отбрасывает главную цель на 1,2. Для вожака — 0,3. Откат раз в 3 с']],
  bell:[['Хор','Волна заполняет всё кольцо, включая центр'],['Набат','За каждого врага в кольце цель получает ещё 35% урона, до +140%']],
  tide:[['Пена','Прилив начинается уже на середине пути'],['Цунами','В конце пути бьёт и соседей в радиусе 1,65']],
  wisp:[['Комета','Попадание возвращает 0,8 с перезарядки'],['Погоня','Двойной урон лисам и колдунам']],
  lotus:[['Цветение','Лепестки задевают до трёх соседних целей с силой 60%'],['Нектар','Бонус за каждый эффект растёт с 40% до 80%']],
  phoenix:[['Пепел','Вспышка охватывает радиус 2,8'],['Возрождение','При выжившей цели соседи получают 60% урона']],
  void:[['Горизонт','Предел дополнительного урона повышен до 200%'],['Затмение','Передаёт половину силы удара двум ближайшим врагам']],
}
export const flights = {grove:.34,gale:.26,bell:.31,tide:.4,wisp:.29,lotus:.43,phoenix:.49,void:.52}
export const isNew = type => Object.hasOwn(newStats,type)

export function resolveMagic(game,shot) {
  const {type,target:t,damage:d,mod}=shot
  const near = (e,r) => (e.x-t.x)**2+(e.z-t.z)**2 <= r*r
  const live = game.enemies.filter(e=>e!==t && e.hp>0)
  const hit = (e,power) => {
    if (e!==t) shot.chain.push(e)
    game.hurt(e,power)
  }
  const nearest = (n,r) => live.filter(e=>near(e,r))
    .sort((a,b)=>Math.hypot(a.x-t.x,a.z-t.z)-Math.hypot(b.x-t.x,b.z-t.z)).slice(0,n)
  switch(type) {
    case 'grove':
      hit(t,d*(mod===2 && t.slow>0 ? 3:1))
      game.slow(t,1,true)
      if(mod===1) for(const e of live) if(near(e,1.65)) {
        game.slow(e,1,true)
        shot.chain.push(e)
      }
      break
    case 'gale':
      for(const e of live) if(e.d<=t.d && t.d-e.d<=(mod===1 ? 5.5:3)) hit(e,d*.65)
      hit(t,d)
      if(mod===2 && t.hp>0 && t.rewind<=0) {
        t.rewind=3
        t.d=Math.max(0,t.d-(t.type==='boss'?.3:1.2))
        ;[t.x,t.z]=game.road.at(t.d)
      }
      break
    case 'bell':
      for(const e of live) if(near(e,2.3) && (mod===1 || !near(e,.8))) hit(e,d)
      hit(t,d*(1+(mod===2 ? .35*Math.min(4,shot.chain.length-1):0)))
      break
    case 'tide': {
      const high=t.d >= (game.road.len-.55)*(mod===1?.5:2/3)
      hit(t,d*(high?2:1))
      if(high && mod===2) for(const e of live) if(near(e,1.65)) hit(e,d)
      break
    }
    case 'wisp':
      if(t.hp>0) game.cooldown=Math.max(0,game.cooldown-(mod===1?.8:.35))
      hit(t,d*(mod===2 && ['runner','mage'].includes(t.type)?2:1))
      break
    case 'lotus': {
      const bonus=e=>1+(Number(e.poison>0)+Number(e.slow>0)+Number(e.mark>0))*(mod===2?.8:.4)
      hit(t,d*bonus(t))
      if(mod===1) for(const e of nearest(3,2)) hit(e,d*.6*bonus(e))
      break
    }
    case 'phoenix':
      hit(t,d)
      if(t.hp<=0 || mod===2) for(const e of live) if(near(e,mod===1?2.8:1.9)) hit(e,d*(t.hp<=0?1.2:.6))
      break
    case 'void': {
      const power=d+Math.min(d*(mod===1?2:1),Math.max(0,t.hp)*.05)
      hit(t,power)
      if(mod===2) for(const e of nearest(2,2.6)) hit(e,power*.5)
      break
    }
  }
}
