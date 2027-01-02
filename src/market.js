import { tr } from './locale.js'
import { seasonalProduct, seasonalCatalog } from './holiday.js'
import { quantity } from './products.js'
import { coin, icon } from './icons.js'

const details = {
  campaign_pass: [tr('Все главы навсегда', 'All chapters forever'), tr('Доступ ко всем 100 картам в любом порядке. Звёзды и рейтинг даются за победы.', 'Play all 100 maps in any order. Win battles to earn stars and rating points.')],
  tower_pass: [tr('Все башни навсегда', 'All towers forever'), tr('20 башен, все уровни и 40 специализаций. Строительство и улучшения в бою стоят монет. Главы открываются отдельно.', 'Unlock 20 towers, all upgrades and 40 specializations. Building and upgrading costs battle coins. Chapters unlock separately.')],
  no_ads: [
    tr('Без рекламы в игре', 'No in-game ads'),
    tr('Навсегда убирает рекламу внутри игры. Бонус можно брать без ролика. Рекламой до запуска управляет площадка.', 'Permanently removes in-game ads. Claim bonuses without watching videos. The platform controls ads before launch.'),
  ],
  royal_treasury: [
    tr('Королевская казна', 'Royal Treasury'),
    tr('+100 монет сейчас и при каждом старте уровня, в том числе при повторе. Действует всегда.', 'Get 100 coins now and at the start of every battle, including replays. Permanent.'),
  ],
  reserve_100: [tr('Горсть монет', 'Handful of Coins'), tr('+100 монет в резерв. Хватит на один перевод в бой. Можно купить ещё.', 'Add 100 coins to your reserve. Enough for one transfer. Can be purchased again.')],
  reserve_1500: [
    tr('Сундук гильдии', 'Guild Chest'),
    tr('+1 500 монет в резерв. 15 переводов по 100 монет в любой бой. Можно купить ещё.', 'Add 1,500 coins to your reserve. Transfer 100 coins at a time, up to 15 times. Can be purchased again.'),
  ],
  reserve_4000: [
    tr('Золотой караван', 'Golden Caravan'),
    tr('+4 000 монет в резерв. 40 переводов по 100 монет в любой бой. Можно купить ещё.', 'Add 4,000 coins to your reserve. Transfer 100 coins at a time, up to 40 times. Can be purchased again.'),
  ],
  reserve_500: [
    tr('Мешок золота', 'Bag of Gold'),
    tr('+500 монет в резерв. Переносите в любой бой по 100 монет за раз. Можно купить ещё.', 'Add 500 coins to your reserve. Transfer 100 at a time to any battle. Can be purchased again.'),
  ],
}

export function canWatch(account) {
  return (
    account.owned.has('no_ads') ||
    (account.adSafe && (!account.sdk?.vkEmbedded || !!account.played) && typeof account.sdk?.adv?.showRewardedVideo === 'function')
  )
}

export function hasMarket(account) {
  return (
    account.android || account.web || canWatch(account) ||
    account.reserve > 0 || account.awaiting?.size ||
    account.catalog.length > 0 ||
    (account.commerce && account.sdk && (!account.available || account.pending))
  )
}

export function marketTitle(account) {
  return account.android || account.web || account.catalog.length || account.reserve || account.pending ? tr('Магазин', 'Shop') : tr('Бонусы', 'Bonuses')
}

export function drawMarket(element, account, game, message, action) {
  const catalogue = account.android ? { ...details, no_ads:[
    'Без рекламы в игре', 'Навсегда отключает показы. Бонус перед волной доступен без просмотра ролика.',
  ] } : details
  const androidTools = () => account.decorate(element, catalogue, action, () => drawMarket(element,account,game,'',action))
  if (account.serverProfile && account.conflict) {
    element.innerHTML = `<p role="alert">${tr(
      'Данные профиля изменились или не подтверждены. Перезагрузите игру, чтобы сверить прогресс и покупки.',
      'Profile data changed or could not be verified. Reload to check progress and purchases.',
    )}</p><button id="resync" class="button primary">${tr('Перезагрузить игру', 'Reload game')}</button>`
    element.querySelector('#resync').onclick = () => action('resync')
    return
  }
  if (account.retryDebit?.reloadOnly) {
    element.innerHTML = `<p role="alert">${tr(
      'Результат перевода неизвестен. Сохранение приостановлено. Перезагрузите игру и проверьте резерв и монеты в бою перед новым переводом.',
      'Transfer status unknown. Saving is paused. Reload and check both your reserve and battle balance before another transfer.',
    )}</p><button id="resync" class="button primary">${tr('Перезагрузить игру', 'Reload game')}</button>`
    element.querySelector('#resync').onclick = () => action('resync')
    return
  }
  if (account.retryDebit) {
    element.innerHTML = `<p>${tr('Сервер не подтвердил перевод. Сохранение временно приостановлено. Повторите тот же перевод или перезагрузите игру для проверки баланса.', 'The server has not confirmed the transfer. Saving is paused. Retry the same transfer or reload to check your balance.')}</p>
      <div class="market-actions"><button id="withdraw" class="button primary">${tr('Повторить перевод', 'Retry transfer')}</button>
      <button id="resync" class="button">${tr('Перезагрузить игру', 'Reload game')}</button></div>`
    element.querySelector('#withdraw').onclick = () => action('withdraw')
    element.querySelector('#resync').onclick = () => action('resync')
    if (account.android) {
      element.querySelector('p').textContent =
        'Проверяем перевод из резерва. Когда появится сеть, повторите перевод. Сервер спишет монеты только один раз. Можно продолжать играть.'
      const notice = document.createElement('div')
      notice.className = 'notice'
      notice.setAttribute('role','status')
      notice.textContent = message
      element.append(notice)
      androidTools()
    }
    return
  }
  const free = account.owned.has('no_ads')
  const available = game.phase === 'ready' && game.bonusWave !== game.wave
  const rewardLabel = available
    ? free
      ? tr('Забрать 60 монет', 'Claim 60 coins')
      : tr('Смотреть рекламу · +60 монет', 'Watch an ad · +60 coins')
    : game.phase === 'wave'
      ? tr('Бонус доступен перед волной', 'Claim a bonus before the wave')
      : tr('Бонус этой волны получен', 'Bonus claimed for this wave')
  const reserve = account.catalog.some((p) => quantity(p.id)) || account.reserve > 0
  const readOnly = account.player?.writable === false
  const discount = game.sale && seasonalCatalog(account.catalog)
  const products = account.catalog
    .filter(({ id }) => !readOnly || !quantity(id))
    .map((product) => {
      const { id } = product
      const [name, description] = catalogue[id]
      const owned = account.owned.has(id)
      const pending = account.awaiting?.has(id) || (!account.android && (import.meta.env.MODE === 'vk' || quantity(id)) && account.pending)
      return `<article class="product ${owned ? 'purchased' : ''}">
      ${id === 'campaign_pass' || id === 'tower_pass'
        ? '<div class="passArt">' + icon(id === 'tower_pass' ? 'tower' : 'map') + '</div>'
        : '<img src="./products/' + id + '.png" alt="">'}
      <div><h3>${name}${game.sale && !owned && seasonalProduct(product) ? ' <span class="discounted">−20%</span>' : ''}</h3><small>${description}</small></div>
      ${
        owned
          ? `<span class="owned">✓ ${tr('Куплено', 'Purchased')}</span>`
          : pending
            ? `<span class="owned">${tr('Проверка', 'Verifying')}</span>`
            : `<button class="button price" data-buy="${id}"><span></span><img alt=""></button>`
      }
    </article>`
    })
    .join('')
  const retry = account.commerce && (products || readOnly || !account.available || account.pending || account.awaiting?.size || account.reserve)
  const notice =
    message ||
    (account.android && !account.available ? 'Для загрузки цен и восстановления покупок нужен интернет. Кампания работает без сети.' :
    account.commerce && !account.android && !account.player
      ? tr('Облако недоступно. Для проверки покупок перезагрузите игру.', 'Cloud unavailable. Reload to check purchases.')
      : account.awaiting?.size
        ? 'Ожидаем подтверждение оплаты. Не платите повторно. Нажмите «Восстановить покупки» для проверки.'
      : account.pending && !readOnly
        ? tr('Завершите выдачу кнопкой «Восстановить покупки».', 'Select Restore purchases to claim your items.')
        : account.commerce && !account.available
          ? tr('Магазин временно недоступен. Можно продолжать игру.', 'The shop is temporarily unavailable. You can keep playing.')
          : '')
  element.innerHTML = `
    ${account.web ? account.webOffers(account) : ''}
    ${discount ? '<div class="holidayShop">' + icon('winter') + ` ${tr('Новогодний дозор · −20% на весь магазин до 31 декабря включительно (МСК)', 'New Year Watch · 20% off the entire shop through December 31 (Moscow time)')}</div>` : ''}
    <div class="balances">
      <span>${tr('В бою', 'In battle')} ${coin}<b>${game.gold}</b></span>
      ${reserve ? `<span>${tr('Резерв', 'Reserve')} ${coin}<b id="reserve">${account.reserve}</b></span>` : ''}
    </div>
    <div class="market-actions">${
      canWatch(account)
        ? `<button class="button primary" id="reward" ${available ? '' : 'disabled'}>
      ${available && !free ? icon('play') : coin}${rewardLabel}</button>`
        : ''
    }${!readOnly && reserve && account.reserve >= 100 ? `<button id="withdraw" class="button">${tr('Взять 100 из резерва', 'Use 100 from reserve')}</button>` : ''}</div>
    ${readOnly && (reserve || account.pending) ? `<small class="reserve-note">${tr(
      'Резерв доступен только для чтения. Чтобы получить оплаченные монеты, закройте другие вкладки игры, откройте этот профиль в браузере с поддержкой Web Locks и нажмите «Восстановить покупки».',
      'Reserve is read-only. To claim paid coins, close other game tabs, open this profile in a browser with Web Locks and select Restore purchases.',
    )}</small>` : ''}
    ${account.reserve ? `<small class="reserve-note">${tr('Переведённые монеты действуют до конца боя. Остаток резерва сохраняется.', 'Transferred coins last until the end of the battle. The rest stay in your reserve.')}</small>` : ''}
    <div class="notice" role="status"></div>
    ${products ? '<div class="offers-list">' + products + '</div>' : ''}
    ${retry ? `<button id="restore">${account.player || account.android ? tr('Восстановить покупки', 'Restore purchases') : tr('Перезагрузить игру', 'Reload game')}</button>` : ''}
  `
  element.querySelector('.notice').textContent = notice
  if (import.meta.env.MODE === 'vk' && account.sandbox)
    element.insertAdjacentHTML('afterbegin', `<p class="sandbox">${tr('Тестовый магазин · прогресс хранится отдельно', 'Test shop · separate progress')}</p>`)
  if (import.meta.env.MODE === 'vk' && account.refundReview)
    element.insertAdjacentHTML('afterbegin', `<p class="sandbox">${tr('После возврата часть монет уже потрачена. Покупка монет приостановлена до сверки с поддержкой.', 'Some refunded coins were already used. Coin purchases are paused until support checks your balance.')}</p>`)
  for (const product of account.catalog) {
    const button = element.querySelector('[data-buy="' + product.id + '"]')
    if (!button) continue
    try {
      const label = product.priceValue + ' ' + product.priceCurrencyCode
      if (import.meta.env.MODE === 'vk' || account.android) button.querySelector('img').remove()
      else {
        const symbol = product.getPriceCurrencyImage('small')
        if (!symbol) throw new Error('Missing currency icon')
        button.querySelector('img').src = symbol
      }
      button.querySelector('span').textContent = label
      button.setAttribute('aria-label', tr('Купить · ', 'Buy · ') + details[product.id][0] + ' · ' + label)
    } catch {
      button.disabled = true
      button.textContent = tr('Недоступно', 'Unavailable')
    }
  }
  for (const button of element.querySelectorAll('button')) {
    button.onclick = () => {
      if (account.web && (account.live || account.robo) && ['webBuy','towerBuy'].includes(button.id))
        return account.showOrder(element,account,button.id,action,() => drawMarket(element,account,game,'',action))
      action(button.dataset.buy || button.id)
    }
  }
  if (account.android) androidTools()
}
