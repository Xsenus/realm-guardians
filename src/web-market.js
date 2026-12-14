import { icon } from './icons'
import { passRubles, towerRubles } from './products.js'

const provider = a => a.robo ? 'Robokassa' : 'ЮKassa'
function seller(options) {
  if (!options?.operator || !options.contact) return 'Контакты для обращений по возвратам указаны в реквизитах продавца.'
  const label = document.createElement('span')
  label.textContent = 'Продавец — ' + options.operator + ', самозанятый. Для связи и обращений по возвратам — ' + options.contact + '.'
  return label.innerHTML
}
const conditions = a => `<details class="webTerms"><summary>Условия покупки и возврата</summary>
<p><a href="https://strazhi-rubezha.ru/shop" target="_blank" rel="noopener noreferrer" style="color:var(--gold);text-decoration:underline">Реквизиты продавца и пользовательское соглашение ↗</a></p>
<p>${seller(a.options)}</p>
<p>Оплата однократная, в рублях через ${provider(a)}. Подписки нет. После подтверждения выбранный пакет открывается в текущем облачном профиле на strazhi-rubezha.ru без ограничения срока. Версии на игровых площадках ведут покупки отдельно.</p>
<p>Если доступ не появился, войдите в тот же профиль и нажмите «Проверить покупки». Для возврата напишите продавцу дату, сумму и номер платежа. При возврате доступ к пакету снимается. Прогресс за победы сохраняется. Не отправляйте код входа или данные карты.</p>
<p>${a.robo ? 'Игра передаст почту в Robokassa для отправки чека и уведомлений об оплате. Адрес не сохраняется в базе игры.' : 'Продавец использует почту для выдачи чека. На игровом сервере в России адрес хранится в зашифрованном виде до отметки об отправке чека, отмены или возврата.'} Зашифрованные резервные копии хранятся до 30 дней, в том числе в Нидерландах. Для восстановления доступа остаются сведения о заказе, оплате и профиле.</p></details>`

export function webOffers(a) {
  const test = a.checkout && !a.live
  const status = test ? 'Тестовый магазин · без списаний' :
    !a.live ? 'Оплата пока недоступна.' : !a.checkout ? 'Покупки сохраняются в облачном профиле сайта.' :
      a.accepting ? 'Разовая оплата через '+provider(a)+' · без подписки' : 'Сейчас приём новых заказов закрыт.'
  const buy = (sku,id,price) => !a.checkout ? '' : a.owned.has(sku) ?
    '<p class="storeMode">✓ ' + (test ? 'Тестовый доступ' : 'Куплено') + '</p>' :
    (test || a.accepting) ? '<button class="button primary" id="'+id+'">'+(test ? 'Тест покупки' : 'Купить')+' · '+price+' ₽</button>' : ''
  return `<p class="storeMode">${status}</p>
    ${a.live && !a.checkout ? '<button id="webProfile" class="button primary">Открыть профиль</button><p>Сохраните игру в облаке или войдите по коду.</p>' : ''}
    <section class="passPreview"><div class="passArt">${icon('map')}</div><h3>Все главы навсегда</h3><strong>${passRubles} ₽</strong>
    <p>100 карт в любом порядке. Звёзды и рейтинг нужно заработать в бою.</p>
    <small>По порядку карты открываются бесплатно</small></section>
    ${buy('campaign_pass','webBuy',passRubles)}
    <section class="passPreview towerPreview"><div class="passArt">${icon('tower')}</div><h3>Все башни</h3><strong>${towerRubles} ₽</strong>
    <p>20 башен, все уровни и 40 специализаций. Главы отдельно. В бою нужны монеты.</p>
    <small>Бесплатно за победы на 90 разных картах</small></section>
    ${buy('tower_pass','towerBuy',towerRubles)}
    ${a.checkout ? '<button class="button" id="webRestore">'+(test ? 'Проверить тестовые покупки' : 'Проверить покупки')+'</button>' : ''}
    ${test ? '' : conditions(a)}
    <button class="button" id="maps">${icon('map')}Перейти к главам</button>
    <p>Монеты за врагов и ещё 45 за волну.</p>`
}

export function showOrder(element,account,id,action,back) {
  const towers = id === 'towerBuy'
  const price = towers ? towerRubles : passRubles
  element.innerHTML = `<form class="webCheckout">
    <h3>${towers ? 'Все башни и улучшения' : 'Все главы навсегда'} · ${price} ₽</h3>
    <p>Профиль <b class="buyer"></b> · только для сайта</p>
    <label>Почта для чека<input type="email" autocomplete="email" required maxlength="254" placeholder="name@example.ru"></label>
    <p>${!account.live ? 'Тест Robokassa без списания и чека НПД. Укажите тестовую почту для передачи в Robokassa.' :
      account.robo ? 'Robokassa отправит чек из «Моего налога» на эту почту. Проверьте адрес перед оплатой.' :
        'Проверьте адрес. На него продавец отправит чек из «Моего налога».'}</p>
    ${account.live ? conditions(account) : ''}
    ${account.key === 'session' ? '' : '<p>Сохраните код входа из профиля до оплаты. Почта для чека не заменяет код.</p>'}
    <label class="agree"><input type="checkbox" required>${account.live ? 'Принимаю условия покупки для этого профиля' : 'Подтверждаю тестовую оплату'}</label>
    <button type="submit" class="button primary">${account.live ? 'Перейти в '+provider(account) : 'Тест Robokassa'} · ${price} ₽</button>
    <button class="button" type="button">Назад в магазин</button></form>`
  const form = element.querySelector('form')
  form.querySelector('.buyer').textContent = account.id
  const input = form.querySelector('input[type=email]')
  form.querySelector('button[type=button]').onclick = back
  form.onsubmit = event => {
    event.preventDefault()
    if (!input.value.split('@')[1]?.includes('.')) {
      input.setCustomValidity('Проверьте домен почты, например mail.ru')
      input.reportValidity()
      return
    }
    for (const button of form.querySelectorAll('button')) button.disabled = true
    action(id,{email:input.value.trim(),terms:account.robo ? 'web-rk-1':'web-sale-1'})
  }
  input.oninput = () => input.setCustomValidity('')
  element.closest('.sheet')?.scrollTo(0,0)
  input.focus({preventScroll:true})
}

export function submitRobokassa(fields,live) {
  if (!fields?.SignatureValue || !fields.Receipt || !fields.Email || fields.IsTest !== (live ? '0':'1'))
    throw Error('Invalid checkout form')
  const form = document.createElement('form')
  form.method = 'POST'
  form.action = 'https://auth.robokassa.ru/Merchant/Index.aspx'
  form.acceptCharset = 'UTF-8'
  form.hidden = true
  for (const name of ['MerchantLogin','OutSum','InvId','Description','Email','Encoding','Culture','IsTest',
    'Shp_order','Receipt','SignatureValue']) {
    const field = document.createElement('input')
    field.type = 'hidden'
    field.name = name
    field.value = fields[name]
    form.append(field)
  }
  document.body.append(form)
  try { form.submit() } finally { form.remove() }
}
