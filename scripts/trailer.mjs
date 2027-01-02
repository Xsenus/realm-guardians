// record() is stringified into src/main.js by the isolated Vite plugin below.
import {run} from './strategy.mjs'
import plans from './plans.mjs'
import {snapshot} from '../src/save.js'
// Run "node scripts/trailer.mjs" with Chromium and FFmpeg installed.
// Pass --vertical for mobile or set PREVIEW=1 to sample one frame a second.
// The recorder drives the real simulation, UI and sound engine at fixed steps.
// It is added only to an isolated temporary build, never to the playable game.
import { launchBrowser } from './browser.mjs'
import { build } from 'vite'
import { readFile, writeFile, mkdir, mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, extname } from 'node:path'
import { execFileSync } from 'node:child_process'

const vertical = process.argv.includes('--vertical')
const english = process.argv.includes('--english')
const destination = english ? 'promo/en' : 'promo'
const fps = 30
const shots = [
  { map: 1, wave: 4, start: 7, seconds: 6, order: ['3f', '4c', '6a', '5', '2'], build: [0, 'storm'] },
  {map:21,wave:8,start:9,seconds:6,spellAt:4.4},
  {map:100,wave:15,start:15,seconds:8,spellAt:6.6},
]
if(vertical){
  Object.assign(shots[0],{start:8,seconds:4})
  Object.assign(shots[1],{start:10,seconds:4,spellAt:2.75})
  Object.assign(shots[2],{start:19,seconds:4,spellAt:2.9})
}
for (const scene of shots.slice(1)) {
  run(scene.map-1,plans[scene.map-1],true,(g,w)=>{
    if (w===scene.wave) scene.checkpoint=snapshot(g)
  })
}
const duration = shots.reduce((s, t) => s + t.seconds, 0)
const work = await mkdtemp(join(tmpdir(), 'realm-trailer-'))
console.log('Temporary assets', work)
const preview = !!process.env.PREVIEW

// This function executes inside the temporary copy of the main module.
function record() {
  function target() {
    return game.enemies
      .map((e) => {
        const [x, z] = game.road.at(e.d + 0.6)
        return { x, z, unit: e, count: game.enemies.filter((a) => Math.hypot(a.x - x, a.z - z) < 2.2).length }
      })
      .sort((a, b) => b.count - a.count)[0]
  }
  function place(order) {
    while (order.length) {
      const [id, k] = order[0]
      const bought = k
        ? game.build(+id, { c: 'cannon', a: 'archer', s: 'storm', f: 'frost' }[k])
        : game.upgrade(atPad(+id))
      if (!bought) return
      order.shift()
    }
  }
  // Skip rendering the qualifying waves. Spend only gold gained in those waves.
  function prepare(scene) {
    setSound(false)
    init(scene.map - 1,scene.checkpoint?restore(scene.checkpoint,onEvent):null)
    if(scene.map>1)setGroup(scene.map===21&&innerHeight>innerWidth?2:1)
    if (speed === 1) $('#speed').click()
    for (let i = game.wave+1; i <= scene.wave; i++) {
      if(scene.order)place(scene.order)
      if (game.phase !== 'ready') throw Error('Level failed before recording')
      $('#launch').click()
      const recording = i === scene.wave
      const n = recording ? scene.start * 60 : 5400
      for (let j = 0; j < n && game.phase === 'wave'; j++) {
        if (!recording && game.cooldown === 0 && game.enemies.length >= 6) {
          const aim = target()
          if (aim.count >= 4) game.spell(aim.x, aim.z)
        }
        game.update(1 / 60)
      }
      view.fx.list = []
    }
    // Run one second of animation before the first visible frame.
    for (const obj of view.towerObjs.values()) obj.userData.pop = 0
    for (let i = 0; i < 15; i++) loop(last + 1000 / 30)
    sum = 1e-8
    clearTimeout(toastTimer)
    $('#toast').hidden = true
    setSound(true)
    sync()
  }
  let point
  function frame(scene, index, fps, absolute, skip) {
    window.audioTime = absolute / fps
    if (scene.build) {
      const [id, k] = scene.build
      if (index === Math.round(0.35 * fps)) choose(k)
      if (index === Math.round(0.58 * fps)) hover = id
      if (index === Math.round(1.27 * fps)) {
        select(id)
        hover = -1
        if (!atPad(id)) throw Error('Build failed')
      }
    }
    if (scene.spellAt) {
      if (index === Math.round((scene.spellAt - 0.53) * fps)) {
        const candidate = target().unit
        const [x, z] = game.road.at(candidate.d + candidate.speed * 1.3)
        point = { x, z }
        $('#spell').click()
        aim = point
      }
      if (index === Math.round(scene.spellAt * fps)) {
        if (!game.spell(point.x, point.z)) throw Error('Meteor failed')
        clear()
        aim = null
      }
    }
    if (game.phase !== 'wave' || mode) throw Error('Expected uninterrupted combat')
    // The optional contact sheet skips drawing intermediate 3D frames only.
    const draw = view.renderer.render
    if (skip && !view.dirty) view.renderer.render = () => {}
    loop(last + 1000 / fps)
    view.renderer.render = draw
  }
  window.tape = { prepare, frame }
}

const outDir = join(work, 'dist')
await build({
  logLevel: 'error',
  cacheDir: join(work, 'cache'),
  build: { outDir, emptyOutDir: true },
  plugins: [
    {
      name: 'tape',
      enforce: 'pre',
      transform(code, id) {
        // Select English in the isolated recorder without adding URL overrides to the game.
        if (english && id.endsWith('/src/locale.js')) {
          return code.replace(/^export const language = .*$/m, "export const language = 'en'")
        }
        if (id.endsWith('/src/main.js')) {
          // Keep the web build's normal async startup and await it before recording.
          return code.replace('boot().catch(', 'window.bootReady=boot().catch(') + '\n;(' + record.toString() + ')();'
        }
      },
    },
  ],
})

const browser = await launchBrowser(['--enable-unsafe-swiftshader', '--hide-scrollbars'])
try {
  const page = await browser.newPage({
    viewport: vertical ? { width: 720, height: 1280 } : { width: 1280, height: 720 },
    hasTouch: vertical,
    isMobile: vertical,
    reducedMotion: 'reduce',
  })
  const cdp = await page.context().newCDPSession(page)
  const errors = []
  page.on('pageerror', (err) => {
    errors.push(err)
    console.error(err)
  })
  await page.route('**/*', async (route) => {
    const file = new URL(route.request().url()).pathname
    const path = join(outDir, file === '/' ? 'index.html' : file)
    const type = {
      '.js': 'text/javascript',
      '.html': 'text/html',
      '.css': 'text/css',
      '.woff2': 'font/woff2',
      '.png': 'image/png',
    }[extname(path)]
    try {
      await route.fulfill({ contentType: type, body: await readFile(path) })
    } catch {
      await route.abort()
    }
  })
  await page.addInitScript((seconds) => {
    // Keep shader effects and synthesized sound reproducible.
    let seed = 41444
    Math.random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
    window.requestAnimationFrame = () => 0
    // Suppress the ambient bird timer, which follows real wall time.
    const later = window.setTimeout.bind(window)
    window.setTimeout = (fn, delay, ...args) => (delay >= 12000 ? 0 : later(fn, delay, ...args))
    Date.now=()=>Date.UTC(2027,0,3)
    window.audioTime = 0
    window.audio = new OfflineAudioContext(2, seconds * 48000, 48000)
    window.AudioContext = class {
      constructor() {
        return new Proxy(window.audio, {
          get(ctx, key) {
            if (key === 'currentTime') return window.audioTime
            if (key === 'state') return 'running'
            const val = ctx[key]
            return typeof val === 'function' ? val.bind(ctx) : val
          },
        })
      }
    }
  }, duration)
  await page.goto('http://game.local/')
  // The external launcher may still be importing the game after page load.
  await page.waitForFunction(() => !!window.bootReady, null, { polling: 50 })
  await page.evaluate(() => window.bootReady)
  await page.evaluate(() => document.fonts.ready.then(() => undefined))
  if (english) {
    await page.waitForSelector('html[lang=en]', {state: 'attached'})
    await mkdir(destination, { recursive: true })
  }
  let total = 0
  for (const scene of shots) {
    await page.evaluate(async s => {
      window.tape.prepare(s)
      // Off-screen tower groups have no image until their first display.
      await Promise.all(Array.from(document.images).filter(img => img.src).map(img => img.decode()))
    }, scene)
    const start = Date.now()
    for (let i = 0; i < scene.seconds * fps; i++, total++) {
      const skip = preview && i % 30 !== 0
      await page.evaluate((args) => window.tape.frame(...args), [scene, i, fps, total, skip])
      if (skip) continue
      if (errors.length) throw errors[0]
      const { data } = await cdp.send('Page.captureScreenshot', { format: 'png', optimizeForSpeed: true })
      await writeFile(join(work, String(total).padStart(4, '0') + '.png'), Buffer.from(data, 'base64'))
      if (english && !preview && i === 60) {
        const shot = (vertical ? 'mobile-' : 'desktop-') + (shots.indexOf(scene) + 1)
        await page.screenshot({path: join(destination, shot + '.jpg'), quality: 96})
      }
      if (i === 7 || i % 30 === 0)
        console.log('Map', scene.map, 'frame', total, 'elapsed', (Date.now() - start) / 1000)
    }
  }
  // Mix the game's original sound effects to the corresponding video timestamps.
  const audio = await page.evaluate(async () => {
    const buffer = await window.audio.startRendering()
    const mix = new Float32Array(buffer.length * 2)
    const l = buffer.getChannelData(0),
      r = buffer.getChannelData(1)
    for (let i = 0; i < buffer.length; i++) {
      mix[i * 2] = l[i]
      mix[i * 2 + 1] = r[i]
    }
    const bytes = new Uint8Array(mix.buffer)
    const chunks = []
    for (let i = 0; i < bytes.length; i += 24576)
      chunks.push(btoa(String.fromCharCode(...bytes.subarray(i, i + 24576))))
    return chunks.join('')
  })
  await writeFile(join(work, 'effects.raw'), Buffer.from(audio, 'base64'))
} finally {
  await browser.close()
}
if (!preview) {
  await mkdir(destination, { recursive: true })
  execFileSync('ffmpeg', [
    '-hide_banner',
    '-loglevel',
    'error',
    '-y',
    '-framerate',
    String(fps),
    '-i',
    join(work, '%04d.png'),
    '-f',
    'f32le',
    '-ar',
    '48000',
    '-ac',
    '2',
    '-i',
    join(work, 'effects.raw'),
    '-c:v',
    'libx264',
    '-preset',
    'medium',
    '-crf',
    '15',
    '-pix_fmt',
    'yuv420p',
    '-vf',
    'scale=in_range=full:out_range=limited:out_color_matrix=bt709,setsar=1',
    '-color_primaries',
    'bt709',
    '-color_trc',
    'bt709',
    '-colorspace',
    'bt709',
    '-c:a',
    'aac',
    '-b:a',
    '192k',
    '-af',
    'volume=5dB,afade=t=out:st=' + (duration - 0.38) + ':d=0.38',
    '-movflags',
    '+faststart',
    join(destination, vertical ? 'vertical.mp4' : 'trailer.mp4'),
  ])
  await rm(work, { force: true, recursive: true })
}
