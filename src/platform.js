// The regular web and offline builds do not contact Yandex.
// The platform hosts /sdk.js next to the uploaded game.
export async function initPlatform(onSuspended) {
  let sdk = null
  let ready = false
  let playing = false
  let wantsGameplay = false
  const blockers = new Set()
  const sync = () => {
    const active = ready && wantsGameplay && !blockers.size
    if (playing === active) return
    playing = active
    const gameplay = sdk?.features?.GameplayAPI
    if (active) gameplay?.start()
    else gameplay?.stop()
  }

  function block(source, value) {
    const wasSuspended = blockers.size > 0
    if (value) blockers.add(source)
    else blockers.delete(source)
    document.body.inert = ['ad', 'payment', 'sdk', 'selection'].some((k) => blockers.has(k))
    if (wasSuspended !== Boolean(blockers.size)) {
      onSuspended(Boolean(blockers.size))
      sync()
    }
  }

  const visibility = () => block('hidden', document.hidden)
  window.addEventListener('blur', () => block('blur', true))
  window.addEventListener('focus', () => block('blur', false))
  window.addEventListener('pagehide', () => block('page', true))
  window.addEventListener('pageshow', () => block('page', false))
  document.addEventListener('visibilitychange', visibility)
  visibility()

  if (['yandex', 'yandex-ads'].includes(import.meta.env.MODE)) {
    try {
      sdk = await YaGames.init()
      const lang = sdk.environment.i18n.lang
      document.documentElement.lang = ['ru'].includes(lang) ? lang : 'ru'
      sdk.on('game_api_pause', () => block('sdk', true))
      sdk.on('game_api_resume', () => block('sdk', false))
    } catch (error) {
      // Users should still be able to play if the host is temporarily unavailable.
      console.warn('Яндекс Игры: SDK недоступен', error)
    }
  }

  return {
    sdk,
    block,
    ready() {
      if (ready) return
      ready = true
      sdk?.features?.LoadingAPI?.ready()
      sync()
    },
    gameplay(active) {
      wantsGameplay = active
      sync()
    },
  }
}
