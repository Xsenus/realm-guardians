import { bounded } from './account.js'
import { yandexSDK } from './locale.js'
// Start connecting while the renderer is being constructed. Other builds never load Bridge.
const vk = import.meta.env.MODE !== 'vk' ? null : import.meta.env.RG_CHANNEL === 'web'
  ? import('./web-client.js').then(m => m.connectWeb())
  : import('./vk.js').then(m => m.connectVK())

// Lifecycle notifications can fail synchronously or asynchronously on older SDKs.
function signal(api, method, ...args) {
  try {
    Promise.resolve(api?.[method]?.(...args)).catch(() => {})
  } catch { /* Missing telemetry must not stop input or the simulation. */ }
}

export async function initPlatform(onSuspended) {
  let sdk = null
  let readyRequested = false
  let ready = false
  let playing = false
  let wantsGameplay = false
  // Portal dialogs are siblings of the game in the Yandex development adapter.
  // Only our own surface should stop accepting input during an SDK operation.
  const inlinePortal = import.meta.env.MODE === 'yandex' || import.meta.env.MODE === 'yandex-ads' || import.meta.env.MODE === 'yandex-server'
  let controls
  if (inlinePortal) {
    controls = document.createElement('div')
    controls.id = 'gameControls'
    controls.style.display = 'contents'
    for (const id of ['boot', 'terrain', 'game', 'fx', 'defs', 'shade', 'hud', 'intro', 'modal']) {
      const element = document.getElementById(id)
      if (element?.parentElement === document.body) controls.append(element)
    }
    document.body.append(controls)
  }
  const blockers = new Set()
  const sync = () => {
    // A portal pause can arrive while the profile or fonts are still loading.
    if (readyRequested && !ready && (!yandexSDK || !blockers.size)) {
      ready = true
      signal(sdk?.features?.LoadingAPI, 'ready')
    }
    const active = ready && wantsGameplay && !blockers.size
    if (playing === active) return
    playing = active
    const gameplay = sdk?.features?.GameplayAPI
    if (active) signal(gameplay, 'start')
    else signal(gameplay, 'stop')
  }

  function block(source, value) {
    const wasSuspended = blockers.size > 0
    if (value) blockers.add(source)
    else blockers.delete(source)
    if (inlinePortal) controls.inert = ['ad', 'payment', 'sdk', 'selection'].some((k) => blockers.has(k))
    else document.body.inert = ['ad', 'payment', 'sdk', 'selection'].some((k) => blockers.has(k))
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

  let bindAndroidBack
  if (import.meta.env.MODE === 'android') {
    const { Capacitor } = await import('@capacitor/core')
    if (import.meta.env.RG_ANDROID_SHOP) {
      try {
        await import('./android-market.css')
        sdk = await bounded((await import('./android-shop.js')).connectShop())
      }
      catch { /* A missing native bridge must not prevent local play. */ }
    }
    // Chromium and a WebView without the lifecycle plugin use browser events.
    bindAndroidBack = async () => {}
    if (Capacitor.getPlatform() === 'android' && Capacitor.isPluginAvailable('App')) {
      const { App } = await import('@capacitor/app')
      // A cold WebView may reject or delay getState. Keep live listeners
      // independent of that optional snapshot and never delay the main menu.
      let stateChanged = false
      signal(App, 'addListener', 'appStateChange', ({ isActive }) => {
        stateChanged = true
        block('android', !isActive)
      })
      bounded(App.getState()).then(({ isActive }) => {
        if (!stateChanged && typeof isActive === 'boolean') block('android', !isActive)
      }).catch(() => { /* visibilitychange and appStateChange still work */ })
      bindAndroidBack = onBack => signal(App, 'addListener', 'backButton', () => onBack(() => signal(App, 'exitApp')))
    }
  }

  if (vk) {
    const connection = await vk
    sdk = connection.sdk
    connection.onVisibility((hidden) => block('sdk', hidden))
  }

  if (yandexSDK) {
    sdk = yandexSDK
    signal(sdk, 'on', 'game_api_pause', () => block('sdk', true))
    signal(sdk, 'on', 'game_api_resume', () => block('sdk', false))
  }

  return {
    sdk,
    bindAndroidBack,
    block,
    ready() {
      if (readyRequested) return
      readyRequested = true
      sync()
    },
    gameplay(active) {
      wantsGameplay = active
      sync()
    },
  }
}
