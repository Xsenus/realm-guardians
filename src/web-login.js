const names = { yandex: 'Яндекс ID', vk: 'VK ID', ok: 'Одноклассники' }
const notices = {
  created: 'Профиль создан. Скопируйте код входа и сохраните его в надёжном месте.',
  restored: 'Вход выполнен. Открыты сохранения и покупки этого профиля сайта.',
  success: 'Вход подтверждён. Открыт облачный профиль сайта.',
  error: 'Не удалось подтвердить вход. Попробуйте ещё раз.',
  conflict: 'Этот способ входа уже привязан. Профили не объединены, сохранения не изменены.',
  cancelled: 'Вход отменён.',
  expired: 'Срок входа истёк. Войдите снова, чтобы продолжить игру из облака.',
}

const statusNames = {
  paid:'Оплачено', pending:'Ждём подтверждения', creating:'Оформляется',
  canceled:'Отменено', refunded:'Возврат',
}

function orders(container, a) {
  const panel = document.createElement('details')
  panel.className = 'purchaseHistory'
  panel.innerHTML = '<summary>История покупок сайта</summary><div role="status"></div>' +
    '<button class="button" type="button">Обновить историю</button>'
  const list = panel.querySelector('div')
  const button = panel.querySelector('button')
  const test = a.checkout && !a.live
  if (test) panel.querySelector('summary').textContent = 'История тестовых покупок'
  const load = async () => {
    if (!panel.open || button.disabled) return
    button.disabled = true
    list.textContent = 'Загружаем заказы…'
    try {
      const items = await a.purchaseHistory()
      list.replaceChildren()
      if (!items.length) list.textContent = 'В этом профиле пока нет заказов.'
      for (const item of items) {
        const row = document.createElement('article')
        const name = document.createElement('strong')
        name.textContent = item.sku === 'tower_pass' ? 'Все башни и улучшения' : 'Все главы'
        const price = document.createElement('b')
        price.textContent = item.rubles + ' ₽'
        const detail = document.createElement('span')
        const date = new Date(item.created).toLocaleDateString('ru-RU')
        const shop = item.provider === 'robokassa' ? 'Robokassa' : 'ЮKassa'
        detail.textContent = [date,shop,statusNames[item.status]].join(' · ')
        row.append(name,price,detail)
        list.append(row)
      }
      if (items.some(i => ['creating','pending'].includes(i.status))) {
        list.append('Если вы уже оплатили заказ, откройте магазин и нажмите «Проверить покупки».')
      }
      if (items.length === 20) list.append('Показаны последние 20 заказов.')
    } catch {
      list.textContent = 'Не удалось получить историю. Проверьте подключение и обновите страницу.'
    } finally { button.disabled = false }
  }
  panel.ontoggle = load
  button.onclick = load
  container.append(panel)
}

export function loginControls(container, a, save, profile, feedback) {
  if (a.result) {
    feedback.textContent = notices[a.result]
    a.result = null
  }
  if (a.player && !location.hostname.endsWith('.online')) orders(container,a)
  if (a.key && !a.player) return
  const available = a.providers.filter(p => Object.hasOwn(names, p) &&
    !a.linked.some(link => (link === 'yandex') === (p === 'yandex')))
  if (a.linked.length) {
    const linked = document.createElement('p')
    linked.textContent = 'Способы входа · ' + a.linked.map(p => p === 'yandex' ? names[p] : 'VK ID (ВК и ОК)').join(' и ')
    if (a.linked.some(p => !a.providers.includes(p))) linked.textContent += '. Часть входов сейчас недоступна.'
    container.append(linked)
  }
  if (!available.length) return
  const form = document.createElement('form')
  form.className = 'signins'
  form.innerHTML = '<strong>' + (a.player ? 'Ещё один способ входа' : 'Войти и продолжить на другом устройстве') + '</strong>' +
    '<p>' + (a.player ? 'Привяжите вход к профилю сайта <b class="linkTarget"></b>. Его прогресс и покупки сохранятся.' :
      'Есть личный код? Сначала войдите по нему, затем привяжите вход. Иначе откроем профиль выбранного сервиса или создадим новый с вашим прогрессом. Гостевой прогресс останется в браузере.') +
    ' Версии внутри игровых площадок хранят данные отдельно.</p>' +
    '<details><summary>Как обрабатываются данные</summary><p><span class="operator"></span> использует данные для входа, синхронизации прохождения и восстановления покупок сайта. ' +
    'Яндекс передаёт идентификатор и данные профиля, включая логин, имя, фамилию и пол. Входы через VK и ОК используют одну привязку VK ID. Игра не сохраняет имя, пол, логин или токены провайдеров.</p>' +
    '<p>На сервере в России сохраняются хеш идентификатора, способ входа, согласие, игровое имя, результаты, состояние боя и сведения о заказах. Срок действия сессии в браузере — 30 дней. ' +
    'Данные профиля используются до удаления профиля или отзыва согласия. Для доступа, исправления, удаления или отзыва согласия напишите на <span class="contact"></span>. Укажите игровой ID. Не присылайте код входа.</p></details>' +
    '<label><input type="checkbox" required> Даю согласие на обработку моих данных для входа и синхронизации профиля сайта.</label>'
  form.querySelector('.operator').textContent = a.options.operator
  if (a.player) form.querySelector('.linkTarget').textContent = 'ID ' + a.label
  form.querySelector('.contact').textContent = a.options.contact
  for (const p of available) {
    const button = document.createElement('button')
    button.className = 'button'
    button.value = p
    button.textContent = (a.player ? 'Привязать · ' : 'Войти · ') + names[p]
    form.append(button)
  }
  form.onsubmit = async e => {
    e.preventDefault()
    if (!form.checkValidity() || !available.includes(e.submitter?.value)) return
    for (const button of form.querySelectorAll('button')) button.disabled = true
    feedback.textContent = 'Сохраняем игру перед переходом…'
    try {
      save(true)
      await a.sequence
      if (a.player ? a.syncError || a.conflict : a.localError) throw Error('Save failed')
      await a.identify(e.submitter.value, profile())
    } catch {
      feedback.textContent = 'Переход не удался. Проверьте подключение и сохранение игры.'
      for (const button of form.querySelectorAll('button')) button.disabled = false
    }
  }
  container.append(form)
}
