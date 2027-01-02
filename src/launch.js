// Standalone module. Do not depend on the game, its stylesheet or a platform SDK.
const boot = document.getElementById('boot')
const retry = document.getElementById('assetRetry')
const en = document.getElementById('yandex-sdk') && !/^ru(?:[-_]|$)/i.test(navigator.language || 'ru')
boot.lang = en ? 'en' : 'ru'
boot.querySelector('strong').textContent = en ? 'Wardens of the Frontier' : 'Стражи рубежа'
const status = boot.querySelector('span')
status.textContent = en ? 'Loading game…' : 'Загрузка игры…'
retry.textContent = en ? 'Retry' : 'Повторить'
retry.addEventListener('click', event => {
  event.preventDefault()
  location.reload()
})

try {
  // A failed link can still expose an empty CSSStyleSheet in Chromium.
  const styled = () => getComputedStyle(document.documentElement).getPropertyValue('--guardians-ui').trim() === '1'
  // WebKit may run the module before the linked stylesheet has been applied.
  // Wait for that link, not for unrelated images or an external SDK.
  const css = document.querySelector('link[rel="stylesheet"]')
  if (!styled() && css && document.readyState !== 'complete') {
    await new Promise(resolve => {
      const timer = setTimeout(finish, 12000)
      function finish() {
        clearTimeout(timer)
        css.removeEventListener('load', finish)
        css.removeEventListener('error', finish)
        window.removeEventListener('load', finish)
        resolve()
      }
      css.addEventListener('load', finish)
      css.addEventListener('error', finish)
      window.addEventListener('load', finish)
    })
  }
  if (!styled()) throw Error('Missing UI')
  const entry = document.querySelector('script[data-entry]').dataset.entry
  await import(new URL(entry, document.baseURI).href)
} catch (error) {
  if (!retry.isConnected) throw error
  boot.dataset.failed = ''
  status.textContent = en
    ? 'Could not load the game. Check your connection and try again.'
    : 'Не удалось загрузить игру. Проверьте соединение и повторите попытку.'
  boot.querySelector('i')?.remove()
}
