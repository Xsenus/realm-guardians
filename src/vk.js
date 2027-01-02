import bridge from '@vkontakte/vk-bridge'
import { VKAccount, WebAccount } from './vk-account.js'
import './vk.css'

function limited(promise, ms = 3500) {
  let timer
  return Promise.race([
    promise,
    new Promise((_, reject) => {
      timer = setTimeout(() => reject(Error('Bridge timeout')), ms)
    }),
  ]).finally(() => clearTimeout(timer))
}

const call = (method, data, ms) => limited(bridge.send(method, data), ms)
const id = (value) => /^[1-9][0-9]{0,19}$/.test(String(value)) ? String(value) : ''

function applyInsets(insets) {
  if (!insets) return
  for (const side of ['top', 'bottom', 'left', 'right']) {
    const px = Number(insets[side])
    if (Number.isFinite(px) && px >= 0 && px <= 160)
      document.documentElement.style.setProperty('--vk-' + side, px + 'px')
  }
}

function advertising(native, banners, hidden) {
  const adv = {}
  const video = (format) => async ({ callbacks }) => {
    try {
      const args = { ad_format: format }
      if (hidden() || (await call('VKWebAppCheckNativeAds', args))?.result !== true || hidden())
        return callbacks.onClose(false)
      callbacks.onOpen()
      const result = await call('VKWebAppShowNativeAds', args, 120000)
      const shown = result?.result === true
      if (shown && format === 'reward') callbacks.onRewarded()
      callbacks.onClose(shown)
    } catch {
      callbacks.onError()
    }
  }
  if (native) {
    adv.showRewardedVideo = video('reward')
    adv.showFullscreenAdv = video('interstitial')
  }
  if (banners) {
    let requested = false
    adv.showBannerAdv = async () => {
      if (hidden()) return { stickyAdvIsShowing: false }
      requested = true
      const data = await call('VKWebAppShowBannerAd', {
        banner_location: 'bottom', layout_type: 'resize', height_type: 'compact', can_close: true,
      })
      return { stickyAdvIsShowing: data?.result === true }
    }
    adv.hideBannerAdv = async () => {
      if (requested) {
        const data = await call('VKWebAppHideBannerAd')
        if (data?.result !== true) throw Error('Banner not hidden')
        requested = false
      }
      return { stickyAdvIsShowing: false }
    }
  }
  return adv
}

export async function connectVK() {
  let params = new URLSearchParams(location.search)
  const embedded = bridge.isEmbedded() || Boolean(window.ReactNativeWebView)
  let user = id(params.get('vk_user_id'))
  let app = id(params.get('vk_app_id'))
  let client = params.get('vk_client') === 'ok' ? 'ok' : 'vk'
  let platform = params.get('vk_platform') || ''
  let hidden = false
  let notify
  let ready = false
  let orders = false
  const adv = {}
  let onOffersReady
  if (embedded) {
    bridge.subscribe(({ detail }) => {
      const { type, data } = detail || {}
      if (type === 'VKWebAppViewHide' || type === 'VKWebAppViewRestore') {
        hidden = type === 'VKWebAppViewHide'
        notify?.(hidden)
      }
      if (type === 'VKWebAppUpdateConfig' || type === 'VKWebAppUpdateInsets') applyInsets(data?.insets)
    })
    try {
      const init = await call('VKWebAppInit')
      if (init?.result !== true) throw Error('Initialization failed')
      if (!user || !app || !params.get('sign')) {
        try {
          const launch = await call('VKWebAppGetLaunchParams', {}, 1400)
          if (launch.sign) {
            params = new URLSearchParams(launch)
          }
          user = id(launch.vk_user_id) || user
          app = id(launch.vk_app_id) || app
          platform = launch.vk_platform || platform
          if (launch.vk_client === 'ok') client = 'ok'
        } catch { /* Use the client parameters supplied in the launch URL. */ }
      }
      ready = Boolean(user && app && params.get('sign'))
      const apple = /iphone|ipad|ios/i.test(platform) || /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
      if (ready) {
        // The first web probe populates Bridge's handler cache. An iframe alone
        // does not confirm support for either orders or advertising.
        const supports = method => limited(bridge.supportsAsync('VKWebApp' + method),1100)
        const ok = client === 'ok'
        const okAndroid = ok && !apple && bridge.isWebView() && platform === 'mobile_android'
        const show = (!ok || okAndroid) && await supports('ShowNativeAds')
        const [order, check, banner, hide] = await Promise.all([
          (ok ? okAndroid : !apple) && supports('ShowOrderBox'), show && supports('CheckNativeAds'),
          okAndroid && supports('ShowBannerAd'), okAndroid && supports('HideBannerAd'),
        ])
        orders = order
        const offers = advertising(show && check, banner && hide, () => hidden || document.hidden)
        if (ok) {
          // Wait a full 30 seconds from the start of play on every OK launch.
          // Keep the same adapter object already held by createAds.
          onOffersReady = refresh => setTimeout(() => {
            Object.assign(adv,offers)
            refresh()
          },30_000)
        } else Object.assign(adv,offers)
      }
    } catch {
      console.warn('VK Bridge недоступен.')
    }
  }
  const uid = [client, app || 'preview', user || 'guest'].join(':')
  const signed = new URLSearchParams()
  for (const [key, value] of params) if (key === 'sign' || key.startsWith('vk_')) signed.append(key, value)
  return {
    sdk: {
      vkEmbedded: client === 'vk' && (embedded || window.self !== window.top || signed.size > 0 || !!user || !!app),
      createAccount() {
        if (import.meta.env.RG_CHANNEL) {
          if (!embedded || import.meta.env.RG_CHANNEL !== client + '-game') throw Error('Wrong game wrapper')
        } else if (!embedded && window.self === window.top && !signed.size && !user && !app) return new WebAccount(this)
        const order = orders ? (item) => call('VKWebAppShowOrderBox', { type: 'item', item }, 120000) : null
        return new VKAccount(this, uid, ready ? signed.toString() : '', order)
      },
      deviceInfo: { isMobile: () => bridge.isWebView() || /mobile|android|iphone|ipad/i.test(platform) },
      onOffersReady,
      adv,
    },
    onVisibility(listener) {
      notify = listener
      listener(hidden)
    },
  }
}
