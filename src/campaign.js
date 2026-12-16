import { tr } from './locale.js'
import { original } from './routes.js'
import maps from './maps.js'
import tuning from './tuning.js'

export const chapters = [
  tr('Земли короны', 'Crownlands'),
  tr('Соляной тракт', 'Salt Road'),
  tr('Ледяные фьорды', 'Frozen Fjords'),
  tr('Дикие сады', 'Wild Gardens'),
  tr('Медные горы', 'Copper Mountains'),
  tr('Острова гроз', 'Storm Isles'),
  tr('Алые пустоши', 'Crimson Wastes'),
  tr('Вечная ночь', 'Endless Night'),
  tr('Осколки мира', 'World Shards'),
  tr('Последний рубеж', 'The Last Stand'),
]
const names = [
  tr('Песчаная коса|Солнечный колодец|Путь каравана|Маяк в дюнах|Оазис|Белый бархан|Сухая балка|Соляные копи|Два обрыва|Золотой бастион', 'Sandbar|Sun Well|Caravan Trail|Dune Beacon|Oasis|White Dune|Dry Gulch|Salt Mines|Twin Cliffs|Golden Bastion'),
  tr('Чистый иней|Залив китов|Олений след|Северный мыс|Застывший ключ|Дом рыбака|Белые скалы|Морозный лог|Тропа великана|Ледяной трон', 'Hoarfrost|Whale Bay|Deer Trail|North Cape|Frozen Spring|Fisher’s Hut|White Cliffs|Frost Hollow|Giant’s Path|Ice Throne'),
  tr('Священная роща|Сад фонарей|Тихий омут|Тёплый дождь|Маковый луг|Ивовый мост|Каменные розы|Долина лотосов|Аллея духов|Сердце леса', 'Sacred Grove|Lantern Garden|Still Waters|Warm Rain|Poppy Meadow|Willow Bridge|Stone Roses|Lotus Valley|Spirit Walk|Forest Heart'),
  tr('Красная жила|Малахитовый ров|Склон титана|Ущелье сокола|Медный ключ|Горный дозор|Забытая шахта|Ступени солнца|Мост кузнеца|Стальная цитадель', 'Red Vein|Malachite Moat|Titan’s Slope|Falcon Gorge|Copper Spring|Mountain Watch|Lost Mine|Sun Steps|Smith’s Bridge|Steel Citadel'),
  tr('Первый раскат|Пенный берег|Грозовая бухта|Спящий вулкан|Око урагана|Мачты моряков|Перевал ветров|Дальний причал|Бирюзовый риф|Крепость грома', 'First Thunder|Foam Coast|Storm Bay|Sleeping Volcano|Eye of the Storm|Sailors’ Masts|Wind Pass|Distant Pier|Turquoise Reef|Thunder Keep'),
  tr('Дымная падь|Огненный ручей|Выжженный бор|Край забвения|Ржавая дорога|Чёрный камень|Пепельный круг|Гнездо феникса|Пылающий склон|Горнило', 'Smoky Vale|Fire Creek|Scorched Pines|Oblivion’s Edge|Rust Road|Black Stone|Ash Circle|Phoenix Nest|Blazing Slope|The Crucible'),
  tr('Синий сумрак|Лунные цветы|Теневой разлом|Полуночный брод|Врата сна|Башни безмолвия|Час волка|Звёздная пыль|Лиловая мгла|Трон затмения', 'Blue Twilight|Moonflowers|Shadow Rift|Midnight Ford|Gates of Sleep|Silent Towers|Hour of the Wolf|Stardust|Violet Haze|Eclipse Throne'),
  tr('Сломанный мост|Край небес|Падение звезды|Зеркальный лёд|Пламенный вал|Призрачный сад|Лес кристаллов|Тропа комет|Расколотый пик|Бездна', 'Broken Bridge|Sky’s Edge|Starfall|Mirror Ice|Wall of Flame|Ghost Garden|Crystal Forest|Comet Trail|Shattered Peak|The Abyss'),
  tr('Багровый восход|Железный вихрь|Смерч|Ледяные клыки|Стражи хаоса|Гнев королей|Чёрная буря|Судьба империи|Час расплаты|Последний рубеж', 'Crimson Dawn|Iron Vortex|Tornado|Ice Fangs|Chaos Guard|Wrath of Kings|Black Storm|Empire’s Fate|Reckoning|The Last Stand'),
].flatMap((row) => row.split('|'))

export const rules = {
  sprint: [tr('Марш', 'March'), tr('Лисы и колдуны движутся на 22% быстрее', 'Foxes and mages move 22% faster')],
  armor: [tr('Доспехи', 'Armor'), tr('Латники и вожаки получают на 23% меньше урона от башен', 'Guards and bosses take 23% less damage from towers')],
  swarm: [tr('Натиск', 'Onslaught'), tr('Враги выходят на 20% чаще', 'Enemies spawn 20% more often')],
  chill: [tr('Стойкость', 'Resilience'), tr('Замедление действует вдвое меньше времени', 'Slows last half as long')],
  elite: [tr('Гвардия', 'Reinforcements'), tr('В середине волн подкрепления из латников и колдунов', 'Extra guards and mages arrive mid-wave')],
  siege: [tr('Осада', 'Siege'), tr('Вожаки отнимают 10 жизней, остальные враги — на одну больше', 'Bosses cost 10 lives. Other enemies cost one extra life')],
  giants: [tr('Титаны', 'Titans'), tr('У вожаков на 35% больше здоровья', 'Bosses have 35% more health')],
  eclipse: [tr('Затмение', 'Eclipse'), tr('Перезарядка метеорита увеличена до 32 секунд', 'Meteor takes 32 seconds to recharge')],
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
