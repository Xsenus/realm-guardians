import { WebAccount } from './vk-account.js'
import './vk.css'

// Standalone site only. A social launch must not open a saved site session.
export function connectWeb() {
  return {
    sdk: {
      createAccount() {
        const keys = new URLSearchParams(location.search).keys()
        if (window.self !== window.top || window.AndroidBridge || window.ReactNativeWebView ||
            [...keys].some(key => key === 'sign' || key.startsWith('vk_'))) throw Error('Wrong game wrapper')
        return new WebAccount(this)
      },
    },
    onVisibility(listener) { listener(false) },
  }
}
