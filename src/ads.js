import { tr } from './locale.js'
const INTERVAL = 90_000
const OPEN_TIMEOUT = 12_000

export function createAds(adv, block, { interstitials = true } = {}) {
  let disabled = false
  let busy = false
  let nextInterstitial = Date.now() + INTERVAL
  let wantsBanner = false
  let bannerGoal

  // A slow show can complete after the player has already returned to the
  // battlefield. Hide immediately on exit and reconcile out-of-order replies.
  async function requestBanner(show, retry = true) {
    try {
      const result = show ? await adv?.showBannerAdv?.() : await adv?.hideBannerAdv?.()
      if (show !== bannerGoal && result?.stickyAdvIsShowing !== bannerGoal) {
        return requestBanner(bannerGoal)
      }
      if (retry && !bannerGoal && result?.stickyAdvIsShowing) return requestBanner(false, false)
    } catch {
      if (retry && !bannerGoal) return requestBanner(false, false)
    }
  }

  function updateBanner() {
    const show = wantsBanner && !busy && !disabled
    if (show === bannerGoal || typeof adv?.hideBannerAdv !== 'function') return
    bannerGoal = show
    requestBanner(show)
  }

  function banner(visible) {
    wantsBanner = Boolean(visible) && !disabled
    updateBanner()
  }

  function setDisabled(value) {
    disabled = Boolean(value)
    if (disabled) banner(false)
  }

  function fullscreen(method, grant) {
    if (busy || disabled || typeof adv?.[method] !== 'function') return Promise.resolve(false)
    busy = true
    updateBanner()
    return new Promise((resolve) => {
      let done = false
      let opened = false
      let rewarded = false
      let granted = false
      // Guard a request that never opens. Once a video opens, only the
      // terminal SDK callbacks may release the game behind the overlay.
      const timeout = setTimeout(() => finish(false), OPEN_TIMEOUT)
      function finish(shown) {
        if (done) return
        done = true
        clearTimeout(timeout)
        if (opened || shown) nextInterstitial = Date.now() + INTERVAL
        busy = false
        try {
          block('ad', false)
        } catch (error) {
          console.warn(tr('Ошибка при возобновлении игры', 'Could not resume the game'), error)
        }
        updateBanner()
        resolve(granted)
      }
      function onOpen() {
        if (done) return
        opened = true
        clearTimeout(timeout)
      }
      function requestFailed() {
        if (!opened) finish(false)
      }
      const callbacks = {
        onOpen,
        onError: () => finish(false),
        onClose: (shown = true) => finish(shown),
      }
      if (grant) {
        callbacks.onRewarded = () => {
          if (done || rewarded) return
          rewarded = true
          onOpen()
          try {
            grant()
            granted = true
          } catch (error) {
            console.error(tr('Не удалось начислить награду', 'Could not grant the reward'), error)
          }
        }
      }
      try {
        block('ad', true)
        // The SDK is callback-based. Some wrappers also return a promise
        // confirming the request before playback has even begun.
        Promise.resolve(adv[method]({ callbacks })).catch(requestFailed)
      } catch {
        requestFailed()
      }
    })
  }

  function rewarded(grant) {
    if (typeof grant !== 'function') return Promise.resolve(false)
    return fullscreen('showRewardedVideo', grant)
  }

  async function interstitial() {
    // This action leaves the results screen, even if no ad is eligible.
    banner(false)
    if (interstitials && Date.now() >= nextInterstitial) await fullscreen('showFullscreenAdv')
  }

  banner(false)
  return { rewarded, interstitial, banner, setDisabled }
}
