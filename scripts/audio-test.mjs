// Render the shipped score and each tower sound through Chromium's Web Audio engine.
import { launchBrowser } from './browser.mjs'
import assert from 'node:assert/strict'
import { readFileSync, mkdirSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { allRivals as rivals } from '../src/rivals.js'
import { types } from '../src/game.js'

const browser = await launchBrowser()
try {
  const modules = new Map(['audio', 'music', 'locale', 'victory', 'legends', 'ancients', 'myths', 'clans', 'eclipse', 'elements', 'astral'].map(name =>
    ['/' + name + '.js', readFileSync('src/' + name + '.js', 'utf8')]))
  const serve = route => {
    const {pathname} = new URL(route.request().url())
    if (pathname === '/') return route.fulfill({contentType: 'text/html', body: '<!doctype html><title>Audio</title>'})
    if (!modules.has(pathname)) return route.abort()
    return route.fulfill({contentType: 'text/javascript', body: modules.get(pathname)})
  }
  const render = async ({types, roster}) => {
    const sampleRate = 44100
    let timeline,
      now = 0
    let oscillators = 0
    window.AudioContext = class {
      constructor() {
        return new Proxy(timeline, {
          get(target, key) {
            if (key === 'currentTime') return now
            if (key === 'state') return 'running'
            if (key === 'createOscillator') return () => {
              if (++oscillators > 60) throw Error('Audio backlog on theme change')
              return target.createOscillator()
            }
            const v = target[key]
            return typeof v === 'function' ? v.bind(target) : v
          },
        })
      }
    }
    const samples = async (name, seconds, music, effects, play, rate=sampleRate) => {
      timeline = new OfflineAudioContext(1, rate * seconds, rate)
      now = 0
      const audio = await import('/audio.js?' + name)
      audio.setMix('music', music)
      audio.setMix('effects', effects)
      // Each offline mix owns a separate timeline and a real ambient
      // timer. Retire that timer before measuring the next scene.
      oscillators = 0
      try {
        play(audio)
        return (await timeline.startRendering()).getChannelData(0)
      } finally {
        audio.setSound(false)
      }
    }
    // Limit the number of scheduled oscillators in each offline context.
    // Sample every change of score and both cues without a growing graph.
    // Only the peak meter needs these short previews. 16 kHz covers
    // the cue frequencies with smaller offline PCM buffers. Use the full
    // 44.1 kHz mix for the recordings and the other effect tests.
    const previewRate = 16000
    const lords = []
    for (let start = 0; start < roster.length; start += 8) {
      const count = Math.min(8, roster.length - start)
      const block = await samples('lords' + start, count * 3 + 1, 70, 80, a => {
        a.sound('click')
        for (let offset = 0; offset < count; offset++) {
          const rival = roster[start + offset]
          for (let i = 0; i < 90; i++) {
            oscillators = 0
            now = offset * 3 + i / 30
            a.scoreFrame({ rival, phase: 'wave', enemies: [{ type: 'boss' }] }, '')
            if (i === 30) a.sound('rivalWarn', rival)
            if (rival.astral && i===33) a.sound('stasisReady',rival)
            if (rival.astral && i===36) a.sound('stasis',rival)
            if (rival.tier>=32 && i===40) a.sound('counterReady',rival)
            if (rival.tier>=32 && i===48) a.sound('counter',rival)
            if (i === 60) a.sound('rivalStrike', rival)
            if (i === 78 && rival.tier) a.sound('legendFinale', rival)
          }
        }
      }, previewRate)
      for (let i = 0; i < count * 3; i++)
        lords.push(block.subarray(i * previewRate, (i + 1) * previewRate).reduce((max,x) => Math.max(max, Math.abs(x)), 0))
    }
    if (roster.length) return lords
    const track = await samples('score', 43, 92, 0, (a) => {
      a.sound('click')
      const g = { sale: true, phase: 'ready', enemies: [] }
      for (let k = 0; k < 40.4 * 30; k++) {
        oscillators = 0
        now = k / 30
        if (now >= 12.3) g.phase = 'wave'
        if (now >= 31.7 && !g.enemies.length) g.enemies.push({ type: 'boss' })
        a.scoreFrame(g, '')
      }
    })
    const shots = await samples('shots', types.length * 2 + 2, 0, 80, (a) => {
      types.forEach((type, i) => {
        oscillators = 0
        now = i * 2
        a.sound(type)
        now += type === 'salute' ? 0.53 : 0.2
        a.sound(type + 'Impact')
      })
    })
    const collapse = await samples('collapse', 3, 0, 80, a => a.sound('collapse'))
    const boss = await samples('boss', 3, 0, 80, a => {
      a.sound('boss')
      now = 1.46
      a.sound('bossLanding')
    })
    const fall = await samples('bossFall', 3, 0, 80, a => {
      a.sound('bossFall')
      now = 1.28
      a.sound('bossShatter')
    })
    const intro = await samples('intro', 6, 0, 80, a => {
      a.sound('rift')
      now = 4
      a.sound('arrival')
    })
    const { victoryDuration, victorySounds } = await import('/victory.js')
    const fireworks = await samples('fireworks', 3, 0, 80, a => {
      for (now = 0; now < victoryDuration; now += 1 / 30)
        victorySounds(now, 1 / 30, a.sound)
    })
    const muted = await samples('off', 3, 0, 0, (a) => {
      a.sound('collapse')
      a.sound('boss')
      a.sound('bossLanding')
      a.sound('bossFall')
      a.sound('bossShatter')
      a.sound('rivalWarn', { index: 0 })
      a.sound('rivalStrike', { index: 0 })
      a.sound('ward')
      a.sound('rift')
      a.sound('arrival')
      a.sound('firework')
      a.sound('saluteImpact')
      a.sound('cannon')
      a.scoreFrame({ phase: 'ready', sale: true }, '')
    })
    // Hide during an active shot. Test the actual output including the
    // compressor lookahead and reverb, independently of wall-clock delays.
    const interrupted = await samples('interrupt', 2, 70, 85, (a) => {
      oscillators = 0
      a.sound('cannon')
      now = 0.04
      a.setSound(false)
      now = 0.1
      a.sound('click')
      now = 1
      a.setSound(true)
      a.sound('cannon')
    })
    // Exercise automatic and manual switches long after initial creation.
    const score = await import('/audio.js?long-play')
    const battle = { phase: 'wave', enemies: [], level: { chapter: 9 } }
    timeline = new OfflineAudioContext(1, sampleRate, sampleRate)
    now = 1200
    oscillators = 0
    score.sound('click')
    score.setMix('music', 65)
    let changes = 0, theme = ''
    for (let frame = 0; frame < 30 * 230; frame++) {
      oscillators = 0
      now += 1 / 30
      if (frame === 90) score.soundtrack(battle, true)
      score.scoreFrame(battle, '')
      const current = score.soundtrack(battle)
      if (current !== theme) changes++
      theme = current
    }
    if (changes < 7) throw Error('Playlist stopped advancing')
    const peak = (s) => s.reduce((m, x) => Math.max(m, Math.abs(x)), 0)
    const section = (s, i, n) => peak(s.subarray(i * sampleRate, (i + n) * sampleRate))
    const packed = new Uint8Array(track.buffer)
    let bytes = ''
    for (let i = 0; i < packed.length; i += 8192)
      bytes += String.fromCharCode(...packed.subarray(i, i + 8192))
    return {
      shotPeaks: types.map((_, i) => section(shots, i * 2, 1)),
      collapse: [section(collapse, .15, .55), section(collapse, .78, .65)],
      boss: [section(boss, 0, .8), section(boss, 1.46, .65), section(fall, 0, .75), section(fall, 1.28, .65)],
      intro: [section(intro, 0, .9), section(intro, 4, .9)],
      fireworks: [section(fireworks, .65, .35), section(fireworks, 1.72, .35)],
      score: [section(track, 0, 12), section(track, 13, 18), section(track, 32, 8)],
      silence: peak(muted),
      interruption: [section(interrupted,0,.04),section(interrupted,.041,.95),section(interrupted,1,.5)],
      audio: btoa(bytes),
    }
  }
  // Imported audio modules keep a reference to their offline context.
  // Close the page between batches to also free its native Web Audio graph.
  const measure = async (roster) => {
    const p = await browser.newPage()
    await p.route('**/*', serve)
    try {
      await p.goto('https://score.test/')
      return await p.evaluate(render, {types,roster})
    } finally { await p.close() }
  }
  const result = await measure([])
  const roster = rivals.map(({index,tier,finale,school,role,astral,sky,form}) => ({index,tier,finale,school,role,astral,sky,form}))
  const lords = []
  const batch = 160, lanes = 4
  for (let i=0; i<roster.length; i+=batch*lanes) {
    const part = await Promise.all(Array.from({length:lanes},(_,j)=>i+j*batch).filter(j=>j<roster.length)
      .map(j=>measure(roster.slice(j,j+batch))))
    lords.push(...part.flat())
    console.log('Rendered lord scores', lords.length/3, '/', roster.length)
  }
  assert.equal(lords.length, rivals.length * 3)
  assert.equal(result.silence, 0)
  const [before,during,after] = result.interruption
  console.log('Audio interruption peaks',before,during,after)
  assert.ok(before > .002 && after > .002)
  assert.equal(during,0,'a hidden game must have silent output')
  assert.equal(result.shotPeaks.length, types.length)
  for (const v of [...lords, ...result.shotPeaks, ...result.score, ...result.intro, ...result.boss, ...result.collapse, ...result.fireworks])
    assert.ok(Number.isFinite(v) && v > 0.002 && v < 1)
  const output = process.argv.includes('--render') ? 'docs/previews' : 'test-results'
  mkdirSync(output, { recursive: true })
  execFileSync(
    'ffmpeg',
    [
      '-hide_banner',
      '-loglevel',
      'error',
      '-y',
      '-f',
      'f32le',
      '-ar',
      '44100',
      '-ac',
      '1',
      '-i',
      'pipe:0',
      '-af',
      'loudnorm=I=-17:TP=-1.6:LRA=9,afade=t=out:st=40:d=3',
      '-ar',
      '44100',
      '-b:a',
      '160k',
      '-metadata',
      'title=Новогодний дозор · Стражи рубежа',
      output + '/score.mp3',
    ],
    { input: Buffer.from(result.audio, 'base64') },
  )
  console.log('PASS · rendered 20 tower sounds, 10240 lord scores and attack cues, flyover, boss entrance and fall, fireworks, castle collapse, 3 score sections, silent mix')
} finally {
  await browser.close()
}
