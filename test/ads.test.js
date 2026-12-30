import test from 'node:test'
import assert from 'node:assert/strict'
import { createAds } from '../src/ads.js'

function clock(t) {
  t.mock.timers.enable({ apis: ['Date', 'setTimeout'], now: 1000 })
  return (ms) => t.mock.timers.tick(ms)
}

function setup(overrides = {}) {
  const pauses = [],
    requests = [],
    banners = []
  function request({ callbacks }) {
    requests.push(callbacks)
  }
  const ads = createAds(
    {
      showRewardedVideo: request,
      showFullscreenAdv: request,
      showBannerAdv() {
        banners.push(true)
      },
      hideBannerAdv() {
        banners.push(false)
      },
      ...overrides,
    },
    (reason, value) => pauses.push([reason, value]),
  )
  return { ads, pauses, requests, banners }
}

const blocked = [['ad', true]]
const released = [
  ['ad', true],
  ['ad', false],
]

test('unavailable and disabled ads never simulate a view or grant a reward', async (t) => {
  const tick = clock(t)
  let grants = 0
  const sessions = [undefined, {}, { showRewardedVideo: null }].map((adv) => createAds(adv, assert.fail))
  const { ads, pauses, requests, banners } = setup()
  ads.banner(true)
  ads.setDisabled(true)
  assert.deepEqual(banners, [false, true, false])
  sessions.push(ads)
  tick(100000)
  for (const session of sessions) {
    session.banner(true)
    assert.equal(await session.rewarded(() => grants++), false)
    assert.equal(await session.interstitial(), undefined)
  }
  assert.equal(grants, 0)
  assert.deepEqual(requests, [])
  assert.deepEqual(pauses, [])
  assert.equal(banners.at(-1), false)
})

test('reward is synchronous and unique, successful request promise does not end playback', async (t) => {
  const tick = clock(t)
  let callbacks,
    grants = 0
  const { ads, pauses } = setup({
    async showRewardedVideo(request) {
      callbacks = request.callbacks
    },
  })
  const watching = ads.rewarded(() => grants++)
  await Promise.resolve()
  assert.deepEqual(pauses, blocked)
  callbacks.onOpen()
  tick(120000)
  assert.deepEqual(pauses, blocked)
  assert.equal(grants, 0)
  callbacks.onRewarded()
  assert.equal(grants, 1)
  callbacks.onRewarded()
  assert.deepEqual(pauses, blocked)
  callbacks.onClose()
  callbacks.onClose()
  callbacks.onRewarded()
  callbacks.onError()
  assert.equal(await watching, true)
  assert.equal(grants, 1)
  assert.deepEqual(pauses, released)
})

test('skips, errors and late callbacks cannot credit a new request or unblock it early', async () => {
  const { ads, requests, pauses } = setup()
  let grants = 0
  const first = ads.rewarded(() => grants++)
  requests[0].onOpen()
  requests[0].onClose(true)
  assert.equal(await first, false)
  const second = ads.rewarded(() => grants++)
  requests[0].onRewarded()
  requests[0].onError()
  requests[0].onClose()
  assert.equal(grants, 0)
  assert.deepEqual(pauses, [...released, ...blocked])
  requests[1].onError()
  requests[1].onRewarded()
  requests[1].onClose()
  assert.equal(await second, false)
  assert.equal(grants, 0)
  assert.deepEqual(pauses, [...released, ...released])
})

test('already granted reward survives a terminal error, even when onOpen is absent', async () => {
  const { ads, requests, pauses } = setup()
  let grants = 0
  const pending = ads.rewarded(() => grants++)
  requests[0].onRewarded()
  assert.equal(grants, 1)
  requests[0].onError()
  requests[0].onClose()
  assert.equal(await pending, true)
  assert.deepEqual(pauses, released)
})

test('throws, rejections and silent requests release the game before playback', async (t) => {
  const tick = clock(t)
  for (const showRewardedVideo of [
    () => {
      throw new Error('offline')
    },
    () => Promise.reject(new Error('offline')),
    () => {},
  ]) {
    const { ads, pauses } = setup({ showRewardedVideo })
    const result = ads.rewarded(assert.fail)
    await Promise.resolve()
    tick(20000)
    assert.equal(await result, false)
    assert.deepEqual(pauses, released)
  }
})

test('rejection after onOpen and disabling ads cannot unpause a playing video', async (t) => {
  const tick = clock(t)
  let callbacks
  const { ads, pauses } = setup({
    showRewardedVideo(request) {
      callbacks = request.callbacks
      callbacks.onOpen()
      return Promise.reject(new Error('wrapper failure'))
    },
  })
  const result = ads.rewarded(assert.fail)
  ads.setDisabled(true)
  await Promise.resolve()
  tick(180000)
  assert.deepEqual(pauses, blocked)
  callbacks.onClose()
  assert.equal(await result, false)
  assert.deepEqual(pauses, released)
})

test('interstitial waits 90s from start and from the end of any fullscreen view, with no overlap', async (t) => {
  const tick = clock(t)
  const { ads, requests, banners, pauses } = setup()
  tick(89999)
  await ads.interstitial()
  assert.equal(requests.length, 0)
  tick(1)
  ads.banner(true)
  const interstitial = ads.interstitial()
  assert.deepEqual(banners, [false, true, false])
  assert.deepEqual(pauses, blocked)
  assert.equal(requests[0].onRewarded, undefined)
  requests[0].onOpen()
  assert.equal(await ads.rewarded(assert.fail), false)
  await ads.interstitial()
  tick(5000)
  assert.equal(requests.length, 1)
  requests[0].onClose(true)
  assert.equal(await interstitial, undefined)
  tick(89999)
  await ads.interstitial()
  assert.equal(requests.length, 1)
  const reward = ads.rewarded(() => {})
  requests[1].onOpen()
  tick(5000)
  assert.equal(await ads.rewarded(assert.fail), false)
  await ads.interstitial()
  requests[1].onRewarded()
  requests[1].onClose()
  assert.equal(await reward, true)
  tick(89999)
  await ads.interstitial()
  assert.equal(requests.length, 2)
  tick(1)
  const next = ads.interstitial()
  assert.equal(requests.length, 3)
  requests[2].onClose(false)
  await next
  assert.deepEqual(pauses, [...released, ...released, ...released])
})

test('a late banner show is promptly hidden when exiting a menu or turning ads off', async () => {
  for (const disable of [true, false]) {
    let resolveShow
    const events = []
    const { ads } = setup({
      showBannerAdv() {
        events.push('show')
        return new Promise((resolve) => {
          resolveShow = resolve
        })
      },
      hideBannerAdv() {
        events.push('hide')
        return { stickyAdvIsShowing: false }
      },
    })
    await Promise.resolve()
    ads.banner(true)
    ads.banner(true)
    if (disable) ads.setDisabled(true)
    else ads.banner(false)
    assert.deepEqual(events, ['hide', 'show', 'hide'])
    resolveShow({ stickyAdvIsShowing: true })
    await Promise.resolve()
    assert.deepEqual(events, ['hide', 'show', 'hide', 'hide'])
  }
})

test('banner API failures do not interrupt play or expose a rejected promise', async () => {
  const { ads, pauses } = setup({
    showBannerAdv() {
      throw new Error('unavailable')
    },
    hideBannerAdv() {
      return Promise.reject(new Error('unavailable'))
    },
  })
  ads.banner(true)
  ads.banner(false)
  ads.setDisabled(true)
  await new Promise((resolve) => setImmediate(resolve))
  assert.deepEqual(pauses, [])
})

test('disabling interstitials prevents even a late SDK request but keeps rewarded video', async t => {
  const tick = clock(t)
  const calls = []
  const ads = createAds({
    showFullscreenAdv({callbacks}) { calls.push('auto'); callbacks.onClose() },
    showRewardedVideo({callbacks}) { callbacks.onRewarded(); callbacks.onClose() },
  }, () => {}, { interstitials: false })
  tick(91000)
  await ads.interstitial()
  assert.equal(await ads.rewarded(() => calls.push('reward')), true)
  assert.deepEqual(calls, ['reward'])
})
