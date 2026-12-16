import { tr } from './locale.js'
// Five original themes per chapter. Scale degrees 1–9, zero is a rest.
// Two-bar subjects, contrasting answers, a middle eight and a cadence.
const books = [
  [tr('Знамёна|За стеной|Пир у реки|Королевский дозор|Искорки', 'Banners|Beyond the Wall|Riverside Feast|Royal Watch|Sparks'),
    '1030506032053100 5013500065432030 3350650302123000 1050102087053000 8056305032012050'],
  [tr('Мираж|Соль и шёлк|Белые дюны|Караван|Песочные часы', 'Mirage|Salt and Silk|White Dunes|Caravan|Hourglass'),
    '1203502100653200 5067053052032100 3020123056076500 1050565302012300 8076502030212000'],
  [tr('Подо льдом|Сияние|Северный луч|След кита|Хрусталь', 'Under the Ice|Aurora|Northern Ray|Whale Trail|Crystal'),
    '8000500090785000 1030050090806000 6070805000301000 5000300020035000 3080070060502030'],
  [tr('Цвет папоротника|Танец светляков|Первые капли|Старый мост|Дикий мёд', 'Fern Flower|Firefly Dance|First Drops|Old Bridge|Wild Honey'),
    '1034506050432030 3050865070534030 2031205043201060 5064032013506050 6035089054305010'],
  [tr('В глубине|Рудная жила|Каменный свод|Шаг титана|Горная тропа', 'In the Depths|Ore Vein|Stone Vault|Titan’s Step|Mountain Path'),
    '1010501040302010 4030103050301030 5050203040012010 3001050030201050 1051041030502100'],
  [tr('Гром над рифом|Паруса|Прилив|Синий шквал|Девятый вал', 'Thunder over the Reef|Sails|Rising Tide|Blue Squall|Ninth Wave'),
    '1503507058087050 6305031020536030 5078705053021050 3705304056078030 1050809350756010'],
  [tr('Красный пепел|Феникс|Искры горнила|По углям|Пламенный круг', 'Red Ash|Phoenix|Forge Sparks|Across the Coals|Ring of Fire'),
    '1230152054321000 5087076052301050 3012305056232010 1120350204350210 8050654303201050'],
  [tr('Созвездия|Призрачный брод|Безмолвие|Сны башен|Лунный сад', 'Constellations|Ghost Ford|Silence|Tower Dreams|Moon Garden'),
    '5008030060052000 9030800070500300 1050030070021000 7008500030502000 6300805000302000'],
  [tr('Раскол|Невесомость|Грань кристалла|Падающая звезда|Между мирами', 'The Rift|Weightless|Crystal Edge|Falling Star|Between Worlds'),
    '1070308052098050 5080309060780300 3038075201065030 9870503070503010 6059018037052010'],
  [tr('Зов королей|Перед бурей|Решающий час|Клятва|До рассвета', 'Call of Kings|Before the Storm|Decisive Hour|The Oath|Until Dawn'),
    '1150103050753010 5053053100712010 1305307089053010 8010706050532150 5030807576302010'],
]
const scales = [
  [0, 2, 4, 5, 7, 9, 11], [0, 1, 4, 5, 7, 8, 10], [0, 2, 3, 5, 7, 9, 10],
  [0, 2, 4, 6, 7, 9, 11], [0, 2, 3, 5, 7, 8, 10],
]
const modes = [0,1,2,3,4,2,1,4,3,4]
const keys = [62,57,64,60,55,62,57,59,61,62]
const speeds = [91,98,76,105,90,114,111,80,100,118]
const bass = ['1645145114634251','1564356116534251','1341564513672451','1465174514536251','1637415114364751']
const plucks = ['02123212','03021021','01232321','20210312','01023203']
export const library = books.map(([titles, notes], chapter) =>
  titles.split('|').map((name, track) => {
    const motif = [...notes.split(' ')[track]].map(Number)
    const pitch = (d) => keys[chapter] + scales[modes[chapter]][(d + 70) % 7] + 12 * Math.floor(d / 7)
    const notesByBar = Array.from({ length: 16 }, (_, bar) => {
      const root = Number(bass[track][bar]) - 1
      const shift = root > 4 ? root - 7 : root
      const chord = [0,2,4,7].map(d => pitch(shift + d) - 12)
      const melody = Array.from({ length: 8 }, (_, k) => {
        if (bar === 15) return k === 0 ? pitch(7) : 0
        const pos = (bar % 2) * 8 + k
        const d = motif[bar >= 8 && bar < 12 ? 15 - pos : pos]
        if (!d) return 0
        if (bar % 4 === 3 && k > 4) return k === 6 ? pitch(shift + 4) : 0
        return pitch(d - 1 + (bar % 4 >= 2 ? shift : 0) + (bar >= 4 && bar < 8 ? 2 : 0))
      })
      return { chord, melody }
    })
    return { name, notesByBar, bpm: speeds[chapter] + (track - 2) * 5, arpeggio: plucks[track],
      voice: (track + chapter) % 4, accent: [4,3,5,4,3][track] }
  }))

export function playlist(random = Math.random) {
  let current, last, rest = []
  return (chapter, skip = false) => {
    if (chapter !== current) {
      current = chapter
      rest = []
      last = null
    } else if (!skip && last) return last
    if (!rest.length) {
      rest = [...library[chapter]]
      for (let i = rest.length - 1; i > 0; i--) {
        const j = Math.floor(random() * (i + 1))
        ;[rest[i], rest[j]] = [rest[j], rest[i]]
      }
      if (rest.at(-1) === last) rest.unshift(rest.pop())
    }
    last = rest.pop()
    return last
  }
}
