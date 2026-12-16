import { tr } from './locale.js'
// Each route has a sequence of hazards and a distinct reinforcement order.
// The first signal always comes before the effect. No wall clock or RNG in combat.
const routes = [
  'f b h fb hb fh bf hf bh bfh',
  'dh df hd db dhr fd drh hdf bdh dhbf',
  'ib if ih fi ibf hi idi bif ihd ibhf',
  'rh rf rr rb hrh frb rfh brf rbf rhbf',
  'bd bi ba ab dbi bfa ibd bad adb babi',
  'sh sb sf hs shb bsis fsb shf hsb sbsh',
  'ah ad ar ha abh dah abhf raah habd aabh',
  'mf ms mi fm mbi sifm mhs ims fmi mfsm',
  'bim hdsa sbr ifm ahd rmi bsf mhb abi msab',
  'ahsm bids hdfs ibim rahb habs sbmf mrih abhs bismha',
]
const effects = {
  f: [tr('Туман', 'Fog'), tr('Радиус башен −20%', 'Tower range −20%')],
  b: [tr('Обвал', 'Rockslide'), tr('Поломка башни до конца обвала', 'A tower is disabled until the rocks clear')],
  h: [tr('Попутный ветер', 'Tailwind'), tr('Скорость врагов +25%', 'Enemy speed +25%')],
  d: [tr('Песчаная буря', 'Sandstorm'), tr('Перезарядка башен медленнее на 30%', 'Towers reload 30% more slowly')],
  i: [tr('Метель', 'Blizzard'), tr('Крайние башни обледенели', 'Outer towers are frozen')],
  r: [tr('Цветение', 'Bloom'), tr('Враги лечатся на 2% в секунду', 'Enemies heal 2% per second')],
  a: [tr('Пеплопад', 'Ashfall'), tr('Урон башен −25%', 'Tower damage −25%')],
  s: [tr('Гроза', 'Thunderstorm'), tr('Молния отключает две башни', 'Lightning disables two towers')],
  m: [tr('Безлунье', 'Moonless Night'), tr('Враги не поддаются замедлению', 'Enemies are immune to slows')],
}
export function forecast(level, wave) {
  const i = level.index, pos = i % 10
  const pattern = routes[level.chapter].split(' ')[pos]
  const gap = i < 30 ? 3 : i < 70 ? 2 : 1
  if (wave < 2 || (wave < level.baseWaves && (level.baseWaves - wave) % gap)) return null
  const turn = wave < level.baseWaves
    ? Math.floor((level.baseWaves - wave) / gap)
    : wave - level.baseWaves + Math.floor((level.baseWaves - 2) / gap) + 1
  const code = pattern[turn % pattern.length]
  const [name, description] = effects[code]
  const start = 60 * (4 + (pos * 3 + wave * 2 + level.chapter) % 6)
  const end = start + 60 * (3 + Math.floor(i / 25) + Number(wave === level.waves))
  return { code, name, description, start, end, seed: i * 17 + wave * 7 }
}

export function outage(tower, towers, event) {
  if (!event || !towers.length) return false
  if (event.code === 'i') return Math.abs(tower.x) > 5
  const count = event.code === 'b' ? 1 : event.code === 's' ? 2 : 0
  return count && (towers.indexOf(tower) + event.seed) % towers.length < count
}

export function reinforcements(level, wave) {
  const i = level.index, extra = wave - level.baseWaves
  const ranks = [
    'rrgrm', 'gmgmr', 'ggmgg', 'mrmrr', 'mgrgg',
    'rrmrm', 'mggrm', 'mrmgg', 'ggmrr', 'grmrm',
  ][i % 10]
  const kinds = { r: 'runner', g: 'guard', m: 'mage' }
  const group = Array.from({ length: 3 + level.chapter + extra }, (_, j) => kinds[ranks[(j + extra) % 5]])
  if (i >= 50 && wave === level.waves) group.push('boss')
  if (i >= 90 && extra >= 2) group.splice(2, 0, 'boss')
  return group
}
