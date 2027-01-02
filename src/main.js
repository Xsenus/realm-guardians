import { astralOrders, skies, stasisReady, stasisStart, stasisFrames } from './astral.js'
import { tr, language, gameTitle } from './locale.js'
import { unlocks, rewardsAt, towerOrder } from './roster.js'
import { displayTower, stopPreview } from './preview.js'
import { holiday, seasonalCatalog } from './holiday.js'
import { cabinet, badge, identity } from './cabinet.js'
import './profile.css'
import { forecast } from './weather.js'
import { quantity } from './products.js'
import { chapters, rules } from './campaign'
import { compactRecords, tierUnlocked, victories, lordRecord, lordRanking, mapRanking, frontier, accessible, hasBattleProgress, recordResult, summary, duration, mergeRecords, mergeStars, starCount } from './progress'
import './style.css'
import './interface.css'
import './polish.css'
import { lesson, newPractice, practiceLesson, soloObjective, soloFeedback, defeatTip } from './tutorial.js'
import { collapseDuration } from './collapse.js'
import { victoryDuration, victorySounds } from './victory.js'
import { bossAlreadyGone, bossIdentity } from './boss.js'
import './tutorial.css'
import './rivals.css'
import { finaleFrames, legendBonus } from './legends.js'
import { allRivals, ranks, rivalAt, windup, bounty, fury, furyThreshold } from './rivals.js'
import { orders as elementOrders, schools, counterReady, counterFrames } from './elements.js'
import { orders as eclipseOrders } from './eclipse.js'
import { sigil } from './sigils.js'
import { newRivalPractice, rivalLesson } from './tutorial.js'
import { View } from './scene'
import { Game, levels, types, stats, mods, towerStats, sellPrice, waveUnits, health, units, makePath } from './game'
import { definitions, heart, coin, swords, shield, brokenShield, meteor, star, icon } from './icons'
import { sound, setSound, mixLevels, setMix, scoreFrame, soundtrack } from './audio'
import { initPlatform } from './platform'
import { restore, snapshot } from './save'
import { Account, mergeProfiles } from './account'
import { createAds } from './ads'
import { canWatch, hasMarket, marketTitle, drawMarket } from './market'

let suspended = false
let platform, account, ads
let marketBusy = false
let fromPause = false
// A menu can be several screens deep (profile → statistics → map).
// Only entering the battlefield ends this navigation session.
let inMainMenu = false
const androidGame = import.meta.env.MODE === 'android'
const hasMainMenu = () => androidGame || (import.meta.env.MODE === 'vk' && !account.web)
let changingLevel = false
let transferring = false
const saveKey = 'realm-battle-v1'
for (const event of ['contextmenu', 'dragstart', 'selectstart']) {
  document.addEventListener(event, (e) => e.preventDefault())
}

const $ = (s) => document.querySelector(s)
document.documentElement.lang = language
document.title = gameTitle
$('#boot strong').textContent = gameTitle
$('#boot span').textContent = tr('Загрузка карты…', 'Loading map…')
const canvas = $('#game')
canvas.setAttribute('aria-label', tr('Игровое поле', 'Battlefield'))
let view
try {
  view = new View(canvas)
} catch (error) {
  $('#boot span').textContent =
    androidGame
      ? 'Для игры нужен WebGL 2. Обновите Android System WebView или Chrome. Если это не поможет, устройство не поддерживает игру.'
      : tr('Для игры нужен WebGL 2. Включите аппаратное ускорение или откройте игру в другом браузере.', 'This game requires WebGL 2. Enable hardware acceleration or try a different browser.')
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
  '#408942','#247fa9','#bf6d29','#3069c4','#168e83','#b83783','#cb4824','#713ebb',
]
const hotkeys = '1234567890-='
const compact = matchMedia('(max-aspect-ratio: 6/5), (max-width: 700px)')
const close = `<button aria-label="${tr('Закрыть', 'Close')}" class="x">` + icon('close') + '</button>'
function card(k) {
  const i = types.indexOf(k) // Shortcuts and illustration sizes belong to the tower, not its tray slot.
  return `<button aria-label="${stats[k].name}, ${stats[k].cost} ${tr('монет', 'coins')}" data-type="${k}" class="card${i>=12?' smallArt':''}" style="--back:${back[i]}">
  <img alt=""><kbd>${hotkeys[i] || '⇧'+(i-11)}</kbd><span class="label">${stats[k].name}</span>${cost(stats[k].cost)}</button>`
}
document.body.insertAdjacentHTML(
  'beforeend',
  `
<div id="defs">${definitions}</div><div id="shade"></div>
<main id="hud">
  <div id="top">
    <button class="panel" id="level" aria-label="${tr('Выбор уровня', 'Select level')}" title="${tr('Выбор уровня', 'Select level')}">${shield}<div><small></small><span></span></div>${icon('down')}</button>
    <div id="resources" class="panel">
      <div title="${tr('Жизни замка', 'Castle lives')}">${heart}<span id="lives"></span></div>
      <div><button id="marketBtn" class="row" disabled title="${tr('Монеты', 'Coins')}">${coin}<span id="gold"></span><b aria-hidden="true">+</b></button></div>
      <div><button id="scout" class="row" aria-label="${tr('Состав волны', 'Wave details')}" title="${tr('Состав волны', 'Wave details')}">${swords}<span id="wave">${tr('Волна', 'Wave')} <span></span> / <b></b></span></button></div>
    </div>
    <button id="holiday" hidden aria-label="${tr('Новогодняя скидка 20% до 31 декабря включительно', '20% off for New Year through December 31')}">${icon('winter')} −20% <span>${tr('до 31.12', 'to Dec 31')}</span></button>
    <button class="panel" id="playerBtn" aria-label="${tr('Профиль игрока', 'Player profile')}">${icon('person')}<span>${tr('Профиль', 'Profile')}<small id="profileName"></small></span></button>
    <button class="panel" id="shopBtn" hidden>${icon('bag')} ${tr('Магазин', 'Shop')}</button>
    <div id="controls" class="row">
      <button id="sound" aria-label="${tr('Звук', 'Sound')}" title="${tr('Звук (M)', 'Sound (M)')}" class="panel slot"></button>
      <button id="speed" aria-label="${tr('Скорость', 'Speed')}" title="${tr('Скорость игры (F)', 'Game speed (F)')}" class="panel slot">1×</button>
      <button id="pause" aria-label="${tr('Пауза', 'Pause')}" title="${tr('Пауза (Esc)', 'Pause (Esc)')}" class="panel slot">${icon('pause')}</button>
    </div>
  </div>
  <div id="duel" class="panel" hidden>
    <div id="duelMark"></div><div class="duelText"><strong></strong><div><i></i></div><span></span></div>
    <button id="ward" aria-keyshortcuts="E">${shield}<span>${tr('Оберег', 'Ward')} <kbd>E</kbd></span><i></i></button>
  </div>
  <div id="guideRing" hidden aria-hidden="true"></div>
  <div id="bottom">
    <button id="spell" aria-label="${tr('Метеорит', 'Meteor')}"><span class="panel orb">${meteor}<span id="cool"></span><kbd>Q</kbd></span><span>${tr('Метеорит', 'Meteor')}</span></button>
    <section id="shop" data-page="0" class="panel" aria-label="${tr('Башни', 'Towers')}">
      <button id="swapPrev" class="trayArrow" aria-label="${tr('Предыдущий набор башен', 'Previous set of towers')}" aria-keyshortcuts="ArrowLeft">${icon('down')}</button>
      ${towerOrder.map(card).join('')}
      <button id="rosterBtn" hidden>${icon('tower')}${tr('Справочник башен', 'Tower guide')}</button>
      <button id="swap" class="trayArrow" aria-label="${tr('Следующий набор башен', 'Next set of towers')}" aria-keyshortcuts="ArrowRight">${icon('down')}<span></span></button>
    </section>
    <button class="panel" id="launch">${icon('play')}${tr('Начать волну', 'Start wave')}</button>
    <div id="progress" title="${tr('Время волны и оставшиеся враги', 'Wave time and enemies left')}" class="panel" hidden><span></span><span class="track"><i></i></span></div>
    <div id="tip" hidden></div><div id="hint" role="status" hidden></div>
  </div>
  <div id="alert" role="status" hidden></div><div id="inspect" hidden class="panel"></div><div id="toast" role="status" hidden></div>
</main>
<div id="intro" hidden>
  <div id="introTitle" role="status"><small></small><strong></strong></div>
  <button id="skipIntro" aria-keyshortcuts="Escape Space Enter">${tr('Пропустить', 'Skip')}${icon('skip')}<i></i></button>
</div>
<div id="modal" hidden><div class="dialog panel" role="dialog" aria-modal="true" aria-labelledby="panelTitle"></div></div>
`,
)
const hud = $('#hud'),
  intro = $('#intro'),
  skipIntro = $('#skipIntro'),
  introBar = $('#skipIntro i'),
  modal = $('#modal'),
  dialog = $('.dialog'),
  inspect = $('#inspect'),
  tip = $('#tip'),
  hint = $('#hint'),
  ring = $('#guideRing'),
  launch = $('#launch'),
  cooldown = $('#cool'),
  spell = $('#spell'),
  waveProgress = $('#progress span'),
  waveBar = $('.track i'),
  weatherAlert = $('#alert'),
  duelPanel = $('#duel'),
  ward = $('#ward'),
  wardMeter = $('#ward i'),
  duelHp = $('.duelText i'),
  duelSkill = $('.duelText span')
let training = false, tutorialKey, tutorialPreference, prompt, guided, practice
let pendingIntro = null
let pendingBoss = null
let pendingFall = null
const shownFalls = new WeakSet()
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
const inLesson = () => practice && !practice.solo
let game,
  speed = 1,
  chosen = null,
  pad = -1,
  hover = -1,
  aim = null,
  focus = null,
  mode = '',
  toastTimer,
  muted = readLocal('realm-muted') === 1,
  stars = mergeStars(import.meta.env.MODE === 'vk' ? null : readLocal('realm-stars')),
  records = mergeRecords(import.meta.env.MODE === 'vk' ? null : readLocal('realm-records')),
  sum = 0

// One malformed JSON entry must not invalidate independent progress keys.
function readLocal(key) {
  try {
    return JSON.parse(localStorage.getItem(key))
  } catch {
    return null
  }
}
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
// recordResult replaces only the changed map. Reuse all other packed rows.
const packedRows = new WeakMap()
function profile() {
  return { time: Date.now(), ...(account.web ? { nickname: account.nickname } : {}), stars: [...stars], records: compactRecords(records, packedRows), battle: snapshot(game) }
}

function persist(urgent = false) {
  if (practice || !game || !account?.active || account.demo || transferring || (account.retryDebit && !account.android)) return
  const data = profile()
  if ((import.meta.env.MODE === 'vk' || account.serverProfile) && account.player) data.serverRevision = account.revision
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
    account.localAt = data.time
    account.localError = false
  } catch {
    account.localError = true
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
  $('#shopBtn').hidden = button.disabled
  $('#shopBtn').textContent = marketTitle(account)
  $('#shopBtn').insertAdjacentHTML('afterbegin', icon('bag'))
  button.title = button.disabled ? tr('Монеты', 'Coins') : marketTitle(account)
  button.setAttribute('aria-label', button.title)
}

function updateBanner() {
  const desktop =
    innerWidth >= 850 &&
    matchMedia('(pointer: fine)').matches &&
    !platform.sdk?.deviceInfo?.isMobile?.() &&
    !platform.sdk?.deviceInfo?.isTablet?.()
  ads.banner(desktop && !practice && !inMainMenu && !changingLevel && ['campaign', 'won', 'lost'].includes(mode))
}

function openMarket() {
  if (!hasMarket(account) || marketBusy) return
  fromPause = mode === 'pause' || (mode === 'promo' && promoReturn)
  promoReturn = false
  show('market', marketTitle(account), game.level.name, '<div id="offers"></div>', [])
  drawMarket($('#offers'), account, game, '', trade)
}

async function trade(id, receipt) {
  if (marketBusy || mode !== 'market' || !account.active) return
  if (id === 'maps') return campaign()
  if (account.web && id === 'webProfile') return $('#playerBtn').click()
  marketBusy = true
  if (id === 'resync' || (id === 'restore' && !account.player && !account.android)) return location.reload()
  const reward = id === 'reward'
  const cash = id === 'withdraw'
  let message = ''
  transferring = cash
  if (!reward) platform.block('payment', true)
  try {
    if (account.android && id === 'adsConsent') {
      account.write('ads-1',!account.consent)
      account.consent = !account.consent
      message = account.consent ? 'Реклама разрешена.' : 'Показы отключены на этом устройстве.'
    } else if (account.android && id === 'recover') {
      message = await account.refresh(true,receipt.code) ? 'Покупки восстановлены.' : 'Проверьте код покупок и подключение к сети.'
    } else if (account.web && (id === 'webBuy' || id === 'towerBuy' || id === 'webRestore')) {
      persist(true)
      await account.sequence
      if (account.syncError || account.conflict) throw Error('Save failed')
      message = await account.webOrder(id,receipt)
    } else if (reward) {
      if (!canWatch(account) || game.phase !== 'ready' || game.bonusWave === game.wave) return
      const grant = () => {
        if (!account.active || game.bonusWave === game.wave) return
        game.bonusWave = game.wave
        game.gold += 60
        sync()
        persist(true)
        message = tr('К бою добавлено 60 монет.', 'Added 60 coins to this battle.')
      }
      if (account.owned.has('no_ads')) grant()
      else if (!(await ads.rewarded(grant)))
        message = tr('Видео не завершено или недоступно. Можно играть без бонуса.', 'Video unavailable or not completed. You can keep playing without the bonus.')
    } else if (cash) {
      if (await account.withdraw(profile())) {
        game.gold += 100
        game.reinforcements += 100
        message = tr('Из резерва взято 100 монет.', 'Moved 100 coins from your reserve.')
      } else message = tr('Перевод недоступен. Проверьте резерв.', 'Transfer unavailable. Check your reserve.')
    } else if (id === 'restore') {
      await account.refresh()
      message =
        account.available && !account.pending && !account.awaiting?.size
          ? tr('Покупки проверены.', 'Purchases checked.')
          : tr('Проверка не завершена. Повторите позже.', 'Could not verify purchases. Try again later.')
    } else {
      const result = await account.buy(id,receipt)
      message = {
        ok: quantity(id)
          ? tr('В резерв добавлено ', 'Reserve increased by ') + quantity(id) + tr(' монет.', ' coins.')
          : id === 'royal_treasury'
            ? tr('Казна открыта. Добавлено 100 монет.', 'Treasury unlocked. Added 100 coins.')
            : id === 'campaign_pass' ? tr('Все 100 карт открыты.', 'All 100 maps unlocked.')
              : id === 'tower_pass' ? tr('Все 20 башен и их улучшения открыты.', 'All 20 towers and their upgrades unlocked.') : tr('Реклама в игре отключена.', 'In-game ads disabled.'),
        pending: account.client === 'ok' || account.client === 'vk'
          ? 'Платёж пока не подтверждён. Не платите повторно. Нажмите «Восстановить покупки» для проверки.'
          : tr('Для завершения нажмите «Восстановить покупки».', 'Select Restore purchases to finish.'),
        repriced: tr('Цена изменилась. Проверьте новую стоимость перед покупкой.', 'The price changed. Check the new price before buying.'),
        unavailable: tr('Товар временно недоступен.', 'This item is temporarily unavailable.'),
        cancelled: tr('Оплата не подтверждена. Если деньги списались, восстановите покупки.', 'Payment not confirmed. If you were charged, restore your purchases.'),
        unknown: tr('Проверьте оплату кнопкой «Восстановить покупки».', 'Select Restore purchases to check the payment.'),
      }[result]
    }
  } catch (error) {
    if (account.web && error.status === 423) account.accepting = false
    message = account.android ? ({
      400:'Проверьте адрес для чека.', 403:'Профиль магазина недоступен. Проверьте режим кассы.',
      409:'Проверьте заказ и цену через «Восстановить покупки».',422:'Укажите исходный адрес для чека.',
      423:'Касса временно закрыта.',
    }[error.status] || 'Нет ответа магазина. Проверьте покупки перед повторной оплатой.') : account.web ? ({
      400:tr('Проверьте почту для чека и повторите попытку.', 'Check your receipt email address and try again.'),
      409:tr('Проверьте покупки или обновите игру перед новым заказом.', 'Check purchases or reload the game before placing another order.'),
      422:tr('Заказ уже создан с другой почтой. Для продолжения укажите исходный адрес.', 'This order already uses a different email address. Enter the original address to continue.'),
      423:tr('Магазин временно закрыт. Позже нажмите «Проверить покупки».', 'The shop is temporarily closed. Check purchases later.'),
    }[error.status] || tr('Проверка не завершена. Проверьте соединение и покупки перед повторной оплатой.', 'Verification incomplete. Check your connection and purchases before paying again.')) :
      import.meta.env.MODE === 'vk'
      ? tr('Не удалось связаться с площадкой. Попробуйте ещё раз.', 'Could not reach the platform. Try again.')
      : tr('Не удалось связаться с Яндексом. Проверьте соединение и повторите позже.', 'Could not reach Yandex. Check your connection and try again later.')
  } finally {
    transferring = false
    marketBusy = false
    if (!reward) platform.block('payment', false)
    if (account.active && mode === 'market') {
      treasury()
      updatePrices()
      updateMarket()
      sync()
      if (!reward && !cash) persist(true)
      if (cash) persist()
      dialog.querySelector('h2').textContent = marketTitle(account)
      drawMarket($('#offers'), account, game, message, trade)
      if (account.retryDebit?.reloadOnly) {
        dialog.querySelector('.x')?.remove()
        $('#resync').focus()
      }
      const sheet = dialog.querySelector('.sheet')
      if (message) {
        const notice = sheet.querySelector('.notice')
        if (notice) notice.scrollIntoView({ block: 'nearest' })
      }
      dialog.querySelector('.x')?.focus({ preventScroll: true })
    }
  }
}

$('#marketBtn').onclick = $('#shopBtn').onclick = openMarket
const openProfile = () => cabinet({
  a: account, stars, records, show, save: persist, profile, stats: () => campaign(game.level.chapter, true),
  shop: openMarket, hasShop: hasMarket(account),
})
$('#playerBtn').onclick = openProfile

function unlocked(index) {
  return accessible(stars, index) || (account.owned.has('campaign_pass') && Number.isInteger(index) && !!levels[index])
}

function canGuideBattle() {
  return game.level.index === 0 && game.wave <= 3 && !lesson(game, { pad: -1 })?.done
}

function prepareLevel(index, saved = null, replay = false, tier = 0) {
  const seasonal = holiday(platform.sdk)
  game = saved || new Game(index, onEvent, seasonal, tier)
  if (saved && bossAlreadyGone(saved)) shownFalls.add(game)
  game.sale = seasonal
  const eligible = canGuideBattle()
  if (replay) rememberTutorial('replay')
  else if (tutorialPreference === 'replay' && (!saved || !eligible)) rememberTutorial('closed')
  training = eligible && (tutorialPreference === 'replay' || (!tutorialPreference && !stars.some(Boolean)))
  if (platform.sdk?.vkEmbedded && (game.wave > 1 || (game.wave && game.phase === 'ready') || summary(records,stars).completed)) {
    account.played = true
    updateMarket()
  }
  treasury()
  displayBattle()
  pendingIntro = saved ? null : game
  persist()
}
function init(index, replay = false, tier = 0) {
  prepareLevel(index, null, replay, tier)
  enterBattle()
}
function levelNotice() {
  const { index } = game.level
  if (game.rival) {
    const warning = index >= 90 ? tr(' Вожак разрушит замок одним прорывом!', ' One breach by a boss destroys the castle!') : ''
    return toast(game.rival.name + tr(' · В финале прервите атаку оберегом (E).', ' · Use Ward (E) in the final wave.') + warning, 4800)
  }
  if (index >= 10)
    toast(
      index >= 90
        ? tr('Вожак уничтожит замок одним прорывом!', 'One boss getting through will destroy the castle!')
        : tr('Испытания · ', 'Challenges · ') + game.level.traits.map((t) => rules[t][0]).join(' · '),
      3800,
    )
}
// A new campaign map may sit behind the main menu or a training session.
// Run its introduction once, only when that map actually becomes playable.
function enterBattle() {
  if (mode || pendingIntro !== game) return
  pendingIntro = null
  if (reducedMotion.matches) return levelNotice()
  startIntro(null, game.level.name)
}
function announceBoss(enemy) {
  const { first, name } = enemy.rival ? { first: true, name: enemy.rival.name } : bossIdentity(game)
  if (game.rival && !enemy.rival) return
  if (!first || reducedMotion.matches) {
    toast(tr('Вожак · ', 'Boss · ') + name, 2000)
    return
  }
  // The spawn step has finished, including any hits and changes to the queue.
  // Don't carry unused steps from an accelerated frame through the cutscene.
  sum = 0
  persist()
  startIntro(enemy, name)
}
function announceFall(fall) {
  const { boss } = fall
  if (mode || (!boss.rival && (game.rival || shownFalls.has(game)) && game.phase !== 'won')) {
    view.fx.pop(boss, '+' + boss.gold, '#ffdf63')
    return
  }
  shownFalls.add(game)
  sum = 0
  if (game.phase === 'wave') persist()
  startIntro(boss, boss.rival ? tr('Владыка повержен', 'Lord defeated') : tr('Вожак повержен', 'Boss defeated'), fall)
  sound('bossFall')
}
function startIntro(boss, name, fall = null) {
  mode = 'intro'
  platform.gameplay(false)
  tip.hidden = true
  $('#toast').hidden = true
  hud.inert = true
  hud.hidden = true
  intro.classList.toggle('bossEntrance', !!boss && !fall)
  intro.classList.toggle('bossDefeat', !!fall)
  intro.hidden = false
  $('#introTitle small').textContent = boss?.rival?.skill ?? (boss ? tr('Вожак', 'Boss') : $('#level small').textContent)
  if (fall) $('#introTitle small').innerHTML = coin + '+' + boss.gold
  $('#introTitle strong').textContent = name
  introBar.style.transform = 'scaleX(0)'
  intro.style.setProperty('--veil', boss ? 0 : 1)
  intro.style.setProperty('--title', boss ? 0 : 1)
  skipIntro.focus({ preventScroll: true })
  view.startIntro(boss, fall)
  if (!boss) {
    if (navigator.userActivation?.hasBeenActive) sound('rift')
    last = performance.now()
  }
}
function finishIntro(skipped) {
  if (mode !== 'intro') return
  const { boss, fall } = view.intro
  view.resetCamera()
  intro.hidden = true
  mode = ''
  hud.hidden = false
  last = performance.now()
  if (fall && game.phase === 'won') {
    beginEnding()
    view.draw(0)
    return
  }
  view.draw(0)
  hud.inert = false
  if (!skipped && !boss) hud.classList.add('arriving')
  positionRing()
  if (focus) info(true)
  if (!boss) levelNotice()
  if (fall && game.phase === 'ready') waveNotice()
  canvas.focus({ preventScroll: true })
}
skipIntro.onclick = () => finishIntro(true)
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) finishIntro(true)
})
function displayBattle() {
  closeOverlay()
  hud.classList.remove('falling', 'celebrating', 'arriving')
  $('#toast').hidden = true
  sum = 0
  hover = -1
  aim = null
  if (practice) hud.dataset.practice = practice.solo ? 'solo' : 'guided'
  else hud.removeAttribute('data-practice')
  for (const control of hud.querySelectorAll('#level, #marketBtn, #playerBtn, #shopBtn, #holiday, .trayArrow'))
    control.inert = !!practice
  $('#scout').inert = !!inLesson()
  updatePrices()
  setGroup(0)
  view.load(game)
  for (const enemy of game.enemies) view.event('spawn', enemy)
  $('#level small').textContent = practice
    ? practice.solo ? tr('Практика', 'Practice') : tr('Обучение', 'Training')
    : tr('Уровень ', 'Level ') + (game.level.index + 1)
  $('#level span').textContent = game.level.name
  clear()
  view.input = { chosen, pad, focus, hover, aim }
  last = performance.now()
}
function startPractice(solo = false, rival = null, seal = false, stasis = false) {
  // Entry is always through a menu. The campaign was saved when it opened.
  practice ??= { battle: game, home: inMainMenu, speed }
  practice.solo = solo
  practice.bossEscaped = false
  practice.rival = rival
  practice.seal = seal
  practice.stasis = stasis
  game = rival ? newRivalPractice(onEvent, rival, seal, stasis) : newPractice(onEvent, solo)
  setSpeed(1)
  displayBattle()
}
function exitPractice() {
  const { battle, home, speed } = practice
  practice = null
  game = battle
  setSpeed(speed)
  displayBattle()
  if (home) mainMenu()
  else if (game.phase === 'won' || game.phase === 'lost') showResult()
  else pause()
}
const atPad = (id) => game.towers.find((t) => t.id === id)
function updateText(el, value) {
  if (el.textContent !== String(value)) el.textContent = value
}
function visible(el, show) {
  if (el.hidden !== !show) el.hidden = !show
}
function rememberTutorial(preference) {
  tutorialPreference = preference
  try { if (!account.demo) localStorage.setItem(tutorialKey, JSON.stringify(preference)) } catch {}
}
function stopTraining() {
  training = false
  rememberTutorial('closed')
}

function positionRing() {
  if (prompt?.aim) {
    const lead = game.enemies[0]
    if (!lead) {
      ring.hidden = true
      return
    }
    const [x, z] = practice ? prompt.aim : game.road.at(lead.d + lead.speed * 0.44)
    if (practice) aim = { x, z }
    placeRing(view.screen(x, z), Math.max(32, view.px * 1.6))
  } else if (prompt?.site != null) {
    const [x, z] = game.level.pads[prompt.site]
    placeRing(view.screen(x, z, prompt.tower ? 0.94 : 0.29), Math.max(36, view.px * 2.1))
  } else ring.hidden = true
}

function placeRing([x, y], size) {
  ring.style.transform = 'translate(' + x + 'px,' + y + 'px)'
  const width = Math.round(size) + 'px'
  if (ring.style.width !== width) ring.style.width = width
  visible(ring, true)
}

function syncHint() {
  const input = { pad, chosen, focus, page: Number($('#shop').dataset.page) }
  if (practice) prompt = practice.rival ? rivalLesson(game, input) : practice.solo ? soloObjective(game, input) : practiceLesson(game, input)
  else prompt = training && lesson(game, input)
  if (!practice && training && (prompt?.done || game.wave > 3)) {
    if (prompt?.done) toast(tr('Обучение пройдено! Отбейте все 6 волн.', 'Tutorial complete! Repel all 6 waves.'), 3500)
    stopTraining()
    prompt = null
  }
  hud.toggleAttribute('data-preparing', (practice || training) && !game.wave)
  const instruction = $('#inspectGuide')
  if (instruction) {
    const message = prompt?.instruction ? prompt.step + '/6 · ' + prompt.instruction : ''
    if (instruction.textContent !== message) {
      visible(instruction, message)
      instruction.textContent = message
      if (focus) info(true)
    }
  }
  const target = prompt?.target ? $(prompt.target) : null
  if (guided !== target) {
    guided?.classList.remove('guided')
    guided = target
    guided?.classList.add('guided')
    if (guided && prompt?.instruction) guided.scrollIntoView({ block: 'nearest' })
  }
  positionRing()
  let text = prompt?.text
  if (!text) {
    if (chosen === 'meteor') text = tr('Укажите место удара', 'Choose a target')
    else if (chosen) text = stats[chosen].name + ' · ' + stats[chosen].desc
    else if (pad >= 0) text = tr('Выберите башню для постройки', 'Choose a tower to build')
  }
  const coaching = !!prompt?.text
  hint.toggleAttribute('data-coach', coaching)
  visible(hint, text)
  if (!text) return
  const step = coaching && (prompt.step ? prompt.step + (practice?.rival ? '/4' : '/6') : tr('Цель', 'Goal'))
  const label = coaching ? step + '/' + text : text
  if (hint.dataset.label === label) return
  hint.dataset.label = label
  hint.innerHTML = coaching
    ? `<b>${step}</b><span>${text}</span><button>${practice ? tr('Выйти', 'Exit') : tr('Пропустить', 'Skip')}</button>`
    : text + close
  hint.querySelector('button').onclick = () => {
    if (coaching && practice) return exitPractice()
    if (coaching) stopTraining()
    clear()
  }
}

function sync() {
  updateText($('#gold'), game.gold)
  updateText($('#lives'), game.lives)
  updateText($('#wave span'), Math.min(game.level.waves, game.wave + (game.phase === 'ready' ? 1 : 0)))
  updateText($('#wave b'), game.level.waves)
  visible($('#launch'), game.phase === 'ready')
  visible($('#progress'), game.phase === 'wave')
  document.querySelectorAll('.card').forEach((b) => {
    const k = b.dataset.type
    b.classList.toggle('poor', game.rank(k)>0 && game.gold < game.price(k))
    b.classList.toggle('on', k === chosen)
  })
  spell.classList.toggle('on', chosen === 'meteor')
  if (focus) info()
  syncHint()
  progress()
}
// Only the label and bar depend on these counters. Skip formatting unchanged frames.
let shownSeconds, shownEnemies, shownTotal, shownHp, shownWarning, lastBlock
function duelProgress() {
  const d = game.duel
  visible(duelPanel, d && game.phase === 'wave')
  if (lastBlock && (lastBlock.duel !== d || d.age >= lastBlock.until)) lastBlock = null
  if (!d) return
  const r = game.rival
  if (duelPanel.dataset.rival !== r.id) {
    duelPanel.dataset.rival = r.id
    duelPanel.style.setProperty('--ink', r.color)
    $('#duelMark').innerHTML = sigil(r)
    updateText($('.duelText strong'), r.name)
    ward.title = r.effect + ' ' + r.tip
    ward.classList.toggle('hasStasis',!!r.astral)
    if(r.astral){
      ward.style.setProperty('--early',(stasisStart-stasisFrames)*100/windup+'%')
      ward.style.setProperty('--span',stasisFrames*100/windup+'%')
    }
    ward.classList.toggle('hasCounter',!!r.counter)
    if (r.counter) {
      ward.style.setProperty('--start',(r.counter-counterFrames)*100/windup+'%')
      ward.style.setProperty('--width',counterFrames*100/windup+'%')
    }
  }
  const hp = d.enemy.hp / d.enemy.max
  if (shownHp !== hp) {
    shownHp = hp
    duelHp.style.transform = 'scaleX(' + hp + ')'
  }
  const first = game.drill && d.casts === 1
  const finish = r.finish ?? finaleFrames
  const opening = r.tier && d.active > finish
  const early = !first && (!game.drill || game.drill.stasis) && stasisReady(r,d)
  const counter = !first && counterReady(r,d)
  ward.classList.toggle('chill',!!early)
  ward.classList.toggle('reflect',!!counter)
  // Gold shows the time to counter. The ward bar always tracks the full warning.
  const time = early ? d.warning - stasisStart + stasisFrames : counter ? d.warning - r.counter + counterFrames :
    d.warning || (opening ? d.active - finish : d.active) || d.next - d.age
  const status = early ? tr('Стазис!','Stasis!') : counter ? tr('Контрудар!','Counter!') : d.warning ? (first ? tr('Наблюдайте', 'Watch') : tr('Прервите', 'Block')) : r.tier ? (opening || !d.active ? r.first : r.last) : r.skill
  const seconds = time < 60 && time > 0
    ? (Math.ceil(time/6)/10).toString().replace('.',tr(',','.')) : Math.ceil(time/60)
  updateText(duelSkill, lastBlock?.chilled ? tr('Стазис · +25','Stasis · +25') : lastBlock?.reflected ? tr('Контрудар · +25','Counter · +25') : lastBlock ? tr('Отражено · +25', 'Blocked · +25') : status + ' · ' + seconds + tr(' с', 's'))
  const disabled = !d.warning || first || !!(game.drill && r.counter && d.warning>(game.drill.stasis?stasisStart:r.counter))
  if (ward.disabled !== disabled) ward.disabled = disabled
  if (shownWarning !== d.warning) {
    shownWarning = d.warning
    wardMeter.style.transform = 'scaleX(' + d.warning / windup + ')'
    duelPanel.classList.toggle('casting', !!d.warning)
  }
}
ward.onclick = () => {
  if (mode || suspended || ward.disabled || !game.ward()) return
  sync()
}
function progress() {
  duelProgress()
  const ready = game.phase === 'ready'
  const countdown = ready && game.wave ? Math.ceil(game.intermission / 60) : 0
  if (launch.dataset.seconds !== String(countdown)) {
    launch.dataset.seconds = String(countdown)
    launch.lastChild.textContent = countdown ? tr('Авто · ', 'Auto · ') + countdown + tr(' с', 's') : tr('Начать волну', 'Start wave')
    launch.title = countdown ? tr('Начать следующую волну досрочно', 'Start the next wave early') : tr('Первая волна запускается вручную', 'Start the first wave manually')
  }
  const e = game.event
  const active = game.weather
  const warn = game.phase === 'wave' && e && game.waveFrames < e.end && game.waveFrames >= e.start - 180
  visible(weatherAlert, warn)
  if (warn) {
    const text = e.name + (active ? ' · ' + e.description + ' · ' : tr(' через ', ' in ')) +
      Math.ceil(((active ? e.end : e.start) - game.waveFrames) / 60) + tr(' с', 's')
    updateText(weatherAlert, text)
  }
  const cd = game.silenced ? '×' : Math.ceil(game.cooldown)
  if (cooldown.textContent !== (cd ? String(cd) : '')) {
    cooldown.textContent = cd || ''
    spell.classList.toggle('cool', !!cd)
  }
  spell.classList.toggle('ready', game.phase === 'wave' && !cd)
  if (game.phase !== 'wave') return
  const alive = game.enemies.length + game.queue.length
  const elapsed = Math.floor(game.waveFrames / 60)
  if (shownSeconds === elapsed && shownEnemies === alive && shownTotal === game.total) return
  shownSeconds = elapsed
  shownEnemies = alive
  shownTotal = game.total
  const clock = Math.floor(elapsed / 60) + ':' + String(elapsed % 60).padStart(2, '0')
  const label = clock + tr('　·　Врагов ', '　·　Enemies ') + alive
  updateText(waveProgress, label)
  waveBar.style.transform = 'scaleX(' + Math.max(0, 1 - alive / game.total) + ')'
}
function waveNotice() {
  toast(tr('Волна отбита!  +45 монет', 'Wave cleared!  +45 coins'), 2650)
}
function onEvent(key, o, reflected = false, chilled = false) {
  // Queue the save after the action has fully updated projectiles and enemies.
  if (!practice && (['build', 'upgrade', 'sell', 'start', 'spell', 'ward', 'rivalStrike', 'sealBreak', 'wave'].includes(key) ||
    (key === 'kill' && o.rival)))
    queueMicrotask(() => persist(key === 'wave'))
  if (key === 'spawn' && o.type === 'boss') {
    pendingBoss = o
    sound('boss')
  } else if (key === 'stasisReady') {
    if (!game.drill || (game.drill.stasis && o.casts>1)) sound(key,game.rival)
    if (inLesson()) syncHint()
  } else if (key === 'counterReady') {
    if (!game.drill || o.casts>1) sound(key,game.rival)
    if (inLesson()) syncHint()
  } else if (key === 'sealBreak') {
    sound('ward')
    view.fx.burst(o.enemy,'#ffe990',1.8)
    view.fx.pop(o.enemy,tr('Печать разбита!','Seal broken!'),'#ffe990')
    if (inLesson()) syncHint()
  } else if (key === 'legendFinale' || key === 'legendEnd') {
    if (key === 'legendFinale') sound(key, game.rival)
    if (inLesson()) syncHint()
  } else if (key === 'rivalWarn' || key === 'rivalStrike' || key === 'ward') {
    sound(key, game.rival)
    if (key === 'ward') {
      // A late block deserves the same feedback even when the next
      // warning starts less than four seconds from now.
      if (reflected) {
        sound('counter',game.rival)
        view.fx.burst(o.enemy,'#ffe97f',2.2)
      }
      if (chilled) {
        sound('stasis',game.rival)
        view.fx.burst(o.enemy,'#58efff',2)
      }
      lastBlock = { duel:o, until:o.age + 75, reflected, chilled }
      view.fx.burst(o.enemy, '#aaffef', 1.4)
      view.fx.pop(o.enemy, chilled ? tr('Стазис! +25','Stasis! +25') : reflected ? tr('Контрудар! +25','Counter! +25') : '+25', '#ffdf63')
    }
    if (key === 'rivalStrike' && game.silenced && chosen === 'meteor') clear()
    if (key === 'rivalStrike' && game.rival.id === 'thief' && o.taken) view.fx.pop(o.enemy, '−' + o.taken, game.rival.color)
    sync()
  } else if (key === 'impact') sound(o.type + 'Impact')
  else if (key === 'fire') sound(o.type)
  else if (key !== 'win' && key !== 'spawn' && key !== 'hit') sound(key)
  if (['build', 'upgrade', 'sell'].includes(key)) view.place(o, key === 'sell')
  const fall = view.event(key, o, !reducedMotion.matches)
  if (fall) {
    if (!pendingFall || o.rival) pendingFall = fall
    else view.fx.pop(o, '+' + o.gold, '#ffdf63')
  }
  if (inLesson() && key === 'spawn') syncHint()
  if (practice?.solo && key === 'leak' && o.type === 'boss') practice.bossEscaped = true
  if (key === 'leak' && !game.lives) game.breach = { type: o.type, tip: o.rival?.tip ?? defeatTip(game, o.type) }
  if (['start', 'wave', 'leak', 'kill', 'win', 'lose'].includes(key)) sync()
  if (key === 'leak' && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    $('#lives').parentElement.animate([{ transform: 'scale(1.25)', color: '#ff8275' }, {}], { duration: 410 })
    $('#shade').animate([{ boxShadow: 'inset 0 0 7vw #ff2e28a6' }, {}], { duration: 330 })
  }
  if (key === 'wave') {
    if (platform.sdk?.vkEmbedded && !account.played) {
      account.played = true
      updateMarket()
    }
    if (chosen === 'meteor') clear()
    // Lord maps reserve the close-up for the final duel. An earlier
    // leader can finish the wave without starting a cutscene.
    if (!pendingFall || game.rival || shownFalls.has(game)) waveNotice()
  }
  if (key === 'win' || key === 'lose') finish()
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
  if (!practice) game.setAccess(stars.filter(Boolean).length, account.owned.has('tower_pass'))
  $('#holiday').hidden = !game.sale
  $('#shop').classList.toggle('sale', game.sale)
  for (const b of document.querySelectorAll('.card')) {
    const k = b.dataset.type
    const n = game.price(k)
    const locked = !game.rank(k)
    b.classList.toggle('locked',locked)
    const need = unlocks[k][0]
    b.querySelector('.cost').innerHTML = locked ? icon('lock') + need : (game.sale ? '<s>' + stats[k].cost + '</s>' : '') + coin + n
    b.setAttribute('aria-label', stats[k].name + (locked ? tr(', пройти карт: ', ', maps required: ') + need + tr('. Предпросмотр', '. Preview') : ', ' + n + tr(' монет', ' coins')))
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
  if (!game || practice || marketBusy) return
  const active = holiday(platform.sdk)
  if (active === game.sale) return
  game.sale = active
  updatePrices()
  clear()
  if (mode === 'atlas') atlas()
  if (mode === 'promo') endEvent()
  if (mode === 'market') drawMarket($('#offers'), account, game, '', trade)
  persist()
  toast(active ? tr('Новогодняя скидка −20%', 'New Year discount −20%') : tr('Новогодняя акция завершена', 'The New Year event has ended'), 3400)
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
  const saleShop = seasonalCatalog(account.catalog)
  show(
    'promo',
    tr('Новогодний дозор', 'New Year Watch'),
    tr('Стражи рубежа · Событие', 'Wardens of the Frontier · Event'),
    `<div class="snowcase"><b>−20%</b><span>${tr('до 31 декабря включительно', 'through December 31')}</span></div><p>${tr('Стройте и улучшайте любые башни за 80% обычной цены. Скидка уже учтена на всех 100 картах.', 'Build and upgrade any tower for 80% of the usual cost. The discount is already applied on all 100 maps.')}</p>` +
      (saleShop ? `<p>${tr('На все шесть товаров в магазине тоже действует скидка 20%.', 'All six shop items are also 20% off.')}</p>` : '') +
      `<p>${tr('Акция закончится 1 января 2027 года в 00:00 по Москве. Башни в текущем бою сохранятся.', 'The event ends at midnight on January 1, 2027, Moscow time. You keep your towers in the current battle.')}</p>`,
    [[tr('К обороне', 'Defend'), 'play', endEvent, true], ...(saleShop ? [[marketTitle(account), 'bag', openMarket]] : [])],
  )
}
$('#holiday').onclick = eventDetails
function groupSize() {
  return practice || compact.matches ? 4 : 6
}
function setGroup(group) {
  const size = groupSize(),
    pages = Math.ceil(towerOrder.length / size)
  const current = ((group % pages) + pages) % pages
  $('#rosterBtn').hidden = size!==6 || current!==pages-1
  $('#shop').dataset.page = String(current)
  $('#swap span').textContent = current + 1 + '/' + pages
  const page = tr('. Набор ', '. Set ') + (current + 1) + tr(' из ', ' of ') + pages
  $('#swapPrev').setAttribute('aria-label',tr('Предыдущий набор башен', 'Previous set of towers') + page)
  $('#swap').setAttribute('aria-label',tr('Следующий набор башен', 'Next set of towers') + page)
  document.querySelectorAll('.card').forEach((b, i) => {
    b.hidden = Math.floor(i / size) !== current
    if (!b.hidden) {
      const image = b.querySelector('img')
      if (!image.src) image.src = view.towerIcon(b.dataset.type)
    }
  })
}
function revealTower(type) {
  setGroup(Math.floor(towerOrder.indexOf(type) / groupSize()))
}
compact.addEventListener('change', () => {
  const anchor = towerOrder.includes(chosen) ? chosen : $('#shop .card:not([hidden])').dataset.type
  revealTower(anchor)
})
$('#rosterBtn').onclick = () => { clear(); atlas() }
function turnTray(step) {
  if (practice || mode || suspended || !game) return
  chosen = null
  tip.hidden = true
  setGroup(Number($('#shop').dataset.page) + step)
  sound('click')
  sync()
}
$('#swapPrev').onclick = () => turnTray(-1)
$('#swap').onclick = () => turnTray(1)
function choose(type) {
  if (inLesson() && type !== guided?.dataset.type) return practiceTip()
  if (practice?.solo && !game.rank(type))
    return toast(tr('В этом бою доступны четыре стартовые башни.', 'Use the four starting towers in this battle.'))
  revealTower(type)
  tip.hidden = true
  if (!game.rank(type)) {
    clear()
    return preview(type,1,true)
  }
  if (chosen === type) return clear()
  if (game.gold < game.price(type)) {
    toast(tr('Не хватает монет: нужно ещё ', 'You need more coins. Short by ') + (game.price(type) - game.gold))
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
    sync()
    sound('click')
  } else if (chosen) {
    if (!game.build(id, chosen)) toast(tr('Не хватает монет', 'Not enough coins'))
    clear()
  } else {
    sound('click')
    pad = id === pad ? -1 : id
    focus = null
    inspect.hidden = true
    sync()
  }
}
function info(reposition = false) {
  const t = focus,
    k = t.type,
    price = game.upgradePrice(t)
  if (inspect.hidden) inspect.hidden = false
  const locked = t.lvl >= game.rank(k)
  const key = [t.id, t.lvl, t.mod, price, game.gold >= price, locked].join()
  const changed = inspect.dataset.key !== key || inspect.dataset.type !== k
  if (!changed && !reposition) return
  if (changed) {
    const next = towerStats(k, Math.min(t.lvl + 1, 3))
    inspect.dataset.key = key
    inspect.dataset.type = k
    const desc = t.mod
      ? {
          frost: t.mod === 2 ? tr('Замедляет врагов на 70%', 'Slows enemies by 70%') : t.desc,
          storm: t.mod === 1 ? tr('Молния поражает до пяти целей', 'Lightning hits up to five targets') : t.desc,
          venom: t.mod === 2 ? tr('Яд наносит 150% урона в секунду в течение 3 с', 'Poison deals 150% damage per second for 3s') : t.desc,
          rune: t.mod === 2 ? tr('Метка на 4 с усиливает урон по цели на 85%', 'Marks a target for 4s, increasing damage taken by 85%') : t.desc,
        }[k] || t.desc
      : t.desc
    const hit = k === 'solar' && t.mod === 1 ? (t.damage * 1.2).toLocaleString(language) : t.damage
    inspect.innerHTML = `${close}<h3 style="color:${t.color}">${t.name}</h3><small>${tr('УРОВЕНЬ', 'LEVEL')} ${t.lvl} / 3</small>
      <p>${desc}</p><p>${tr('Урон', 'Damage')} ${hit}${price ? ' → ' + next.damage : ''} · ${tr('Радиус', 'Range')} ${t.range.toFixed(1)}</p>
      <p id="inspectGuide" role="status" hidden></p>
      ${price ? `<button id="upgrade" class="button primary" ${locked || game.gold < price ? 'disabled' : ''}>${locked ? icon('lock')+tr(' Карт: ', ' Maps: ')+game.clears+' / '+unlocks[k][t.lvl] : tr('Улучшить ', 'Upgrade ')+cost(price)}</button>` : ''}
      ${t.mod ? `<p class="talent"><b>${mods[k][t.mod - 1][0]}</b> · ${mods[k][t.mod - 1][1]}</p>` : t.lvl === 3 ? `<small>${tr('ВЫБЕРИТЕ ОДИН БОНУС', 'CHOOSE ONE BONUS')}</small>${mods[k].map(([name, text], i) => `<button class="talent" data-mod="${i + 1}"><b>${name}</b>${text}</button>`).join('')}` : ''}
      <button id="sell" class="button">${tr('Продать', 'Sell')} ${cost(sellPrice(t))}</button>`
    inspect.querySelector('.x').onclick = clear
    if (price)
      $('#upgrade').onclick = () => {
        if (game.upgrade(t)) sync()
      }
    inspect.querySelectorAll('[data-mod]').forEach(
      (b) =>
        (b.onclick = () => {
          if (game.specialize(t, +b.dataset.mod)) {
            if (prompt?.instruction) clear()
            else sync()
          }
        }),
    )
    $('#sell').onclick = () => {
      game.sell(t)
      clear()
    }
  }
  const [x, y] = view.screen(t.x, t.z, 1)
  const controls = $('#top').getBoundingClientRect()
  const w = Math.min(inspect.offsetWidth, controls.width), gap = view.px * 1.18
  const X = x + w + gap <= controls.right ? x + gap : x - gap - w
  const top = Math.max($('#resources').getBoundingClientRect().bottom, $('#playerBtn').getBoundingClientRect().bottom) + 9
  const bot = Math.min($('#shop').getBoundingClientRect().top,
    $('#spell').getBoundingClientRect().top, ($('#launch').hidden ? $('#progress') : $('#launch')).getBoundingClientRect().top) - 9
  inspect.style.maxHeight = Math.max(72, bot - top) + 'px'
  const h = inspect.offsetHeight
  inspect.style.left = Math.round(Math.max(controls.left, Math.min(controls.right - w, X))) + 'px'
  inspect.style.top = Math.round(Math.max(top, Math.min(bot - h, y - h / 2))) + 'px'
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
canvas.onpointermove = e => { if (!mode) point(e) }
canvas.onpointerleave = () => {
  hover = -1
  aim = null
}
canvas.oncontextmenu = (e) => {
  e.preventDefault()
  if (!mode) clear()
}
function practiceTip() {
  if (practice?.rival) return toast(prompt?.text || game.rival.tip)
  if (prompt?.step === 1) return toast(tr('Сначала выберите площадку в кольце у поворота.', 'First select the circled pad by the bend.'))
  if (prompt?.step === 2) return toast(tr('Выберите Стрелка. Оставьте 150 монет на два улучшения.', 'Choose Archer. Save 150 coins for two upgrades.'))
  if (prompt && !prompt.running) toast(prompt.instruction || prompt.text)
}
// All HUD buttons (including keyboard-triggered clicks) follow the same lesson.
hud.addEventListener('click', event => {
  if (!inLesson()) return
  const button = event.target.closest('button')
  if (!button) return
  if (button === guided || button.matches('#pause, #sound, #speed, #hint button, #inspect .x, [data-mod]')) {
    $('#toast').hidden = true
    return
  }
  event.stopPropagation()
  practiceTip()
}, true)
canvas.onclick = (e) => {
  if (mode) return
  point(e)
  if (inLesson()) {
    if (prompt?.aim) {
      const [x, y] = view.screen(...prompt.aim)
      if (Math.hypot(e.clientX - x, e.clientY - y) > Math.max(22, view.px))
        return toast(tr('Цель за пределами кольца. Попробуйте ещё раз, заряд сохранён.', 'Outside the ring. Try again, your Meteor is still ready.'))
    } else if (hover !== prompt?.site) return practiceTip()
    $('#toast').hidden = true
  }
  if (chosen === 'meteor') {
    if (inLesson()) game.spell(...prompt.aim)
    else game.spell(aim.x, aim.z)
    clear()
  } else if (hover >= 0) select(hover)
  else clear()
  if (practice || e.pointerType === 'touch') hover = -1
}
function tooltip(el, text) {
  el.onpointerenter = (e) => {
    if (e.pointerType !== 'mouse' || mode || chosen || pad >= 0 || prompt) return
    const k = el.dataset.type
    tip.innerHTML = k && !game.rank(k) ? stats[k].name+tr(' · Пройдено карт: ', ' · Maps cleared: ')+game.clears+' / '+unlocks[k][0]+tr(' · Нажмите для просмотра', ' · Tap to preview') : text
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
    if (inLesson() || mode || e.button !== 0 || !e.isPrimary) return
    press = { x:e.clientX, y:e.clientY, top:$('#shop').getBoundingClientRect().top, game }
    b.setPointerCapture(e.pointerId)
  }
  b.onpointermove = (e) => {
    if (!press || !e.isPrimary) return
    if (mode || inLesson() || press.game !== game) return cancelDrag()
    if (!dragging && e.clientY < press.top && Math.hypot(e.clientX - press.x, e.clientY - press.y) > 9) {
      if (!game.rank(k) || game.gold < game.price(k)) return
      dragging = true
      clear()
      chosen = k
      sync()
    }
    if (dragging) point(e)
  }
  b.onpointerup = (e) => {
    if (!press || !e.isPrimary) return
    if (mode || inLesson() || press.game !== game) return cancelDrag()
    if (!dragging) {
      const dx = e.clientX - press.x, dy = e.clientY - press.y
      if (e.clientY >= press.top && Math.abs(dx) >= Math.max(32,1.4*Math.abs(dy))) {
        ignoreClick = true
        turnTray(dx < 0 ? 1 : -1)
      }
    }
    if (dragging) {
      point(e)
      if (hover >= 0 && !atPad(hover)) game.build(hover, k)
      hover = -1
      ignoreClick = true
      clear()
    }
    press = null
    dragging = false
  }
  function cancelDrag() {
    if (!press) return
    if (dragging && press.game === game) clear()
    press = null
    dragging = false
    hover = -1
  }
  b.onpointercancel = b.onlostpointercapture = cancelDrag
  b.onclick = (e) => {
    if (ignoreClick && e.detail) ignoreClick = false
    else choose(k)
  }
  tooltip(
    b,
    `<strong>${s.name}</strong> · ${s.desc}<br>${tr('Урон', 'Damage')} ${s.damage} · ${tr('Радиус', 'Range')} ${s.range.toFixed(1)} · ${tr('Раз в', 'Every')} ${s.delay} ${tr('с', 's')}`,
  )
})
tooltip($('#spell'), `<strong>${tr('Метеорит', 'Meteor')}</strong> · ${tr('Удар по области', 'Area damage')}<br>${tr('Выберите точку на дороге', 'Choose a spot on the road')}`)
$('#spell').onclick = () => {
  if (chosen === 'meteor') return clear()
  if (game.phase !== 'wave') {
    toast(tr('Метеорит доступен во время волны', 'Meteor is only available during a wave'))
    return
  }
  if (game.silenced) return toast(game.rival.effect)
  if (game.cooldown) {
    toast(tr('Перезарядка: ', 'Cooldown: ') + Math.ceil(game.cooldown) + tr(' с', 's'))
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
function setSpeed(value) {
  speed = value
  $('#speed').textContent = speed + '×'
  $('#speed').classList.toggle('fast', speed !== 1)
}
$('#speed').onclick = () => {
  setSpeed(speed === 3 ? 1 : speed + 1)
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
  goblin: [tr('Гоблин', 'Goblin'), tr('Идёт в строю. Пушка накрывает сразу нескольких.', 'Marches in formation. A cannon can hit several at once.')],
  runner: [tr('Лис', 'Fox'), tr('Быстро бежит. Ледяная башня его замедлит.', 'Runs fast. Slow it down with Frost.')],
  guard: [tr('Латник', 'Guard'), tr('Медленный и живучий. Нужен долгий обстрел.', 'Slow and tough. Focus your fire on it.')],
  mage: [tr('Колдун', 'Mage'), tr('Быстро движется. Перекройте выход ударом по площади.', 'Moves fast. Cover the exit with area damage.')],
  boss: [tr('Вожак', 'Boss'), tr('Огромный запас здоровья. Замедление действует меньше секунды.', 'Very high health. Slows last less than a second.')],
}
function conditions() {
  const n = game.wave + Number(game.phase === 'ready')
  const e = forecast(game.level, n)
  const warning = e ? '<div><b>' + e.name + ' · ' + e.start / 60 + '–' + e.end / 60 + ` ${tr('с', 's')}</b> · ` + e.description + '</div>' : ''
  const final = n === game.level.waves && !practice
  if (!game.level.traits.length && !e && !final) return ''
  return (
    '<div class="conditions">' + warning +
    (final ? '<div><b>' + tr('Ярость', 'Fury') + ' · +' + furyPercent(game.level.index) +
      '%</b> ' + tr('к скорости первого вожака при здоровье ниже ', 'speed for the first boss below ') +
      furyThreshold(game.level.index) + tr('%. Лёд гасит рывок.', '% health. Slow effects suppress it.') + '</div>' : '') +
    (game.level.index >= 90 ? `<b>${tr('Любой прорыв вожака уничтожит замок.', 'A single boss reaching the castle will destroy it.')}</b>` : '') +
    game.level.traits
      .map(
        (k) =>
          `<div><b>${rules[k][0]}</b> · ${k === 'siege' && game.level.index >= 90 ? tr('Вожак отнимает 20 жизней, остальные враги — на одну больше обычного', 'Bosses cost 20 lives. Other enemies cost one extra life') : rules[k][1]}</div>`,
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
      return `<div class="unit"><img alt="" src="${view.portraitOf(k)}"><div><span>${name} × ${a}</span> · ${health(k, game.level.index, n)} ${tr('ОЗ', 'HP')}<small>${desc}</small></div><div class="row">${heart}−${k === 'boss' && game.level.index >= 90 ? 20 : game.traits.has('siege') ? (k === 'boss' ? 10 : units[k][3] + 1) : units[k][3]}</div></div>`
    })
    .join('')
  const ready = game.phase === 'ready'
  show(
    'scout',
    tr('Волна ', 'Wave ') + n + tr(' из ', ' of ') + game.level.waves,
    game.level.name,
    (game.rival ? lordInfo(game.rival) : '') + `<p>${tr('Врагов в волне ·', 'Enemies in this wave ·')} ` + enemies.length + `. ${tr('Справа указаны потери жизней при прорыве.', 'The number on the right shows how many lives each enemy costs if it gets through.')}</p>` + list + conditions(),
    [
      [
        ready ? tr('Начать волну', 'Start wave') : tr('Продолжить', 'Resume'),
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
tooltip($('#launch'), tr('Нажмите на счётчик волны, чтобы изучить врагов', 'Tap the wave counter to scout enemies'))
function dismiss() {
  closeOverlay()
  enterBattle()
}
function closeOverlay() {
  stopPreview()
  inMainMenu = false
  modal.classList.remove('atHome')
  mode = ''
  ads.banner(false)
  modal.hidden = true
  hud.inert = false
  canvas.focus({ preventScroll: true })
}
function backModal() {
  if (mode === 'lords') return galleryBack()
  if (mode === 'intro') return finishIntro(true)
  if (mode === 'ending' || marketBusy || changingLevel || (mode === 'market' && account.retryDebit?.reloadOnly)) return
  if (mode === 'home') return
  if (mode === 'preview') return directPreview ? dismiss() : atlas(true)
  if (mode === 'promo') return endEvent()
  if (mode === 'market' && account.retryDebit && !account.android) {
    toast(tr('Сохранение приостановлено. Проверьте перевод в магазине.', 'Saving paused. Check your transfer in the shop.'), 5500)
  }
  if (mode === 'confirm') return previous()
  if (inMainMenu) return mainMenu()
  if (
    (mode === 'campaign' && bookReturn === 'pause') ||
    mode === 'mixer' ||
    mode === 'atlas' ||
    mode === 'help' ||
    (mode === 'market' && fromPause)
  )
    pause()
  else if (mode === 'campaign' && ['won', 'lost'].includes(game.phase)) showResult()
  else if (!['won', 'lost'].includes(mode)) dismiss()
}
function show(key, title, sub, body, actions, closable = true) {
  stopPreview()
  platform?.gameplay(false)
  if (!inMainMenu && key !== 'won' && key !== 'lost') persist()
  mode = key
  modal.classList.toggle('atHome', key === 'home')
  updateBanner()
  modal.hidden = false
  hud.inert = true
  dialog.className = 'panel dialog ' + key
  const buttons = actions.map(([name, svg, , primary], i) =>
    `<button data-action="${i}" class="button ${primary ? 'primary' : svg === 'training' ? 'training' : ''}">${icon(svg)}${name}</button>`
  ).join('')
  const contents = key === 'won' || key === 'lost'
    ? `<div class="resultSummary">${body}</div><div class="resultActions">${buttons}</div>`
    : key === 'lords' ? body + `<div class="lordActions">${buttons}</div>` : body + buttons
  dialog.innerHTML =
    (closable ? close : '') +
    (key === 'lost' ? `<div class="fallenCrest">${brokenShield}</div>` : '') +
    `<span class="kicker">${sub}</span><h2 id="panelTitle">${title}</h2><div class="sheet">${contents}</div>`
  if (closable) dialog.querySelector('.x').onclick = backModal
  dialog.querySelectorAll('[data-action]').forEach(
    (b) =>
      (b.onclick = () => {
        sound('click')
        actions[b.dataset.action][2]()
      }),
  )
  dialog.querySelector('button')?.focus({ preventScroll: true })
}
modal.onclick = (e) => {
  if (e.target === modal) backModal()
}
const mapButton = [tr('Выбрать уровень', 'Select level'), 'map', campaign]
const practiceButton = [tr('Обучение', 'Training'), 'training', startPractice]
const soloTitle = tr('Самостоятельный бой', 'Solo practice')
const startSolo = () => startPractice(true)
let previous
function loadLevel(index, replay = false, tier = 0, cancel) {
  if (!unlocked(index) || !tierUnlocked(records[index],tier) || (tier && practice)) return
  if (!hasBattleProgress(game)) return init(index, replay, tier)
  previous = cancel ?? (replay ? help : mode === 'campaign' ? () => campaign(page) : pause)
  show(
    'confirm',
    replay ? tr('Начать обучение?', 'Start tutorial?') : tr('Начать заново?', 'Restart?'),
    levels[index].name,
    `<p>${tr('Текущий бой и его монеты будут потеряны. Звёзды за пройденные уровни сохранятся.', 'You will lose the current battle and its coins. Stars earned on completed maps are safe.')}</p>`,
    [
      [tr('Начать', 'Start'), 'play', () => init(index, replay, tier), true],
      [tr('Отмена', 'Cancel'), 'close', previous],
    ],
  )
}
function mainMenu() {
  inMainMenu = true
  const { level, wave } = game
  const resume = hasBattleProgress(game)
  const { completed, total } = summary(records, stars)
  const position = wave ? tr('Волна ', 'Wave ') + Math.min(wave + Number(game.phase === 'ready'), level.waves) +
    tr(' из ', ' of ') + level.waves : tr('Карта ', 'Map ') + (level.index + 1)
  const objective = training && !resume
    ? tr('Защитите замок · 6 волн', 'Defend the castle · 6 waves')
    : position + ' · ' + level.name
  const label = resume ? tr('Продолжить бой', 'Resume battle') : completed ? tr('Продолжить', 'Continue') : tr('Играть', 'Play')
  show('home', `${tr('Стражи', 'Wardens of')} <em>${tr('рубежа', 'the Frontier')}</em>`,
    `${shield} <span>${tr('Карты', 'Maps')} ${completed} / 100</span> ${star} <span>${total} / 300</span>`,
    '<div class="homeSave" id="homeSave"></div>' +
      (platform.sdk?.vkEmbedded ? `<div class="homeMap">${objective}</div>` : ''), [
      [platform.sdk?.vkEmbedded ? label : `<span>${label}<small>${objective}</small></span>`, 'play', dismiss, true],
      practiceButton,
      [tr('Кампания', 'Campaign'), 'map', campaign],
      [tr('Башни', 'Towers'), 'tower', atlas],
      [tr('Профиль', 'Profile'), 'person', openProfile],
      hasMarket(account) ? [marketTitle(account), 'bag', openMarket] :
        [tr('Статистика', 'Stats'), 'chart', () => campaign(game.level.chapter, true)],
      [tr('Звук', 'Sound'), 'sound', mixer],
      [tr('Как играть', 'How to play'), 'help', help],
    ], false)
  badge(account)
}

function pause() {
  if (practice) return show('pause', practice.solo ? soloTitle : tr('Обучение', 'Training'), game.level.name,
    `<p>${practice.solo
      ? tr('Защитите замок без потерь. Учебный бой не влияет на кампанию.', 'Keep all 20 lives. Practice does not affect the campaign.')
      : tr('Тренировка занимает одну волну. Ваш бой в кампании приостановлен.', 'Practise for one wave. Your campaign battle is paused.')}</p>`, [
      [tr('Продолжить', 'Resume'), 'play', dismiss, true],
      [tr('Заново', 'Restart'), 'restart', practice.solo ? startSolo : () => startPractice(false, practice.rival, practice.seal, practice.stasis)],
      [tr('Выйти из обучения', 'Leave training'), 'close', exitPractice],
    ])
  if (inMainMenu) return mainMenu()
  show('pause', tr('Пауза', 'Paused'), game.level.name, '', [
    [tr('Продолжить', 'Resume'), 'play', dismiss, true],
    ...(hasMainMenu() ? [[tr('Главное меню', 'Main menu'), 'home', mainMenu]] : []),
    [tr('Заново', 'Restart'), 'restart', () => loadLevel(game.level.index, false, game.rival?.tier)],
    mapButton,
    ...(hasMarket(account) ? [[marketTitle(account), 'bag', openMarket]] : []),
    [tr('Статистика', 'Stats'), 'chart', () => campaign(game.level.chapter, true)],
    [tr('Башни', 'Towers'), 'tower', atlas],
    [tr('Звук и музыка', 'Audio settings'), 'sound', mixer],
    [tr('Как играть', 'How to play'), 'help', help],
    practiceButton,
  ])
}
function mixer() {
  const channels = [
    ['music', tr('Музыка', 'Music')],
    ['effects', tr('Звуки боя и меню', 'Battle and menu sounds')],
  ]
  show(
    'mixer',
    tr('Звук и музыка', 'Audio settings'),
    tr('Настройки', 'Settings'),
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
      .join('') + `<button class="button" id="skipTrack" title="${tr('Следующая мелодия', 'Next track')}">` + icon('music') + `<span></span></button><p>${tr('Клавиша M включает и выключает звук.', 'Press M to toggle sound.')}</p>`,
    [
      [
        muted ? tr('Включить звук', 'Unmute') : tr('Выключить звук', 'Mute'),
        muted ? 'muted' : 'sound',
        () => {
          $('#sound').click()
          mixer()
        },
      ],
      [tr('Готово', 'Done'), 'play', pause, true],
    ],
  )
  $('#skipTrack span').textContent = soundtrack(game) + tr(' · Следующая', ' · Next')
  $('#skipTrack').onclick = () => {
    $('#skipTrack span').textContent = soundtrack(game, true) + tr(' · Следующая', ' · Next')
  }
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
  const toggle = !inMainMenu && canGuideBattle()
  show(
    'help',
    tr('Как играть', 'How to play'),
    gameTitle,
    `
    <button id="practice" class="button primary">${icon('training')}${tr('Обучение · Одна волна', 'Training · One wave')}</button>
    <button id="lordTraining" class="button">${shield}${tr('Владыки · Обучение', 'Lords · Training')}</button>
    <button id="solo" class="button">${icon('play')}${soloTitle}</button>
    <p>${tr('Пройдите шесть шагов с подсказками или защитите замок самостоятельно. Ваш бой в кампании и монеты сохранятся.', 'Follow six guided steps or defend the castle on your own. You keep your campaign battle and coins.')}</p>
    ${toggle ? `<button id="toggleHints" class="button" aria-pressed="${training}">${tr('Подсказки в этом бою', 'Hints in this battle')}<b></b></button>` : ''}
    <button id="tutorial" class="button">${icon('restart')}${tr('Уровень 1 с подсказками', 'Level 1 with hints')}</button>
    <p><b>${tr('Защитите замок.', 'Defend the castle.')}</b> ${tr('Враги идут из фиолетового портала. Каждый прорыв отнимает жизни. На картах 91–100 вожак разрушит замок с первой попытки.', 'Enemies emerge from the purple portal. Each one that gets through costs lives. On maps 91–100, a single boss can destroy the castle.')}</p>
    <p><b>${tr('Поставьте башню.', 'Build a tower.')}</b> ${tr('Нажмите на + и выберите башню. Она стреляет сама. На повороте под огнём могут оказаться сразу два участка дороги. Коснитесь башни, чтобы увидеть радиус стрельбы, улучшить её или продать за 70% вложенной суммы.', 'Tap a + and pick a tower. It fires automatically. A tower near a bend can cover two stretches of road. Tap the tower to see its range, upgrade it or sell it for 70% of your investment.')}</p>
    <p><b>${tr('Запустите первую волну.', 'Start the first wave.')}</b> ${tr('Следующие начнутся сами через 7 секунд. «Авто» пропускает ожидание. Меню останавливает таймер.', 'Each new wave begins after 7 seconds. Tap Auto to skip the wait. Opening a menu stops the timer.')}</p>
    <p><b>${tr('Разведка.', 'Scout ahead.')}</b> ${tr('Нажмите на счётчик волн, чтобы узнать о врагах и событиях. Отключённые башни восстановятся сами.', 'Tap the wave counter to see enemies and events. Disabled towers recover automatically.')}</p>
    <p><b>${tr('Метеорит', 'Meteor')}</b> ${tr('падает с задержкой. Цельтесь на шаг вперёд. Перезарядка занимает 24 секунды боя, при затмении — 32.', 'takes time to land. Aim ahead of the group. It recharges in 24 seconds of battle, or 32 during an eclipse.')}</p>
    <p><b>${tr('Победа', 'Victory')}</b> ${tr('открывает следующую карту. Сохраните 20 жизней для трёх звёзд или хотя бы 10 для двух.', 'unlocks the next map. Keep all 20 lives for three stars, or at least 10 for two.')}</p>
    <p><b>${tr('Новые башни и улучшения.', 'Unlock towers and upgrades.')}</b> ${tr('Открытые башни стоят первыми. Листайте наборы стрелками или проведите по ним вбок. Число у замка показывает, сколько карт нужно пройти. Нажмите на закрытую башню для просмотра. На третьем уровне выберите одну из двух специализаций.', 'Unlocked towers come first. Swipe the tray or use the arrows to browse. Each lock shows how many maps you must clear. Tap a locked tower to preview it. At level three, choose one of two specializations.')}</p>
    <p>1–9, 0, −, =, Shift + 1–8 · ${tr('Башни &nbsp; Q · Метеорит', 'Towers &nbsp; Q · Meteor')}<br>${tr('Пробел · Начать волну / Пауза', 'Space · Start wave / Pause')}<br>F · ${tr('Скорость &nbsp; M · Звук', 'Speed &nbsp; M · Sound')}</p>
    ${hasMainMenu() ? `<p id="gameSupport">${tr('Вернуться в главное меню можно через паузу.', 'Return to the main menu from the pause screen.')}</p>` : ''}`,
    [[tr('Назад', 'Back'), 'play', pause, true]],
  )
  $('#practice').onclick = () => startPractice()
  $('#lordTraining').onclick = () => gallery(game.rival ?? rivalAt(1), help)
  $('#solo').onclick = startSolo
  if (toggle) {
    const button = $('#toggleHints')
    const updateToggle = () => {
      button.setAttribute('aria-pressed', String(training))
      button.querySelector('b').textContent = training ? tr('Вкл', 'On') : tr('Выкл', 'Off')
    }
    updateToggle()
    button.onclick = () => {
      training = !training
      rememberTutorial(training ? 'replay' : 'closed')
      clear()
      updateToggle()
    }
  }
  $('#tutorial').onclick = () => loadLevel(0, true)
  if (hasMainMenu() && account.contact) $('#gameSupport').append(tr(' Поддержка игры · ', ' Game support · ') + account.contact)
}
function starRow(n, result = false) {
  const label = tr('Звёзды · ', 'Stars · ') + n + tr(' из 3', ' of 3') +
    (result ? tr('. Одна за победу, две за 10 жизней, три за 20.', '. One for victory, two for 10 lives, three for 20.') : '')
  const goals = result && [tr('Победа', 'Victory'), tr('10+ жизней', '10+ lives'), tr('20 жизней', '20 lives')]
  const icons = [1, 2, 3].map(i => {
    const svg = i <= n ? star : star.replace('<svg', '<svg class="dim"')
    return result ? `<span class="${i <= n ? 'earned' : ''}">${svg}<small>${goals[i - 1]}</small></span>` : svg
  })
  return `<div class="stars" role="img" aria-label="${label}">${icons.join('')}</div>`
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
  if (!['campaign', 'confirm', 'lords'].includes(mode)) bookReturn = mode
  page = Math.max(0, Math.min(9, part))
  listStats = statsTab
  const info = summary(records, stars)
  const cards = levels.slice(page * 10, page * 10 + 10)
  const next = frontier(stars)
  const nav = `<div class="booknav">
   <button data-turn="-1" aria-label="${tr('Предыдущая глава', 'Previous chapter')}" ${page ? '' : 'disabled'}>${icon('down')}</button>
   <button id="chapter" aria-expanded="false">${tr('Глава', 'Chapter')} ${page + 1} · ${chapters[page]} ${icon('down')}</button>
   <button data-turn="1" aria-label="${tr('Следующая глава', 'Next chapter')}" ${page < 9 ? '' : 'disabled'}>${icon('down')}</button></div>
   <div id="chapters" hidden>${chapters.map((title, i) => `<button data-chapter="${i}" class="${i === page ? 'active' : ''}">${i + 1}. ${title}</button>`).join('')}</div>`
  const tabs = `<div class="booktabs"><button id="mapTab" class="${!statsTab ? 'active' : ''}">${icon('map')} ${tr('Карты', 'Maps')}</button><button id="statsTab" class="${statsTab ? 'active' : ''}">${icon('chart')} ${tr('Статистика', 'Stats')}</button></div>`
  const list = statsTab ? '' : cards
    .map((l) => {
      const i = l.index
      const open = unlocked(i)
      return `<button data-lvl="${i}" ${open ? '' : 'disabled'} aria-label="${i + 1}. ${l.name}${open ? '' : tr(', закрыто', ', locked')}" class="${i === game.level.index ? 'current' : ''} ${next === i && !stars[i] ? 'next' : ''}">
    ${miniMap(l)}${rivalAt(i) ? sigil(rivalAt(i), records[i]?.sigil) : ''}<small>${i + 1}</small>${open ? '' : icon('lock')}<span>${l.name}</span>${starRow(stars[i] || 0)}</button>`
    })
    .join('')
  const rows = statsTab ? cards
    .map((l) => {
      const r = records[l.index] || {}
      return `<tr><td>${l.index + 1}. ${l.name}</td><td>${stars[l.index] || '–'}</td><td>${r.wins || 0}/${r.defeats || 0}</td><td>${r.wave || '–'}</td><td>${r.kills || 0}</td><td>${r.lives || '–'}</td><td>${duration(r.best)}</td></tr>`
    })
    .join('') : ''
  const metrics = [
    [tr('Победы', 'Wins'), info.wins],
    [tr('Поражения', 'Losses'), info.defeats],
    [tr('Без бонусов', 'No bonuses'), info.clean],
    [tr('Враги', 'Enemies'), info.kills],
    [tr('Постройки', 'Towers built'), info.builds],
    [tr('Метеориты', 'Meteors'), info.casts],
  ]
  const statsBody = `<div class="metrics">${metrics.map(([k, n]) => `<div><strong>${n}</strong>${k}</div>`).join('')}</div>
     <div class="ledgertable"><table><thead><tr><th>${tr('Карта', 'Map')}</th><th>${star}</th><th>${tr('В/П', 'W/L')}</th><th>${tr('Волна', 'Wave')}</th><th>${tr('Враги', 'Enemies')}</th><th>${heart}</th><th>${tr('Время', 'Time')}</th></tr></thead><tbody>${rows}</tbody></table></div>
     <p>${tr('В/П — победы и поражения. Для каждой карты показаны лучшая волна, максимум жизней при победе и лучшее время.', 'W/L means wins and losses. Each map shows the highest wave reached, the most lives left in a win and your fastest time.')}</p>`
  const footer = `<div class="bookfoot"><button id="lordBook">${tr('Владыки', 'Lords')} · ${sealCount()}/${allRivals.length}</button>${info.completed === 100 ? tr('Все карты пройдены!', 'All maps cleared!') : `<button id="frontier">${tr('К уровню', 'Go to level')} ${next + 1} · ${levels[next].name}</button>`}</div>`
  show(
    'campaign',
    tr('Кампания', 'Campaign'),
    `${tr('Карты', 'Maps')} ${info.completed}/100 · ${tr('Звёзды', 'Stars')} ${info.total}/300`,
    tabs + nav + (statsTab ? statsBody : '<div class="levels">' + list + '</div>') + footer,
    [],
  )
  $('#lordBook').onclick = () => gallery(game.rival && game.level.chapter === page ? game.rival : rivalAt(page * 10 + 1), () => campaign(page, listStats))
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
function mapGoal(n) {
  if (language === 'en') return n + (n === 1 ? ' map' : ' maps')
  const noun=n%100>=11 && n%100<=14 ? 'карт' : n%10===1 ? 'карту' : n%10>=2 && n%10<=4 ? 'карты' : 'карт'
  return n+' '+noun
}
let atlasScroll=0, directPreview=false
const stages=['I','II','III']
function atlas(restoreScroll=false) {
  const opened=types.filter(k=>game.rank(k)>0).length
  if (restoreScroll!==true) atlasScroll=0
  const cards = towerOrder.map(k=>{
    const s=stats[k],rank=game.rank(k)
    return `<article>
      <div class="miniature" aria-hidden="true"><img alt="" src="${view.towerIcon(k)}"><span>${icon('play')} 3D</span></div>
      <div><h3>${s.name} ${cost(game.price(k))}</h3><p>${s.desc}</p>
      <small class="access">${rank===0?icon('lock')+tr(' Пройдите ', ' Clear ')+mapGoal(unlocks[k][0]):rank===3?tr('Все уровни доступны', 'All levels unlocked'):tr('Уровень ', 'Level ')+stages[rank-1]+' · '+stages[rank]+tr(' за ', ' after ')+mapGoal(unlocks[k][rank])}</small>
      <small>${mods[k].map(([name])=>name).join(' / ')}</small></div>
      <button data-preview="${k}" aria-label="${tr('Смотреть в бою ·', 'See in action ·')} ${s.name}"></button></article>`
  }).join('')
  show('atlas',tr('Башни', 'Towers'),tr('Открыто ', 'Unlocked ')+opened+tr(' из ', ' of ')+types.length,
    `<p>${tr('Пройдено карт ·', 'Maps cleared ·')} ${game.clears} ${tr('из 100. Выберите башню, чтобы увидеть её в бою.', 'of 100. Pick a tower to see it in action.')}</p><section>${cards}</section>`,
    [[tr('Назад', 'Back'), 'play', pause, true]])
  const sheet=dialog.querySelector('.sheet')
  sheet.scrollTop=atlasScroll
  for(const b of sheet.querySelectorAll('[data-preview]')) b.onclick=()=>{
    atlasScroll=sheet.scrollTop
    preview(b.dataset.preview)
  }
}

function preview(type,stage=1,direct=false){
  directPreview=direct
  const rank=game.rank(type), s=stats[type]
  const buttons=[...stages,...mods[type].map(([name])=>name)]
  show('preview',s.name,tr('Башни · ', 'Towers · ')+(towerOrder.indexOf(type)+1)+' / '+towerOrder.length,
    `<div class="theatre" style="--glow:${s.color}"></div>
    <div class="ranks">${buttons.map((label,i)=>`<button data-stage="${i+1}">${label}</button>`).join('')}</div>
    <div class="stageInfo"></div>
    <div class="browse"><button aria-label="${tr('Предыдущая башня', 'Previous tower')}">‹</button>
    <button class="button" id="allTowers">${icon('tower')}${tr('Все башни', 'All towers')}</button>
    <button aria-label="${tr('Следующая башня', 'Next tower')}">›</button></div>`,[])
  const tabs=dialog.querySelectorAll('[data-stage]')
  const select=n=>{
    const lvl=Math.min(n,3), mod=n-lvl, spec=mods[type][mod-1]
    const t=towerStats(type,lvl,mod)
    const goal=unlocks[type][lvl-1]
    const state=rank>=lvl ? tr('Доступно', 'Available') : icon('lock')+' '+tr('Пройдено карт', 'Maps cleared')+' · '+game.clears+' / '+goal
    dialog.querySelector('.stageInfo').innerHTML=`<div class="stageStats"><span>${state}</span><span>${tr('Урон', 'Damage')} <b>${t.damage}</b></span><span>${tr('Радиус', 'Range')} <b>${t.range.toFixed(1).replace('.',tr(',', '.'))}</b></span></div>
      <p>${spec ? '<b>'+spec[0]+'</b> · '+spec[1] : s.desc}</p>`
    for (const b of tabs) b.setAttribute('aria-pressed',String(+b.dataset.stage===n))
    displayTower(dialog.querySelector('.theatre'),type,lvl,mod)
    stage=n
  }
  for(const b of tabs)b.onclick=()=>select(+b.dataset.stage)
  const move=step=>preview(towerOrder[(towerOrder.indexOf(type)+step+towerOrder.length)%towerOrder.length],stage,direct)
  dialog.querySelector('.browse button:first-child').onclick=()=>move(-1)
  dialog.querySelector('.browse button:last-child').onclick=()=>move(1)
  $('#allTowers').onclick=()=>atlas(!direct)
  select(stage)
}
async function leaveResult(action, loadsMap) {
  if (changingLevel) return
  changingLevel = true
  let transition
  try {
    if (platform.sdk?.vkEmbedded && !loadsMap) return
    if (platform.sdk?.vkEmbedded) {
      transition = document.createElement('div')
      transition.id = 'vkTransition'
      transition.setAttribute('role','status')
      transition.textContent = 'Загружаем…'
      document.body.append(transition)
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    }
    await ads.interstitial()
  } finally {
    transition?.remove()
    changingLevel = false
    if (account.active) action()
  }
}

function finish() {
  hover = -1
  aim = null
  clear()
  $('#toast').hidden = true
  platform.gameplay(false)
  if (!practice && !game.recorded) {
    const before = game.clears
    game.newBest = recordResult(records, stars, game)
    updatePrices()
    if (game.clears > before && !game.allTowers) game.unlockMessage = rewardsAt(game.clears)
      .map(({type,rank})=>stats[type].name+' '+['','I','II','III'][rank]).join(' · ')
    // Commit the result before the first frame of the ending, even on pagehide.
    persist(true)
  }
  // The result is already durable. Only the celebration waits for the fall.
  if (game.phase !== 'won' || !pendingFall) beginEnding()
}
function beginEnding() {
  if (game.phase === 'won') sound('win')
  if (reducedMotion.matches) return showResult()
  mode = 'ending'
  hud.inert = true
  const lost = game.phase === 'lost'
  hud.classList.add(lost ? 'falling' : 'celebrating')
  view.startEnding(lost)
  if (lost) sound('collapse')
}

function showResult(reveal = false) {
  const won = game.phase === 'won', i = game.level.index, n = starCount(game.lives)
  const starsWon = won ? starRow(n, true) : ''
  if (practice) showPracticeResult(won, starsWon)
  else showCampaignResult(won, i, starsWon)
  if (reveal) dialog.classList.add('reveal')
}

function resultStats() {
  const timeLabel = game.newBest ? tr('Рекорд', 'Best time') : tr('Время', 'Time')
  const lost = game.phase === 'lost'
  return `<div class="resultStats">
    <div><small>${lost ? tr('Монеты', 'Coins left') : tr('Жизни', 'Lives')}</small><b>${lost ? coin + game.gold : heart + game.lives + '/20'}</b></div>
    <div><small>${tr('Побеждено', 'Defeated')}</small><b>${swords}${game.kills}</b></div>
    <div class="${game.newBest ? 'best' : ''}"><small>${timeLabel}</small><b>${icon('clock')}${duration(game.frames)}</b></div>
  </div>`
}

function defeatAdvice() {
  const { type, tip } = game.breach
  return `<div class="defeatAdvice">
    <img alt="" src="${view.portraitOf(type)}">
    <b>${tr('Последний прорыв', 'Last breach')} · ${intel[type][0]}</b>
    <p>${tip}</p>
  </div>`
}

function showPracticeResult(won, starsWon) {
  const back = [practice.home ? tr('Главное меню', 'Main menu') : tr('Вернуться к игре', 'Back to game'),
    practice.home ? 'home' : 'close', exitPractice]
  const repeat = [tr('Повторить обучение', 'Repeat training'), 'restart', () => startPractice(false, practice.rival, practice.seal, practice.stasis)]
  const more = [tr('Владыки · Обучение', 'Lords · Training'), 'training', () => gallery(practice.rival || rivalAt(1), showResult)]
  if (practice.rival) {
    more[3] = true
    return show(won ? 'won' : 'lost', practice.seal ? tr('Печать разбита!', 'Seal broken!') : game.drill.chilled ? tr('Стазис освоен!','Stasis mastered!') : game.drill.countered ? tr('Контрудар освоен!', 'Counter mastered!') : tr('Оберег освоен!', 'Ward mastered!'), practice.rival.name,
      starsWon + '<p>' + practice.rival.tip + '</p><p>' + tr('В кампании прерывайте атаки, чтобы получить по 25 монет. Учебные награды не сохраняются.', 'Block attacks in the campaign for 25 gold each. Training rewards are temporary.') + '</p>',
      [more, repeat, back], false)
  }
  const perfect = game.lives === 20
  const title = practice.solo
    ? perfect ? tr('Без потерь!', 'Flawless defence!') : tr('Замок выстоял', 'Castle defended')
    : tr('Обучение пройдено!', 'Training complete!')
  const summary = practice.solo
    ? resultStats() + `<p>${soloFeedback(game, practice.bossEscaped)}</p>`
    : `<p>${tr('Готовы защитить замок сами? В следующем бою у вас 220 монет и ни одной готовой башни.', 'Ready to defend the castle on your own? Start with 220 coins and no towers.')}</p>`
  const retry = [tr('Ещё попытка', 'Try again'), 'restart', startSolo]
  const actions = practice.solo
    ? perfect ? [back, retry, repeat] : [retry, repeat, back]
    : [[soloTitle, 'play', startSolo], repeat, back]
  if (!practice.solo) actions.push(more)
  actions[0][3] = true
  show(won ? 'won' : 'lost', won ? title : tr('Замок пал', 'Castle lost'),
    practice.solo ? soloTitle : tr('Учебный бой', 'Training battle'),
    won ? starsWon + summary + `<p class="practiceNote">${tr('Учебные звёзды не идут в зачёт кампании.', 'Training stars do not count towards the campaign.')}</p>`
      : resultStats() + defeatAdvice(),
    actions, false)
}

function starFeedback() {
  const best = stars[game.level.index]
  const earned = starCount(game.lives)
  if (earned < best) return best === 3
    ? tr('Рекорд сохранён · 3 из 3 звёзд', 'Best kept · 3 of 3 stars')
    : tr('Рекорд · 2 из 3. Сохраните все 20 жизней для третьей звезды.', 'Best · 2 of 3. Keep all 20 lives for the third star.')
  if (earned === 3) return ''
  const needed = (earned === 1 ? 10 : 20) - game.lives
  return tr(
    `До ${earned === 1 ? 'второй' : 'третьей'} звезды не хватило ${needed} ${needed === 1 ? 'жизни' : 'жизней'}.`,
    `Keep ${needed} more ${needed === 1 ? 'life' : 'lives'} for the ${earned === 1 ? 'second' : 'third'} star.`,
  )
}

function showCampaignResult(won, i, starsWon) {
  const feedback = won && starFeedback()
  const actions = [[tr('Повторить', 'Retry'), 'restart', () => init(i, false, game.rival?.tier), !won], mapButton]
  if (hasMainMenu()) actions.push([tr('Главное меню', 'Main menu'), 'home', () => {
    prepareLevel(won ? frontier(stars) : i)
    mainMenu()
  }])
  if (won && i < levels.length - 1) actions.unshift([tr('Следующий уровень', 'Next level'), 'play', () => init(i + 1), true])
  show(
    won ? 'won' : 'lost',
    won ? tr('Победа!', 'Victory!') : tr('Замок пал', 'Castle lost'),
    game.level.name + ' · ' + tr('Волна ', 'Wave ') + game.wave + '/' + game.level.waves,
    starsWon + resultStats() + (won ? '' : defeatAdvice()) +
      (won && game.trophy ? `<p class="newSeal">${sigil(game.rival, true)}<span>${game.newSigil ? tr('Новая печать', 'New seal') + ' · ' : ''}${game.rival.name}
        <br>${lordStats(game.rival)}
        ${game.perfectWard && game.lives === 20 ? '<br>♛ ' + tr('Корона за безупречную защиту', 'Crown for perfect defence') : ''}
        ${game.newSigil && !game.rival.tier ? '<br>'+tr('Открыты Созвездия','Constellations unlocked') : ''}
        ${game.newSigil && game.rival.tier!==63 && game.rival.tier + 1 < ranks.length ? '<br>' + tr('Открыт новый бой','New duel unlocked') + ' · ' + rivalAt(i, game.rival.tier+1).name : ''}</span></p>` : '') +
      (feedback ? `<p class="starTip">${feedback}</p>` : '') +
      (game.unlockMessage ? `<p class="reward">${tr('Открыто ·', 'Unlocked ·')} `+game.unlockMessage+'</p>' : '') +
      (won && i < 99 ? `<p>${tr('Дальше ·', 'Next ·')} ${i + 2}. ${levels[i + 1].name}</p>` : '') +
      (won && levels.every((_, j) => stars[j]) ? `<p><b>${tr('Вся кампания пройдена!', 'Campaign complete!')}</b></p>` : ''),
    actions.map(([label, svg, action, primary]) => [label, svg, () => leaveResult(action, svg === 'play' || svg === 'restart'), primary]),
    false,
  )
}
window.addEventListener('keydown', (e) => {
  if (!game || suspended || changingLevel || e.repeat || e.ctrlKey || e.altKey || e.metaKey) return
  if (mode === 'intro') {
    if (['Escape', 'Space', 'Enter'].includes(e.code)) {
      e.preventDefault()
      finishIntro(true)
    }
    return
  }
  if (e.target instanceof HTMLInputElement && e.code !== 'Escape') return
  if (e.code === 'Space' && e.target instanceof HTMLButtonElement && mode && !e.target.classList.contains('x')) return
  if (e.code === 'Space') e.preventDefault()
  if (mode) {
    if (e.code === 'Escape' || (e.code === 'Space' && mode === 'pause')) backModal()
    return
  }
  if (e.code === 'Escape') return chosen || pad >= 0 || focus ? clear() : pause()
  if (e.code === 'ArrowLeft' || e.code === 'ArrowRight') {
    e.preventDefault()
    return turnTray(e.code === 'ArrowLeft' ? -1 : 1)
  }
  if (e.code === 'Space') return game.phase === 'ready' ? $('#launch').click() : pause()
  const hotkey = /^Digit[0-9]$/.test(e.code)
    ? e.code.slice(-1)
    : e.code === 'Minus'
      ? '-'
      : e.code === 'Equal'
        ? '='
        : null
  if (hotkey) choose(types[e.shiftKey && /^[1-8]$/.test(hotkey) ? 11+Number(hotkey) : hotkeys.indexOf(hotkey)])
  const id = { KeyE: '#ward', KeyQ: '#spell', KeyM: '#sound', KeyF: '#speed', KeyP: '#pause' }[e.code]
  if (id) $(id).click()
})
let last = performance.now()
let checkpoint = last
async function boot() {
  if (androidGame) await import('./vk.css')
  platform = await initPlatform((paused) => {
    suspended = paused
    setSound(!muted && !suspended)
    if (paused) persist(true)
    last = performance.now()
  })
  if (androidGame) {
    await platform.bindAndroidBack((exit) => {
      if (!game || suspended || marketBusy || changingLevel) return
      if (mode === 'home') {
        persist(true)
        void exit()
      } else if (mode === 'pause' && practice) {
        exitPractice()
      } else if (mode === 'pause') {
        persist(true)
        mainMenu()
      } else if (mode) {
        backModal()
      } else if (chosen || pad >= 0 || focus) {
        clear()
      } else {
        persist(true)
        pause()
      }
    })
  }
  const sdk = platform.sdk
  ads = createAds(sdk?.adv, platform.block, {
    // The portal cannot cancel an already requested late interstitial.
    interstitials: !['yandex', 'yandex-ads', 'yandex-server'].includes(import.meta.env.MODE),
  })
  if (sdk?.vkEmbedded) sdk.closeProfile = () => {
    ads.setDisabled(true)
    platform.block('deleted',true)
  }
  if (import.meta.env.MODE === 'yandex-server') {
    const { YandexAccount } = await import('./yandex-account.js')
    account = new YandexAccount(sdk, import.meta.env.RG_YANDEX_API_ORIGIN)
  } else account = import.meta.env.MODE === 'vk' || (androidGame && sdk?.createAccount) ? sdk.createAccount() : new Account(sdk, import.meta.env.MODE === 'yandex')
  if (sdk?.EVENTS?.ACCOUNT_SELECTION_DIALOG_OPENED && sdk.EVENTS.ACCOUNT_SELECTION_DIALOG_CLOSED) {
    sdk.on(sdk.EVENTS.ACCOUNT_SELECTION_DIALOG_OPENED, () => {
      account.active = false
      ads.setDisabled(true)
      platform.block('selection', true)
    })
    sdk.on(sdk.EVENTS.ACCOUNT_SELECTION_DIALOG_CLOSED, () => location.reload())
  }
  const remote = await account.open()
  identity(account, readLocal, remote)
  if (!account.active) return
  let saved = null
  if (account.storageKey) {
    let local
    try {
      local = JSON.parse(localStorage.getItem(account.storageKey))
      if ((import.meta.env.MODE === 'vk' || account.serverProfile) && remote && local && local.serverRevision < account.revision) {
        // Keep completed stars and records but prefer the battle committed on the server.
        local.time = 0
      }
      // Only the first player can import progress from the old, unscoped version.
      if (!account.serverProfile && import.meta.env.MODE !== 'vk' && !local && !remote && !localStorage.getItem('guardians-imported')) {
        local = { stars, records, battle: readLocal(saveKey) }
      }
      if (import.meta.env.MODE !== 'vk') localStorage.setItem('guardians-imported', '1')
    } catch {}
    account.baseTime = local?.unverified ? local.baseTime : local?.time || 0
    const state = mergeProfiles(local, remote)
    stars = state.stars
    records = state.records
    saved = restore(state.battle, onEvent)
  } else {
    saved = restore(readLocal(saveKey), onEvent)
  }
  tutorialKey = 'realm-tutorial-' + (account.storageKey || 'local')
  tutorialPreference = readLocal(tutorialKey)
  updateMarket()
  sdk?.onOffersReady?.(updateMarket)
  if (saved && (!unlocked(saved.level.index) || !tierUnlocked(records[saved.level.index], saved.rival?.tier))) saved = null
  prepareLevel(saved?.level.index ?? frontier(stars), saved)
  badge(account)
  setInterval(() => badge(account), 1000)
  window.onresize = () => { resizePending = true }
  await document.fonts.ready
  view.input = { chosen, pad, focus, hover, aim }
  if (hasMainMenu()) mainMenu()
  else if (saved?.wave) pause()
  const ref = platform.sdk?.environment?.referrer
  if (game.sale && ref?.type === 'promo' && ref.intent === 'new_year_2026') {
    if (mode === 'pause') promoReturn = true
    eventDetails()
  }
  if (account.web && location.hash==='#towers') atlas()
  if (account.web && location.hash==='#shop') openMarket()
  if (account.web && location.hash.startsWith('#tower-')) {
    const k=location.hash.slice(7)
    if(types.includes(k)) preview(k,4,false)
  }
  if (account.web && account.result) $('#playerBtn').click()
  if (account.web && account.returning && account.checkout) {
    openMarket()
    void trade('webRestore')
  }
  enterBattle()
  view.draw(0)
  $('#boot').remove()
  platform.ready()
  platform.gameplay(!mode)
  last = performance.now()
  requestAnimationFrame(loop)
}

let resizePending = false
const waitingForStudent = () => inLesson() && !prompt?.running
function loop(now) {
  requestAnimationFrame(loop)
  if (resizePending) {
    resizePending = false
    updateBanner()
    view.resize()
    positionRing()
    if (focus) info(true)
    if (suspended && view.dirty && view.input) view.draw(0)
  }
  const dt = Math.max(0, Math.min((now - last) / 1000, 0.25))
  last = now
  if (suspended) return
  if (now >= seasonCheck) {
    seasonCheck = now + 500
    checkSeason()
  }
  scoreFrame(game, mode)
  if (mode === 'mixer') {
    const label = soundtrack(game) + tr(' · Следующая', ' · Next')
    if ($('#skipTrack span').textContent !== label) $('#skipTrack span').textContent = label
  }
  platform.gameplay(!mode)
  if (mode === 'intro') {
    const previous = view.intro.pose
    view.draw(dt)
    const { age, duration, pose, boss, fall } = view.intro
    if (boss) {
      if (!previous?.impact && pose.impact > 0) sound(fall ? 'bossShatter' : 'bossLanding')
      intro.style.setProperty('--title', pose.title)
    } else if ((!previous || previous.arrival < 0) && pose.arrival >= 0 && navigator.userActivation?.hasBeenActive) sound('arrival')
    introBar.style.transform = `scaleX(${Math.min(1, age / duration)})`
    intro.style.setProperty('--veil', boss ? pose.focus : 1 - pose.retreat)
    if (age >= duration) finishIntro(false)
    return
  }
  if (mode === 'ending') {
    // Let the final effects play at normal speed while combat is locked.
    const won = game.phase === 'won'
    if (won) victorySounds(view.ending.age, dt, sound)
    view.draw(dt)
    if (view.ending.age >= (won ? victoryDuration : collapseDuration)) showResult(true)
    return
  }
  if (mode) {
    if (view.dirty && view.input) view.draw(0)
    return
  }
  const sim = dt * (game.phase === 'wave' && !game.duel?.warning ? speed : 1)
  sum += sim
  while (sum >= 1 / 60 && !mode && !waitingForStudent()) {
    if (game.phase === 'ready') game.countdown()
    else game.update(1 / 60)
    sum -= 1 / 60
    if (pendingFall) {
      announceFall(pendingFall)
      pendingFall = null
    }
    if (pendingBoss) {
      if (!mode && game.phase === 'wave' && pendingBoss.hp > 0) announceBoss(pendingBoss)
      pendingBoss = null
    }
  }
  if (waitingForStudent()) sum = 0
  progress()
  if (prompt?.aim) positionRing()
  view.input = { chosen, pad, focus, hover, aim }
  view.draw(mode === 'ending' || mode === 'intro' ? 0 : mode || waitingForStudent() ? dt : sim)
  if (!mode && !practice && game.wave && now - checkpoint >= 2000) {
    persist()
    checkpoint = now
  }
}
boot().catch(error => {
  const bootScreen = $('#boot')
  if (!bootScreen) throw error
  bootScreen.querySelector('span').textContent = tr(
    'Не удалось открыть игру. Проверьте соединение и повторите попытку.',
    'Could not start the game. Check your connection and try again.',
  )
  const retry = document.createElement('button')
  retry.className = 'button primary'
  retry.textContent = tr('Повторить', 'Retry')
  retry.onclick = () => location.reload()
  bootScreen.querySelector('i')?.replaceWith(retry)
})

let galleryBack
function sealCount(list = allRivals) {
  let count = 0
  for (const r of list) if (victories(records,r)) count++
  return count
}
function lordInfo(r) {
  const opening = r.tier ? String((r.duration - (r.finish ?? finaleFrames))/60) : ''
  return `<div class="lordInfo" style="--ink:${r.color};--metal:${r.metal}">
    <img alt="" src="${view.portraitOf('boss', r)}">
    <div><small>${tr('Карта', 'Map')} ${r.map} · ${tr('Последняя волна', 'Final wave')}</small>
    <h3>${r.name}</h3>
    ${r.tier ? '<b>' + r.first + tr(' · '+opening.replace('.',',')+' с', ' · '+opening+'s') + '</b> ' + r.start +
      '<br><b>' + r.last + (r.astral ? tr(' · 0,8 с',' · 0.8s') : r.counter ? tr(' · 1,8 с',' · 1.8s') : tr(' · 2,5 с', ' · 2.5s')) + '</b> ' + r.end : '<b>' + r.skill + '</b> · ' + r.effect}</div>
    <div class="lordTip">${r.tip}</div>
    </div>`
}
function furyPercent(index) {
  return +(100 * fury(index)).toFixed(1)
}
function duelSeconds(frames) {
  return frames ? (frames / 60).toFixed(2) + tr(' с', 's') : '—'
}
function lordStats(r) {
  const { wins, best, crown } = lordRecord(records, r)
  return (crown ? '♛ ' : '') + tr('Побед', 'Wins') + ' · ' + wins +
    '　' + tr('Рекорд', 'Best') + ' · ' + duelSeconds(best)
}
const extraOrders = [...eclipseOrders,...elementOrders,...astralOrders]
const bookTabs = ['sealTab','legendTab','titanTab','dragonTab','spiderTab','crabTab','phoenixTab','mageTab',
  'wolfTab','stagTab','owlTab','turtleTab','scorpionTab','mantisTab','rayTab','engineTab',...extraOrders.map(o=>o.key+'Tab')]
const families = [tr('Печати','Seals'),tr('Легенды','Legends'),tr('Титаны','Titans'),tr('Драконы','Dragons'),
  tr('Пауки','Spiders'),tr('Крабы','Crabs'),tr('Фениксы','Phoenixes'),tr('Маги','Mages'),
  tr('Волки','Wolves'),tr('Олени','Stags'),tr('Совы','Owls'),tr('Черепахи','Turtles'),
  tr('Скорпионы','Scorpions'),tr('Богомолы','Mantises'),tr('Скаты','Rays'),tr('Колоссы','Colossi'),...extraOrders.map(o=>o.plural)]
const family = [tr('Владыка','Lord'),tr('Легенда','Legend'),tr('Титан','Titan'),tr('Дракон','Dragon'),
  tr('Паук','Spider'),tr('Краб','Crab'),tr('Феникс','Phoenix'),tr('Маг','Mage'),
  tr('Волк','Wolf'),tr('Олень','Stag'),tr('Сова','Owl'),tr('Черепаха','Turtle'),
  tr('Скорпион','Scorpion'),tr('Богомол','Mantis'),tr('Скат','Ray'),tr('Колосс','Colossus'),...extraOrders.map(o=>o.label)]
const seriesName = tier => tier<32 ? families[tier] : (tier<64 ? schools[Math.floor((tier-32)/8)] : skies[Math.floor((tier-64)/8)]).label+' · '+families[tier]
const searchTerm = s => s.trim().toLowerCase().replaceAll('ё','е')
const rivalNames = allRivals.map(r=>searchTerm(r.name))
function gallery(selected, back, ranking = false, rankState = null) {
  galleryBack = ranking ? () => gallery(selected, back)
    : rankState ? () => gallery(selected,back,true,rankState) : back
  const counts = ranks.map(sealCount)
  const wonCount = counts.reduce((total,n) => total+n,0)
  const list = ranks[selected.tier]
  const book = Math.floor(selected.tier/8)
  const books = [['realmTab',tr('Владыки','Lords')],['clanTab',tr('Кланы','Clans')],
    ['sunTab',tr('Солнце','Sun')],['moonTab',tr('Луна','Moon')],
    ...[...schools,...skies].map(s=>[s.key+'Tab',s.label])]
  const skyCount = counts.slice(64).reduce((total,n)=>total+n,0)
  const tabs = `<div class="lordBooks paths">
    <button id="realmBook" aria-pressed="${!ranking && !selected.astral}">${tr('Рубеж','Realm')}<small>${wonCount-skyCount}/5120</small></button>
    <button id="astralBook" aria-pressed="${!ranking && !!selected.astral}">${tr('Созвездия','Constellations')}<small>${skyCount}/5120</small></button>
    <button id="rankTab" aria-pressed="${ranking}">${tr('Рейтинг', 'Ranking')}<small>${wonCount}/${allRivals.length}</small></button>
  </div><div class="lordBooks">
    ${books.map(([key,label],i) => {
      if ((i>=8)!==!!selected.astral) return ''
      const n = counts.slice(i*8,i*8+8).reduce((total,n)=>total+n,0)
      return `<button id="${key}" aria-pressed="${!ranking && i===book}">${label}<small>${n}/640</small></button>`
    }).join('')}
  </div>` + (ranking ? '' : `<div class="lordTabs">
    ${bookTabs.map((id,i) => Math.floor(i/8)===book ?
      `<button id="${id}" aria-pressed="${selected.tier === i}">${families[i]}<small>${counts[i]}/${ranks[i].length}</small></button>` : '').join('')}
  </div>`)
  const title = tr('Владыки рубежа', 'Lords of the realm')
  const goBack = [tr('Назад', 'Back'), 'close', galleryBack]
  if (ranking) {
    const ranked = lordRanking(records, allRivals)
    const maps = mapRanking(records,allRivals)
    let rankingMode = rankState?.rankingMode ?? 'rankLords'
    const series = ranks.map((list,tier)=>({tier, won:counts[tier], crowns:0, wins:0, best:null, total:list.length}))
    for (const {rival:r,wins,best,crown} of ranked) {
      const row = series[r.tier]
      row.wins += wins
      if (crown) row.crowns++
      if (best && (!row.best || best<row.best)) row.best = best
    }
    series.sort((a,b)=>b.won-a.won || b.crowns-a.crowns || b.wins-a.wins || a.tier-b.tier)
    const pageSize = 20
    const filters = [['all',tr('Все','All')],['won',tr('Победы','Won')],['pending',tr('Остались','Left')],
      ['ready',tr('Доступны','Ready')],
      ['uncrowned',tr('Без ♛','No ♛')]]
    let filter = rankState?.filter ?? 'all'
    let offset = 0
    const uncrowned = row => row.wins > 0 && row.rival.tier > 0 && !row.crown
    const openMaps = levels.map((_,i)=>unlocked(i))
    const ready = new Set()
    for (const {map,next,sky} of maps) {
      if (!openMaps[map-1]) continue
      for (const candidate of [next,sky])
        if (candidate && tierUnlocked(records[map-1],candidate.tier)) ready.add(candidate.index)
    }
    const trophies = ranked.filter(row=>row.wins)
      .sort((a,b)=>(a.best ?? Infinity)-(b.best ?? Infinity) || b.wins-a.wins || a.rival.index-b.rival.index)
    const search = tr('Имя или номер карты','Name or map number')
    show('lords',title,tr('Победы в кампании','Campaign victories'),tabs +
      `<div class="lordFilter rankMode"><button id="rankLords">${tr('Соперники','Rivals')}</button>
        <button id="rankHall">${tr('Трофеи','Trophies')}</button>
        <button id="rankMaps">${tr('Прогресс карт','Map progress')}</button>
        <button id="rankSeries">${tr('Серии','Series')}</button></div>
        <div id="rankOptions"><div class="rankSearch"><input type="search" id="rankSearch" aria-label="${search}" placeholder="${search}" maxlength="48">
        <select id="rankGroup" aria-label="${tr('Группа','Group')}"><option value="">${tr('Все группы','All groups')}</option>
          ${families.map((label,i) => `<option value="${i}">${seriesName(i)}</option>`).join('')}</select></div>
        <div class="lordFilter">${filters.map(([key,label]) => `<button data-filter="${key}">${label} <b></b></button>`).join('')}</div>
        <div class="rankTools">
          <span id="rankCrowns"></span>
          <select id="rankSort" aria-label="${tr('Сортировка','Sort by')}">
            <option value="wins">${tr('Больше побед','Most wins')}</option>
            <option value="time">${tr('Быстрее всех','Fastest duel')}</option>
            <option value="map">${tr('По картам','Map order')}</option>
          </select>
        </div>
        </div><div class="rankPages"><button id="rankPrev" aria-label="${tr('Назад','Previous')}">‹</button>
          <b aria-live="polite"></b><button id="rankNext" aria-label="${tr('Далее','Next')}">›</button></div>
        <div id="rankRows"></div>`,[goBack])
    const searchBox = $('#rankSearch')
    const group = $('#rankGroup')
    const order = $('#rankSort')
    order.value = rankState?.sort ?? 'wins'
    group.value = rankState?.group ?? ''
    searchBox.value = rankState?.term ?? ''
    const next = $('#rankNext'), prev = $('#rankPrev')
    const rows = $('#rankRows')
    const controls = dialog.querySelectorAll('[data-filter]')
    // Render one page. Input stays in the same DOM node, preserving the
    // caret and the mobile keyboard while results change.
    const paginate = (page,total) => {
      offset = page
      rows.classList.toggle('wideRanks', offset + pageSize >= 1000)
      prev.disabled = !offset
      next.disabled = offset + pageSize >= total
      $('.rankPages b').textContent = total ? `${offset+1}–${Math.min(offset+pageSize,total)} / ${total}` : '0'
    }
    const update = (page = 0) => {
      for(const id of ['rankLords','rankHall','rankMaps','rankSeries'])
        $('#'+id).setAttribute('aria-pressed',String(rankingMode===id))
      $('#rankOptions').hidden = rankingMode!=='rankLords'
      if (rankingMode==='rankHall') {
        paginate(page,trophies.length)
        if (!trophies.length) {
          rows.innerHTML = '<p>'+tr('Победите босса и защитите замок до конца волны. Здесь появятся ваши лучшие бои.',
            'Defeat a boss and hold the castle to the end of the wave to display your best duels here.')+'</p>'
          return
        }
        const podium = page ? 0 : Math.min(trophies.length,3)
        rows.innerHTML = (podium ? `<div class="trophyTitle">${tr('Быстрейшие победы','Fastest victories')}</div>
          <div class="podium">${trophies.slice(0,podium).map(({rival:r,wins,best,crown},index)=>
            `<button data-ranked="${r.index}"><strong>#${index+1} · ${duelSeconds(best)}</strong>
              <img alt="" src="${view.portraitOf('boss',r)}"><span>${crown?'♛ ':''}${r.name}</span>
              <small>${tr('Карта','Map')} ${r.map} · ×${wins}</small></button>`).join('')}</div>` : '') +
          trophies.slice(page+podium,page+pageSize).map(({rival:r,wins,best,crown},i)=>
            `<button class="lordRow" data-ranked="${r.index}" data-won="true">
              <b>${page+podium+i+1}</b>${sigil(r,wins)}
              <span>${crown?'♛ ':''}${r.name}<small>${tr('Карта','Map')} ${r.map} · ${seriesName(r.tier)}</small></span>
              <b>×${wins}</b><span>${duelSeconds(best)}</span>
            </button>`).join('')
        return
      }
      if (rankingMode==='rankSeries') {
        paginate(page,series.length)
        rows.innerHTML = `<div class="lordRow mapRow rankHeader"><span>#</span><span>${tr('Серия · рекорд','Series · best')}</span><span>${tr('Печати','Seals')}</span><span>♛</span></div>` +
          series.slice(page,page+pageSize).map(({tier,won,total,crowns,wins,best},i)=>
            `<button class="lordRow mapRow" data-series="${tier}" data-won="${!!won}">
              <b>${won?page+i+1:'–'}</b><span>${seriesName(tier)}
                <small>${tr('Побед','Wins')} · ${wins}　${duelSeconds(best)}</small>
                <i class="mapBar" style="--pct:${100*won/total}%"></i></span>
              <b>${won}/${total}</b><span>${tier ? crowns+'/'+total : '—'}</span>
            </button>`).join('')
        return
      }
      if (rankingMode==='rankMaps') {
        paginate(page,maps.length)
        rows.innerHTML = `<div class="lordRow mapRow rankHeader"><span>#</span><span>${tr('Карта · следующая цель','Map · next rival')}</span><span>${tr('Печати','Seals')}</span><span>♛</span></div>` +
          maps.slice(page,page+pageSize).map(({map,won,total,crowns,next,last},i) =>
            `<button class="lordRow mapRow" data-ranked="${(next ?? last).index}" data-map="${map}" data-won="${!!won}">
              <b>${won ? page+i+1 : '–'}</b><span>${tr('Карта','Map')} ${map}
                <small>${next ? next.name : tr('Все побеждены','All defeated')}</small>
                <i class="mapBar" style="--pct:${100*won/total}%"></i></span>
              <b>${won}/${total}</b><span>${crowns}/${total-1}</span>
            </button>`).join('')
        return
      }
      const term = searchTerm(searchBox.value)
      const matches = ranked.filter(({rival:r}) =>
        (!group.value || r.tier === Number(group.value)) &&
        (!term || r.map === Number(term) || rivalNames[r.index].includes(term)))
      const totals = {all:matches.length,won:0,pending:0,uncrowned:0,ready:0}
      let challenges = 0, crowns = 0
      const result = []
      for (const row of matches) {
        const {rival:r,wins,crown} = row
        const status = wins ? 'won' : 'pending'
        const available = ready.has(r.index)
        totals[status]++
        if (available) totals.ready++
        if (uncrowned(row)) totals.uncrowned++
        if (r.tier) challenges++
        if (crown) crowns++
        if (filter==='all' || filter===status || (filter==='ready' && available) ||
          (filter==='uncrowned' && uncrowned(row))) result.push(row)
      }
      $('#rankCrowns').textContent = challenges
        ? '♛ ' + tr('Короны','Crowns') + ' · ' + crowns + '/' + challenges
        : tr('Печати','Seals') + ' · ' + totals.won + '/' + matches.length
      for (const option of controls) {
        const key = option.dataset.filter
        option.setAttribute('aria-pressed',String(key === filter))
        option.querySelector('b').textContent = totals[key]
      }
      if (order.value === 'map') result.sort((a,b)=>a.rival.map-b.rival.map || a.rival.tier-b.rival.tier)
      if (order.value === 'time') result.sort((a,b)=>(a.best ?? Infinity)-(b.best ?? Infinity))
      paginate(page,result.length)
      if (!result.length) {
        rows.innerHTML = '<p>' + (!matches.length ? tr('Проверьте имя или номер карты.','Check the name or map number.') :
          filter === 'uncrowned' ? tr('Здесь будут победы в испытаниях без короны.','Challenge victories without a crown will appear here.') :
          filter === 'ready' ? tr('Здесь появятся ещё не побеждённые боссы на открытых картах.','Unbeaten bosses on unlocked maps appear here.') :
          filter === 'pending' ? tr('Все соперники побеждены!','Every rival defeated!') :
          tr('Победите босса и защитите замок до конца волны.','Defeat the boss and hold the castle to the end of the wave.')) + '</p>'
        return
      }
      rows.innerHTML = `<div class="lordRow rankHeader"><span>#</span><span></span><span>${tr('Соперник', 'Rival')}</span><span>${tr('Побед', 'Wins')}</span><span>${tr('Рекорд', 'Best')}</span></div>` +
        result.slice(offset,offset+pageSize).map(({rival:r,wins,best,crown},index) =>
          `<button class="lordRow" data-ranked="${r.index}" data-won="${!!wins}">
            <b>${order.value === 'map' || (order.value === 'time' ? best : wins) ? offset + index + 1 : '–'}</b>${sigil(r,wins)}
            <span>${crown ? '♛ ' : ''}${r.name}<small>${!wins && ready.has(r.index) ? '<em>'+tr('Доступен','Ready')+'</em> ' : ''}${family[r.tier]} ${r.map} · ${r.skill}</small></span>
            <b>${wins}</b><span>${duelSeconds(best)}</span>
          </button>`).join('')
    }
    for (const option of controls) option.onclick = () => {
      filter = option.dataset.filter
      update()
    }
    for (const id of ['rankLords','rankHall','rankMaps','rankSeries'])
      $('#'+id).onclick = () => { rankingMode = id; update() }
    rows.onclick = e => {
      const seriesRow = e.target.closest('[data-series]')
      if (seriesRow) {
        group.value = seriesRow.dataset.series
        searchBox.value = ''
        filter = counts[group.value] ? 'won' : 'pending'
        rankingMode = 'rankLords'
        update()
        dialog.querySelector('.sheet').scrollTop = 0
        return
      }
      const row = e.target.closest('[data-ranked]')
      if (row) gallery(allRivals[row.dataset.ranked],back,false,
        { rankingMode, group:group.value, term:searchBox.value, filter, offset, sort:order.value })
    }
    prev.onclick = () => update(offset-pageSize)
    next.onclick = () => update(offset+pageSize)
    searchBox.oninput = group.onchange = order.onchange = () => update()
    update(rankState?.offset)
  } else {
    const region = Math.floor((selected.map - 1) / 20)
    const chapters = Array.from({ length: 5 }, (_, i) =>
      `<button data-region="${i}" aria-pressed="${region === i}">${i * 20 + 1}–${i * 20 + 20}</button>`).join('')
    const grid = [...list].filter(r => Math.floor((r.map - 1) / 20) === region).sort((a, b) => a.map - b.map).map(r => {
      const { wins: earned, crown } = lordRecord(records, r)
      const label = r.map + ' · ' + r.name + (earned ? tr(' · Печать получена', ' · Seal earned') : '')
      return `<button data-lord="${r.index}" data-crown="${!!crown}"
        aria-label="${label}" title="${label}" aria-pressed="${selected === r}">
        ${sigil(r, earned)}<small>${r.map}</small></button>`
    }).join('')
    const challenge = r => {
      if (!r.tier) return rankState && unlocked(r.map-1) && !practice
        ? `<button id="challenge">${tr('Перейти на карту','Play map')} ${r.map}</button>` : ''
      const i = r.map - 1
      const locked = !tierUnlocked(records[i],r.tier) || !unlocked(i)
      const message = locked
        ? tr('Сначала победите', 'Defeat first') + ' · ' + rivalAt(i,r.tier===64?0:r.tier-1).name
        : practice ? tr('Для вызова выйдите из обучения.', 'Leave training to start the challenge.')
          : tr('Вызвать на бой', 'Challenge') + ' · ' + tr('Карта ', 'Map ') + r.map
      return `<button id="challenge" ${locked || practice ? 'disabled' : ''}>${message}</button>`
    }
    const detail = r => challenge(r) + lordInfo(r) +
      (r.astral ? '<button id="stasisLesson">'+tr('Урок · Стазис','Lesson · Stasis')+'</button>' : '') + (r.power?.breakable
      ? '<button id="sealLesson">'+tr('Урок · Разбить печать','Lesson · Break the seal')+'</button>' : '') + `<div class="lordFacts"><b>${lordStats(r)}</b>
      <span>${tr('Ярость', 'Fury')} · +${furyPercent(r.map - 1)}%</span></div>` +
      (r.tier ? `<div class="laurel">♛ ${tr('Корона за 20 жизней и срыв всех атак', 'Crown for 20 lives and no missed blocks')} · ${tr('Здоровье босса', 'Boss health')} +${+((legendBonus(r.map,r.tier) - 1) * 100).toFixed(1)}%</div>` : '')
    show('lords', title, tr('Коллекция и обучение', 'Collection and training'), tabs +
      `<div class="lordFilter regions" aria-label="${tr('Карты', 'Maps')}">${chapters}</div>
       <div class="lordGrid">${grid}</div><div id="lordDetail">${detail(selected)}</div>
       <details class="lordRules"><summary>${tr('Ярость, оберег и награды', 'Fury, ward and rewards')}</summary>
       <p>${tr('Чем дальше в кампании, тем раньше вожак ускоряется. Замедление гасит ярость. Во время отсчёта нажмите «Оберег» или E. За отражение удара вы получите 25 монет, за гибель владыки ещё ', 'In later battles the leader enrages earlier. Slows suppress fury. Tap Ward or E during the countdown. A block earns 25 gold, defeating the lord adds ')}${bounty}${tr(' к награде. Победите его и выиграйте карту, чтобы получить печать.', ' to the bounty. Defeat the lord and win the map for its seal.')}</p></details>`,
      [[tr('Тренироваться', 'Practise'), 'training', () => startPractice(false, selected), true], goBack])
    $('#lordDetail').onclick = event => {
      if (event.target.id === 'stasisLesson') return startPractice(false,selected,false,true)
      if (event.target.id === 'sealLesson') return startPractice(false,selected,true)
      if (event.target.id !== 'challenge' || event.target.disabled) return
      const i = selected.map - 1
      if (game.rival === selected && !['won','lost'].includes(game.phase)) return dismiss()
      loadLevel(i, false, selected.tier, () => gallery(selected, back,false,rankState))
    }
    for (const tab of dialog.querySelectorAll('[data-region]')) tab.onclick = () => {
      const first = Number(tab.dataset.region) * 20
      const next = list.filter(r => r.map > first && r.map <= first + 20).sort((a,b) => a.map - b.map)
      gallery(next.find(r => !lordRecord(records,r).wins) ?? next[0], back,false,rankState)
    }
    for (const button of dialog.querySelectorAll('[data-lord]')) button.onclick = () => {
      selected = allRivals[button.dataset.lord]
      dialog.querySelector('.lordGrid [aria-pressed="true"]').setAttribute('aria-pressed', 'false')
      button.setAttribute('aria-pressed', 'true')
      $('#lordDetail').innerHTML = detail(selected)
      sound('click')
    }
  }
  const openBook = tier => gallery(rivalAt(selected.map-1,tier),back,false,rankState)
  if (!ranking) for (const [tier,id] of bookTabs.entries()) {
    const button = $('#'+id)
    if (button) button.onclick = () => openBook(tier)
  }
  $('#realmBook').onclick = () => openBook(selected.astral ? 0 : selected.tier)
  $('#astralBook').onclick = () => openBook(selected.astral ? selected.tier : 64)
  for (const [i,[key]] of books.entries()) if ($('#'+key))
    $('#'+key).onclick = () => openBook(book===i ? selected.tier : i*8)
  $('#rankTab').onclick = () => gallery(selected, back, true,rankState)
}
