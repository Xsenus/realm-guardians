const names = { yandex: 'Яндекс ID', vk: 'VK ID', ok: 'Одноклассники' }
const notices = {
  success: 'Вход подтверждён. Открыт облачный профиль сайта.',
  error: 'Не удалось подтвердить вход. Попробуйте ещё раз.',
  conflict: 'Этот способ входа уже привязан. Профили не объединены, сохранения не изменены.',
  cancelled: 'Вход отменён.',
  expired: 'Срок входа истёк. Войдите снова, чтобы продолжить игру из облака.',
}

export function loginControls(container, a, save, profile, feedback) {
  if (a.result) {
    feedback.textContent = notices[a.result]
    a.result = null
  }
  if (!a.providers.length || (a.key && !a.player)) return
  const available = a.providers.filter(p => Object.hasOwn(names, p) &&
    !a.linked.some(link => (link === 'yandex') === (p === 'yandex')))
  if (a.linked.length) {
    const linked = document.createElement('p')
    linked.textContent = 'Подключено · ' + a.linked.map(p => p === 'yandex' ? names[p] : 'VK ID (ВК и ОК)').join(' и ')
    container.append(linked)
  }
  if (!available.length) return
  const form = document.createElement('form')
  form.className = 'signins'
  form.innerHTML = '<strong>' + (a.player ? 'Ещё один способ входа' : 'Войти и продолжить на другом устройстве') + '</strong>' +
    '<p>' + (a.player ? 'Привяжите вход к этому профилю. Прогресс и покупки сайта останутся в нём.' :
      'При первом входе создадим профиль с вашим прогрессом. Если профиль уже есть, откроем его. Гостевой прогресс останется в браузере.') +
    ' Версии внутри игровых площадок хранят данные отдельно.</p>' +
    '<details><summary>Как обрабатываются данные</summary><p><span class="operator"></span> использует данные для входа, синхронизации прохождения и восстановления покупок сайта. ' +
    'Яндекс передаёт идентификатор и данные профиля, включая логин, имя, фамилию и пол. Входы через VK и ОК используют одну привязку VK ID. Игра не сохраняет имя, пол, логин или токены провайдеров.</p>' +
    '<p>На сервере в России сохраняются хеш идентификатора, способ входа, согласие, игровое имя, результаты, состояние боя и сведения о заказах. Срок действия сессии в браузере — 30 дней. ' +
    'Данные профиля используются до удаления профиля или отзыва согласия. Для доступа, исправления, удаления или отзыва согласия напишите на <span class="contact"></span>. Укажите игровой ID. Не присылайте код входа.</p></details>' +
    '<label><input type="checkbox" required> Даю согласие на обработку моих данных для входа и синхронизации профиля сайта.</label>'
  form.querySelector('.operator').textContent = a.options.operator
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
