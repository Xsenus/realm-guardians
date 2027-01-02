import { tr, language } from './locale.js'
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
  if (a.demo) return tr('Пробная игра без сохранения', 'Practice · not saved')
  if (a.retryDebit) return tr('Проверка перевода', 'Checking transfer')
  if (a.conflict) return short ? tr('Конфликт', 'Conflict') : tr('Есть более новая сессия. Обновите страницу для сверки прогресса.', 'A newer session exists. Reload to check your progress.')
  const clock = (time) => new Date(time).toLocaleTimeString(language)
  if (a.player && !a.syncError) {
    if (!a.syncedAt) return tr('Синхронизация…', 'Syncing…')
    if (a.saving || a.queued) return short ? tr('Сохранение…', 'Saving…') : tr('Последняя синхронизация в ', 'Last sync at ') + clock(a.syncedAt) + tr('. Сохраняем изменения…', '. Saving changes…')
    return short ? tr('В облаке', 'In cloud') : tr('Облако · последнее сохранение в ', 'Cloud · last saved at ') + clock(a.syncedAt) +
      (a.localError ? tr(' · локальная копия недоступна', ' · local copy unavailable') : tr(' · есть копия в браузере', ' · also saved in this browser'))
  }
  if (a.localError || !a.localAt) return tr('Не сохранено', 'Not saved')
  if (import.meta.env.MODE === 'android') {
    return short ? 'Сохранено' : 'Сохранено на устройстве · ' + clock(a.localAt) +
      '\nУдаление приложения или очистка его данных удалит сохранение.'
  }
  return short ? tr('В браузере', 'In browser') : (a.syncError || a.key ? tr('Облако недоступно. ', 'Cloud unavailable. ') : '') +
    tr('Сохранено в браузере · ', 'Saved in this browser · ') + clock(a.localAt) + tr('\nОчистка данных сайта удалит эту копию.', '\nClearing site data will erase this copy.')
}

export function badge(a) {
  const name = a.nickname || (a.player ? tr('Страж', 'Warden') : tr('Гость', 'Guest'))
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
  const tiers = [tr('Новобранец', 'Recruit'), tr('Дозорный', 'Scout'), tr('Рыцарь', 'Knight'), tr('Капитан', 'Captain'), tr('Маршал', 'Marshal'), tr('Легенда', 'Legend')]
  const thresholds = [0, 500, 3000, 9000, 18000, 30000]
  const tier = thresholds.findLastIndex(t => rating >= t)
  const provider = a.player ? a.web ? tr('Облачный профиль', 'Cloud profile') : a.network || tr('Яндекс Игры', 'Yandex Games') : tr('Гость', 'Guest')
  const testing = a.sandbox || (a.checkout && !a.live)
  const cloudControls = a.web && a.secure ? a.key
    ? a.key === 'session' ? `<button id="signOut" class="button">${tr('Выйти в гостевой профиль', 'Switch to a guest profile')}</button>`
      : `<p>${tr('Для входа с другого устройства сохраните личный код. Любой, у кого есть код, получит доступ к профилю, привязкам и покупкам. Никому его не отправляйте.', 'Save your personal code to sign in on another device. Anyone with it can access your profile, linked accounts and purchases. Keep it private.')}</p>` +
      `<button id="copyKey" class="button">${tr('Скопировать код входа', 'Copy sign-in code')}</button><button id="signOut" class="button">${tr('Выйти в гостевой профиль', 'Switch to a guest profile')}</button>`
    : (a.providers?.length ? `<p>${tr('Также можно сохранить игру без соцсетей и входить по личному коду.', 'You can also save without social networks and sign in with a personal code.')}</p>` :
      `<p>${tr('Облачное сохранение даёт код для игры на другом устройстве.', 'Cloud saves give you a code to play on another device.')}</p>`) +
      `<button id="enableCloud" class="button primary">${tr('Создать облачный профиль', 'Create cloud profile')}</button>` +
      `<details><summary>${tr('У меня уже есть код входа', 'I have a sign-in code')}</summary><p>${tr('Откроется другой профиль. Гостевой прогресс останется в браузере.', 'Another profile will open. Your guest progress stays in this browser.')}</p>` +
      `<form id="restoreCode" autocomplete="off"><input id="loginCode" type="password" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="${tr('32 символа', '32 characters')}" aria-label="${tr('Личный код', 'Personal code')}">` +
      `<button id="login" class="button" type="submit">${tr('Войти по коду', 'Sign in with code')}</button><div id="codeNotice" role="status"></div></form></details>` : ''
  show('cabinet', tr('Профиль игрока', 'Player profile'), provider + ' · ID ' + a.label,
    '<div class="profileSummary"><div class="identity">' + shield + '<div><strong>' + tiers[tier] + '</strong>' +
    `<form id="rename"><input id="nick" maxlength="18" autocomplete="off" aria-label="${tr('Игровой псевдоним', 'Nickname')}" placeholder="${tr('Псевдоним', 'Nickname')}">` +
    `<button type="submit" aria-label="${tr('Сохранить имя', 'Save name')}">${tr('Сохранить', 'Save')}</button></form></div></div>` +
    '<div class="medals"><div><b>' + rating + `</b>${tr('Рейтинг', 'Rating')}</div><div><b>` + info.total +
    ` / 300</b>${tr('Звёзды', 'Stars')}</div><div><b>` + info.completed + ` / 100</b>${tr('Карты', 'Maps')}</div></div>` +
    `<p>${tr('Звезда даёт 100 очков.', 'Each star is worth 100 points.')}` +
    (tier < 5 ? tr(
      ' До звания «' + tiers[tier + 1] + '» осталось ' + (thresholds[tier + 1] - rating) + ' очков.',
      ' Earn ' + (thresholds[tier + 1] - rating) + ' more points to reach ' + tiers[tier + 1] + '.',
    ) : '') + '</p>' +
    '<div id="place"></div></div><div class="profileAccount"><div class="save-box"><div id="saveState"></div><div id="feedback" role="status"></div></div>' +
    (a.owned.has('tower_pass') ? (testing ? `<p>${tr('Тестовый доступ ко всем башням и улучшениям', 'Test access to all towers and upgrades')}</p>` : `<p>${tr('Все башни и улучшения открыты', 'All towers and upgrades unlocked')}</p>`) : '') +
    (a.owned.has('campaign_pass') ? (testing ? `<p>${tr('Тестовый доступ ко всем главам', 'Test access to all chapters')}</p>` : `<p>${tr('Все главы открыты навсегда', 'All chapters permanently unlocked')}</p>`) : '') +
    (hasShop ? '<button id="profileShop" class="button">' + icon('bag') + tr('Магазин', 'Shop') + (a.web && !a.reserve ? '' : tr(' · резерв ', ' · reserve ') + a.reserve) + '</button>' : '') +
    (a.openPrivacy ? '<button id="vkData" class="button">Мои данные</button>' : '') +
    (a.web ? '<div id="connections"></div>' : '') + cloudControls + (import.meta.env.MODE === 'vk' &&
      (!import.meta.env.RG_CHANNEL || import.meta.env.RG_CHANNEL === 'web') && a.web && location.hostname === 'strazhi-rubezha.ru' && !a.key
      ? `<a class="recover" href="https://strazhi-rubezha.online/recover" target="_blank" rel="noopener noreferrer">${tr('Открыть старый профиль с .online', 'Open your old .online profile')}</a>` : '') + '</div>', [[tr('Мои результаты', 'My results'), 'chart', stats]])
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
  if (a.openPrivacy) $('#vkData').onclick = () => a.openPrivacy(profile)
  $('#rename').onsubmit = (event) => {
    event.preventDefault()
    const nickname = name.value.trim()
    if (!allowed.test(nickname)) {
      notify(tr('Введите имя из букв, цифр, пробела или дефиса.', 'Use letters, digits, spaces, underscores or hyphens.'))
      return
    }
    a.nickname = nickname
    if (!a.demo && a.active) try { localStorage.setItem(nickKey(a), JSON.stringify(nickname)) } catch {}
    save(true)
    badge(a)
    notify(tr('Имя изменено', 'Name updated'))
  }
  if (!a.web || !a.secure) return
  a.loginControls?.($('#connections'), a, save, profile, feedback)
  if (a.player) {
    const place = $('#place')
    place.textContent = tr('Проверяем место в рейтинге…', 'Checking rank…')
    a.sequence.then(() => a.rank()).then(rank => {
      place.textContent = rank.place ? tr('Ваше место среди облачных профилей · ', 'Your cloud rank · ') + rank.place + tr(' из ', ' of ') + rank.total :
        tr('Первая звезда откроет место в общем рейтинге', 'Earn your first star to join the rankings')
    }).catch(() => { place.textContent = tr('Общий рейтинг пока недоступен', 'Rankings are temporarily unavailable') })
  }
  if (a.key) {
    if (a.key !== 'session') $('#copyKey').onclick = async () => {
      try {
        await navigator.clipboard.writeText(a.key)
        notify(tr('Личный код скопирован. Сохраните его в надёжном месте.', 'Sign-in code copied. Keep it somewhere safe.'))
      } catch {
        const input = document.createElement('input')
        input.readOnly = true
        input.value = a.key
        input.setAttribute('aria-label', tr('Код для самостоятельного копирования', 'Sign-in code for manual copying'))
        feedback.replaceChildren(input)
        input.select()
      }
    }
    $('#signOut').onclick = async () => {
      if ($('#signOut').dataset.ready !== 'yes') {
        $('#signOut').dataset.ready = 'yes'
        $('#signOut').textContent = a.key === 'session' ? tr('Подтвердить выход', 'Confirm sign-out') : tr('Код сохранён, выйти', 'Code saved, sign out')
        return
      }
      save(true)
      await a.sequence
      if (a.syncError || !a.player) feedback.textContent = tr('Дождитесь синхронизации перед выходом.', 'Wait for sync to finish before signing out.')
      else await a.signOut().catch(() => { feedback.textContent = tr('Не удалось завершить сессию. Повторите выход.', 'Could not end this session. Try signing out again.') })
    }
  } else {
    const connect = async (code) => {
      if ($('#login').disabled) return
      const notice = code === null ? feedback : $('#codeNotice')
      if (code !== null && !/^[a-zA-Z0-9_-]{32}$/.test(code)) {
        notice.textContent = tr('Нужен личный код из 32 символов. ID игрока для входа не подходит.', 'Enter your 32-character sign-in code. Your player ID cannot be used here.')
        $('#loginCode').focus()
        return
      }
      $('#enableCloud').disabled = $('#login').disabled = true
      notice.textContent = tr('Соединение с облаком…', 'Connecting to the cloud…')
      try {
        await a.connect(profile(), code)
      } catch (error) {
        notice.textContent = error.status === 401 ? tr('Код не найден. Скопируйте его в исходном профиле.', 'Code not found. Copy it from the original profile.') :
          tr('Подключение не удалось. Проверьте связь и разрешение сохранять данные сайта.', 'Connection failed. Check your connection and site storage permissions.')
        if (feedback.isConnected) $('#enableCloud').disabled = $('#login').disabled = false
      }
    }
    $('#enableCloud').onclick = () => connect(null)
    $('#restoreCode').onsubmit = e => {
      e.preventDefault()
      connect($('#loginCode').value.trim())
    }
  }
}
