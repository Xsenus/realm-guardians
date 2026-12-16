// Maps, towers and music are named while their modules load. Resolve the portal
// language once, before any of those modules (or the HUD) can be evaluated.
const mode = import.meta.env?.MODE
const onYandex = mode === 'yandex' || mode === 'yandex-ads'
async function connect() {
  try {
    return await YaGames.init()
  } catch (error) {
    console.warn('Yandex Games SDK unavailable', error)
    return null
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
