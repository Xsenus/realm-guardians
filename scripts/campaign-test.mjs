import { astralOrders, skies } from '../src/astral.js'
import { orders } from '../src/elements.js'
import { showcase } from './showcase.mjs'
// Real Chromium, production web bundle. Only local test pages get initial
// save data. No shortcuts, QA controls or grants ship in the game.
import { launchBrowser, serveBuild } from './browser.mjs'
import assert from 'node:assert/strict'
import { mkdirSync } from 'node:fs'
import { run } from './strategy.mjs'
import plans from './plans.mjs'
import { snapshot, restore } from '../src/save.js'
import { Game } from '../src/game.js'
import { allRivals as rivals } from '../src/rivals.js'
const browser = await launchBrowser(['--enable-unsafe-swiftshader'])
mkdirSync('test-results', { recursive: true })
const errors = []
const manual = process.argv.includes('--screenshots')
const atEnd = (i) => {
  let last
  const result = run(i, plans[i])
  run(i, plans[i], true, null, (g, w) => {
    if (w === g.level.waves && g.frames === Math.round(result.seconds * 60) - 14) last = snapshot(g)
  })
  assert.ok(last)
  return last
}
async function open(data, width = 1280, height = 720, mobile = false, animate = false) {
  const p = await browser.newPage({
    viewport: { width, height },
    deviceScaleFactor: mobile ? 2 : 1,
    hasTouch: mobile,
    isMobile: mobile,
    reducedMotion: animate ? 'no-preference' : 'reduce',
  })
  p.on('pageerror', (e) => {
    console.log('ERROR', e.message)
    errors.push(e.message)
  })
  p.on('console', (e) => {
    if (e.type() === 'error') errors.push(e.text())
  })
  p.setDefaultTimeout(45000)
  await serveBuild(p, 'https://game.test', 'dist', errors)
  await p.addInitScript(
    ({ data, manual }) => {
      Date.now = () => Date.UTC(2027, 0, 3)
      if (manual) {
        // Camera transitions reset their time origin using performance.now().
        // Keep it on the same timeline as RAF even on slow software renderers.
        const list = []
        let time = performance.now()
        performance.now = () => time
        window.requestAnimationFrame = (f) => list.push(f)
        window.step = (ms = 80) => {
          time += ms
          for (const fn of list.splice(0)) fn(time)
        }
      }
      if (sessionStorage.seeded) return
      sessionStorage.seeded = 1
      if (data) {
        localStorage.setItem('realm-battle-v1', JSON.stringify(data))
        localStorage.setItem('realm-stars', JSON.stringify(Array(data.index).fill(3)))
      }
    },
    { data, manual: manual || animate },
  )
  await p.goto('https://game.test/index.html')
  await p.waitForSelector('#boot', { state: 'detached' })
  return p
}
const click = (p, selector) => p.locator(selector).click()
const stored = (p, key) => p.evaluate((name) => JSON.parse(localStorage.getItem(name)), key)
const cap = async (p, name) => {
  await p.waitForTimeout(350)
  await p.screenshot({ path: 'test-results/' + name + '.jpg', quality: 93 })
}
async function resizeFrame(p, width, height) {
  await p.setViewportSize({ width, height })
  // With a manual frame clock, wait for the actual resize event before
  // sampling the camera, the terrain cache and the particle layer.
  await p.waitForFunction(() => {
    window.step(0)
    const terrain = document.querySelector('#game').previousElementSibling
    // The flyover samples the terrain at higher resolution than the live layers.
    return [...document.querySelectorAll('body > canvas')].every(canvas => {
      const density = canvas === terrain && !document.querySelector('#intro').hidden
        ? Math.min(2, 2200 / Math.max(innerWidth, innerHeight)) : 1
      return canvas.width === Math.floor(innerWidth * density) &&
        canvas.height === Math.floor(innerHeight * density)
    })
  }, null, { polling: 50 })
}
const camera = p => p.locator('#game').evaluate(canvas => canvas.previousElementSibling.style.transform)
async function checkIntro() {
  const p = await open(null, 960, 600, false, true)
  assert.ok(await p.isVisible('#skipIntro'))
  assert.equal(await p.textContent('#introTitle strong'), 'Изумрудный лес')
  assert.equal(await p.isVisible('#hint'), false)
  assert.ok(await p.locator('#hud').evaluate(hud => hud.inert && hud.hidden))
  const portal = await camera(p)
  assert.match(portal, /translate.*scale/)
  const initial = await stored(p, 'realm-battle-v1')
  await p.keyboard.press('Digit1')
  await p.keyboard.press('KeyF')
  await p.evaluate(() => {
    for (let i = 0; i < 7; i++) window.step(250)
  })
  const road = await camera(p)
  assert.notEqual(road, portal)
  assert.equal(await p.textContent('#speed'), '1×')
  await p.evaluate(() => {
    window.dispatchEvent(new Event('blur'))
    for (let i = 0; i < 24; i++) window.step(250)
  })
  assert.equal(await camera(p), road)
  await p.evaluate(() => window.dispatchEvent(new Event('focus')))
  await resizeFrame(p, 390, 844)
  assert.ok(await p.isVisible('#skipIntro'))
  await p.evaluate(() => {
    for (let i = 0; i < 8; i++) window.step(250)
  })
  assert.notEqual(await camera(p), road)
  assert.equal(await p.isVisible('#launch'), false)
  await cap(p, 'intro-castle')
  await p.evaluate(() => {
    for (let i = 0; i < 6; i++) window.step(250)
  })
  assert.ok(await p.isHidden('#skipIntro'))
  assert.equal(await camera(p), '')
  assert.ok(await p.isVisible('#hint[data-coach]'))
  assert.ok(await p.isVisible('#launch'))
  assert.deepEqual(await stored(p, 'realm-battle-v1'), initial)
  await p.evaluate(() => document.querySelector('#pause').click())
  await p.keyboard.press('Escape')
  assert.ok(await p.isHidden('#intro'))
  await p.reload()
  await p.waitForSelector('#boot', { state: 'detached' })
  assert.ok(await p.isHidden('#intro'))
  await p.close()
  console.log('PASS · full flyover, input lock, background pause, rotation, tutorial and no replay on resume')
}
async function checkBoss() {
  const before = new Map()
  run(0, plans[0], true, null, game => {
    if (game.queue[0] === 'boss' && game.timer <= .08 && !before.has(game.wave))
      before.set(game.wave, snapshot(game))
  })
  const [first, next] = before.values()
  assert.ok(restore(first) && restore(next))
  const resume = p => p.evaluate(() => {
    document.querySelector('.pause .primary').click()
    document.querySelector('#speed').click()
    document.querySelector('#speed').click()
    window.step(250)
  })
  const p = await open(first, 960, 600, false, true)
  await resume(p)
  assert.ok(await p.isVisible('#intro.bossEntrance #skipIntro'))
  assert.ok(await p.locator('#hud').evaluate(hud => hud.inert && hud.hidden))
  const opacity = () => p.locator('#introTitle').evaluate(el => getComputedStyle(el).opacity)
  assert.equal(await opacity(), '0')
  const checkpoint = await stored(p, 'realm-battle-v1')
  assert.equal(checkpoint.spawned, first.spawned + 1)
  assert.equal(checkpoint.enemies.filter(e => e.type === 'boss').length, 1)
  assert.ok(restore(checkpoint))
  const initial = await camera(p)
  await p.evaluate(() => {
    for (let i = 0; i < 8; i++) window.step(250)
  })
  assert.notEqual(await camera(p), initial)
  assert.equal(await opacity(), '1')
  assert.equal(await p.textContent('#introTitle strong'), 'Громар Камнелом')
  await cap(p, 'boss-gate')
  await resizeFrame(p, 390, 844)
  await cap(p, 'boss-portrait')
  await p.evaluate(() => {
    window.dispatchEvent(new Event('blur'))
    window.dispatchEvent(new Event('focus'))
  })
  assert.deepEqual(await stored(p, 'realm-battle-v1'), checkpoint)
  await p.keyboard.press('Space')
  assert.ok(await p.isHidden('#intro'))
  assert.ok(await p.locator('#hud').evaluate(hud => !hud.inert && !hud.hidden))
  assert.equal(await p.textContent('#speed'), '3×')
  assert.equal(await camera(p), '')
  await p.reload()
  await p.waitForSelector('#boot', { state: 'detached' })
  await resume(p)
  assert.ok(await p.isHidden('#intro'))
  await p.close()

  const full = await open(first, 390, 844, false, true)
  await resume(full)
  assert.ok(await full.isVisible('#skipIntro'))
  await full.evaluate(() => {
    for (let i = 0; i < 16; i++) window.step(250)
  })
  assert.ok(await full.isHidden('#intro'))
  assert.equal(await camera(full), '')
  assert.equal(await full.textContent('#speed'), '3×')
  await full.close()

  const later = await open(next, 960, 600, false, true)
  await resume(later)
  assert.ok(await later.isHidden('#intro'))
  assert.match(await later.textContent('#toast'), /Вожак · Рагнар/)
  await later.close()
  const reduced = await open(first)
  await click(reduced, '.pause .primary')
  await reduced.waitForSelector('#toast')
  assert.match(await reduced.textContent('#toast'), /Вожак · Громар/)
  assert.ok(await reduced.isHidden('#intro'))
  await reduced.close()
  console.log('PASS · boss reveal at 3×, frozen battle, rotation, skip, resume, full scene and name-only alerts')
}
function beforeBossKill(index, nth = 1, style = plans[index]) {
  let frame, battle, kills = 0
  run(index, style, true, null, game => {
    game.emit = (key, unit) => {
      if (key === 'kill' && unit.type === 'boss' && ++kills === nth) frame = game.frames
    }
  })
  run(index, style, true, null, game => {
    if (game.frames === frame - 3) battle = snapshot(game)
  })
  assert.ok(restore(battle))
  return battle
}
async function checkBossFall() {
  const first = beforeBossKill(0)
  const p = await open(first, 960, 600, false, true)
  await p.evaluate(() => {
    document.querySelector('.pause .primary').click()
    document.querySelector('#speed').click()
    document.querySelector('#speed').click()
    window.step(250)
  })
  assert.ok(await p.isVisible('#intro.bossDefeat #skipIntro'))
  assert.ok(await p.isHidden('#hud'))
  const after = await stored(p, 'realm-battle-v1')
  const expected = restore(first)
  for (let i = 0; i < 3; i++) expected.update(1 / 60)
  assert.deepEqual(after, snapshot(expected))
  assert.equal(after.gold, first.gold + 50)
  assert.equal(after.kills, first.kills + 1)
  const initial = await camera(p)
  await p.evaluate(() => {
    for (let i = 0; i < 4; i++) window.step(250)
  })
  assert.notEqual(await camera(p), initial)
  await cap(p, 'boss-topple')
  await resizeFrame(p, 390, 844)
  await p.evaluate(() => {
    for (let i = 0; i < 3; i++) window.step(250)
    window.dispatchEvent(new Event('blur'))
    window.step(250)
    window.dispatchEvent(new Event('focus'))
  })
  assert.equal(await p.textContent('#introTitle strong'), 'Вожак повержен')
  assert.equal(await p.textContent('#introTitle small'), '+50')
  assert.equal(await p.locator('#introTitle').evaluate(el => getComputedStyle(el).opacity), '1')
  assert.deepEqual(await stored(p, 'realm-battle-v1'), after)
  await cap(p, 'boss-debris')
  await click(p, '#skipIntro')
  assert.equal(await camera(p), '')
  assert.equal(await p.textContent('#speed'), '3×')
  assert.ok(await p.locator('#hud').evaluate(hud => !hud.inert && !hud.hidden))
  await p.reload()
  await p.waitForSelector('#boot', { state: 'detached' })
  await p.evaluate(() => {
    document.querySelector('.pause .primary').click()
    window.step(100)
  })
  assert.ok(await p.isHidden('#intro'))
  assert.equal(await p.textContent('#gold'), String(after.gold))
  await p.close()

  // A different defence leaves the first boss alone at the end of wave 5.
  const wave = beforeBossKill(0, 1, 1)
  const next = await open(wave, 390, 844, false, true)
  await next.evaluate(() => {
    document.querySelector('.pause .primary').click()
    window.step(100)
  })
  assert.ok(await next.isVisible('#intro.bossDefeat'))
  const ready = await stored(next, 'realm-battle-v1')
  assert.equal(ready.phase, 'ready')
  assert.equal(ready.gold, wave.gold + 50 + 45)
  assert.equal(ready.intermission, 420)
  await next.keyboard.press('Escape')
  assert.ok(await next.isVisible('#launch'))
  assert.match(await next.textContent('#toast'), /45 монет/)
  assert.equal(await camera(next), '')
  await next.close()

  // On map 2 the ordinary boss closes wave 5 on the board. The
  // cutscene is reserved for the lord, but the reward must still show.
  const early = beforeBossKill(1)
  const ordinary = await open(early, 390, 844, false, true)
  await ordinary.evaluate(() => {
    document.querySelector('.pause .primary').click()
    window.step(100)
  })
  assert.ok(await ordinary.isHidden('#intro'))
  assert.ok(await ordinary.isVisible('#launch'))
  assert.match(await ordinary.textContent('#toast'), /45 монет/)
  assert.equal(await ordinary.textContent('#gold'), String(early.gold + 95))
  await ordinary.close()

  // The second boss of wave 4 on map 11 falls on the board after a reload.
  const second = beforeBossKill(10, 2)
  const later = await open(second, 960, 600, false, true)
  await later.evaluate(() => {
    document.querySelector('.pause .primary').click()
    window.step(100)
  })
  assert.ok(await later.isHidden('#intro'))
  assert.ok(await later.isVisible('#launch'))
  assert.equal(await later.textContent('#gold'), String(second.gold + 95))
  await later.evaluate(() => {
    for (let i = 0; i < 6; i++) window.step(200)
  })
  assert.equal(await camera(later), '')
  await later.close()
  console.log('PASS · boss deaths during battle and at wave end, one reward, paused timers, skip, rotation and reload')
}
async function checkCelebration() {
  const p = await open({ ...atEnd(0), lives: 10 }, 960, 600, false, true)
  await p.evaluate(() => {
    document.querySelector('.pause .primary').click()
    document.querySelector('#speed').click()
    document.querySelector('#speed').click()
    window.step(250)
  })
  assert.equal((await stored(p, 'realm-stars'))[0], 2)
  assert.equal(await stored(p, 'realm-battle-v1'), null)
  assert.equal((await stored(p, 'realm-records'))[0].wins, 1)
  assert.ok(await p.isVisible('#intro.bossDefeat'))
  assert.ok(await p.isHidden('#modal'))
  await p.evaluate(() => {
    for (let i = 0; i < 12; i++) window.step(250)
  })
  assert.ok(await p.isHidden('#intro'))
  assert.ok(await p.locator('#hud.celebrating').evaluate(hud => hud.inert))
  await p.keyboard.press('Escape')
  await p.keyboard.press('Space')
  await p.evaluate(() => {
    for (let i = 0; i < 6; i++) window.step(250)
  })
  assert.equal(await p.isVisible('#modal'), false)
  assert.match(await camera(p), /translate.*scale/)
  await cap(p, 'fireworks')
  await resizeFrame(p, 390, 844)
  await p.evaluate(() => {
    window.step(250)
    window.step(200)
  })
  // Sample just the effects layer. All three bursts should still be above
  // the keep after the phone rotates, well before the stars appear.
  const bursts = await p.locator('#fx').evaluate(canvas => {
    const { width, height } = canvas
    const { data } = canvas.getContext('2d').getImageData(0, 0, width, Math.floor(height / 2))
    const bright = [0, 0, 0]
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] > 170 && Math.max(data[i], data[i + 1], data[i + 2]) > 200)
        bright[Math.floor((i / 4 % width) * 3 / width)]++
    }
    return bright
  })
  assert.ok(bursts.every(n => n > 10))
  await cap(p, 'portrait-fireworks')
  await resizeFrame(p, 960, 600)
  await p.evaluate(() => {
    window.step(250)
    window.step(250)
  })
  assert.equal(await p.isVisible('#modal'), false)
  await p.evaluate(() => window.step(200))
  assert.ok(await p.isVisible('.won.reveal'))
  assert.equal(await p.locator('.won .stars .dim').count(), 1)
  assert.deepEqual(await p.locator('.won .stars small').allTextContents(), ['Победа', '10+ жизней', '20 жизней'])
  assert.match(await p.textContent('.won .starTip'), /До третьей звезды не хватило 10 жизней/)
  assert.equal(await p.locator('.won .resultStats .best').count(), 1)
  const delays = await p.locator('.won .earned svg').evaluateAll(list =>
    list.map(el => parseFloat(getComputedStyle(el).animationDelay)))
  assert.equal(delays.length, 2)
  assert.ok(delays[0] > 0 && delays[1] > delays[0])
  await p.waitForTimeout(1400)
  await cap(p, 'two-stars')
  await resizeFrame(p, 568, 320)
  assert.ok(await p.locator('.won .sheet').evaluate(sheet =>
    sheet.scrollHeight <= sheet.clientHeight + 1 && sheet.scrollWidth <= sheet.clientWidth + 1))
  await cap(p, 'landscape-victory')
  await p.evaluate(() => document.querySelector('.won [data-action="2"]').click())
  await p.waitForSelector('.campaign .x')
  await p.evaluate(() => document.querySelector('.campaign .x').click())
  assert.ok(await p.isVisible('.won:not(.reveal)'))
  assert.equal((await stored(p, 'realm-records'))[0].wins, 1)
  await p.evaluate(() => document.querySelector('.won .primary').click())
  await p.waitForSelector('#modal', { state: 'hidden' })
  await p.evaluate(() => window.step())
  assert.ok(await p.isVisible('#skipIntro'))
  await p.keyboard.press('Space')
  assert.ok(await p.isVisible('#launch'))
  assert.equal(await p.textContent('#level small'), 'Уровень 2')
  assert.ok(await p.locator('#hud:not(.celebrating)').evaluate(hud => !hud.inert))
  assert.equal(await camera(p), '')
  await p.close()
  console.log('PASS · immediate save, fireworks at 3×, rotation, two stars, no repeat and camera reset')
}
async function checkDefeat() {
  const game = new Game(0)
  game.start()
  game.lives = 1
  game.spawn(game.queue.shift())
  game.enemies[0].d = game.road.len - .56
  const battle = snapshot(game)
  const p = await open(battle, 960, 600, false, true)
  await p.evaluate(() => {
    document.querySelector('.pause .primary').click()
    document.querySelector('#speed').click()
    document.querySelector('#speed').click()
    window.step(100)
  })
  assert.ok(await p.locator('#hud.falling').evaluate(hud => hud.inert))
  assert.equal(await stored(p, 'realm-battle-v1'), null)
  assert.equal((await stored(p, 'realm-records'))[0].defeats, 1)
  assert.equal((await stored(p, 'realm-stars'))[0], 0)
  await p.keyboard.press('Escape')
  await p.keyboard.press('Space')
  await p.evaluate(() => {
    for (let i = 0; i < 3; i++) window.step(250)
  })
  assert.equal(await p.isVisible('#modal'), false)
  await resizeFrame(p, 390, 844)
  await p.evaluate(() => {
    for (let i = 0; i < 3; i++) window.step(250)
  })
  assert.equal(await p.isVisible('#modal'), false)
  await cap(p, 'castle-ruins')
  await p.evaluate(() => window.step(180))
  await p.waitForSelector('.lost.reveal')
  assert.equal(await p.locator('.lost .stars').count(), 0)
  assert.match(await p.textContent('.defeatAdvice b'), /Гоблин/)
  const advice = await p.textContent('.defeatAdvice p')
  assert.match(advice, /Стрелок.*60 монет/)
  await p.waitForTimeout(600)
  await cap(p, 'defeat')
  await resizeFrame(p, 568, 320)
  assert.ok(await p.locator('.lost .sheet').evaluate(sheet =>
    sheet.scrollHeight <= sheet.clientHeight + 1 && sheet.scrollWidth <= sheet.clientWidth + 1))
  await cap(p, 'landscape-defeat')
  await p.evaluate(() => document.querySelector('.lost [data-action="1"]').click())
  await p.waitForSelector('.campaign .x')
  await p.evaluate(() => document.querySelector('.campaign .x').click())
  assert.ok(await p.isVisible('.lost:not(.reveal)'))
  assert.equal(await p.textContent('.defeatAdvice p'), advice)
  assert.equal((await stored(p, 'realm-records'))[0].defeats, 1)
  await p.evaluate(() => document.querySelector('.lost .primary').click())
  await p.waitForSelector('#modal', { state: 'hidden' })
  assert.ok(await p.isVisible('#skipIntro'))
  await p.keyboard.press('Escape')
  await p.evaluate(() => window.step())
  assert.ok(await p.isVisible('#launch'))
  assert.equal(await camera(p), '')
  assert.equal(await p.textContent('#lives'), '20')
  assert.ok(await p.locator('#hud:not(.falling)').evaluate(hud => !hud.inert))
  await cap(p, 'castle-restored')
  await p.close()

  const reduced = await open({ ...battle, towers: [] }, 320, 568, true)
  await click(reduced, '.pause .primary')
  await reduced.waitForSelector('.lost')
  assert.equal(await reduced.locator('.reveal, .falling').count(), 0)
  assert.match(await reduced.textContent('.defeatAdvice p'), /Поставьте Стрелка/)
  await cap(reduced, 'defeat-reduced')
  await reduced.close()
  console.log('PASS · collapse, single save, rotation, breach advice, map return, retry and reduced motion')
}
async function checkProgress() {
  let p = await open(null)
  assert.ok(await p.isHidden('#intro'))
  await click(p, '#level')
  assert.equal(await p.locator('[data-lvl]:enabled').count(), 1)
  await click(p, '#chapter')
  await click(p, '[data-chapter="9"]')
  assert.equal(await p.locator('[data-lvl]:enabled').count(), 0)
  await click(p, '.campaign .x')
  await click(p, '[data-type=archer]')
  await p.mouse.click(700, 223)
  await p.waitForFunction(() => document.querySelector('#gold').textContent === '180')
  await p.mouse.click(700, 223)
  await click(p, '#upgrade')
  await click(p, '#upgrade')
  await click(p, '[data-mod="1"]')
  const save = await stored(p, 'realm-battle-v1')
  assert.equal(save.towers.at(-1).mod, 1)
  await p.reload()
  await p.waitForSelector('#boot', { state: 'detached' })
  assert.equal((await stored(p, 'realm-battle-v1')).towers.at(-1).mod, 1)
  await p.setViewportSize({ width: 375, height: 667 })
  await click(p, '#swap')
  assert.equal(await p.locator('.card:visible').count(), 4)
  assert.ok(await p.isVisible('[data-type=solar]'))
  await p.close()
  p = await open(atEnd(0))
  await click(p, '.pause .primary')
  await p.waitForSelector('.dialog.won')
  assert.equal(await p.locator('.reveal, .celebrating').count(), 0)
  assert.equal((await stored(p, 'realm-stars'))[0], 3)
  assert.match(await p.textContent('.won .reward'),/Яд I/)
  assert.match(await p.textContent('.won .reward'),/Лёд II/)
  assert.equal(await p.locator('.card.locked').count(),15)
  await click(p, '.won [data-action="2"]')
  assert.equal(await p.locator('[data-lvl]:enabled').count(), 2)
  await click(p, '#statsTab')
  await cap(p, 'records')
  await click(p, '.campaign .x')
  assert.equal((await stored(p, 'realm-records'))[0].wins, 1)
  await click(p, '.won .primary')
  await p.waitForFunction(() => document.querySelector('#level small').textContent === 'Уровень 2')
  await p.reload()
  await p.waitForSelector('#boot', { state: 'detached' })
  assert.equal(await p.textContent('#level small'), 'Уровень 2')
  assert.equal((await stored(p, 'realm-records'))[0].wins, 1)
  // Inject after pagehide has saved the previous battle, before boot reads it.
  await p.addInitScript(data => {
    if (sessionStorage.replayed) return
    sessionStorage.replayed = 1
    localStorage.setItem('realm-battle-v1', JSON.stringify(data))
  }, { ...atEnd(0), lives: 9 })
  await p.reload()
  await p.waitForSelector('#boot', { state: 'detached' })
  await click(p, '.pause .primary')
  await p.waitForSelector('.won')
  assert.equal(await p.locator('.won .earned').count(), 1)
  assert.match(await p.textContent('.won .starTip'), /3 из 3 звёзд/)
  assert.equal((await stored(p, 'realm-stars'))[0], 3)
  assert.equal((await stored(p, 'realm-records'))[0].wins, 2)
  await click(p, '.won .primary')
  await p.waitForFunction(() => document.querySelector('#level small').textContent === 'Уровень 2')
  // An unreadable statistics key should not erase valid stars or lock level 2.
  await p.addInitScript(() => localStorage.setItem('realm-records', '{'))
  await p.reload()
  await p.waitForSelector('#boot', { state: 'detached' })
  assert.equal(await p.textContent('#level small'), 'Уровень 2')
  await click(p, '#level')
  assert.equal(await p.locator('[data-lvl]:enabled').count(), 2)
  await p.close()
  p = await open(atEnd(99), 390, 844, true)
  await click(p, '.pause .primary')
  await p.waitForSelector('.dialog.won')
  assert.ok((await p.textContent('.won')).includes('Вся кампания пройдена'))
  assert.ok(!(await p.textContent('.won')).includes('Следующий уровень'))
  assert.equal((await stored(p, 'realm-stars')).filter((x) => x === 3).length, 100)
  await cap(p, 'final-victory')
  await p.reload()
  await p.waitForSelector('#boot', { state: 'detached' })
  await click(p, '#level')
  assert.equal((await p.textContent('.campaign .kicker')).replaceAll(' ', ''), 'Карты100/100·Звёзды300/300')
  const final = (await stored(p, 'realm-records'))[99]
  assert.equal(final.clean, 1)
  assert.equal(final.lordWins, 1)
  assert.ok(final.lordBest > 0)
  await click(p, '#lordBook')
  await click(p, '#rankTab')
  const rows = p.locator('[data-ranked]')
  assert.equal(await rows.count(), 20)
  assert.equal(await p.textContent('.rankPages b'),'1–20 / 10240')
  await click(p,'#rankNext')
  assert.equal(await p.textContent('.rankPages b'),'21–40 / 10240')
  await click(p,'#rankPrev')
  assert.equal(await rows.first().getAttribute('data-ranked'), '19')
  assert.ok((await rows.first().textContent()).includes((final.lordBest / 60).toFixed(2)))
  await cap(p, 'lord-ranking')
  await click(p, '[data-filter="pending"]')
  assert.equal(await p.textContent('.rankPages b'),'1–20 / 10239')
  await p.selectOption('#rankSort','map')
  await p.selectOption('#rankGroup','7')
  await p.fill('#rankSearch','100')
  assert.equal(await rows.first().getAttribute('data-ranked'),'639')
  await rows.first().click()
  assert.match(await p.textContent('#lordDetail'),/Архимаг затмения/)
  assert.ok(await p.isDisabled('#challenge'))
  await p.keyboard.press('Escape')
  assert.equal(await p.inputValue('#rankSort'),'map')
  await p.selectOption('#rankGroup','3')
  await p.fill('#rankSearch','')
  assert.equal(await p.textContent('.rankPages b'),'1–20 / 80')
  await p.fill('#rankSearch','100')
  assert.equal(await rows.count(),1)
  assert.equal(await rows.first().getAttribute('data-ranked'),'319')
  await p.fill('#rankSearch','звездный дракон')
  assert.equal(await rows.count(),1)
  await rows.first().click()
  assert.match(await p.textContent('#lordDetail'),/Звёздный дракон/)
  await p.keyboard.press('Escape')
  assert.equal(await p.inputValue('#rankSearch'),'звездный дракон')
  assert.equal(await p.inputValue('#rankGroup'),'3')
  assert.equal(await rows.count(),1)
  await p.selectOption('#rankGroup','')
  await p.fill('#rankSearch','')
  await click(p, '[data-filter="won"]')
  assert.equal(await rows.count(), 1)
  await rows.first().click()
  assert.match(await p.textContent('#lordDetail'), /Пожиратель звёзд/)
  await click(p, '#titanTab')
  assert.ok(await p.isDisabled('#challenge'))
  await click(p, '#dragonTab')
  assert.ok(await p.isDisabled('#challenge'))
  await click(p, '#legendTab')
  await click(p, '[data-lord="158"]')
  assert.ok(await p.isDisabled('#challenge'))
  await click(p, '[data-lord="159"]')
  assert.match(await p.textContent('#lordDetail'), /Бесконечность/)
  assert.ok(await p.isEnabled('#challenge'))
  await click(p, '#challenge')
  await p.waitForSelector('#launch')
  const challenge = await stored(p, 'realm-battle-v1')
  assert.equal(challenge.legend, true)
  assert.equal(restore(challenge).rival.index, 159)
  await p.reload()
  await p.waitForSelector('#boot', { state:'detached' })
  assert.equal((await stored(p, 'realm-battle-v1')).legend,true)
  assert.deepEqual((await stored(p, 'realm-records'))[99], final)
  // The base seal has no crown. Keep only won challenges that can still earn one.
  await p.addInitScript(record => {
    localStorage.removeItem('realm-battle-v1')
    localStorage.setItem('realm-records', JSON.stringify({99:{
      ...record,legendWins:1,crown:1,titanWins:2,titanBest:720,dragonWins:1,dragonBest:600,
      spiderWins:1,spiderCrown:1,crabWins:1,phoenixWins:1,phoenixCrown:1,mageWins:1,mageBest:660,
    }}))
  },final)
  await p.reload()
  await p.waitForSelector('#boot', { state:'detached' })
  await click(p,'#level')
  await click(p,'#lordBook')
  await click(p,'#rankTab')
  await click(p,'[data-filter="uncrowned"]')
  assert.match(await p.textContent('#rankCrowns'), /3\/10160/)
  assert.equal(await rows.count(),4)
  assert.equal(await rows.first().getAttribute('data-ranked'),'239')
  await p.selectOption('#rankSort','time')
  assert.deepEqual(await rows.evaluateAll(items=>items.map(item=>item.dataset.ranked)),['319','639','239','479'])
  await click(p,'#rankHall')
  assert.equal(await p.locator('.podium img').count(),3)
  assert.ok(await p.locator('.podium img').evaluateAll(images=>images.every(img=>img.width===img.height && img.width>50)))
  assert.equal(await p.getAttribute('.podium button','data-ranked'),'319')
  await p.locator('.podium button').first().click()
  assert.equal(await p.textContent('#lordDetail h3'),rivals[319].name)
  await p.keyboard.press('Escape')
  assert.equal(await p.getAttribute('#rankHall','aria-pressed'),'true')
  await click(p,'#rankLords')
  await click(p,'[data-filter="ready"]')
  assert.equal(await p.textContent('.rankPages b'),'1–20 / 81')
  await p.fill('#rankSearch','100')
  assert.deepEqual(await rows.evaluateAll(items=>items.map(item=>item.dataset.ranked)),['719','5199'])
  assert.equal(await rows.first().getAttribute('data-ranked'),'719')
  await rows.first().click()
  assert.match(await p.textContent('#lordDetail'),/Волк пустоты/)
  assert.ok(await p.isEnabled('#challenge'))
  await p.keyboard.press('Escape')
  assert.equal(await p.getAttribute('[data-filter="ready"]','aria-pressed'),'true')
  await click(p,'#rankMaps')
  assert.equal(await p.textContent('.rankPages b'),'1–20 / 80')
  assert.equal(await rows.first().getAttribute('data-map'),'100')
  assert.match(await rows.first().textContent(),/8\/128/)
  await rows.first().click()
  assert.match(await p.textContent('#lordDetail'),/Волк пустоты/)
  await p.keyboard.press('Escape')
  assert.equal(await p.getAttribute('#rankMaps','aria-pressed'),'true')
  await click(p,'#rankLords')
  assert.equal(await p.inputValue('#rankSearch'),'100')
  await click(p,'#rankSeries')
  assert.equal(await p.textContent('.rankPages b'),'1–20 / 128')
  await click(p,'[data-series="7"]')
  assert.equal(await p.inputValue('#rankGroup'),'7')
  assert.equal(await p.getAttribute('[data-filter="won"]','aria-pressed'),'true')
  assert.equal(await rows.count(),1)
  await click(p,'#rankSeries')
  await click(p,'[data-series="8"]')
  assert.equal(await p.getAttribute('[data-filter="pending"]','aria-pressed'),'true')
  await click(p,'#clanTab')
  await click(p,'#engineTab')
  await click(p,'[data-lord="1279"]')
  assert.match(await p.textContent('#lordDetail'),/Колосс пустоты/)
  assert.ok(await p.isDisabled('#challenge'))
  await click(p,'#sunTab')
  assert.ok(await p.isVisible('#sealLesson'))
  await click(p,'#moonTab')
  await click(p,'#orcaTab')
  await click(p,'[data-lord="2559"]')
  assert.equal(await p.textContent('#lordDetail h3'),rivals[2559].name)
  assert.ok(await p.isDisabled('#challenge'))
  await click(p,'#voltTab')
  await click(p,'#voltbellTab')
  await click(p,'[data-lord="5119"]')
  assert.equal(await p.textContent('#lordDetail h3'),rivals[5119].name)
  assert.ok(await p.isDisabled('#challenge'))
  await click(p,'#astralBook')
  assert.equal(await p.textContent('#lordDetail h3'),rivals[5199].name)
  assert.ok(await p.isEnabled('#challenge'))
  await click(p,'#abyssTab')
  await click(p,'#abyssmanticoreTab')
  await click(p,'[data-lord="10239"]')
  assert.equal(await p.textContent('#lordDetail h3'),rivals[10239].name)
  assert.ok(await p.isDisabled('#challenge'))
  await p.close()
  console.log('PASS · lock, specialization, replay, stats, unlock, next level, final battle and reload')
}
// Optional full visual pass. Keep the screenshots outside the build.
async function checkRoster() {
  const p = await open(atEnd(4), 568, 320, false, true)
  const tap = selector => p.locator(selector).evaluate(b => b.click())
  mkdirSync('test-results/lords', { recursive: true })
  for (const r of [...rivals].sort((a,b) => b.index - a.index)) {
    await tap('.pause [data-action="2"]')
    await tap('#lordBook')
    if (r.astral) {
      await tap('#astralBook')
      await tap('#'+skies[r.sky].key+'Tab')
      await tap('#'+astralOrders[r.tier-64].key+'Tab')
    } else {
      if (r.tier>=8) await tap(['','#clanTab','#sunTab','#moonTab','#emberTab','#surfTab','#briarTab','#voltTab'][Math.floor(r.tier/8)])
      if (r.tier>=32) await tap('#'+orders[r.tier-32].key+'Tab')
      else if (r.tier) await tap(['','#legendTab','#titanTab','#dragonTab','#spiderTab','#crabTab','#phoenixTab','#mageTab',
        '#wolfTab', '#stagTab', '#owlTab', '#turtleTab', '#scorpionTab', '#mantisTab', '#rayTab', '#engineTab',
        '#lionTab','#bearTab','#boarTab','#crocTab','#batTab','#beeTab','#octoTab','#sharkTab',
        '#tigerTab','#pandaTab','#rhinoTab','#newtTab','#gargoyleTab','#waspTab','#squidTab','#orcaTab'][r.tier])
    }
    await tap(`[data-region="${Math.floor((r.map - 1) / 20)}"]`)
    await tap(`[data-lord="${r.index}"]`)
    await tap('.lords .primary')
    await tap('#launch')
    await p.evaluate(() => window.step(250))
    assert.equal(await p.textContent('#introTitle strong'), r.name)
    await tap('#skipIntro')
    await p.evaluate(() => {
      for (let i = 0; i < 15; i++) window.step(250)
    })
    assert.equal(await p.getAttribute('#duel', 'data-rival'), r.id)
    assert.ok(await p.isVisible('#duel'))
    const resources = await p.locator('#resources').boundingBox()
    const ward = await p.locator('#ward').boundingBox()
    assert.ok(resources.y + resources.height < ward.y && ward.x + ward.width <= 568, r.id)
    await cap(p, 'lords/' + r.id)
    if (r.tier) {
      assert.match(await p.textContent('.duelText span'), new RegExp(r.first))
      assert.equal(await p.textContent('#hint span'), r.start)
      await p.evaluate(n => { for (let i = 0; i < n; i++) window.step(250) },r.astral?2:7)
      assert.match(await p.textContent('.duelText span'), new RegExp(r.last))
      assert.equal(await p.textContent('#hint span'), r.end)
      await cap(p, 'lords/' + r.id + '-finale')
    }
    await tap('#hint button')
    assert.deepEqual(errors, [])
  }
  await p.close()
  console.log('PASS ·', rivals.length, 'lord entrances, attacks and ward positions')
}
async function checkLord() {
  let first
  run(4, plans[4], true, null, game => {
    if (!first && game.spawned === game.rivalSlot && game.timer < 0.1) first = snapshot(game)
  })
  const p = await open(first, 360, 660, false, true)
  const step = n => p.evaluate(n => { for (let i = 0; i < n; i++) window.step(250) }, n)
  const tap = selector => p.locator(selector).evaluate(b => b.click())
  await tap('.pause .primary')
  await step(1)
  assert.equal(await p.textContent('#introTitle strong'), 'Инея')
  await tap('#skipIntro')
  await step(3)
  assert.ok(await p.isEnabled('#ward'))
  const resources = await p.locator('#resources').boundingBox()
  assert.ok(resources.y + resources.height < (await p.locator('#duel').boundingBox()).y)
  await p.keyboard.press('e')
  await p.evaluate(() => window.step(0))
  assert.match(await p.textContent('.duelText span'),/Отражено/)
  const saved = await stored(p, 'realm-battle-v1')
  assert.equal(saved.duel.blocked, 1)
  assert.ok(!saved.duel.warning && restore(saved))
  await tap('#pause')
  await tap('.pause [data-action="2"]')
  await tap('#lordBook')
  assert.equal(await p.locator('[data-lord]').count(), 16)
  assert.equal(await p.locator('[data-lord]:visible').count(), 16)
  await tap('[data-region="4"]')
  assert.ok(await p.isVisible('[data-lord="79"]'))
  await tap('[data-lord="19"]')
  assert.match(await p.textContent('#lordDetail'), /Пожиратель звёзд/)
  await tap('.lords .primary')
  await tap('#launch')
  await step(1)
  await tap('#skipIntro')
  await step(38)
  assert.ok(await p.isVisible('#ward.guided'))
  await step(15)
  assert.ok(await p.isEnabled('#ward'))
  await tap('#ward')
  await tap('#spell')
  const ring = await p.locator('#guideRing').boundingBox()
  await p.mouse.click(ring.x + ring.width / 2, ring.y + ring.height / 2)
  await step(42)
  assert.match(await p.textContent('.won'), /Оберег освоен/)
  assert.deepEqual(await stored(p, 'realm-battle-v1'), saved)
  await tap('.won .primary')
  await tap('#moonTab')
  await tap('#orcaTab')
  await tap('#sealLesson')
  await tap('#launch')
  await step(1)
  await tap('#skipIntro')
  await step(30)
  assert.ok(await p.isVisible('#spell.guided'))
  await tap('#spell')
  const target = await p.locator('#guideRing').boundingBox()
  await p.mouse.click(target.x + target.width / 2, target.y + target.height / 2)
  await step(80)
  assert.match(await p.textContent('.won'), /Печать разбита/)
  assert.deepEqual(await stored(p, 'realm-battle-v1'), saved)
  await tap('.won .primary')
  await tap('#voltTab')
  await tap('#voltbellTab')
  await tap('.lords .primary')
  await tap('#launch')
  await step(1)
  await tap('#skipIntro')
  await step(54)
  assert.ok(await p.isVisible('#ward.reflect.guided'))
  assert.match(await p.textContent('.duelText span'),/Контрудар! · 0,6 с/)
  await tap('#ward')
  await tap('#spell')
  const counter = await p.locator('#guideRing').boundingBox()
  await p.mouse.click(counter.x + counter.width / 2, counter.y + counter.height / 2)
  await step(80)
  assert.match(await p.textContent('.won'), /Контрудар освоен/)
  assert.deepEqual(await stored(p, 'realm-battle-v1'), saved)
  await tap('.won .primary')
  await tap('#astralBook')
  await tap('#stasisLesson')
  await tap('#launch')
  await step(1)
  await tap('#skipIntro')
  await step(54)
  assert.ok(await p.isVisible('#ward.chill.guided'))
  await tap('#ward')
  await tap('#spell')
  const stasis = await p.locator('#guideRing').boundingBox()
  await p.mouse.click(stasis.x + stasis.width / 2, stasis.y + stasis.height / 2)
  await step(80)
  assert.match(await p.textContent('.won'), /Стазис освоен/)
  assert.deepEqual(await stored(p, 'realm-battle-v1'), saved)
  await tap('.won [data-action="2"]')
  assert.equal(await p.textContent('#duel strong'), 'Инея')
  await p.close()
  console.log('PASS · lord warning, ward hotkey, gallery, guided drill and campaign preservation')
}
async function pictures() {
  mkdirSync('promo/screenshots', { recursive: true })
  for (const mobile of [false, true]) {
    for (const [id, index, wave, seconds] of [
      [1, 0, 4, 11],
      [2, 20, 8, 14],
      [3, 99, 15, 19],
    ]) {
      let data
      run(index, plans[index], true, (g, w) => {
        if (w === wave) data = snapshot(g)
      })
      const g = restore(data)
      showcase(g)
      g.start()
      for (let i = 0; i < seconds * 60; i++) g.update(1 / 60)
      assert.equal(g.phase, 'wave')
      const p = await open(snapshot(g), mobile ? 540 : 1920, mobile ? 960 : 1080, mobile)
      await p.evaluate(async (secondPage) => {
        await document.fonts.ready
        document.querySelector('.pause .primary').click()
        if (secondPage) document.querySelector('#swap').click()
        if (
          secondPage &&
          innerHeight > innerWidth &&
          document.querySelector('#level small').textContent === 'Уровень 21'
        )
          document.querySelector('#swap').click()
        for (let i = 0; i < 6; i++) window.step(62)
      }, index > 0)
      const name = (mobile ? 'mobile' : 'desktop') + '-' + id
      await p.screenshot({ path: 'promo/screenshots/' + name + '.jpg', quality: 96 })
      console.log(name)
      await p.close()
    }
  }
}
try {
  if (process.argv.includes('--all-lords')) await checkRoster()
  else if (manual) await pictures()
  else {
    await checkIntro()
    await checkBoss()
    await checkBossFall()
    await checkCelebration()
    await checkDefeat()
    await checkProgress()
    await checkLord()
  }
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
}
