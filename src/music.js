import { astralRanks } from './astral.js'
import { elementRanks } from './elements.js'
import { eclipseRanks } from './eclipse.js'
import { clanRanks } from './clans.js'
import { mythFamilies } from './myths.js'
import { stoneLords, skyLords } from './ancients.js'
import { legends } from './legends.js'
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

// Two connected movements for each stronghold. Each has a two-bar subject,
// its own tonic, pulse and bass line. The second movement answers in inversion.
const scores = [
  [tr('Звон инея','Frost chimes'), 64, 3, 84, 1, '8050903506070300', '1625', '03213012'],
  [tr('Молот в ущелье','Ravine hammer'), 55, 1, 108, 2, '1104102011506100', '1265', '00210231'],
  [tr('Обратный ход','Turning back'), 59, 4, 94, 1, '3021503140326042', '1534', '02130213'],
  [tr('Чёрный плющ','Black ivy'), 57, 1, 80, 3, '0203506050210200', '1321', '02013012'],
  [tr('Купол света','Canopy of light'), 62, 0, 98, 0, '1050650380908500', '1465', '01203213'],
  [tr('Искры в седле','Sparks in flight'), 60, 2, 126, 2, '1501354103516530', '1745', '01020132'],
  [tr('Перекаты грома','Thunder rolls'), 58, 4, 113, 2, '1010702150058705', '1673', '03120321'],
  [tr('Ложный берег','Phantom shore'), 61, 3, 76, 0, '5080070930050420', '1524', '02320121'],
  [tr('Дикий сад','Wild garden'), 65, 2, 96, 1, '6035604085032030', '4175', '12321021'],
  [tr('На краю ночи','Night’s edge'), 55, 4, 72, 3, '3002010050760302', '1654', '03020120'],
  [tr('Литой гранит','Cast granite'), 56, 1, 104, 2, '1001501250302001', '1215', '00230021'],
  [tr('Без эха','Echoless'), 63, 4, 83, 0, '0700030580020100', '3145', '30120123'],
  [tr('Северный поток','North current'), 64, 0, 116, 1, '1053687050765302', '1356', '12320321'],
  [tr('Между мирами','Between worlds'), 59, 3, 109, 0, '4018026060130805', '2415', '01230132'],
  [tr('Зов караула','Guard call'), 57, 2, 122, 3, '5058013058503065', '1471', '02021023'],
  [tr('Багряный двор','Scarlet court'), 60, 1, 90, 3, '5020760530201200', '5261', '02102310'],
  [tr('Тень спутника','Moon shadow'), 61, 4, 87, 0, '9030807050306540', '6315', '02310213'],
  [tr('Счёт монет','Counting coins'), 62, 1, 119, 1, '3023010256053201', '1512', '13020321'],
  [tr('Под корнями','Below the roots'), 55, 2, 93, 3, '1003040106705034', '4716', '01032012'],
  [tr('Последнее светило','The last star'), 58, 1, 104, 3, '8015070125032010', '1621', '03012031'],
  [tr('По гребню','Foam and spray'), 62, 2, 101, 0, '1056805360320500', '1574', '02130231'],
  [tr('Чёрные искры','Black sparks'), 57, 4, 117, 2, '1031054170302105', '1436', '02013210'],
  [tr('Дубовая роща','Oak grove'), 55, 0, 89, 3, '5060310508306070', '6415', '01230212'],
  [tr('Зодиак','Zodiac'), 64, 3, 73, 1, '8090506035020800', '1362', '03201302'],
  [tr('Осколки озера','Lake shards'), 60, 2, 97, 1, '3047058008507403', '1634', '12300321'],
  [tr('Сигнальная башня','Signal tower'), 58, 1, 106, 3, '1501057031001105', '1753', '02010302'],
  [tr('Застывший свет','Light in resin'), 61, 0, 88, 0, '8030907804605300', '6412', '01232032'],
  [tr('След на снегу','Tracks in snow'), 59, 2, 103, 2, '0705102517305000', '7461', '02031301'],
  [tr('Наковальня','The anvil'), 55, 1, 121, 2, '1150361252100410', '1263', '01023021'],
  [tr('Море песка','Sea of sand'), 63, 1, 85, 0, '3025012300672050', '2671', '10321230'],
  [tr('Слепое пятно','Blind spot'), 60, 4, 82, 3, '5030107034080600', '4516', '02021312'],
  [tr('Шквал','Wind shear'), 64, 2, 124, 1, '5036080650435012', '7341', '20312031'],
  [tr('Гул пещер','Cave echoes'), 56, 4, 96, 0, '2015201506306300', '3625', '30123012'],
  [tr('Зелёный пир','Green feast'), 57, 0, 115, 2, '3056301206406705', '4325', '02132102'],
  [tr('Клинок и плащ','Cloak and steel'), 62, 4, 120, 3, '1502103050258010', '4165', '01210321'],
  [tr('Пыль гонца','Messenger dust'), 61, 2, 128, 2, '1315018053150230', '4615', '01320123'],
  [tr('Час качелей','Swinging hour'), 65, 3, 90, 1, '5010601070208060', '5142', '03021203'],
  [tr('Весы','The scales'), 59, 1, 111, 1, '3026001450321070', '2341', '01231023'],
  [tr('Подземный сад','Hidden grove'), 58, 2, 79, 0, '1030043652070400', '3514', '01023102'],
  [tr('Горящий след','Burning trail'), 60, 3, 123, 3, '8013570887504105', '6174', '01032302'],
  [tr('Барабанный мост','Drum bridge'), 58, 0, 111, 2, '1035030305130540', '1643', '03120102'],
  [tr('Янтарный ливень','Amber shower'), 62, 4, 87, 1, '6010050370502054', '3461', '01230213'],
  [tr('Два знамени','Two standards'), 63, 2, 104, 3, '5053012060640130', '5241', '01232102'],
  [tr('Перемах','High leap'), 60, 3, 126, 2, '1306085140370520', '1365', '01023201'],
  [tr('Красный ветер','Red wind'), 57, 2, 121, 0, '2060510370305201', '1326', '01203123'],
  [tr('След каравана','Caravan trail'), 58, 4, 97, 2, '5010302607140100', '6541', '03201020'],
  [tr('Жажда','Thirst'), 56, 1, 89, 1, '3604021056017010', '1623', '02103021'],
  [tr('Крылья жука','Beetle wings'), 64, 2, 116, 3, '1240106460403150', '4251', '01321023'],
  [tr('Голубая стена','Blue wall'), 65, 0, 79, 1, '5030508407030601', '3165', '03021032'],
  [tr('Цвет полюса','Polar colours'), 64, 3, 93, 1, '8304017074102503', '1436', '02120313'],
  [tr('Белая гряда','White ridge'), 62, 4, 107, 2, '3063081305403250', '1764', '01232123'],
  [tr('Под водой','Below the surface'), 57, 0, 84, 0, '8050036010060530', '5426', '03123012'],
  [tr('В тени листьев','Leaf shade'), 61, 1, 98, 0, '3100230540612060', '5134', '02013012'],
  [tr('Родник','Mountain spring'), 65, 3, 115, 1, '2035065803140206', '1452', '03212013'],
  [tr('Колючий венец','Thorn circlet'), 59, 4, 103, 3, '5710201316307500', '3641', '01230123'],
  [tr('В чащобе','Thicket'), 56, 2, 108, 2, '6030141045026031', '1634', '01021232'],
  [tr('Груда камней','Rock pile'), 55, 1, 90, 2, '1050103620007054', '6513', '03020121'],
  [tr('Вторая скала','Second cliff'), 58, 4, 114, 0, '1460501270534060', '3614', '01221032'],
  [tr('Блеск породы','Vein of gold'), 63, 0, 102, 1, '4052010637043010', '1462', '01232021'],
  [tr('Зал под горой','Mountain hall'), 60, 4, 95, 3, '5043015070013080', '4351', '01020302'],
  [tr('Натянутые снасти','Rigging'), 64, 3, 119, 2, '1234085065014070', '1642', '01212032'],
  [tr('Тяжёлые цепи','Heavy chains'), 56, 2, 92, 0, '3105610300146105', '5126', '03231013'],
  [tr('Красный коралл','Red coral'), 63, 0, 81, 1, '5070610403080350', '2641', '02102321'],
  [tr('На глубине','Down below'), 58, 1, 121, 3, '1034052470516030', '1645', '01323210'],
  [tr('Кожаные крылья','Leather wings'), 60, 2, 116, 2, '3074037650120140', '3256', '02123210'],
  [tr('Одинокая свеча','Solitary candle'), 61, 4, 82, 0, '6002403010050840', '1647', '03120213'],
  [tr('Малый колокол','Small bell'), 65, 3, 120, 1, '8302051051034080', '1524', '03213021'],
  [tr('Дозор филина','Owl watch'), 62, 2, 102, 3, '4065103002760105', '3174', '01230210'],
  [tr('Шестерни','Gear train'), 60, 1, 124, 2, '1550410355026040', '1542', '01203102'],
  [tr('Два полюса','Twin poles'), 64, 3, 106, 1, '5017601070240130', '6412', '03012031'],
  [tr('Казна','Treasury'), 59, 0, 110, 0, '2034010567021035', '5341', '03120302'],
  [tr('Запальная нить','Fuse cord'), 57, 4, 127, 3, '1305501305128750', '4163', '02120312'],
  [tr('Рыжая пыль','Rust dust'), 56, 1, 105, 0, '6050260534025010', '6341', '03120312'],
  [tr('Высеченный огонь','Struck fire'), 63, 2, 125, 2, '1304014530780605', '1647', '02320103'],
  [tr('Пепельное перо','Ash feather'), 65, 3, 88, 1, '8705103060540203', '5146', '03210123'],
  [tr('Огненная река','River of fire'), 60, 4, 123, 3, '1705017045036510', '4165', '01203032'],
  [tr('Две орбиты','Binary orbits'), 64, 3, 116, 1, '8035164050160302', '1536', '03201023'],
  [tr('Пространство','Space between'), 58, 2, 109, 0, '6030108402307104', '3145', '02302013'],
  [tr('Тысяча крыльев','Thousand wings'), 57, 1, 129, 2, '1850130650324040', '4261', '01232310'],
  [tr('Уход солнца','Setting sun'), 60, 4, 118, 3, '7014065021805601', '1635', '03210321'],
]
// Each chapter has a call. The finale determines its answer, the first
// spell supplies the rhythm underneath. Both movements share these cues.
const calls = ['10350750','60302150','50120304','20605830','40405062',
  '50203076','30260501','15502304','60320870','30856012']
const answers = ['60503010','02357105','40640310','20560703',
  '07041305','58702031','30350620','80150301']
const changes = ['1534','6415','1451','6315','2415','1342','6154','4153','5314','2165']
const pulses = ['02130231','01320112','03212301','01302312','02031231','03120132','01232021','02310321']
for (const { name, index, opening, finale } of legends) {
  const chapter = Math.floor((index - 80) / 8)
  const title = tr('Легенда · ', 'Legend · ') + name
  scores.push([title, 55 + (opening * 3 + finale) % 11, (chapter + finale) % 5,
    97 + chapter * 2 + finale * 2, opening % 4, calls[chapter] + answers[finale], changes[opening], pulses[finale]])
}
// A low, dotted march for stone and an ascending flight for the dragons.
// Each region has its own theme. The attack supplies the second phrase.
const marches = ['10104503','30513020','50100436','40302720','50704103','20502530','10401052','60650320','70107053','80301740']
const flights = ['35010786','24037108','50210678','35702468','60430758','50236705','57310486','60438507','31506387','40860375']
const endings = ['30071510','64030021','50710543','02103760','20740403','04510320','10703210','76020351']
for (const { name, tier, map, opening, finale } of [...stoneLords,...skyLords]) {
  const region = Math.floor((map-1)/10)
  const sky = tier === 3
  const theme = (sky ? flights : marches)[region]
  const answer = sky ? [...endings[finale]].reverse().join('') : endings[finale]
  scores.push([name,(sky ? 62 : 52) + opening, (opening + region) % 5,
    (sky ? 114 : 88) + region + finale * 2, (tier + opening) % 4, theme + answer, changes[opening], pulses[finale]])
}
// Short plucks, low syncopation, ascending calls and a suspended bell
// answer. Keep scores as seeds until the corresponding duel is selected.
const refrains = [
  ['30200145','52003104','40500371','20563010','41206072','60325014','35061042','42007631'],
  ['11050360','40206501','60104602','13105702','20405113','14020506','30621502','50713410'],
  ['12560876','20136785','34607863','51036875','23705897','13647860','41205786','35870964'],
  ['80501302','50702406','60302804','70405806','83020605','70501350','80351604','90504102'],
]
// A clan's call and the rhythm of its reply are shared. Its home
// region supplies the harmony and the manoeuvre changes the second bar.
const clanCalls = ['71050230','12430507','50807063','41004165','81034200','30307458','20640531','15701830']
const replies = ['34261007','50361502','75301420','12530208','30140265','50742061','80854107','70431052']
function clanScore(r) {
  const c = r.tier - 8, region = Math.floor((r.map-1)/10)
  const call = clanCalls[c]
  const lead = call.slice(region%4) + call.slice(0,region%4)
  return [r.name, [55,57,65,48,54,60,58,50][c]+r.opening, (region+c)%5,
    [118,101,92,81,124,130,94,105][c]+region+r.finale, (c+region)%4,
    lead + replies[r.finale], changes[region], pulses[(c+r.finale)%8]]
}
// The animal supplies the opening phrase, the second ability answers it.
// Day and night use different accents, bass movement and instruments.
const chants = [
  '40158703','63001532','38014057','20657103','70850219','10406735','43052801','68015403',
  '37045801','54012308','81240650','97035012','22078601','63240159','50386907','80130472',
]
const cadences = ['31074208','72150384','10532046','62841020','80461253','73259104','64003782','28150306']
// Four orchestrations, each with an eight-bar call for every weapon.
// The response and harmony follow the actual two moves on this map.
const fanfares=[
  ['51607432','70437015','83056104','07168023','52307604','60417032','81407056','31704602'],
  ['02856304','50316407','70321043','36014805','80542703','70462813','63208510','70251603'],
  ['80513406','61204378','03467031','15037802','46218305','30572064','27016483','41386702'],
  ['30762815','81205670','50148723','21463071','72316805','34065127','18063524','60825413'],
]
const elementAnswers=['74035201','60137802','30428651','04156270','61074823','70318502','86240371','12086407']
// One call per constellation and an answering figure per creature.
// The path and finale transpose and vary the mode of the two movements.
const skyCalls=['30145807','20531084','63010527','17830205','46107803','71405026','60512740','83047201']
const skyAnswers=['54120683','30517082','20318645','57604103','62817305','83076214','70206145','41835076']
function astralScore({name,sky,form,opening,finale}){
  const swing=(form+finale)%8
  const answer=skyAnswers[form]
  return [name,[52,48,54,49,51,46,53,47][sky]+opening,(sky+form+finale)%5,
    [132,85,120,110,146,101,135,93][sky]+form+finale,(sky+form)%4,
    skyCalls[sky]+answer.slice(swing)+answer.slice(0,swing),changes[opening],pulses[swing]]
}
function elementScore(r) {
  const {school,role,opening,finale}=r
  return [r.name,[46,52,48,54][school]+opening,(role+opening)%5,
    [123,90,104,134][school]+role+finale,(school+role)%4,
    fanfares[school][role]+elementAnswers[finale],changes[opening],pulses[(role+finale)%8]]
}
function eclipseScore(r) {
  const part = r.tier - 16
  const region = Math.floor((r.map-1)/10)
  const key = [54,46,49,59,61,64,52,47,51,60,48,57,50,62,55,49][part]
  const tempo = [112,88,124,94,121,135,90,103,127,81,98,123,89,132,110,93][part]
  return [r.name,key+r.opening,(region+part)%5,tempo+region+r.finale,(part+region)%4,
    chants[part]+cadences[r.finale],changes[(part+region)%10],pulses[(r.finale+part)%8]]
}
function mythScore(r) {
  const f = r.tier - 4, region = Math.floor((r.map-1)/10)
  const motif = [calls,marches,flights,calls][f][region]
  const theme = f === 3 ? [...motif].reverse().join('') : motif
  return [r.name,[57,49,61,55][f] + r.opening, (region+2*f+r.finale)%5,
    [104,83,120,92][f]+region+r.finale, [2,0,1,3][f], theme+refrains[f][r.finale],
    changes[r.opening],pulses[(r.finale+f)%8]]
}
const compose = ([title, key, mode, tempo, timbre, subject, roots, arp]) =>
  [0, 1].map(movement => {
    const pitch = d => key + scales[mode][(d + 70) % 7] + 12 * Math.floor(d / 7)
    const notesByBar = Array.from({ length: 16 }, (_, bar) => {
      const phrase = Math.floor(bar / 4)
      let base = Number(roots[(bar + (phrase === 2 ? 2 : 0)) % 4]) - 1
      if (base > 3) base -= 7
      if (bar === 14) base = -3
      if (bar === 15) base = 0
      const chord = [0, 2, 4, 7].map(n => pitch(base + n) - 12)
      const melody = Array.from({ length: 8 }, (_, k) => {
        if (bar === 15) return k === 0 ? pitch(7) : 0
        const n = Number(subject[(bar % 2) * 8 + (phrase === 2 ? 7 - k : k)])
        if (!n) return 0
        const degree = movement ? 9 - n : n - 1
        return pitch(degree + (bar % 4 >= 2 ? base : 0) + [0, 2, -2, 0][phrase])
      })
      return { chord, melody }
    })
    return { name: title + (movement ? ' · II' : ' · I'), notesByBar, bpm: tempo + movement * 8,
      voice: (timbre + movement) % 4, accent: 3 + tempo % 3, arpeggio: movement ? [...arp].reverse().join('') : arp }
  })
export const duelTracks = []
// Bound retained audio data on long gallery and practice sessions.
const recent = new Map()
for (const [index, seed] of [...scores,...mythFamilies.flat(),...clanRanks.flat(),...eclipseRanks.flat(),...elementRanks.flat(),...astralRanks.flat()].entries()) {
  Object.defineProperty(duelTracks,index,{enumerable:true, get() {
    if (!recent.has(index)) {
      if (recent.size === 12) recent.delete(recent.keys().next().value)
      recent.set(index, compose(Array.isArray(seed) ? seed : seed.astral ? astralScore(seed) : seed.tier>=32 ? elementScore(seed) : seed.tier>=16 ? eclipseScore(seed) : seed.tier>=8 ? clanScore(seed) : mythScore(seed)))
    }
    return recent.get(index)
  }})
}
