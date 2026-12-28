// Simulate the native container only in local automated tests.
export async function mockBridge(page) {
  await page.addInitScript(() => {
    window.calls = []
    window.emitVK = (type, data = {}) => window.dispatchEvent(new CustomEvent('VKWebAppEvent', { detail: { type, data } }))
    window.AndroidBridge = {}
    for (const name of ['Init', 'CheckNativeAds', 'ShowNativeAds', 'ShowOrderBox', 'ShowBannerAd', 'HideBannerAd']) {
      const method = 'VKWebApp' + name
      window.AndroidBridge[method] = async (json) => {
        const params = JSON.parse(json)
        window.calls.push(method)
        let result = { result: name !== 'ShowNativeAds' || !window.skip }
        if (name === 'ShowOrderBox') result = await window.order(params)
        setTimeout(() => window.emitVK(method + 'Result', { ...result, request_id: params.request_id }), 10)
      }
    }
  })
}
export async function click(page, selector) {
  await page.locator(selector).click()
  await page.waitForFunction(() => !document.body.inert)
}
export async function acceptVK(page) {
  await page.locator('#vkAgree').check()
  await page.locator('#vkEnter').click()
}
export async function ready(page) {
  await page.waitForSelector('#boot', { state: 'detached' })
  await page.waitForFunction(() => !document.body.inert)
}
