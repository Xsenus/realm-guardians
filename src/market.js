import { seasonalProduct, seasonalCatalog } from './holiday.js'
import { quantity } from './products.js'
import { coin, icon } from './icons'

const details = {
  campaign_pass: ['Все главы навсегда', 'Доступ ко всем 100 картам в любом порядке. Звёзды и рейтинг даются за победы.'],
  tower_pass: ['Все башни навсегда', '20 башен, все уровни и 40 специализаций. Строительство и улучшения в бою стоят монет. Главы открываются отдельно.'],
  no_ads: [
    'Без рекламы в игре',
    'Навсегда убирает рекламу внутри игры. Бонус можно брать без ролика. Рекламой до запуска управляет площадка.',
  ],
  royal_treasury: [
    'Королевская казна',
    '+100 монет сейчас и при каждом старте уровня, в том числе при повторе. Действует всегда.',
  ],
  reserve_100: ['Горсть монет', '+100 монет в резерв. Хватит на один перевод в бой. Можно купить ещё.'],
  reserve_1500: [
    'Сундук гильдии',
    '+1 500 монет в резерв. 15 переводов по 100 монет в любой бой. Можно купить ещё.',
  ],
  reserve_4000: [
    'Золотой караван',
    '+4 000 монет в резерв. 40 переводов по 100 монет в любой бой. Можно купить ещё.',
  ],
  reserve_500: [
    'Мешок золота',
    '+500 монет в резерв. Переносите в любой бой по 100 монет за раз. Можно купить ещё.',
  ],
}

export function canWatch(account) {
  return (
    account.owned.has('no_ads') ||
    (account.adSafe && typeof account.sdk?.adv?.showRewardedVideo === 'function')
  )
}

export function hasMarket(account) {
  return (
    account.web || canWatch(account) ||
    account.reserve > 0 ||
    account.catalog.length > 0 ||
    (account.commerce && account.sdk && (!account.available || account.pending))
  )
}

export function marketTitle(account) {
  return account.web || account.catalog.length || account.reserve || account.pending ? 'Магазин' : 'Бонусы'
}

export function drawMarket(element, account, game, message, action) {
  if (account.retryDebit) {
    element.innerHTML = `<p>Сервер не подтвердил перевод. Сохранение временно приостановлено. Повторите тот же перевод или перезагрузите игру для проверки баланса.</p>
      <div class="market-actions"><button id="withdraw" class="button primary">Повторить перевод</button>
      <button id="resync" class="button">Перезагрузить игру</button></div>`
    element.querySelector('#withdraw').onclick = () => action('withdraw')
    element.querySelector('#resync').onclick = () => action('resync')
    return
  }
  const free = account.owned.has('no_ads')
  const available = game.phase === 'ready' && game.bonusWave !== game.wave
  const rewardLabel = available
    ? free
      ? 'Забрать 60 монет'
      : 'Смотреть рекламу · +60 монет'
    : game.phase === 'wave'
      ? 'Бонус доступен перед волной'
      : 'Бонус этой волны получен'
  const reserve = account.catalog.some((p) => quantity(p.id)) || account.reserve > 0
  const discount = game.sale && seasonalCatalog(account.catalog)
  const products = account.catalog
    .map((product) => {
      const { id } = product
      const [name, description] = details[id]
      const owned = account.owned.has(id)
      const pending = (import.meta.env.MODE === 'vk' || quantity(id)) && account.pending
      return `<article class="product ${owned ? 'purchased' : ''}">
      ${id === 'campaign_pass' || id === 'tower_pass'
        ? '<div class="passArt">' + icon(id === 'tower_pass' ? 'tower' : 'map') + '</div>'
        : '<img src="./products/' + id + '.png" alt="">'}
      <div><h3>${name}${game.sale && !owned && seasonalProduct(product) ? ' <span class="discounted">−20%</span>' : ''}</h3><small>${description}</small></div>
      ${
        owned
          ? '<span class="owned">✓ Куплено</span>'
          : pending
            ? '<span class="owned">Проверка</span>'
            : `<button class="button price" data-buy="${id}"><span></span><img alt=""></button>`
      }
    </article>`
    })
    .join('')
  const retry = account.commerce && (products || !account.available || account.pending || account.reserve)
  const notice =
    message ||
    (account.commerce && !account.player
      ? 'Облако недоступно. Для проверки покупок перезагрузите игру.'
      : account.pending
        ? 'Завершите выдачу кнопкой «Восстановить покупки».'
        : account.commerce && !account.available
          ? 'Магазин временно недоступен. Можно продолжать игру.'
          : '')
  element.innerHTML = `
    ${account.web ? account.webOffers(account) : ''}
    ${discount ? '<div class="holidayShop">' + icon('winter') + ' Новогодний дозор · −20% на весь магазин до 31 декабря включительно (МСК)</div>' : ''}
    <div class="balances">
      <span>В бою ${coin}<b>${game.gold}</b></span>
      ${reserve ? `<span>Резерв ${coin}<b id="reserve">${account.reserve}</b></span>` : ''}
    </div>
    <div class="market-actions">${
      canWatch(account)
        ? `<button class="button primary" id="reward" ${available ? '' : 'disabled'}>
      ${available && !free ? icon('play') : coin}${rewardLabel}</button>`
        : ''
    }${reserve && account.reserve >= 100 ? '<button id="withdraw" class="button">Взять 100 из резерва</button>' : ''}</div>
    ${account.reserve ? '<small class="reserve-note">Переведённые монеты действуют до конца боя. Остаток резерва сохраняется.</small>' : ''}
    <div class="notice" role="status"></div>
    ${products ? '<div class="offers-list">' + products + '</div>' : ''}
    ${retry ? `<button id="restore">${account.player ? 'Восстановить покупки' : 'Перезагрузить игру'}</button>` : ''}
  `
  element.querySelector('.notice').textContent = notice
  if (import.meta.env.MODE === 'vk' && account.sandbox)
    element.insertAdjacentHTML('afterbegin', '<p class="sandbox">Тестовый магазин · прогресс хранится отдельно</p>')
  if (import.meta.env.MODE === 'vk' && account.refundReview)
    element.insertAdjacentHTML('afterbegin', '<p class="sandbox">После возврата часть монет уже потрачена. Покупка монет приостановлена до сверки с поддержкой.</p>')
  for (const product of account.catalog) {
    const button = element.querySelector('[data-buy="' + product.id + '"]')
    if (!button) continue
    try {
      const label = product.priceValue + ' ' + product.priceCurrencyCode
      if (import.meta.env.MODE === 'vk') button.querySelector('img').remove()
      else {
        const symbol = product.getPriceCurrencyImage('small')
        if (!symbol) throw new Error('Missing currency icon')
        button.querySelector('img').src = symbol
      }
      button.querySelector('span').textContent = label
      button.setAttribute('aria-label', 'Купить · ' + details[product.id][0] + ' · ' + label)
    } catch {
      button.disabled = true
      button.textContent = 'Недоступно'
    }
  }
  for (const button of element.querySelectorAll('button')) {
    button.onclick = () => {
      if (account.web && (account.live || account.robo) && ['webBuy','towerBuy'].includes(button.id))
        return account.showOrder(element,account,button.id,action,() => drawMarket(element,account,game,'',action))
      action(button.dataset.buy || button.id)
    }
  }
}
