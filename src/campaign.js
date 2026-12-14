import { original } from './routes.js'
import maps from './maps.js'
import tuning from './tuning.js'

export const chapters = [
  'Земли короны',
  'Соляной тракт',
  'Ледяные фьорды',
  'Дикие сады',
  'Медные горы',
  'Острова гроз',
  'Алые пустоши',
  'Вечная ночь',
  'Осколки мира',
  'Последний рубеж',
]
const names = [
  'Песчаная коса|Солнечный колодец|Путь каравана|Маяк в дюнах|Оазис|Белый бархан|Сухая балка|Соляные копи|Два обрыва|Золотой бастион',
  'Чистый иней|Залив китов|Олений след|Северный мыс|Застывший ключ|Дом рыбака|Белые скалы|Морозный лог|Тропа великана|Ледяной трон',
  'Священная роща|Сад фонарей|Тихий омут|Тёплый дождь|Маковый луг|Ивовый мост|Каменные розы|Долина лотосов|Аллея духов|Сердце леса',
  'Красная жила|Малахитовый ров|Склон титана|Ущелье сокола|Медный ключ|Горный дозор|Забытая шахта|Ступени солнца|Мост кузнеца|Стальная цитадель',
  'Первый раскат|Пенный берег|Грозовая бухта|Спящий вулкан|Око урагана|Мачты моряков|Перевал ветров|Дальний причал|Бирюзовый риф|Крепость грома',
  'Дымная падь|Огненный ручей|Выжженный бор|Край забвения|Ржавая дорога|Чёрный камень|Пепельный круг|Гнездо феникса|Пылающий склон|Горнило',
  'Синий сумрак|Лунные цветы|Теневой разлом|Полуночный брод|Врата сна|Башни безмолвия|Час волка|Звёздная пыль|Лиловая мгла|Трон затмения',
  'Сломанный мост|Край небес|Падение звезды|Зеркальный лёд|Пламенный вал|Призрачный сад|Лес кристаллов|Тропа комет|Расколотый пик|Бездна',
  'Багровый восход|Железный вихрь|Смерч|Ледяные клыки|Стражи хаоса|Гнев королей|Чёрная буря|Судьба империи|Час расплаты|Последний рубеж',
].flatMap((row) => row.split('|'))

export const rules = {
  sprint: ['Марш', 'Лисы и колдуны движутся на 22% быстрее'],
  armor: ['Доспехи', 'Латники и вожаки получают на 23% меньше урона от башен'],
  swarm: ['Натиск', 'Враги выходят на 20% чаще'],
  chill: ['Стойкость', 'Замедление действует вдвое меньше времени'],
  elite: ['Гвардия', 'В середине волн подкрепления из латников и колдунов'],
  siege: ['Осада', 'Вожаки отнимают 10 жизней, остальные враги — на одну больше'],
  giants: ['Титаны', 'У вожаков на 35% больше здоровья'],
  eclipse: ['Затмение', 'Перезарядка метеорита увеличена до 32 секунд'],
}
const trials = [
  ['elite', 'siege'],
  ['armor', 'swarm'],
  ['sprint', 'eclipse', 'swarm'],
  ['chill', 'giants', 'sprint'],
  ['elite', 'armor', 'siege'],
  ['giants', 'eclipse', 'swarm'],
  ['chill', 'armor', 'sprint', 'swarm'],
  ['elite', 'sprint', 'eclipse', 'siege'],
  ['chill', 'elite', 'armor', 'giants', 'siege'],
  ['sprint', 'armor', 'swarm', 'chill', 'elite', 'siege', 'giants', 'eclipse'],
]
const ruleIds = Object.keys(rules)
export const levels = Array.from({ length: 100 }, (_, index) => {
  const scale = 1 + 0.006 * index,
    chapter = Math.floor(index / 10)
  const base = original[index]
  const enlarge = (coords) => coords.map((pair) => pair.map((v) => v * scale))
  const traits =
    index < 10
      ? []
      : index >= 90
        ? trials[index - 90]
        : Array.from(
            { length: index < 35 ? 1 : index < 65 ? 2 : 3 },
            (_, j) => ruleIds[(index * 3 + chapter + j * (index % 2 ? 5 : 3)) % ruleIds.length],
          )
  const theme =
    base?.theme ??
    (index % 4 === 0 || chapter >= 8 ? (index * 3 + chapter) % 10 : [0, 5, 2, 3, 1, 6, 7, 8, 4, 9][chapter])
  const baseWaves = base?.waves ?? 8 + Math.floor((index - 10) / 14) + (index >= 90 ? 1 : 0)
  return {
    name: base?.name ?? names[index - 10],
    index,
    chapter,
    scale,
    theme: index === 99 ? 9 : theme,
    ...(base ? { path: enlarge(base.path), pads: enlarge(base.pads) } : maps[index - 10]),
    built: base?.built ?? [],
    traits,
    baseWaves,
    waves: baseWaves + 1 + Math.floor(chapter / 3),
    startGold: index === 0 ? 250 : index < 10 ? 180 + index * 20 : 440 + Math.floor((index - 10) / 4) * 15,
    strength: tuning[index] ?? 2.4 + index * 0.025,
  }
})
