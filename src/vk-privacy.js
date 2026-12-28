// One native modal keeps the keyboard and focus out of the battle and profile.
const labels = { terms:'Соглашение', privacy:'Конфиденциальность' }

function sheet() {
  const panel = document.createElement('dialog')
  panel.className = 'vkData'
  panel.setAttribute('aria-labelledby','vkTitle')
  panel.addEventListener('cancel',event => { event.preventDefault(); back?.() })
  panel.addEventListener('keydown',event => event.stopPropagation())
  document.body.append(panel)
  const node = (tag,text,parent = panel) => {
    const el = document.createElement(tag)
    el.textContent = text
    parent.append(el)
    return el
  }
  let back
  const start = (title,returnTo,age = '') => {
    back = returnTo
    panel.replaceChildren()
    node('strong','Стражи рубежа' + (age ? '  ·  ' + age : ''))
    const heading = node('h2',title)
    heading.id = 'vkTitle'
    heading.tabIndex = -1
    if (!panel.open) panel.showModal()
    panel.scrollTop = 0
    heading.focus()
  }
  const close = () => { panel.close(); panel.remove() }
  const line = text => node('p',text)
  const button = (id,label,action,type = '') => {
    const el = node('button',label)
    el.id = id
    el.className = type
    el.onclick = action
    return el
  }
  const check = (text,onChange) => {
    const el = node('label','')
    const box = node('input','',el)
    box.type = 'checkbox'
    box.id = 'vkAgree'
    box.onchange = () => onChange(box.checked)
    node('span',text,el)
  }
  const documents = (data,returnTo) => {
    line('Оператор — ' + data.operator + '\nПоддержка — ' + data.contact).className = 'vkContact'
    for (const [key,label] of Object.entries(labels)) {
      button('vk-' + key,label,() => {
        start(key === 'privacy' ? 'Политика конфиденциальности' : 'Пользовательское соглашение',returnTo,data.age)
        line(data.operator + ' · ' + data.contact)
        for (const paragraph of data[key]) line(paragraph)
        line('Редакция ' + data.version).className = 'vkContact'
        button('vkBack','Назад',returnTo,'gold')
      },'link')
    }
  }
  return { start,close,button,check,documents,line }
}

export function beginVK(connect) {
  const ui = sheet()
  return new Promise(resolve => {
    let data
    const retry = (message,accepted = false) => {
      ui.start('Облако недоступно')
      ui.line(message)
      ui.button('vkRetry','Повторить',load,'gold')
      if (!accepted) return
      ui.button('vkDemo','Пробный бой',() => { ui.close(); resolve({ demo:true,data }) })
      ui.line('В пробном режиме прогресс не сохраняется. Облачная партия останется у вас.')
    }
    const decline = () => {
      ui.start('Вход отменён',welcome)
      ui.line('Профиль не открыт. Для игры нужно принять условия. Чтобы выйти, закройте игру в приложении ВКонтакте.')
      ui.button('vkBack','Вернуться',welcome,'gold')
    }
    const accept = async () => {
      ui.start('Открываем профиль…')
      try {
        const session = await connect(data.version)
        if (!session?.token || !session.epoch || session.state?.network !== 'vk') throw Error('Offline')
        ui.close()
        resolve({ session,data })
      } catch (error) {
        retry(error.status === 429 ? 'Слишком много запросов. Повторите через минуту.' :
          error.status === 401 ? 'Время входа истекло. Заново откройте игру в ВКонтакте.' :
          'Не удалось открыть профиль. Проверьте подключение или откройте игру заново.',error.status !== 428)
      }
    }
    const welcome = () => {
      ui.start('Вход в игру',decline,data.age)
      ui.line('Прогресс хранится на устройстве и в облаке. Продолжить бой можно с другого устройства через тот же аккаунт VK.')
      ui.documents(data,welcome)
      ui.check('Принимаю соглашение и политику конфиденциальности. Согласен на обработку данных для игры.',
        checked => { enter.disabled = !checked })
      const enter = ui.button('vkEnter','Войти в игру',accept,'gold')
      enter.disabled = true
      ui.button('vkDecline','Отказаться',decline,'quiet')
    }
    const load = async () => {
      ui.start('Загружаем условия…')
      try {
        const response = await fetch('/api/vk/notice',{ credentials:'omit',referrerPolicy:'no-referrer',
          redirect:'error',cache:'no-store',signal:AbortSignal.timeout(5000) })
        if (!response.ok) throw Error('Notice unavailable')
        const info = await response.json()
        if (!(info.version && info.contact && info.operator && info.privacy?.length && info.terms?.length)) throw Error('Missing documents')
        data = info
        welcome()
      } catch { retry('Не удалось загрузить условия игры. Проверьте подключение и повторите попытку.') }
    }
    void load()
  })
}

export function profileData(account) {
  const ui = sheet()
  const home = () => {
    ui.start('Мои данные',ui.close,account.notice.age)
    ui.documents(account.notice,home)
    if (account.token) ui.button('vkDelete','Удалить профиль',confirm,'danger')
    ui.button('vkBack','В профиль',ui.close,'gold')
  }
  const confirm = () => {
    ui.start('Удалить профиль?',home)
    ui.line('Будут удалены прогресс, имя на этом устройстве и резерв. Доступ к покупкам этого профиля исчезнет. Возврат денег автоматически не оформляется.')
    ui.line('Записи об оплате сохранятся отдельно для сверки и возвратов. На других устройствах очистите данные игры в браузере.')
    ui.button('vkCancel','Сохранить профиль',home,'gold').focus()
    ui.check('Я понимаю, что восстановить профиль будет невозможно.',checked => { erase.disabled = !checked })
    const erase = ui.button('vkErase','Удалить навсегда',async () => {
      ui.start('Удаляем профиль…')
      try {
        await account.erase()
        ui.close()
        removed()
      } catch (error) {
        ui.start('Удаление не подтверждено',ui.close)
        ui.line(error.status === 409 ? 'Есть незавершённая операция. Повторите через 90 минут или обратитесь в поддержку.' :
          'Проверьте подключение и заново откройте игру. Если проблема останется, напишите в поддержку.')
        ui.line(account.notice.contact)
        ui.button('vkBack','Закрыть',ui.close,'gold')
      }
    },'danger')
    erase.disabled = true
  }
  home()
}

export function removed() {
  const ui = sheet()
  ui.start('Профиль удалён')
  ui.line('Запись в облаке удалена. Закройте игру. Чтобы создать новый профиль, откройте её заново и примите условия.')
  ui.line('Если браузер запретил очистку хранилища, удалите данные игры в его настройках.')
}
