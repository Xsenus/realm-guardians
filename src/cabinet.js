import { summary } from './progress.js'
import { icon, shield } from './icons'

const $ = (s) => document.querySelector(s)
const allowed = /^[\p{L}0-9 _-]{1,18}$/u
const nickKey = (a) => 'realm-nick-' + (a.storageKey || 'local')
export function identity(account, read, remote) {
  const name = (account.web && account.player && account.nickname) || read(nickKey(account)) || account.nickname
  account.nickname = typeof name === 'string' && allowed.test(name) ? name : ''
  let id = account.id || (account.player && account.storageKey?.slice(-8))
  if (!id) {
    id = read('realm-guest-id')
    if (typeof id !== 'string' || !/^[0-9a-f]{8}$/.test(id)) {
      id = [...crypto.getRandomValues(new Uint8Array(4))].map(n => n.toString(16).padStart(2, '0')).join('')
      try { localStorage.setItem('realm-guest-id', JSON.stringify(id)) } catch {}
    }
  }
  account.label = id.toUpperCase()
  if (Number.isSafeInteger(remote?.time) && account.player) account.syncedAt = remote.time
}

function saveLabel(a, short) {
  if (a.retryDebit) return 'Проверка перевода'
  if (a.conflict) return short ? 'Конфликт' : 'Есть более новая сессия. Обновите страницу для сверки прогресса.'
  const clock = (time) => new Date(time).toLocaleTimeString('ru-RU')
  if (a.player && !a.syncError) {
    if (!a.syncedAt) return 'Синхронизация…'
    if (a.saving || a.queued) return short ? 'Сохранение…' : 'Последняя синхронизация в ' + clock(a.syncedAt) + '. Сохраняем изменения…'
    return short ? 'В облаке' : 'Облако · последнее сохранение в ' + clock(a.syncedAt) +
      (a.localError ? ' · локальная копия недоступна' : ' · есть копия в браузере')
  }
  if (a.localError || !a.localAt) return 'Не сохранено'
  if (import.meta.env.MODE === 'android') {
    return short ? 'На устройстве' : 'Сохранено на устройстве · ' + clock(a.localAt) +
      '\nУдаление приложения или очистка его данных удалит сохранение.'
  }
  return short ? 'В браузере' : (a.syncError || a.key ? 'Облако недоступно. ' : '') +
    'Сохранено в браузере · ' + clock(a.localAt) + '\nОчистка данных сайта удалит эту копию.'
}

export function badge(a) {
  const name = a.nickname || (a.player ? 'Страж' : 'Гость')
  const label = name + ' · ' + saveLabel(a, true)
  if ($('#profileName').textContent !== label) $('#profileName').textContent = label
  const home = $('#homeSave')
  if (home && home.textContent !== label) home.textContent = label
  const state = $('#saveState')
  if (state) state.classList.toggle('caution',!!(a.retryDebit || a.conflict || a.syncError || a.localError || (!a.player && (a.key || !a.localAt))))
  if (state && state.textContent !== saveLabel(a, false)) state.textContent = saveLabel(a, false)
}

export function cabinet({ a, stars, records, show, save, profile, stats, shop, hasShop }) {
  const info = summary(records, stars)
  const rating = info.total * 100
  const tiers = ['Новобранец', 'Дозорный', 'Рыцарь', 'Капитан', 'Маршал', 'Легенда']
  const thresholds = [0, 500, 3000, 9000, 18000, 30000]
  const tier = thresholds.findLastIndex(t => rating >= t)
  const provider = a.player ? a.web ? 'Облачный профиль' : a.network || 'Яндекс Игры' : 'Гость'
  const testing = a.sandbox || (a.checkout && !a.live)
  const cloudControls = a.web && a.secure ? a.key
    ? a.key === 'session' ? '<button id="signOut" class="button">Выйти в гостевой профиль</button>'
      : '<p>Для входа с другого устройства сохраните личный код. Любой, у кого есть код, получит доступ к профилю, привязкам и покупкам. Никому его не отправляйте.</p>' +
      '<button id="copyKey" class="button">Скопировать код входа</button><button id="signOut" class="button">Выйти в гостевой профиль</button>'
    : (a.providers?.length ? '<p>Также можно сохранить игру без соцсетей и входить по личному коду.</p>' :
      '<p>Облачное сохранение даёт код для игры на другом устройстве.</p>') +
      '<button id="enableCloud" class="button primary">Сохранить в облаке</button>' +
      '<details><summary>У меня уже есть код входа</summary><p>Откроется другой профиль. Гостевой прогресс останется в браузере.</p>' +
      '<input id="loginCode" type="password" autocomplete="off" placeholder="Личный код" maxlength="32" aria-label="Личный код">' +
      '<button id="login" class="button">Войти по коду</button></details>' : ''
  show('cabinet', 'Профиль игрока', provider + ' · ID ' + a.label,
    '<div class="profileSummary"><div class="identity">' + shield + '<div><strong>' + tiers[tier] + '</strong>' +
    '<form id="rename"><input id="nick" maxlength="18" autocomplete="off" aria-label="Имя игрока" placeholder="Ваше имя">' +
    '<button type="submit" aria-label="Сохранить имя">Сохранить</button></form></div></div>' +
    '<div class="medals"><div><b>' + rating + '</b>Рейтинг</div><div><b>' + info.total +
    ' / 300</b>Звёзды</div><div><b>' + info.completed + ' / 100</b>Карты</div></div>' +
    '<p>Звезда даёт 100 очков.' +
    (tier < 5 ? ' До звания «' + tiers[tier + 1] + '» осталось ' + (thresholds[tier + 1] - rating) + ' очков.' : '') + '</p>' +
    '<div id="place"></div></div><div class="profileAccount"><div class="save-box"><div id="saveState"></div><div id="feedback" role="status"></div></div>' +
    (a.owned.has('tower_pass') ? (testing ? '<p>Тестовый доступ ко всем башням и улучшениям</p>' : '<p>Все башни и улучшения открыты</p>') : '') +
    (a.owned.has('campaign_pass') ? (testing ? '<p>Тестовый доступ ко всем главам</p>' : '<p>Все главы открыты навсегда</p>') : '') +
    (hasShop ? '<button id="profileShop" class="button">' + icon('bag') + 'Магазин' + (a.web && !a.reserve ? '' : ' · резерв ' + a.reserve) + '</button>' : '') +
    (a.web ? '<div id="connections"></div>' : '') + cloudControls + (import.meta.env.MODE === 'vk' && a.web && location.hostname === 'strazhi-rubezha.ru' && !a.key
      ? '<a class="recover" href="https://strazhi-rubezha.online/recover" target="_blank" rel="noopener noreferrer">Открыть старый профиль с .online</a>' : '') + '</div>', [['Мои результаты', 'chart', stats]])
  badge(a)
  const feedback = $('#feedback')
  let noticeTimer
  const notify = (text) => {
    clearTimeout(noticeTimer)
    feedback.textContent = text
    noticeTimer = setTimeout(() => {
      if (feedback.textContent === text) feedback.textContent = ''
    }, 3200)
  }
  const name = $('#nick')
  name.value = a.nickname
  if (hasShop) $('#profileShop').onclick = shop
  $('#rename').onsubmit = (event) => {
    event.preventDefault()
    const nickname = name.value.trim()
    if (!allowed.test(nickname)) {
      notify('Введите имя из букв, цифр, пробела или дефиса.')
      return
    }
    a.nickname = nickname
    try { localStorage.setItem(nickKey(a), JSON.stringify(nickname)) } catch {}
    save(true)
    badge(a)
    notify('Имя изменено')
  }
  if (!a.web || !a.secure) return
  a.loginControls?.($('#connections'), a, save, profile, feedback)
  if (a.player) {
    const place = $('#place')
    place.textContent = 'Проверяем место в рейтинге…'
    a.sequence.then(() => a.rank()).then(rank => {
      place.textContent = rank.place ? 'Ваше место среди облачных профилей · ' + rank.place + ' из ' + rank.total :
        'Первая звезда откроет место в общем рейтинге'
    }).catch(() => { place.textContent = 'Общий рейтинг пока недоступен' })
  }
  if (a.key) {
    if (a.key !== 'session') $('#copyKey').onclick = async () => {
      try {
        await navigator.clipboard.writeText(a.key)
        notify('Личный код скопирован. Сохраните его в надёжном месте.')
      } catch {
        const input = document.createElement('input')
        input.readOnly = true
        input.value = a.key
        input.setAttribute('aria-label', 'Код для самостоятельного копирования')
        feedback.replaceChildren(input)
        input.select()
      }
    }
    $('#signOut').onclick = async () => {
      if ($('#signOut').dataset.ready !== 'yes') {
        $('#signOut').dataset.ready = 'yes'
        $('#signOut').textContent = a.key === 'session' ? 'Подтвердить выход' : 'Код сохранён, выйти'
        return
      }
      save(true)
      await a.sequence
      if (a.syncError || !a.player) feedback.textContent = 'Дождитесь синхронизации перед выходом.'
      else await a.signOut().catch(() => { feedback.textContent = 'Не удалось завершить сессию. Повторите выход.' })
    }
  } else {
    const connect = async (code) => {
      if (code !== null && !/^[a-zA-Z0-9_-]{32}$/.test(code)) {
        feedback.textContent = 'Проверьте код из 32 символов.'
        return
      }
      $('#enableCloud').disabled = $('#login').disabled = true
      feedback.textContent = 'Соединение с облаком…'
      try {
        await a.connect(profile(), code)
      } catch {
        feedback.textContent = 'Подключение не удалось. Проверьте связь, код и разрешение сохранять данные сайта.'
        if (feedback.isConnected) $('#enableCloud').disabled = $('#login').disabled = false
      }
    }
    $('#enableCloud').onclick = () => connect(null)
    $('#login').onclick = () => connect($('#loginCode').value.trim())
  }
}
