import { quantity } from './products.js'

function button(label, click, primary = false) {
  const el = document.createElement('button')
  el.type = 'button'
  el.className = 'button' + (primary ? ' primary' : '')
  el.textContent = label
  el.onclick = click
  return el
}

export function decorate(element, details, action, redraw) {
  const shop = this
  const sheet = element.closest('.sheet')
  const top = () => { if (sheet) sheet.scrollTop = 0 }
  const mode = document.createElement('p')
  mode.className = 'sandbox'
  mode.textContent = shop.demo ? 'Тестовый магазин · без списаний · только на этом устройстве'
    : shop.sandbox ? 'Тестовая касса · без списаний' : 'Разовые покупки за рубли · без подписки'
  element.prepend(mode)
  if (shop.available && !shop.info.accepting) mode.textContent += ' · Касса временно закрыта'
  if (shop.refundReview) mode.textContent += ' · После возврата покупка монет приостановлена до сверки'
  if (shop.orders?.size) mode.textContent += ' · Ожидают проверки: ' + [...shop.orders].map(id => details[id]?.[0]).join(', ')
  const tools = document.createElement('div')
  tools.className = 'androidTools'
  element.append(tools)
  const documentButton = (label,url) => button(label,() => shop.bridge.browser({url}).catch(() => {
    mode.textContent = 'Не удалось открыть браузер. Адрес документа — '+url
  }))
  const policy = () => documentButton('Политика конфиденциальности','https://strazhi-rubezha.ru/api/rustore/privacy')
  const terms = () => documentButton('Условия покупки и возврата','https://strazhi-rubezha.ru/api/rustore/terms')
  tools.append(policy())
  const refresh = element.querySelector('#restore')
  if (refresh && !shop.available && !shop.info) refresh.textContent = 'Загрузить цены и проверить покупки'
  if (refresh && shop.pending) element.querySelector('.notice').after(refresh)
  if (!shop.owned.has('no_ads') || shop.consent) {
    const settings = document.createElement('details')
    settings.innerHTML = '<summary>Настройки рекламы</summary><p>РСЯ показывает неперсонализированную рекламу за бонус и после боя. При запросе рекламы Яндекс получает технические данные устройства и сети. Разрешение можно отозвать здесь в любой момент.</p>'
    if (shop.owned.has('no_ads')) settings.querySelector('p').textContent =
      'Покупка «Без рекламы в игре» отключила показы. Здесь можно также отозвать ранее данное разрешение на рекламу.'
    settings.append(documentButton('Политика Яндекса','https://yandex.ru/legal/confidential/'),button(shop.consent ? 'Запретить рекламу' : 'Разрешить рекламу',()=>action('adsConsent')))
    tools.append(settings)
    const reward = element.querySelector('#reward')
    if (reward && !shop.consent && !reward.disabled) {
      reward.textContent = 'Настроить видео за 60 монет'
      reward.onclick = () => { settings.open = true; settings.scrollIntoView({block:'center'}) }
    }
  }
  if (!shop.demo) {
    const profile = document.createElement('details')
    profile.innerHTML = '<summary>Код покупок и восстановление</summary><p>Сохраните код отдельно до оплаты. На новом устройстве он вернёт постоянные покупки и остаток резерва. Карты и бой хранятся на устройстве. Не передавайте код другим людям.</p>'
    const key = document.createElement('input')
    key.readOnly = true
    key.value = shop.code || ''
    key.setAttribute('aria-label','Мой код покупок')
    key.onclick = () => key.select()
    profile.append(key)
    if (shop.canRecover) {
      const input = document.createElement('input')
      input.placeholder = 'Код с другого устройства'
      input.type = 'password'
      input.autocomplete = 'off'
      input.maxLength = 32
      profile.append(input,button('Восстановить по коду',() => {
        if (/^[a-f0-9]{32}$/.test(input.value.trim())) action('recover',{code:input.value.trim()})
        else {
          input.setCustomValidity('Введите 32 символа кода.')
          input.reportValidity()
        }
      }))
      input.oninput = () => input.setCustomValidity('')
    } else if (!shop.info?.known && !shop.owned.size && !shop.reserve) {
      const hint = document.createElement('p')
      hint.textContent = 'Сначала проверьте заказы текущего кода при подключении к сети. Сменить код можно только до первой покупки.'
      profile.append(hint)
    }
    tools.append(profile,terms())
  }
  for (const item of shop.catalog) {
    const id = item.id
    const buy = element.querySelector('[data-buy="'+id+'"]')
    if (!buy) continue
    buy.disabled = !shop.info.accepting || (shop.refundReview && !!quantity(id))
    if (shop.orders?.has(id)) buy.textContent = 'К заказу'
    buy.onclick = () => {
      const panel = document.createElement('form')
      panel.className = 'androidOrder'
      panel.innerHTML = '<h3></h3><p></p><strong></strong><div class="cashier"></div>'
      panel.querySelector('h3').textContent = details[id][0]
      panel.querySelector('p').textContent = details[id][1]
      panel.querySelector('strong').textContent = shop.demo ? 'Демо · '+item.priceValue+' ₽ · списания не будет' :
        (shop.sandbox ? 'Тест · ' : '') + 'Разовый платёж '+item.priceValue+' ₽ через '+(shop.info.provider === 'robokassa' ? 'Робокассу' : 'ЮKassa')
      if (!shop.demo) {
        const cashier = panel.querySelector('.cashier')
        cashier.innerHTML = '<p></p><input type="email" placeholder="Почта для чека" aria-label="Почта для чека" maxlength="254" required>' +
          '<small>Почта нужна для отправки чека. Для рассылок её не используем.</small>' +
          '<input type="text" readonly aria-label="Код покупок">' +
          '<label><input type="checkbox" name="savedCode" required> Сохранил код покупок отдельно от устройства</label>'
        cashier.querySelector('p').textContent = 'Продавец и поддержка · '+shop.info.publisher.operator+' · '+shop.info.publisher.contact+
          '. Для возврата напишите продавцу. После оплаты вернитесь в игру и нажмите «Восстановить покупки».'
        const key = cashier.querySelector('[readonly]')
        key.value = shop.code
        key.onclick = () => key.select()
        cashier.append(policy(),terms())
        const accept = document.createElement('label')
        accept.innerHTML = '<input type="checkbox" name="terms" required> Принимаю условия покупки и возврата'
        cashier.append(accept)
      }
      const confirm = button(shop.demo ? 'Получить без списания' : 'Перейти к оплате',null,true)
      confirm.type = 'submit'
      panel.onsubmit = event => {
        event.preventDefault()
        confirm.disabled = true
        action(id,{ confirmed:shop.demo || panel.elements.terms.checked, rubles:item.priceValue,
          email:panel.querySelector('[type=email]')?.value.trim(), savedCode:panel.elements.savedCode?.checked })
      }
      panel.append(confirm,button('Отмена',() => { redraw(); top() }))
      element.replaceChildren(panel)
      top()
    }
  }
}
