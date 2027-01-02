import { tr } from './locale.js'

// Four encounters per chapter. The art, score and save slot are keyed by
// the position in this list. Per-cast mutable state lives only in game.duel.
const gap = (a, b) => Math.hypot(a.x - b.x, a.z - b.z)
export const magneticPair = (a, b) => a !== b && gap(a, b) <= 3.6
const escort = (d, e) => e !== d.enemy && e.hp > 0 && gap(d.enemy, e) <= 5
const hp = e => e.hp / e.max
const heal = (e, fraction) => { e.hp = Math.min(e.max, e.hp + fraction * e.max) }
const move = (g, e, distance) => {
  // A push cannot send a unit straight through the gate.
  e.d = Math.max(e.d, Math.min(g.road.len - 1.5, distance))
  ;[e.x, e.z] = g.road.at(e.d)
}
const all = towers => towers
const nearest = towers => towers.slice(0, 1)
const costliest = towers => [...towers].sort((a,b) => b.spent - a.spent)[0]
const third = t => t.lvl === 3
const order = (id, color, metal, duration, name, skill, effect, tip, power) =>
  [id, color, metal, duration, name, skill, effect, tip, power]

export const orders = [
  order('drum', '#ffc87d', '#a13f25', 240, tr('Бубенец','Drummer'), tr('Марш','March'),
    tr('Отставшие враги бегут в полтора раза быстрее, пока не догонят его.', 'Stragglers run 50% faster until they catch up.'),
    tr('Поставьте пушку на пути плотного отряда.', 'Use a cannon where the ranks bunch up.'),
    { speed: (d,e) => e.d < d.enemy.d ? 1.5 : 1 }),
  order('resin', '#c4f16d', '#55761c', 240, tr('Смолист','Pitcher'), tr('Липкий дождь','Sticky rain'),
    tr('Снаряды летят втрое медленнее. Метеорит не вязнет.', 'Projectiles fly at a third of their speed. Meteor is unaffected.'),
    tr('Добавьте Грозу. Молния попадает мгновенно.', 'Add Storm for instant lightning strikes.'),
    { flight: 1 / 3 }),
  order('duet', '#ffad99', '#9d304a', 240, tr('Двуликий','Janus'), tr('Смена стражи','Changing guard'),
    tr('Две ближайшие башни стреляют по очереди, сменяясь каждую секунду.', 'The two nearest towers take one-second turns firing.'),
    tr('Подстрахуйте пару третьей башней.', 'Cover the pair with a third tower.'),
    { targets: ts => ts.slice(0, 2), rate: (d,i,age) => Number(i !== Math.floor(age / 60) % 2) }),
  order('vault', '#88facc', '#1d6668', 100, tr('Прыгун','Leapfrog'), tr('Чехарда','Leapfrog vault'),
    tr('Перебрасывает заднего бойца на две клетки впереди себя.', 'Launches the last straggler two spaces ahead of him.'),
    tr('Оставьте лёд за поворотом для прорыва.', 'Put Frost past the bend to catch the jumper.'),
    { strike(g,d) {
      let last = d.enemy
      for (const e of g.enemies) if (e.d < last.d) last = e
      if (last !== d.enemy) move(g, last, d.enemy.d + 2)
    } }),

  order('sirocco', '#ff995c', '#9a4531', 300, tr('Самум','Sirocco'), tr('Песчаный вихрь','Sand spiral'),
    tr('Вращающийся луч на миг гасит башни на своём пути.', 'A rotating ray jams towers as it passes.'),
    tr('Разместите башни по разные стороны дороги.', 'Build on opposite sides of the road.'),
    { targets: all, rate: (d,i,age,t) => Number(Math.cos(Math.atan2(t.z - d.z, t.x - d.x) - age * Math.PI / 90) < .78) }),
  order('caravan', '#ffdd6b', '#a75d21', 210, tr('Караванщик','Caravanner'), tr('Конвой','Convoy'),
    tr('Сильнейший спутник притягивает огонь башен.', 'The escort with the most health draws tower fire.'),
    tr('Ударьте по свите метеоритом, чтобы освободить башни.', 'Blast the escorts with meteor to free up tower fire.'),
    { priority: (d,e) => e === d.enemy ? -1 : e.hp }),
  order('drought', '#ff7062', '#8e3b2b', 300, tr('Суховей','Dustwind'), tr('Засуха','Drought'),
    tr('Вдвое снижает урон по всей волне до падения метеорита или на 5 с.', 'Halves damage to the wave for 5s or until a meteor lands.'),
    tr('Приберегите метеорит. Одного попадания в поле достаточно.', 'Save a meteor. Landing anywhere breaks the spell.'),
    { damage: (d,e,n) => n / 2, meteor: d => { d.active = 0 } }),
  order('scarab', '#63f9cb', '#126579', 300, tr('Скарабей','Scarab'), tr('Линька','Moult'),
    tr('Лечится на 4% в секунду после секунды без урона.', 'After a second without damage, heals 4% per second.'),
    tr('Используйте яд, чтобы прерывать лечение.', 'Poison prevents a break in damage.'),
    { damage(d,e,n) { if (d.enemy === e) d.charge = 60; return n },
      tick(g,d) { if (d.charge) d.charge--; else heal(d.enemy, .04 / 60) } }),

  order('glacier', '#8bf3ff', '#2b6195', 300, tr('Ледник','Glacier'), tr('Ледяная броня','Glacial plate'),
    tr('Под замедлением получает четверть обычного урона.', 'Takes only a quarter of normal damage when slowed.'),
    tr('Метеорит пробивает броню даже во время заморозки.', 'Meteor pierces the armour even during a freeze.'),
    { damage: (d,e,n) => e === d.enemy && e.slow > 0 ? n / 4 : n }),
  order('aurora', '#ac9cff', '#3947ad', 240, tr('Зарница','Aurora'), tr('Полярная ночь','Polar night'),
    tr('Башни выбирают врага с наибольшей долей здоровья.', 'Towers target enemies with the highest health percentage.'),
    tr('Добивайте раненых уроном по площади.', 'Use splash damage to finish wounded units.'),
    { priority: (d,e) => hp(e) }),
  order('ridge', '#b8eeff', '#536baa', 210, tr('Наст','Snowcap'), tr('Снежный вал','Snowbank'),
    tr('Накрывает снегом целую полосу башен через ближайшую площадку.', 'Buries a strip of towers through the closest pad.'),
    tr('Стройте в несколько рядов, следите за полосой снега.', 'Stagger your towers across several rows.'),
    { targets: ts => ts.filter(t => Math.abs(t.z - ts[0].z) <= 1.65), rate: () => 0 }),
  order('floe', '#78cffc', '#285c85', 240, tr('Айсберг','Iceberg'), tr('Ватерлиния','Waterline'),
    tr('На 4 с не даёт опустить здоровье ниже половины, если оно ещё выше.', 'For 4s, health above half cannot drop below half.'),
    tr('Пробейте границу метеоритом или атакуйте до удара.', 'Cross the line with meteor or hit before the spell.'),
    { damage: (d,e,n) => e === d.enemy && hp(e) >= .5 ? Math.min(n, e.hp - e.max * .5) : n }),

  order('fern', '#68ffa4', '#196c35', 240, tr('Папоротник','Bracken'), tr('Подлесок','Undergrowth'),
    tr('Скрывает от прямого огня свиту с менее чем половиной здоровья.', 'Hides escorts below half health from direct fire.'),
    tr('Взрывы пушек заденут и скрытых врагов.', 'Cannon blasts still hit hidden enemies.'),
    { hidden: (d,e) => e !== d.enemy && hp(e) < .5 }),
  order('dew', '#91ffde', '#277c74', 250, tr('Росинка','Dewdrop'), tr('Чистый ключ','Clear spring'),
    tr('Каждую секунду смывает со свиты рядом яд, метки и замедление.', 'Cleanses nearby escorts of poison, marks and slows every second.'),
    tr('Сосредоточьтесь на прямом уроне по группе.', 'Use direct hits on the group instead of lingering effects.'),
    { tick(g,d) {
      if (d.active % 60 === 0) for (const e of g.enemies) if (escort(d,e)) e.poison = e.mark = e.slow = e.deep = 0
    } }),
  order('briar', '#ff8cb4', '#723541', 240, tr('Шиповник','Briar'), tr('Колючая лоза','Bramble'),
    tr('Каждый выстрел ближайшей башни лечит его на 1%.', 'Each shot from the marked tower heals him by 1%.'),
    tr('Поставьте на отмеченное место медленную мощную пушку.', 'Give the marked pad a slow, heavy cannon.'),
    { targets: nearest, fired(d,t) { if (d.targets.includes(t.id)) heal(d.enemy, .01) } }),
  order('trunk', '#bded76', '#654325', 270, tr('Леший','Wildling'), tr('Частокол','Palisade'),
    tr('По нему могут целиться только башни в радиусе трёх клеток.', 'Only towers within three spaces can target him.'),
    tr('Не оставляйте ближние к дороге площадки пустыми.', 'Fill the pads beside the road.'),
    { hidden: (d,e,t) => e === d.enemy && gap(t,e) > 3 }),

  order('mason', '#e7aa7a', '#674239', 240, tr('Каменщик','Mason'), tr('Завал','Barricade'),
    tr('На 4 с засыпает щебнем башни первого уровня.', 'Buries tier I towers in rubble for 4s.'),
    tr('Улучшите отмеченную башню, чтобы вернуть её в строй.', 'Upgrade a marked tower to free it.'),
    { targets: ts => ts.filter(t => t.lvl === 1), rate: (d,i,age,t) => Number(t.lvl > 1) }),
  order('chisel', '#eec9ff', '#643683', 300, tr('Гранит','Granite'), tr('Пластина','Stone skin'),
    tr('Каждую секунду отращивает пластину против одного удара.', 'Regrows a plate that stops one hit every second.'),
    tr('Снимайте пластины частыми выстрелами или ядом.', 'Strip the plates with rapid shots or poison.'),
    { strike: (g,d) => { d.charge = 1 }, tick(g,d) { if (d.active % 60 === 0) d.charge = 1 },
      damage(d,e,n) { if (e !== d.enemy || !d.charge) return n; d.charge = 0; return 0 } }),
  order('ore', '#ff9274', '#854239', 270, tr('Рудокоп','Miner'), tr('Золотая жила','Gold vein'),
    tr('Каждая гибель спутника даёт ему щит на 3% здоровья, до 15%.', 'Each fallen escort grants a 3% shield, up to 15%.'),
    tr('Метеорит разрушит весь запас щита.', 'One meteor breaks the entire shield.'),
    { loss(d) { d.charge = Math.min(5, d.charge + 1) }, meteor: d => { d.charge = 0 },
      damage(d,e,n) {
        if (d.enemy !== e) return n
        const absorption = Math.min(n, d.charge * e.max * .03)
        d.charge = Math.max(0, d.charge - absorption / (e.max * .03))
        return n - absorption
      } }),
  order('cave', '#ffddac', '#754f5b', 225, tr('Подгорный','Underking'), tr('Осыпь','Rockfall'),
    tr('Глушит соседей самой дорогой башни в радиусе четырёх клеток.', 'Jams neighbours within four spaces of the costliest tower.'),
    tr('Поставьте вторую линию обороны подальше от главной башни.', 'Keep a second line away from the costly tower.'),
    { targets(ts) { const main = costliest(ts); return ts.filter(t => t !== main && gap(t, main) <= 4) }, rate: () => 0 }),

  order('sail', '#65e6fa', '#28578d', 240, tr('Парус','Sail'), tr('Попутный ветер','Tailwind'),
    tr('Вдвое ускоряет свиту вдали от себя, за пределами пяти клеток.', 'Doubles escort speed beyond five spaces from him.'),
    tr('Замедляйте оторвавшихся от группы врагов.', 'Slow the enemies that break away.'),
    { speed: (d,e) => gap(e,d.enemy) > 5 ? 2 : 1 }),
  order('anchor', '#accdff', '#41547c', 270, tr('Якорь','Anchor'), tr('Балласт','Ballast'),
    tr('Медленные башни с перезарядкой от 1 с теряют половину дальности.', 'Towers that reload in 1s or more lose half their range.'),
    tr('Сочетайте тяжёлые башни с быстрыми.', 'Pair heavy guns with quick shooters.'),
    { targets: ts => ts.filter(t => t.delay >= 1), sight: () => .5 }),
  order('reef', '#ff80a3', '#995073', 270, tr('Риф','Reef'), tr('Кораллы','Coral bed'),
    tr('Останавливается и лечится на 8%, пока свита идёт дальше.', 'Stops and regains 8% health as escorts march on.'),
    tr('Пока он стоит, накройте его метеоритом.', 'Drop a meteor on his stationary position.'),
    { speed: (d,e) => e === d.enemy ? 0 : 1, tick(g,d) { heal(d.enemy, .08 / 270) } }),
  order('maelstrom', '#8db7ff', '#40309a', 180, tr('Водоворот','Maelstrom'), tr('Воронка','Undertow'),
    tr('Притягивает отставших спутников в радиусе пяти клеток.', 'Pulls followers up to five spaces behind him into his wake.'),
    tr('Встретьте собранную группу залпом пушек.', 'Meet the gathered crowd with cannon fire.'),
    { strike(g,d) { for (const e of g.enemies) if (escort(d,e) && e.d < d.enemy.d) move(g,e,d.enemy.d - .18) } }),

  order('bat', '#cc90ff', '#653397', 240, tr('Крылан','Nightwing'), tr('Кровавый след','Blood scent'),
    tr('Чем меньше здоровья осталось, тем быстрее бежит. До двойной скорости.', 'Gains speed with missing health, up to double.'),
    tr('Остановите рывок тяжёлым льдом у замка.', 'Keep deep frost near the castle for the final dash.'),
    { speed: (d,e) => e === d.enemy ? 2 - hp(e) : 1 }),
  order('veil', '#b2a1ff', '#493278', 240, tr('Отшельник','Hermit'), tr('Затвор','Solitude'),
    tr('В одиночестве получает лишь четверть урона от башен.', 'Takes only a quarter of tower damage when isolated.'),
    tr('Пока свита рядом, бейте самого владыку.', 'Hit the lord while he still has company.'),
    { damage: (d,e,n,g) => e === d.enemy && !g.enemies.some(a => escort(d,a)) ? n / 4 : n }),
  order('chime', '#efafff', '#905674', 260, tr('Звонарь','Bellringer'), tr('Перезвон','Peal'),
    tr('Свита замирает на полсекунды, затем мчится с тройной скоростью.', 'Escorts halt for half a second, then sprint at triple speed.'),
    tr('Цельтесь метеоритом в точку остановки.', 'Time the meteor for the pause.'),
    { speed: (d,e) => e === d.enemy ? 1 : (260 - d.active) % 60 < 30 ? 0 : 3 }),
  order('owl', '#e4cbff', '#60549a', 210, tr('Филин','Horned owl'), tr('Морок','Misdirection'),
    tr('Башни целятся в последнего врага, пропуская передних.', 'Towers aim at the rear of the wave, letting the front pass.'),
    tr('Поставьте оборону у выхода, где нет отстающих.', 'Cover the exit beyond the reach of stragglers.'),
    { priority: (d,e) => -e.d }),

  order('gear', '#ffc353', '#845620', 300, tr('Механик','Machinist'), tr('Храповик','Ratchet'),
    tr('Каждый третий удар по владыке чинит его вместо урона.', 'Every third tower hit repairs him instead of dealing damage.'),
    tr('Приберегите метеорит, он обходит счётчик ударов.', 'Save meteor to bypass the hit counter.'),
    { damage(d,e,n) {
      if (e !== d.enemy) return n
      d.charge = (d.charge + 1) % 3
      if (d.charge) return n
      e.hp = Math.min(e.max, e.hp + n)
      return 0
    } }),
  order('magnet', '#6bc5ff', '#2c417f', 270, tr('Магнит','Magnet'), tr('Индукция','Induction'),
    tr('За каждого соседа в радиусе 3,6 клетки башня теряет 25% скорострельности, до 75%.', 'Each neighbour within 3.6 spaces cuts fire rate by 25%, up to 75%.'),
    tr('Разнесите скорострельные башни по разным поворотам.', 'Spread rapid towers across separate bends.'),
    { targets: all, rate(d,i,age,t,g) {
      let n = 0
      for (const other of g.towers) if (magneticPair(other, t)) n++
      return 1 - Math.min(3,n) / 4
    } }),
  order('coffer', '#ffd477', '#865231', 240, tr('Казначей','Treasurer'), tr('Недоимка','Arrears'),
    tr('Каждая сотня монет ускоряет свиту на 15%, вплоть до 60%.', 'Each 100 gold speeds escorts up by 15%, up to 60%.'),
    tr('Потратьте накопления, чтобы сбить темп свиты.', 'Spend your savings to slow the escort.'),
    { speed: (d,e,g) => e === d.enemy ? 1 : 1 + .15 * Math.min(4, Math.floor(g.gold / 100)) }),
  order('fuse', '#ff9473', '#8b3132', 300, tr('Запал','Fuse'), tr('Детонация','Detonation'),
    tr('Каждая гибель спутника подбрасывает его на полклетки вперёд.', 'Each escort death propels him half a space forward.'),
    tr('Добейте группу до того, как загорится фитиль.', 'Clear the group before the fuse lights.'),
    { loss(d,g) { move(g,d.enemy,d.enemy.d + .5) } }),

  order('rust', '#ff9058', '#8f3034', 270, tr('Ржавчина','Rust'), tr('Коррозия','Corrosion'),
    tr('У башен III уровня постепенно падает дальность, до трети обычной.', 'Tier III towers gradually lose up to two thirds of their range.'),
    tr('Оставьте пару башен второго уровня для прикрытия.', 'Keep some tier II towers as cover.'),
    { targets: ts => ts.filter(third), sight: d => 1 / 3 + d.active / 405 }),
  order('flint', '#ff7b32', '#b73125', 270, tr('Огниво','Firesteel'), tr('Искры','Spark rush'),
    tr('Каждый удар башни ускоряет его на 8%, до 80%.', 'Every tower hit adds 8% speed, up to 80%.'),
    tr('Бейте редко, но сильно. Метеорит не даёт искр.', 'Use heavy hits. Meteor grants no sparks.'),
    { damage(d,e,n) { if (e === d.enemy) d.charge = Math.min(10, d.charge + 1); return n },
      speed: (d,e) => e === d.enemy ? 1 + .08 * d.charge : 1 }),
  order('ash', '#eab89c', '#775058', 270, tr('Пепельник','Cinderwing'), tr('Возрождение','Rebirth'),
    tr('Один раз переживает смертельный удар башни с 10% здоровья.', 'Survives one lethal tower hit with 10% health.'),
    tr('Добейте его метеоритом, пока горит перо.', 'Finish with meteor while the feather burns.'),
    { damage(d,e,n) {
      if (e !== d.enemy || n < e.hp) return n
      d.active = 0
      e.hp = e.max / 10
      return 0
    } }),
  order('magma', '#ff654a', '#922844', 240, tr('Магма','Magma'), tr('Извержение','Fault line'),
    tr('Отключает дальнюю половину башен, затем через 2 с ближнюю.', 'Jams the far half of the towers, switching to the near half after 2s.'),
    tr('Расставляйте пары на разном расстоянии от портала.', 'Pair towers at different distances from the portal.'),
    { targets: all, rate: (d,i,age) => Number((i < Math.ceil(d.targets.length / 2)) === (age < 120)) }),

  order('binary', '#bbbdff', '#565eb2', 270, tr('Близнецы','Gemini'), tr('Двойная звезда','Binary star'),
    tr('Вместе с ближайшим спутником получает скорость самого быстрого из них.', 'He and his nearest escort share the higher of their two speeds.'),
    tr('Замедлите пару сразу двумя ледяными башнями.', 'Use two frost towers to slow the pair together.'),
    { speed(d, e, g, partner = closest(g, d)) {
      return partner && (e === d.enemy || e === partner) ? Math.max(partner.speed, d.enemy.speed) / e.speed : 1
    } }),
  order('rift', '#a18dff', '#393483', 240, tr('Разломщик','Riftweaver'), tr('Разрыв','Spatial tear'),
    tr('Первый удар башни переносит владыку к передовому бойцу в радиусе пяти клеток.', 'The first tower hit jumps the lord to the front escort within five spaces.'),
    tr('Отбейте передовую группу, пока он готовит прыжок.', 'Clear the vanguard before he jumps.'),
    { damage(d,e,n,g) {
      if (!d.charge && e === d.enemy) {
        d.charge = 1
        let front = e.d
        for (const a of g.enemies) if (a.hp > 0 && a.d - e.d <= 5) front = Math.max(front, a.d)
        move(g,e,front)
      }
      return n
    } }),
  order('swarm', '#a3f77e', '#285b50', 270, tr('Роевик','Hivekeeper'), tr('Единый рой','Hive mind'),
    tr('Когда гибнет спутник, остальные враги восстанавливают 6% здоровья.', 'Each fallen escort restores 6% health to every survivor.'),
    tr('Накройте всю свиту одним мощным взрывом.', 'Clear the whole escort with a single blast.'),
    { loss(d,g) { for (const e of g.enemies) if (e.hp > 0) heal(e,.06) } }),
  order('eclipse', '#ff98f2', '#682474', 300, tr('Затмение','Eclipse'), tr('Смена светил','Syzygy'),
    tr('Первые 2 с свита неуязвима для башен, затем на 3 с владыка утроит скорость.', 'Escorts ignore tower hits for 2s, then the lord triples his speed for 3s.'),
    tr('Потратьте метеорит на свиту и встретьте рывок льдом.', 'Use meteor on the escort and frost on the sprint.'),
    { damage: (d,e,n) => e !== d.enemy && d.active > 180 ? 0 : n,
      speed: (d,e) => e === d.enemy && d.active <= 180 ? 3 : 1 }),
]

export function closest(g, d) {
  let nearest, range = Infinity
  for (const e of g.enemies) if (e !== d.enemy && e.hp > 0) {
    const distance = gap(d.enemy, e)
    if (distance <= 5 && distance < range) {
      nearest = e
      range = distance
    }
  }
  return nearest
}
