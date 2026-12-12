// Render the shipped score and each tower sound through Chromium's Web Audio engine.
import { launchBrowser } from './browser.mjs'
import assert from 'node:assert/strict'
import { readFileSync, mkdirSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { types } from '../src/game.js'

const browser = await launchBrowser()
try {
  const p = await browser.newPage()
  const js = readFileSync('src/audio.js', 'utf8')
  await p.route('**/*', (route) =>
    route.fulfill(
      route.request().url().endsWith('/')
        ? { contentType: 'text/html', body: '<!doctype html><title>Audio</title>' }
        : { contentType: 'text/javascript', body: js },
    ),
  )
  await p.goto('https://score.test/')
  const result = await p.evaluate(async (types) => {
    const sampleRate = 44100
    let timeline,
      now = 0
    window.AudioContext = class {
      constructor() {
        return new Proxy(timeline, {
          get(target, key) {
            if (key === 'currentTime') return now
            if (key === 'state') return 'running'
            const v = target[key]
            return typeof v === 'function' ? v.bind(target) : v
          },
        })
      }
    }
    const samples = async (name, seconds, music, effects, play) => {
      timeline = new OfflineAudioContext(1, sampleRate * seconds, sampleRate)
      now = 0
      const audio = await import('/audio.js?' + name)
      audio.setMix('music', music)
      audio.setMix('effects', effects)
      play(audio)
      return (await timeline.startRendering()).getChannelData(0)
    }
    const track = await samples('score', 43, 92, 0, (a) => {
      a.sound('click')
      const g = { sale: true, phase: 'ready', enemies: [] }
      for (let k = 0; k < 40.4 * 30; k++) {
        now = k / 30
        if (now >= 12.3) g.phase = 'wave'
        if (now >= 31.7 && !g.enemies.length) g.enemies.push({ type: 'boss' })
        a.scoreFrame(g, '')
      }
    })
    const shots = await samples('shots', types.length * 2 + 2, 0, 80, (a) => {
      types.forEach((type, i) => {
        now = i * 2
        a.sound(type)
        now += type === 'salute' ? 0.53 : 0.2
        a.sound(type + 'Impact')
      })
    })
    const muted = await samples('off', 3, 0, 0, (a) => {
      a.sound('cannon')
      a.scoreFrame({ phase: 'ready', sale: true }, '')
    })
    const peak = (s) => s.reduce((m, x) => Math.max(m, Math.abs(x)), 0)
    const section = (s, i, n) => peak(s.subarray(i * sampleRate, (i + n) * sampleRate))
    const packed = new Uint8Array(track.buffer)
    let bytes = ''
    for (let i = 0; i < packed.length; i += 8192)
      bytes += String.fromCharCode(...packed.subarray(i, i + 8192))
    return {
      shotPeaks: types.map((_, i) => section(shots, i * 2, 1)),
      score: [section(track, 0, 12), section(track, 13, 18), section(track, 32, 8)],
      silence: peak(muted),
      audio: btoa(bytes),
    }
  }, types)
  assert.equal(result.silence, 0)
  assert.equal(result.shotPeaks.length, 12)
  for (const v of [...result.shotPeaks, ...result.score]) assert.ok(Number.isFinite(v) && v > 0.002 && v < 1)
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
  console.log('PASS · rendered 12 individual tower sounds, 3 score sections, silent mix')
} finally {
  await browser.close()
}
