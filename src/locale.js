// The entry graph loaded. From here the SDK and game own all retry prompts.
if (typeof document !== 'undefined') {
  document.getElementById('assetRetry')?.remove()
  document.getElementById('boot')?.removeAttribute('lang')
}

// Maps, towers and music are named while their modules load. Resolve the portal
// language once, before any of those modules (or the HUD) can be evaluated.
const mode = import.meta.env?.MODE
const onYandex = mode === 'yandex' || mode === 'yandex-ads' || mode === 'yandex-server'
// Download in parallel with the client. Do not initialize a late SDK after
// the player has chosen to continue without a cloud account.
async function connect() {
  const events = new AbortController()
  let timer
  try {
    const loaded = window.YaGames ? Promise.resolve() : new Promise((resolve, reject) => {
      const script = document.getElementById('yandex-sdk')
      const options = { signal: events.signal }
      const fail = () => reject(new Error('SDK load failed'))
      script.addEventListener('load', resolve, options)
      script.addEventListener('error', fail, options)
      // The static async script may have failed before this module ran.
      if (document.readyState === 'complete') fail()
      else window.addEventListener('load', fail, options)
    })
    const sdk = await Promise.race([
      loaded.then(() => YaGames.init()),
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error('SDK timeout')), 10000)
      }),
    ])
    if (!sdk || typeof sdk !== 'object') throw new Error('SDK unavailable')
    return sdk
  } catch {
    const ru = languageOf(null, navigator.language) === 'ru'
    const boot = document.getElementById('boot')
    boot.querySelector('strong').textContent = ru ? 'Нет связи с Яндекс Играми' : 'Cannot reach Yandex Games'
    boot.querySelector('span').textContent = ru
      ? 'Повторите подключение или играйте в этом браузере без облака и покупок.'
      : 'Retry the connection or play in this browser without cloud saves or purchases.'
    const retry = document.createElement('button')
    retry.className = 'button primary'
    retry.textContent = ru ? 'Повторить' : 'Retry'
    retry.onclick = () => location.reload()
    const local = document.createElement('button')
    local.className = 'button'
    local.textContent = ru ? 'Играть локально' : 'Play locally'
    const progress = boot.querySelector('i')
    progress.replaceWith(retry, local)
    return new Promise(resolve => {
      local.onclick = () => {
        retry.replaceWith(progress)
        local.remove()
        resolve(null)
      }
    })
  } finally {
    clearTimeout(timer)
    events.abort()
  }
}

export const yandexSDK = onYandex ? await connect() : null
export function languageOf(portal, browser) {
  const code = String(portal || browser || 'ru').trim().toLowerCase().split(/[-_]/)[0]
  return code === 'ru' ? 'ru' : 'en'
}

export const language = onYandex ? languageOf(yandexSDK?.environment?.i18n?.lang, navigator.language) : 'ru'
export const tr = (ru, en) => language === 'en' ? en : ru
export const gameTitle = tr('Стражи рубежа', 'Wardens of the Frontier')
if (onYandex && language === 'en') {
  document.querySelector('meta[name="application-name"]').content = gameTitle
  document.querySelector('meta[name="description"]').content =
    'Defend your castle across 100 maps. Build and upgrade 20 types of towers, choose specializations and fend off waves of enemies.'
}
