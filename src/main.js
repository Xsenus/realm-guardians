import { holiday, seasonalProduct } from './holiday.js'
import { quantity } from './products.js'
import { chapters, rules } from './campaign'
import { frontier, accessible, recordResult, summary, duration, mergeRecords, starCount } from './progress'
import './style.css'
import { View } from './scene'
import { Game, levels, types, stats, mods, towerStats, waveUnits, health, units, makePath } from './game'
import { definitions, heart, coin, swords, shield, meteor, star, icon } from './icons'
import { sound, setSound, mixLevels, setMix, scoreFrame } from './audio'
import { initPlatform } from './platform'
import { restore, snapshot } from './save'
import { Account, mergeProfiles } from './account'
import { createAds } from './ads'
import { canWatch, hasMarket, marketTitle, drawMarket } from './market'

let suspended = false
let platform, account, ads
let marketBusy = false
let fromPause = false
let changingLevel = false
let transferring = false
const saveKey = 'realm-battle-v1'
for (const event of ['contextmenu', 'dragstart', 'selectstart']) {
  document.addEventListener(event, (e) => e.preventDefault())
}

const $ = (s) => document.querySelector(s)
const canvas = $('#game')
let view
try {
  view = new View(canvas)
} catch (error) {
  $('#boot span').textContent =
    'Для игры нужен WebGL 2. Включите аппаратное ускорение или откройте игру в другом браузере.'
  $('#boot i').remove()
  throw error
}
const cost = (n) => `<span class="cost">${coin}${n}</span>`
const back = [
  '#649543',
  '#a35035',
  '#2385b7',
  '#8647b1',
  '#3b9168',
  '#ca822b',
  '#9e3a47',
  '#993888',
  '#0c9fbb',
  '#a35a26',
  '#4343af',
  '#b42843',
]
const hotkeys = '1234567890-='
const compact = matchMedia('(max-aspect-ratio: 6/5)')
const close = '<button aria-label="Закрыть" class="x">' + icon('close') + '</button>'
const card = (
  k,
  i,
) => `<button aria-label="${stats[k].name}, ${stats[k].cost} монет" data-type="${k}" class="card" data-group="${Math.floor(i / 4)}" style="--back:${back[i]}">
  <img src="${view.icons[k]}" alt=""><kbd>${hotkeys[i]}</kbd><span class="label">${stats[k].name}</span>${cost(stats[k].cost)}</button>`
document.body.insertAdjacentHTML(
  'beforeend',
  `
<div id="defs">${definitions}</div><div id="shade"></div>
<main id="hud">
  <div id="top">
    <button class="panel" id="level" aria-label="Выбор уровня" title="Выбор уровня">${shield}<div><small></small><span></span></div>${icon('down')}</button>
    <div id="resources" class="panel">
      <div title="Жизни замка">${heart}<span id="lives"></span></div>
      <div><button id="marketBtn" class="row" disabled title="Монеты">${coin}<span id="gold"></span><b aria-hidden="true">+</b></button></div>
      <div><button id="scout" class="row" aria-label="Состав волны" title="Состав волны">${swords}<span id="wave"></span></button></div>
    </div>
    <button id="holiday" hidden aria-label="Новогодняя скидка 20% до 31 декабря включительно"><b>❄</b> −20% <span>до 31.12</span></button>
    <div id="controls" class="row">
      <button id="sound" aria-label="Звук" title="Звук (M)" class="panel slot"></button>
      <button id="speed" aria-label="Скорость" title="Скорость игры (F)" class="panel slot">1×</button>
      <button id="pause" aria-label="Пауза" title="Пауза (Esc)" class="panel slot">${icon('pause')}</button>
    </div>
  </div>
  <div id="bottom">
    <button id="spell" aria-label="Метеорит"><span class="panel orb">${meteor}<span id="cool"></span><kbd>Q</kbd></span><span>Метеорит</span></button>
    <section id="shop" data-page="0" class="panel" aria-label="Башни">${types.map(card).join('')}<button id="swap" aria-label="Другие башни"><span>1/2</span>${icon('down')}</button></section>
    <button class="panel" id="launch">${icon('play')}Начать волну</button>
    <div id="progress" title="Время волны и оставшиеся враги" class="panel" hidden><span></span><span class="track"><i></i></span></div>
    <div id="tip" hidden></div><div id="hint" hidden></div>
  </div>
  <div id="inspect" hidden class="panel"></div><div id="toast" role="status" hidden></div>
</main>
<div id="modal" hidden><div class="dialog panel" role="dialog" aria-modal="true"></div></div>
`,
)
const modal = $('#modal'),
  dialog = $('.dialog'),
  inspect = $('#inspect'),
  tip = $('#tip'),
  hint = $('#hint')
let game,
  speed = 1,
  chosen = null,
  pad = -1,
  hover = -1,
  aim = null,
  focus = null,
  mode = '',
  toastTimer,
  muted = false,
  stars = levels.map(() => 0),
  records = {},
  sum = 0
try {
  muted = localStorage.getItem('realm-muted') === '1'
  records = mergeRecords(JSON.parse(localStorage.getItem('realm-records')))
  const prior = JSON.parse(localStorage.getItem('realm-stars'))
  stars = levels.map((_, i) => ([1, 2, 3].includes(prior?.[i]) ? prior[i] : 0))
} catch {}
function soundUI() {
  setSound(!muted && !suspended)
  $('#sound').innerHTML = icon(muted ? 'muted' : 'sound')
  $('#sound').setAttribute('aria-pressed', String(!muted))
}
soundUI()
function toast(message, duration = 1850) {
  clearTimeout(toastTimer)
  const el = $('#toast')
  el.textContent = message
  el.hidden = false
  toastTimer = setTimeout(() => (el.hidden = true), duration)
}
function profile() {
  return { time: Date.now(), stars: [...stars], records: { ...records }, battle: snapshot(game) }
}

function persist(urgent = false) {
  if (!game || !account?.active || transferring || account.retryDebit) return
  const data = profile()
  if (account.storageKey && !account.player) {
    data.unverified = true
    data.baseTime = account.baseTime
  }
  try {
    if (account.storageKey) localStorage.setItem(account.storageKey, JSON.stringify(data))
    else {
      if (data.battle) localStorage.setItem(saveKey, JSON.stringify(data.battle))
      else localStorage.removeItem(saveKey)
      if (urgent || !data.battle) {
        localStorage.setItem('realm-records', JSON.stringify(records))
        localStorage.setItem('realm-stars', JSON.stringify(stars))
      }
    }
  } catch {
    // A browser may explicitly disable local storage.
  }
  account.schedule(data, urgent)
}

function treasury() {
  if (account.owned.has('royal_treasury') && !game.treasury) {
    game.treasury = true
    game.gold += 100
  }
}

function updateMarket() {
  ads.setDisabled(!account.adSafe || account.owned.has('no_ads'))
  const button = $('#marketBtn')
  button.disabled = !hasMarket(account)
  button.title = button.disabled ? 'Монеты' : marketTitle(account)
  button.setAttribute('aria-label', button.title)
}

function updateBanner() {
  const desktop =
    innerWidth >= 850 &&
    matchMedia('(pointer: fine)').matches &&
    !platform.sdk?.deviceInfo?.isMobile?.() &&
    !platform.sdk?.deviceInfo?.isTablet?.()
  ads.banner(desktop && !changingLevel && ['campaign', 'won', 'lost'].includes(mode))
}

function openMarket() {
  if (!hasMarket(account) || marketBusy) return
  fromPause = mode === 'pause' || (mode === 'promo' && promoReturn)
  promoReturn = false
  show('market', marketTitle(account), game.level.name, '<div id="offers"></div>', [])
  drawMarket($('#offers'), account, game, '', trade)
}

async function trade(id) {
  if (marketBusy || mode !== 'market' || !account.active) return
  marketBusy = true
  if (id === 'resync' || (id === 'restore' && !account.player)) return location.reload()
  const reward = id === 'reward'
  const cash = id === 'withdraw'
  let message = ''
  transferring = cash
  if (!reward) platform.block('payment', true)
  try {
    if (reward) {
      if (!canWatch(account) || game.phase !== 'ready' || game.bonusWave === game.wave) return
      const grant = () => {
        if (!account.active || game.bonusWave === game.wave) return
        game.bonusWave = game.wave
        game.gold += 60
        sync()
        persist(true)
        message = 'К бою добавлено 60 монет.'
      }
      if (account.owned.has('no_ads')) grant()
      else if (!(await ads.rewarded(grant)))
        message = 'Видео не завершено или недоступно. Можно играть без бонуса.'
    } else if (cash) {
      if (await account.withdraw(profile())) {
        game.gold += 100
        game.reinforcements += 100
        message = 'Из резерва взято 100 монет.'
      } else message = 'Перевод недоступен. Проверьте резерв.'
    } else if (id === 'restore') {
      await account.refresh()
      message =
        account.available && !account.pending
          ? 'Покупки проверены.'
          : 'Проверка не завершена. Повторите позже.'
    } else {
      const result = await account.buy(id)
      message = {
        ok: quantity(id)
          ? 'В резерв добавлено ' + quantity(id) + ' монет.'
          : id === 'royal_treasury'
            ? 'Казна открыта. Добавлено 100 монет.'
            : 'Реклама в игре отключена.',
        pending: 'Для завершения нажмите «Восстановить покупки».',
        repriced: 'Цена изменилась. Проверьте новую стоимость перед покупкой.',
        unavailable: 'Товар временно недоступен.',
        cancelled: 'Оплата не подтверждена. Если деньги списались, восстановите покупки.',
        unknown: 'Проверьте оплату кнопкой «Восстановить покупки».',
      }[result]
    }
  } catch {
    message = 'Не удалось связаться с Яндексом. Проверьте соединение и повторите позже.'
  } finally {
    transferring = false
    marketBusy = false
    if (!reward) platform.block('payment', false)
    if (account.active && mode === 'market') {
      treasury()
      updateMarket()
      sync()
      if (!reward && !cash) persist(true)
      if (cash) persist()
      dialog.querySelector('h2').textContent = marketTitle(account)
      drawMarket($('#offers'), account, game, message, trade)
      dialog.scrollTop = 0
      dialog.querySelector('.x').focus({ preventScroll: true })
    }
  }
}

$('#marketBtn').onclick = openMarket

function init(index, saved = null) {
  dismiss()
  $('#toast').hidden = true
  sum = 0
  hover = -1
  aim = null
  const seasonal = holiday(platform.sdk)
  game = saved || new Game(index, onEvent, seasonal)
  game.sale = seasonal
  updatePrices()
  setGroup(0)
  treasury()
  view.load(game)
  for (const enemy of game.enemies) view.event('spawn', enemy)
  persist()
  $('#level small').textContent = 'Уровень ' + (index + 1)
  $('#level span').textContent = game.level.name
  clear()
  sync()
  if (index >= 10 && !saved)
    toast(
      index >= 90
        ? 'Вожак уничтожит замок одним прорывом!'
        : 'Испытания · ' + game.level.traits.map((t) => rules[t][0]).join(' · '),
      3800,
    )
  last = performance.now()
}
const atPad = (id) => game.towers.find((t) => t.id === id)
function sync() {
  $('#gold').textContent = game.gold
  $('#lives').textContent = game.lives
  $('#wave').innerHTML =
    'Волна <span>' +
    Math.min(game.level.waves, game.wave + (game.phase === 'ready' ? 1 : 0)) +
    '</span> / ' +
    game.level.waves
  $('#launch').hidden = game.phase !== 'ready'
  $('#progress').hidden = game.phase !== 'wave'
  document.querySelectorAll('.card').forEach((b) => {
    const k = b.dataset.type
    b.classList.toggle('poor', game.gold < game.price(k))
    b.classList.toggle('on', k === chosen)
  })
  $('#spell').classList.toggle('on', chosen === 'meteor')
  let text = ''
  if (chosen === 'meteor') text = 'Укажите место удара'
  else if (chosen) text = stats[chosen].name + ' · ' + stats[chosen].desc
  else if (pad >= 0) text = 'Выберите башню для постройки'
  hint.hidden = !text
  if (text) {
    hint.innerHTML = text + close
    hint.querySelector('button').onclick = clear
  }
  if (focus) info()
  progress()
}
function progress() {
  const cd = Math.ceil(game.cooldown)
  if ($('#cool').textContent !== (cd ? String(cd) : '')) {
    $('#cool').textContent = cd || ''
    $('#spell').classList.toggle('cool', cd > 0)
  }
  $('#spell').classList.toggle('ready', game.phase === 'wave' && !cd)
  if (game.phase !== 'wave') return
  const alive = game.enemies.length + game.queue.length
  const elapsed = Math.floor(game.waveFrames / 60)
  const clock = Math.floor(elapsed / 60) + ':' + String(elapsed % 60).padStart(2, '0')
  const label = clock + '　·　Врагов ' + alive
  if ($('#progress span').textContent !== label) {
    $('#progress span').textContent = label
    $('.track i').style.width = (1 - alive / game.total) * 100 + '%'
  }
}
function onEvent(key, o) {
  // Queue the save after the action has fully updated projectiles and enemies.
  if (['build', 'upgrade', 'sell', 'start', 'spell', 'wave', 'win', 'lose'].includes(key))
    queueMicrotask(() => persist(key === 'wave'))
  if (key === 'spawn' && o.type === 'boss') sound('boss')
  else if (key === 'impact') sound(o.type + 'Impact')
  else if (key === 'fire') sound(o.type)
  else if (key !== 'impact' && key !== 'spawn' && key !== 'hit') sound(key)
  if (['build', 'upgrade', 'sell'].includes(key)) view.place(o, key === 'sell')
  view.event(key, o)
  if (['start', 'wave', 'leak', 'kill', 'win', 'lose'].includes(key)) sync()
  if (key === 'leak') {
    $('#lives').parentElement.animate([{ transform: 'scale(1.25)', color: '#ff8275' }, {}], { duration: 410 })
    $('#shade').animate([{ boxShadow: 'inset 0 0 7vw #ff2e28a6' }, {}], { duration: 330 })
  }
  if (key === 'spawn' && o.type === 'boss') toast('Вожак вышел из портала!', 2000)
  if (key === 'wave') {
    if (chosen === 'meteor') clear()
    toast('Волна отбита!  +45 монет', 2650)
  }
  if (key === 'win' || key === 'lose') finish(key === 'win')
}
function clear() {
  canvas.style.cursor = 'default'
  focus = null
  pad = -1
  chosen = null
  inspect.hidden = true
  inspect.dataset.key = ''
  tip.hidden = true
  if (game) sync()
}
function updatePrices() {
  $('#holiday').hidden = !game.sale
  $('#shop').classList.toggle('sale', game.sale)
  for (const b of document.querySelectorAll('.card')) {
    const k = b.dataset.type
    const n = game.price(k)
    b.querySelector('.cost').innerHTML = (game.sale ? '<s>' + stats[k].cost + '</s>' : '') + coin + n
    b.setAttribute('aria-label', stats[k].name + ', ' + n + ' монет')
  }
}
for (const name of ['pointerdown', 'click', 'keydown', 'focus', 'pageshow'])
  window.addEventListener(
    name,
    () => {
      if (game && platform) checkSeason()
    },
    { capture: true },
  )
let seasonCheck = 0
function checkSeason() {
  if (!game || marketBusy) return
  const active = holiday(platform.sdk)
  if (active === game.sale) return
  game.sale = active
  updatePrices()
  clear()
  if (mode === 'atlas') atlas()
  if (mode === 'promo') endEvent()
  if (mode === 'market') drawMarket($('#offers'), account, game, '', trade)
  persist()
  toast(active ? 'Новогодняя скидка −20%' : 'Новогодняя акция завершена', 3400)
}
let promoReturn = false
function endEvent() {
  if (promoReturn) {
    promoReturn = false
    pause()
  } else dismiss()
}
function eventDetails() {
  if (!game.sale) return
  const saleShop = account.catalog.length === 6 && account.catalog.every(seasonalProduct)
  show(
    'promo',
    'Новогодний дозор',
    'Стражи рубежа · Событие',
    '<div class="snowcase"><b>−20%</b><span>до 31 декабря включительно</span></div><p>Стройте и улучшайте любые башни за 80% обычной цены. Скидка уже учтена на всех 100 картах.</p>' +
      (saleShop ? '<p>На все шесть товаров в магазине тоже действует скидка 20%.</p>' : '') +
      '<p>Акция закончится 1 января 2027 года в 00:00 по Москве. Башни в текущем бою сохранятся.</p>',
    [['К обороне', 'play', endEvent, true], ...(saleShop ? [[marketTitle(account), 'bag', openMarket]] : [])],
  )
}
$('#holiday').onclick = eventDetails
function groupSize() {
  return compact.matches ? 4 : 6
}
function setGroup(group) {
  const size = groupSize(),
    pages = Math.ceil(types.length / size)
  const current = group % pages
  $('#shop').dataset.page = String(current)
  $('#swap span').textContent = current + 1 + '/' + pages
  $('#swap').setAttribute(
    'aria-label',
    'Башни, набор ' + (current + 1) + ' из ' + pages + '. Следующий набор',
  )
  document.querySelectorAll('.card').forEach((b, i) => (b.hidden = Math.floor(i / size) !== current))
}
compact.addEventListener('change', () =>
  setGroup(chosen && types.includes(chosen) ? Math.floor(types.indexOf(chosen) / groupSize()) : 0),
)
$('#swap').onclick = () => {
  chosen = null
  setGroup(1 + Number($('#shop').dataset.page))
  sound('click')
  sync()
}
function choose(type) {
  setGroup(Math.floor(types.indexOf(type) / groupSize()))
  tip.hidden = true
  if (chosen === type) return clear()
  if (game.gold < game.price(type)) {
    toast('Не хватает монет: нужно ещё ' + (game.price(type) - game.gold))
    return
  }
  sound('click')
  if (pad >= 0) {
    game.build(pad, type)
    clear()
    return
  }
  clear()
  chosen = type
  sync()
}
function select(id) {
  tip.hidden = true
  const t = atPad(id)
  if (t) {
    if (focus === t) return clear()
    clear()
    focus = t
    info()
    sound('click')
  } else if (chosen) {
    if (!game.build(id, chosen)) toast('Не хватает монет')
    clear()
  } else {
    sound('click')
    pad = id === pad ? -1 : id
    focus = null
    inspect.hidden = true
    sync()
  }
}
function info() {
  const t = focus,
    k = t.type,
    price = game.upgradePrice(t)
  const next = towerStats(k, Math.min(t.lvl + 1, 3))
  inspect.hidden = false
  const key = [t.id, t.lvl, t.mod, price, game.gold >= price].join()
  if (inspect.dataset.key !== key || inspect.dataset.type !== k) {
    inspect.dataset.key = key
    inspect.dataset.type = k
    const desc = t.mod
      ? {
          frost: t.mod === 2 ? 'Замедляет врагов на 70%' : t.desc,
          storm: t.mod === 1 ? 'Молния поражает до пяти целей' : t.desc,
          venom: t.mod === 2 ? 'Яд наносит 150% урона в секунду в течение 3 с' : t.desc,
          rune: t.mod === 2 ? 'Метка на 4 с усиливает урон по цели на 85%' : t.desc,
        }[k] || t.desc
      : t.desc
    const hit = k === 'solar' && t.mod === 1 ? (t.damage * 1.2).toLocaleString('ru') : t.damage
    inspect.innerHTML = `${close}<h3 style="color:${t.color}">${t.name}</h3><small>УРОВЕНЬ ${t.lvl} / 3</small>
      <p>${desc}</p><p>Урон ${hit}${price ? ' → ' + next.damage : ''} · Радиус ${t.range.toFixed(1)}</p>
      ${price ? `<button id="upgrade" class="button primary" ${game.gold < price ? 'disabled' : ''}>Улучшить ${cost(price)}</button>` : ''}
      ${t.mod ? `<p class="talent"><b>${mods[k][t.mod - 1][0]}</b> · ${mods[k][t.mod - 1][1]}</p>` : t.lvl === 3 ? `<small>ВЫБЕРИТЕ ОДИН БОНУС</small>${mods[k].map(([name, text], i) => `<button class="talent" data-mod="${i + 1}"><b>${name}</b>${text}</button>`).join('')}` : ''}
      <button id="sell" class="button">Продать ${cost(Math.floor(t.spent * 0.7))}</button>`
    inspect.querySelector('.x').onclick = clear
    if (price)
      $('#upgrade').onclick = () => {
        if (game.upgrade(t)) sync()
      }
    inspect.querySelectorAll('[data-mod]').forEach(
      (b) =>
        (b.onclick = () => {
          if (game.specialize(t, +b.dataset.mod)) sync()
        }),
    )
    $('#sell').onclick = () => {
      game.sell(t)
      clear()
    }
  }
  const [x, y] = view.screen(t.x, t.z, 1),
    w = inspect.offsetWidth,
    h = inspect.offsetHeight,
    gap = view.px * 1.18
  const X = x + w + gap < innerWidth - 8 ? x + gap : x - gap - w
  const top = $('#resources').getBoundingClientRect().bottom + 8
  const bot = $('#shop').getBoundingClientRect().top - 8
  inspect.style.left = Math.max(8, Math.min(innerWidth - w - 8, X)) + 'px'
  inspect.style.top = Math.max(top, Math.min(bot - h, y - h / 2)) + 'px'
}
function closest(x, y) {
  let best = -1,
    d = Infinity
  game.level.pads.forEach(([a, b], i) => {
    const t = atPad(i),
      [u, v] = view.screen(a, b, t ? 0.94 : 0.29)
    const dist = Math.hypot(u - x, Math.max(0, Math.abs(v - y) - (t ? 0.46 : 0) * view.px))
    if (dist < d && dist < Math.max(view.px * 1.04, 18)) {
      d = dist
      best = i
    }
  })
  return best
}
function point(e) {
  hover = closest(e.clientX, e.clientY)
  aim = view.ground(e.clientX, e.clientY)
  canvas.style.cursor = chosen === 'meteor' ? 'crosshair' : hover >= 0 ? 'pointer' : 'default'
}
canvas.onpointermove = point
canvas.onpointerleave = () => {
  hover = -1
  aim = null
}
canvas.oncontextmenu = (e) => {
  e.preventDefault()
  clear()
}
canvas.onclick = (e) => {
  if (mode) return
  point(e)
  if (chosen === 'meteor') {
    game.spell(aim.x, aim.z)
    clear()
  } else if (hover >= 0) select(hover)
  else clear()
  if (e.pointerType === 'touch') hover = -1
}
function tooltip(el, text) {
  el.onpointerenter = (e) => {
    if (e.pointerType !== 'mouse' || mode || chosen || pad >= 0) return
    tip.innerHTML = text
    tip.hidden = false
  }
  el.onpointerleave = () => (tip.hidden = true)
}
document.querySelectorAll('.card').forEach((b) => {
  const k = b.dataset.type,
    s = stats[k]
  // A card can be tapped first or dragged directly onto a free pad.
  let press = null,
    dragging = false,
    ignoreClick = false
  b.onpointerdown = (e) => {
    ignoreClick = false
    if (e.button !== 0 || game.gold < game.price(k) || !e.isPrimary) return
    press = { x: e.clientX, y: e.clientY }
    b.setPointerCapture(e.pointerId)
  }
  b.onpointermove = (e) => {
    if (!press || !e.isPrimary) return
    if (!dragging && Math.hypot(e.clientX - press.x, e.clientY - press.y) > 9) {
      dragging = true
      clear()
      chosen = k
      sync()
    }
    if (dragging) point(e)
  }
  b.onpointerup = (e) => {
    if (!e.isPrimary) return
    if (dragging) {
      point(e)
      if (!mode && hover >= 0 && !atPad(hover)) game.build(hover, k)
      hover = -1
      ignoreClick = true
      clear()
    }
    press = null
    dragging = false
  }
  b.onpointercancel = () => {
    if (dragging) clear()
    press = null
    dragging = false
    hover = -1
  }
  b.onclick = (e) => {
    if (ignoreClick && e.detail) ignoreClick = false
    else choose(k)
  }
  tooltip(
    b,
    `<strong>${s.name}</strong> · ${s.desc}<br>Урон ${s.damage} · Радиус ${s.range.toFixed(1)} · Раз в ${s.delay} с`,
  )
})
tooltip($('#spell'), '<strong>Метеорит</strong> · Удар по области<br>Выберите точку на дороге')
$('#spell').onclick = () => {
  if (chosen === 'meteor') return clear()
  if (game.phase !== 'wave') {
    toast('Метеорит доступен во время волны')
    return
  }
  if (game.cooldown) {
    toast('Перезарядка: ' + Math.ceil(game.cooldown) + ' с')
    return
  }
  clear()
  chosen = 'meteor'
  sound('click')
  sync()
}
$('#launch').onclick = () => {
  clear()
  $('#toast').hidden = true
  game.start()
}
$('#speed').onclick = () => {
  speed = speed === 1 ? 2 : speed === 2 ? 3 : 1
  $('#speed').textContent = speed + '×'
  $('#speed').classList.toggle('fast', speed !== 1)
  sound('click')
}
$('#sound').onclick = () => {
  muted = !muted
  soundUI()
  sound('click')
  try {
    localStorage.setItem('realm-muted', muted ? '1' : '0')
  } catch {}
}
$('#level').onclick = () => {
  sound('click')
  campaign()
}
$('#pause').onclick = () => {
  sound('click')
  pause()
}

const intel = {
  goblin: ['Гоблин', 'Идёт в строю. Пушка накрывает сразу нескольких.'],
  runner: ['Лис', 'Быстро бежит. Ледяная башня его замедлит.'],
  guard: ['Латник', 'Медленный и живучий. Нужен долгий обстрел.'],
  mage: ['Колдун', 'Быстро движется. Перекройте выход ударом по площади.'],
  boss: ['Вожак', 'Огромный запас здоровья. Замедление действует меньше секунды.'],
}
function conditions() {
  if (!game.level.traits.length) return ''
  return (
    '<div class="conditions">' +
    (game.level.index >= 90 ? '<b>Любой прорыв вожака уничтожит замок.</b>' : '') +
    game.level.traits
      .map(
        (k) =>
          `<div><b>${rules[k][0]}</b> · ${k === 'siege' && game.level.index >= 90 ? 'Вожак отнимает 20 жизней, остальные враги — на одну больше обычного' : rules[k][1]}</div>`,
      )
      .join('') +
    '</div>'
  )
}
function viewWave() {
  sound('click')
  const n = game.wave + (game.phase === 'ready' ? 1 : 0)
  const enemies = waveUnits(game.level, n)
  const counts = Object.keys(intel)
    .map((k) => [k, enemies.filter((type) => k === type).length])
    .filter(([, amount]) => amount)
  const list = counts
    .map(([k, a]) => {
      const [name, desc] = intel[k]
      return `<div class="unit"><img alt="" src="${view.portraitOf(k)}"><div><span>${name} × ${a}</span> · ${health(k, game.level.index, n)} ОЗ<small>${desc}</small></div><div class="row">${heart}−${k === 'boss' && game.level.index >= 90 ? 20 : game.traits.has('siege') ? (k === 'boss' ? 10 : units[k][3] + 1) : units[k][3]}</div></div>`
    })
    .join('')
  const ready = game.phase === 'ready'
  show(
    'scout',
    'Волна ' + n + ' из ' + game.level.waves,
    game.level.name,
    '<p>Всего врагов: ' + enemies.length + ' · Потери при прорыве указаны справа</p>' + list + conditions(),
    [
      [
        ready ? 'Начать волну' : 'Продолжить',
        'play',
        () => {
          dismiss()
          if (ready) $('#launch').click()
        },
        true,
      ],
    ],
  )
}
$('#scout').onclick = viewWave
tooltip($('#launch'), 'Нажмите на счётчик волны, чтобы изучить врагов')
function dismiss() {
  mode = ''
  ads.banner(false)
  modal.hidden = true
  $('#hud').inert = false
  canvas.focus({ preventScroll: true })
}
function backModal() {
  if (marketBusy || changingLevel) return
  if (mode === 'promo') return endEvent()
  if (mode === 'market' && account.retryDebit) {
    toast('Сохранение приостановлено. Проверьте перевод в магазине.', 5500)
  }
  if (
    (mode === 'campaign' && bookReturn === 'pause') ||
    mode === 'mixer' ||
    mode === 'atlas' ||
    mode === 'help' ||
    (mode === 'market' && fromPause)
  )
    pause()
  else if (mode === 'confirm') previous()
  else if (mode === 'campaign' && ['won', 'lost'].includes(game.phase)) finish(game.phase === 'won')
  else if (!['won', 'lost'].includes(mode)) dismiss()
}
function show(key, title, sub, body, actions, closable = true) {
  platform?.gameplay(false)
  persist(key === 'won' || key === 'lost')
  mode = key
  updateBanner()
  modal.hidden = false
  $('#hud').inert = true
  dialog.className = 'panel dialog ' + key
  dialog.innerHTML =
    (closable ? close : '') +
    `<span class="kicker">${sub}</span><h2>${title}</h2>` +
    body +
    actions
      .map(
        ([name, svg, action, primary], i) =>
          `<button data-action="${i}" class="button ${primary ? 'primary' : ''}">${icon(svg)}${name}</button>`,
      )
      .join('')
  if (closable) dialog.querySelector('.x').onclick = backModal
  dialog.querySelectorAll('[data-action]').forEach(
    (b) =>
      (b.onclick = () => {
        sound('click')
        actions[b.dataset.action][2]()
      }),
  )
  dialog.scrollTop = 0
  dialog.querySelector('button')?.focus({ preventScroll: true })
}
modal.onclick = (e) => {
  if (e.target === modal) backModal()
}
const mapButton = ['Выбрать уровень', 'map', campaign]
let previous
function loadLevel(index) {
  if (!accessible(stars, index)) return
  if (
    ['won', 'lost'].includes(game.phase) ||
    (!game.wave &&
      game.towers.length === game.level.built.length &&
      game.gold === game.level.startGold + (game.treasury ? 100 : 0))
  )
    return init(index)
  previous = mode === 'campaign' ? () => campaign(page) : pause
  show(
    'confirm',
    'Начать заново?',
    levels[index].name,
    '<p>Текущий бой и его монеты будут потеряны. Звёзды за пройденные уровни сохранятся.</p>',
    [
      ['Начать', 'play', () => init(index), true],
      ['Отмена', 'close', previous],
    ],
  )
}
function pause() {
  show('pause', 'Пауза', game.level.name, '', [
    ['Продолжить', 'play', dismiss, true],
    ['Заново', 'restart', () => loadLevel(game.level.index)],
    mapButton,
    ...(hasMarket(account) ? [[marketTitle(account), 'bag', openMarket]] : []),
    ['Статистика', 'chart', () => campaign(game.level.chapter, true)],
    ['Башни', 'tower', atlas],
    ['Звук и музыка', 'sound', mixer],
    ['Как играть', 'help', help],
  ])
}
function mixer() {
  const channels = [
    ['music', 'Музыка'],
    ['effects', 'Звуки боя и меню'],
  ]
  show(
    'mixer',
    'Звук и музыка',
    'Настройки',
    channels
      .map(
        ([name, label]) =>
          '<label class="mix">' +
          label +
          '<output id="' +
          name +
          'Val">' +
          mixLevels[name] +
          '%</output><input id="' +
          name +
          '" type="range" min="0" max="100" value="' +
          mixLevels[name] +
          '"></label>',
      )
      .join('') + '<p>Клавиша M включает или выключает весь звук.</p>',
    [
      [
        muted ? 'Включить звук' : 'Выключить звук',
        muted ? 'muted' : 'sound',
        () => {
          $('#sound').click()
          mixer()
        },
      ],
      ['Готово', 'play', pause, true],
    ],
  )
  for (const [name] of channels) {
    const el = $('#' + name)
    el.oninput = () => {
      setMix(name, +el.value)
      $('#' + name + 'Val').textContent = el.value + '%'
    }
    el.onchange = () => sound(name === 'effects' ? 'build' : 'click')
  }
}
function help() {
  show(
    'help',
    'Как играть',
    'Стражи рубежа',
    `
    <p>Не дайте врагам добраться от фиолетового портала до замка. Каждый прорыв отнимает жизни.</p>
    <p>Нажмите на <b>+</b> и выберите башню. Она стреляет сама. Нажмите на неё, чтобы улучшить или продать за 70% цены.</p>
    <p><b>Метеорит</b> бьёт по выбранному месту с небольшой задержкой. Перезарядка занимает 24 секунды боя, при затмении — 32 секунды.</p>
    <p>Сохраните <b>20 жизней</b> для трёх звёзд или хотя бы 10 для двух.</p>
    <p>Победа открывает следующую карту. Нажмите на счётчик волн, чтобы узнать состав отряда и испытания. На уровнях 91–100 вожак уничтожит замок одним прорывом.</p>
    <p>У каждой башни есть две специализации. На третьем уровне выберите одну. Переключайте наборы башен стрелкой на панели.</p>
    <p>1–9, 0, −, = · Башни &nbsp; Q · Метеорит<br>Пробел · Начать волну / Пауза<br>F · Скорость &nbsp; M · Звук</p>`,
    [['Назад', 'play', pause, true]],
  )
}
function starRow(n) {
  return (
    '<div class="stars">' +
    [1, 2, 3].map((i) => (i <= n ? star : star.replace('<svg', '<svg class="dim"'))).join('') +
    '</div>'
  )
}
function miniMap(l) {
  const [bg, shade, edge] = [
    ['#9dcf4d', '#35965a', '#18663e'],
    ['#e7b852', '#b16d32', '#7c4729'],
    ['#d9ecf8', '#70a3c5', '#427696'],
    ['#eeb2ba', '#bd627f', '#993764'],
    ['#67adb0', '#4e5b93', '#303566'],
    ['#ffe6ac', '#db8053', '#218586'],
    ['#6dddb7', '#296679', '#21794b'],
    ['#ed905a', '#93412e', '#651f2c'],
    ['#b39de5', '#694c8d', '#422c77'],
    ['#c15f6c', '#561832', '#301441'],
  ][l.theme]
  let seed = l.index + 382
  const rnd = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
  const scaled = l.path.map((p) => p.map((v) => v / l.scale))
  const road = makePath(scaled),
    path = []
  for (let d = 0; d <= road.len; d += 0.26) {
    const [x, z] = road.at(d)
    path.push(Math.round((x + 13) * 6) + ',' + Math.round((z + 7) * 6))
  }
  let trees = ''
  for (let i = 0; i < 91; i++) {
    const x = rnd() * 26 - 13,
      z = rnd() * 14 - 7
    if (road.distance(x, z) < 1.65 || (Math.abs(z) < 5 && Math.abs(x) < 10 && rnd() < 0.63)) continue
    const size = (0.4 + rnd() * 0.68).toFixed(1)
    trees += `<path transform="translate(${Math.round((x + 13) * 6)} ${Math.round((z + 7) * 6)})scale(${size})" fill="${i % 2 ? shade : edge}" d="M-5 3l3-5h-2l4-7 4 7H2l3 5z"/>`
  }
  const [[x, z]] = scaled,
    [a, b] = scaled.at(-1)
  const river = l.index === 8 ? 28 : 124
  return `<svg class="mini" viewBox="0 0 156 84" preserveAspectRatio="none">
    <defs><radialGradient id="meadow${l.index}" r=".72"><stop stop-color="${bg}"/><stop offset="1" stop-color="${shade}"/></radialGradient></defs>
    <rect width="156" height="84" fill="url(#meadow${l.index})"/>
    <path d="M${river} -5c-18 36 16 50 0 95" stroke="#36bee2" stroke-width="8" fill="none"/>
    ${trees}
    <polyline points="${path.join(' ')}" stroke="#ab713c" stroke-linecap="round" stroke-linejoin="round" stroke-width="12" fill="none"/>
    <polyline points="${path.join(' ')}" stroke="#ffda90" stroke-linecap="round" stroke-linejoin="round" stroke-width="9" fill="none"/>
    <g transform="translate(${(x + 13) * 6} ${(z + 7) * 6})"><circle r="7" fill="#8635c9" stroke="#4a235b" stroke-width="3"/><circle r="4" fill="#451065" stroke="#ec98ff" stroke-width="2"/></g>
    <g transform="translate(${(a + 13) * 6} ${(b + 7) * 6})"><path fill="#ffe8b7" stroke="#623f42" stroke-width="1.5" d="M-9 5V-6h4v3h2v-6h6v6h2v-3h4v11Z"/>
    <path fill="#1958bf" d="M-5-8l5-8 5 8ZM-11-5l4-7 4 7ZM3-5l4-7 4 7Z"/><path fill="#654552" d="M-2 5V2a2 2 0 0 1 4 0v3Z"/></g>
  </svg>`
}
let page = 0,
  listStats = false,
  bookReturn = ''
function campaign(part = game.level.chapter, statsTab = false) {
  if (mode !== 'campaign' && mode !== 'confirm') bookReturn = mode
  page = Math.max(0, Math.min(9, part))
  listStats = statsTab
  const info = summary(records, stars)
  const cards = levels.slice(page * 10, page * 10 + 10)
  const next = frontier(stars)
  const nav = `<div class="booknav">
   <button data-turn="-1" aria-label="Предыдущая глава" ${page ? '' : 'disabled'}>${icon('down')}</button>
   <button id="chapter" aria-expanded="false">Глава ${page + 1} · ${chapters[page]} ${icon('down')}</button>
   <button data-turn="1" aria-label="Следующая глава" ${page < 9 ? '' : 'disabled'}>${icon('down')}</button></div>
   <div id="chapters" hidden>${chapters.map((title, i) => `<button data-chapter="${i}" class="${i === page ? 'active' : ''}">${i + 1}. ${title}</button>`).join('')}</div>`
  const tabs = `<div class="booktabs"><button id="mapTab" class="${!statsTab ? 'active' : ''}">${icon('map')} Карты</button><button id="statsTab" class="${statsTab ? 'active' : ''}">${icon('chart')} Статистика</button></div>`
  const list = cards
    .map((l) => {
      const i = l.index
      const open = accessible(stars, i)
      return `<button data-lvl="${i}" ${open ? '' : 'disabled'} aria-label="${i + 1}. ${l.name}${open ? '' : ', закрыто'}" class="${i === game.level.index ? 'current' : ''} ${next === i && !stars[i] ? 'next' : ''}">
    ${miniMap(l)}<small>${i + 1}</small>${open ? '' : icon('lock')}<span>${l.name}</span>${starRow(stars[i] || 0)}</button>`
    })
    .join('')
  const rows = cards
    .map((l) => {
      const r = records[l.index] || {}
      return `<tr><td>${l.index + 1}. ${l.name}</td><td>${stars[l.index] || '–'}</td><td>${r.wins || 0}/${r.defeats || 0}</td><td>${r.wave || '–'}</td><td>${r.kills || 0}</td><td>${r.lives || '–'}</td><td>${duration(r.best)}</td></tr>`
    })
    .join('')
  const metrics = [
    ['Победы', info.wins],
    ['Поражения', info.defeats],
    ['Без бонусов', info.clean],
    ['Враги', info.kills],
    ['Постройки', info.builds],
    ['Метеориты', info.casts],
  ]
  const statsBody = `<div class="metrics">${metrics.map(([k, n]) => `<div><strong>${n}</strong>${k}</div>`).join('')}</div>
     <div class="ledgertable"><table><thead><tr><th>Карта</th><th>${star}</th><th>В/П</th><th>Волна</th><th>Враги</th><th>${heart}</th><th>Время</th></tr></thead><tbody>${rows}</tbody></table></div>
     <p>В/П — победы и поражения. В таблице учтены завершённые бои, лучшая волна, максимум жизней при победе и самое быстрое прохождение по игровому времени.</p>`
  const footer = `<div class="bookfoot">${info.completed === 100 ? 'Все карты пройдены!' : `<button id="frontier">К уровню ${next + 1} · ${levels[next].name}</button>`}</div>`
  show(
    'campaign',
    'Кампания',
    `Пройдено ${info.completed} / 100　·　Звёзды ${info.total} / 300`,
    tabs + nav + (statsTab ? statsBody : '<div class="levels">' + list + '</div>') + footer,
    [],
  )
  $('#chapter').onclick = () => {
    $('#chapters').hidden = !$('#chapters').hidden
    $('#chapter').setAttribute('aria-expanded', String(!$('#chapters').hidden))
  }
  $('#mapTab').onclick = () => campaign(page, false)
  $('#statsTab').onclick = () => campaign(page, true)
  if ($('#frontier'))
    $('#frontier').onclick = () => {
      if (next === game.level.index && !['won', 'lost'].includes(game.phase)) dismiss()
      else loadLevel(next)
    }
  dialog
    .querySelectorAll('[data-turn]')
    .forEach((b) => (b.onclick = () => campaign(page + Number(b.dataset.turn), listStats)))
  dialog
    .querySelectorAll('[data-chapter]')
    .forEach((b) => (b.onclick = () => campaign(+b.dataset.chapter, listStats)))
  dialog.querySelectorAll('[data-lvl]').forEach(
    (b) =>
      (b.onclick = () => {
        sound('click')
        const i = +b.dataset.lvl
        if (i === game.level.index && !['won', 'lost'].includes(game.phase)) dismiss()
        else loadLevel(i)
      }),
  )
}
function atlas() {
  const cards = types
    .map((k) => {
      const s = stats[k]
      return `<article><img alt="" src="${view.icons[k]}"><div><h3 style="color:${s.color}">${s.name} ${cost(game.price(k))}</h3><p>${s.desc}</p>
     ${mods[k].map(([name, desc]) => `<small><b>${name}</b> · ${desc}</small>`).join('')}</div></article>`
    })
    .join('')
  show(
    'atlas',
    'Башни',
    'Справочник',
    `<p>На третьем уровне башни выберите одну из двух бесплатных специализаций. Выбор действует до продажи башни.</p><section>${cards}</section>`,
    [['Назад', 'play', pause, true]],
  )
}
async function leaveResult(action) {
  if (changingLevel) return
  changingLevel = true
  try {
    await ads.interstitial()
  } finally {
    changingLevel = false
    if (account.active) action()
  }
}

function finish(won) {
  clear()
  const i = game.level.index,
    n = starCount(game.lives)
  if (!game.recorded) game.newBest = recordResult(records, stars, game)
  const actions = [['Повторить', 'restart', () => init(i), !won], mapButton]
  if (won && i < levels.length - 1) actions.unshift(['Следующий уровень', 'play', () => init(i + 1), true])
  show(
    won ? 'won' : 'lost',
    won ? 'Победа!' : 'Замок пал',
    game.level.name,
    (won ? starRow(n) : '') +
      `<p>Волна ${game.wave} из ${game.level.waves} · Врагов побеждено: ${game.kills}<br>Жизни замка: ${game.lives} / 20 · ${duration(game.frames)}</p>` +
      (game.newBest ? '<p><b>Лучшее время на карте!</b></p>' : '') +
      (won && i < 99 ? `<p>Дальше · ${i + 2}. ${levels[i + 1].name}</p>` : '') +
      (won && levels.every((_, j) => stars[j]) ? '<p><b>Вся кампания пройдена!</b></p>' : ''),
    actions.map(([label, svg, action, primary]) => [label, svg, () => leaveResult(action), primary]),
    false,
  )
}
window.addEventListener('keydown', (e) => {
  if (!game || suspended || e.repeat || e.ctrlKey || e.altKey || e.metaKey) return
  if (e.code === 'Space') e.preventDefault()
  if (mode) {
    if (e.code === 'Escape' || (e.code === 'Space' && mode === 'pause')) backModal()
    return
  }
  if (e.code === 'Escape') return chosen || pad >= 0 || focus ? clear() : pause()
  if (e.code === 'Space') return game.phase === 'ready' ? $('#launch').click() : pause()
  const hotkey = /^Digit[0-9]$/.test(e.code)
    ? e.code.slice(-1)
    : e.code === 'Minus'
      ? '-'
      : e.code === 'Equal'
        ? '='
        : null
  if (hotkey) choose(types[hotkeys.indexOf(hotkey)])
  const id = { KeyQ: '#spell', KeyM: '#sound', KeyF: '#speed', KeyP: '#pause' }[e.code]
  if (id) $(id).click()
})
let last = performance.now()
let checkpoint = last
async function boot() {
  platform = await initPlatform((paused) => {
    suspended = paused
    setSound(!muted && !suspended)
    if (paused) persist(true)
    last = performance.now()
  })
  const sdk = platform.sdk
  ads = createAds(sdk?.adv, platform.block)
  account = new Account(sdk, import.meta.env.MODE === 'yandex')
  if (sdk?.EVENTS?.ACCOUNT_SELECTION_DIALOG_OPENED && sdk.EVENTS.ACCOUNT_SELECTION_DIALOG_CLOSED) {
    sdk.on(sdk.EVENTS.ACCOUNT_SELECTION_DIALOG_OPENED, () => {
      account.active = false
      ads.setDisabled(true)
      platform.block('selection', true)
    })
    sdk.on(sdk.EVENTS.ACCOUNT_SELECTION_DIALOG_CLOSED, () => location.reload())
  }
  const remote = await account.open()
  if (!account.active) return
  let saved = null
  if (account.storageKey) {
    let local
    try {
      local = JSON.parse(localStorage.getItem(account.storageKey))
      // Only the first player can import progress from the old, unscoped version.
      if (!local && !remote && !localStorage.getItem('guardians-imported')) {
        local = { stars, records, battle: JSON.parse(localStorage.getItem(saveKey)) }
      }
      localStorage.setItem('guardians-imported', '1')
    } catch {}
    account.baseTime = local?.unverified ? local.baseTime : local?.time || 0
    const state = mergeProfiles(local, remote)
    stars = state.stars
    records = state.records
    saved = restore(state.battle, onEvent)
  } else {
    try {
      saved = restore(JSON.parse(localStorage.getItem(saveKey)), onEvent)
    } catch {}
  }
  updateMarket()
  if (saved && !accessible(stars, saved.level.index)) saved = null
  init(saved?.level.index ?? frontier(stars), saved)
  window.onresize = () => {
    updateBanner()
    view.resize()
    if (focus) info()
    if ((mode || suspended) && view.input) view.draw(0)
  }
  await document.fonts.ready
  view.input = { chosen, pad, focus, hover, aim }
  view.draw(0)
  if (saved?.phase === 'wave') pause()
  const ref = platform.sdk?.environment?.referrer
  if (game.sale && ref?.type === 'promo' && ref.intent === 'new_year_2026') {
    if (mode === 'pause') promoReturn = true
    eventDetails()
  }
  $('#boot').remove()
  platform.ready()
  platform.gameplay(!mode)
  last = performance.now()
  requestAnimationFrame(loop)
}

function loop(now) {
  requestAnimationFrame(loop)
  const dt = Math.max(0, Math.min((now - last) / 1000, 0.25))
  last = now
  if (suspended) return
  if (now >= seasonCheck) {
    seasonCheck = now + 500
    checkSeason()
  }
  scoreFrame(game, mode)
  platform.gameplay(!mode)
  if (mode) {
    if (view.dirty && view.input) view.draw(0)
    return
  }
  const sim = dt * (game.phase === 'wave' ? speed : 1)
  sum += sim
  while (sum >= 1 / 60 && !mode) {
    game.update(1 / 60)
    sum -= 1 / 60
  }
  progress()
  view.input = { chosen, pad, focus, hover, aim }
  view.draw(sim)
  if (game.phase === 'wave' && now - checkpoint >= 2000) {
    persist()
    checkpoint = now
  }
}
boot()
