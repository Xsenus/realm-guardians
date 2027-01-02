// The game uses one small shared room and a mono noise buffer for all effects.
// All timings use the audio clock, independent of the game's speed setting.
let enabled = true,
  ctx,
  output,
  master,
  room,
  noise,
  birds
const last = new Map()
const active = new Set()
const gap = {
  click: 0.04,
  boss: 3,
  firework: 0.15,
  saluteImpact: 0.19,
  archerImpact: 0.11,
  frostImpact: 0.17,
  cannonImpact: 0.18,
  prism: 0.21,
  moon: 0.21,
  chrono: 0.28,
  venom: 0.24,
  quake: 0.26,
  rune: 0.25,
  solar: 0.21,
  archer: 0.1,
  cannon: 0.24,
  frost: 0.18,
  storm: 0.2,
  kill: 0.1,
  leak: 0.24,
  build: 0.1,
  upgrade: 0.1,
  sell: 0.1,
}
const random = (lo, hi) => lo + Math.random() * (hi - lo)
const pick = (notes) => notes[Math.floor(Math.random() * notes.length)]

function init() {
  const Audio = globalThis.AudioContext || globalThis.webkitAudioContext
  if (!Audio) return
  ctx = new Audio()
  output = ctx.createGain()
  output.gain.value = 0.74
  effectsBus = ctx.createGain()
  musicBus = ctx.createGain()
  effectsBus.gain.value = mixLevels.effects / 100
  musicBus.gain.value = mixLevels.music / 100
  effectsBus.connect(output)
  musicBus.connect(output)
  const compressor = ctx.createDynamicsCompressor()
  compressor.threshold.value = -17
  compressor.knee.value = 8
  compressor.ratio.value = 4
  compressor.attack.value = 0.003
  compressor.release.value = 0.14
  // A mute before the compressor still lets its buffered samples through.
  master = ctx.createGain()
  output.connect(compressor).connect(master).connect(ctx.destination)

  noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate)
  const samples = noise.getChannelData(0)
  for (let i = 0; i < samples.length; i++) samples[i] = random(-1, 1)

  const impulse = ctx.createBuffer(2, Math.floor(ctx.sampleRate * 0.58), ctx.sampleRate)
  for (let ch = 0; ch < 2; ch++) {
    const tail = impulse.getChannelData(ch)
    for (let i = Math.floor(ctx.sampleRate * 0.018); i < tail.length; i++) {
      tail[i] = random(-1, 1) * (1 - i / tail.length) ** 3
    }
  }
  room = ctx.createConvolver()
  room.buffer = impulse
  const wet = ctx.createGain()
  wet.gain.value = 0.22
  room.connect(wet).connect(effectsBus)
  nextBird()
}

function play(source, node, t, duration, volume, attack) {
  const env = ctx.createGain()
  env.gain.setValueAtTime(0, t)
  env.gain.linearRampToValueAtTime(volume, t + attack)
  env.gain.exponentialRampToValueAtTime(0.00001, t + duration)
  node.connect(env)
  env.connect(writingMusic ? musicBus : effectsBus)
  if (!writingMusic) env.connect(room)
  active.add(source)
  source.onended = () => active.delete(source)
  if (source.buffer) source.start(t, random(0, 0.2))
  else source.start(t)
  source.stop(t + duration + 0.01)
}

function tone(t, hz, duration, volume, end = hz, wave = 'sine', attack = 0.004) {
  const osc = ctx.createOscillator()
  osc.type = wave
  osc.frequency.setValueAtTime(hz, t)
  osc.frequency.exponentialRampToValueAtTime(end, t + duration * 0.64)
  play(osc, osc, t, duration, volume, attack)
}

function rush(t, hz, end, duration, volume, attack = 0.003) {
  const source = ctx.createBufferSource()
  source.buffer = noise
  const filter = ctx.createBiquadFilter()
  filter.type = 'bandpass'
  filter.Q.value = 0.85
  filter.frequency.setValueAtTime(hz, t)
  filter.frequency.exponentialRampToValueAtTime(end, t + duration * 0.6)
  source.connect(filter)
  play(source, filter, t, duration, volume, attack)
}

function bell(t, hz, volume, duration = 0.8) {
  tone(t, hz, duration, volume)
  tone(t, hz * 2.006, duration * 0.54, volume * 0.32)
  tone(t, hz * 3.86, duration * 0.27, volume * 0.15)
}

function flourish(t, notes, step, volume) {
  notes.forEach((hz, i) => {
    const at = t + step * i
    bell(at, hz, volume, i === notes.length - 1 ? 1.6 : 0.9)
    tone(at, hz / 2, 0.72, volume * 0.82, hz / 2, 'triangle', 0.035)
  })
}

function nextBird() {
  clearTimeout(birds)
  birds = setTimeout(
    () => {
      if (!enabled || ctx.state !== 'running') return
      if (!document.hidden) {
        const t = ctx.currentTime
        const hz = random(1750, 2350)
        tone(t, hz, 0.2, 0.009, hz * 1.4, 'sine', 0.042)
        tone(t + 0.15, hz * 1.3, 0.23, 0.008, hz * 0.8, 'sine', 0.025)
      }
      nextBird()
    },
    random(12000, 26000),
  )
}

export function setSound(value) {
  enabled = Boolean(value)
  if (!ctx) return
  const t = ctx.currentTime
  master.gain.cancelScheduledValues(t)
  if (enabled) {
    master.gain.setTargetAtTime(1,t,0.007)
    nextBird()
  } else {
    master.gain.setValueAtTime(0,t)
    clearTimeout(birds)
    last.clear()
    nextBeat = 0
    for (const source of active) source.stop(t)
  }
}

export function sound(key, rival) {
  if (!enabled || globalThis.document?.hidden) return
  if (!ctx) {
    try {
      init()
    } catch {
      enabled = false
      return
    }
    if (!ctx) return
  }
  if (ctx.state === 'suspended' || ctx.state === 'interrupted') {
    ctx
      .resume()
      .then(() => {
        if (enabled) nextBird()
      })
      .catch(() => {})
  }
  if (!mixLevels.effects) return
  const now = ctx.currentTime
  if (now - (last.get(key) ?? -Infinity) < (gap[key] ?? 0.3)) return
  last.set(key, now)
  const t = now + 0.005
  switch (key) {
    case 'rivalWarn': {
      const pitch = hz(scoresRoot(rival) + 12)
      for (const delay of [0, 0.21, 0.42]) bell(t + delay, pitch * (1 + delay), 0.07, 0.65)
      rush(t, 290, 1700, 0.73, 0.085)
      break
    }
    case 'stasisReady':
      bell(t,523,.055,.29)
      bell(t+.052,784,.043,.31)
      break
    case 'stasis':
      rush(t,4300,540,.36,.086)
      tone(t,392,.31,.095,196,'sine')
      break
    case 'counterReady':
      bell(t,hz(scoresRoot(rival)+19),.086,.32)
      break
    case 'counter':
      rush(t,280,2800,.24,.085)
      tone(t,660,.19,.09,990,'sine')
      break
    case 'rivalStrike': {
      const pitch = hz(scoresRoot(rival))
      // Each family has a recognisable cue even when the music is muted.
      if (rival.astral) {
        const {sky,form}=rival
        const base=pitch*(1+form*.12)
        const sweep=[.5,2,.75,1.5,.4,1.9,.65,1.22][sky]
        rush(t,660+420*form,300+190*sky,.38,.1)
        for(let i=0;i<4;i++){
          const f=base*(1+((sky+i*3)%7)*.25)
          tone(t+i*(.041+.005*sky),f,.21,.076,f*sweep,form%2?'sine':'triangle')
        }
        break
      }
      if (rival.tier>=32) {
        const {school,role}=rival
        const base=pitch*[1.2,.83,1,1.6][school]
        rush(t,[1650,520,720,6100][school],[190,1400,2700,430][school],.47,.1)
        for(let i=0;i<3;i++){
          const f=base*(1+role*.09)*(i===1?1.5:1)
          tone(t+i*(.07+.008*role),f,.25,.085,f*[.47,1.34,.83,2.1][school],school%2?'sine':'triangle')
        }
        break
      }
      if (rival.tier>=16) {
        const family = rival.tier-16, night = family>=8
        const base = pitch * [.75,.5,.65,.8,2,1.35,1.5,.9][family%8]
        const interval = .047+.007*(family%8)
        rush(t,night ? 3900 : 510,night ? 180 : 2600,.44,.12)
        for(let i=0;i<4;i++){
          const start=base*(night ? 4-i*.75 : 1+i*.7)
          tone(t+i*interval,start,.235,.082,start*(night ? .52 : 1.48),family%2 ? 'triangle' : 'sine')
        }
        break
      }
      if (rival.tier>=8) {
        const c = rival.tier-8
        const base = pitch * [.75,1,1.5,.5,2,1.25,1.6,.65][c]
        rush(t,[940,1800,3900,600,7100,5800,2400,460][c],220,.47,.12)
        for(let i=0;i<3;i++) tone(t+i*(.07+.01*c),base,.29,.07,
          base*[1.8,1.4,.74,.5,2.4,.66,1.2,.3][c]**(i+1),c%2?'triangle':'sine')
        break
      }
      const timbre = rival.tier >= 4 ? rival.tier-4 : rival.index % 4
      tone(t, pitch, 0.78, 0.17, pitch / 4, 'triangle')
      rush(t, [8200, 680, 2600, 1150][timbre], 180, 0.91, 0.17)
      if (!timbre) flourish(t, [4, 3, 2, 1].map(n => n * pitch), 0.069, 0.065)
      else if (timbre === 1) rush(t + 0.19, 990, 58, 0.58, 0.21)
      else for (let i = 0; i < 5; i++) tone(t + i * 0.092, pitch * 2, 0.28, 0.08, pitch / (i + 1))
      break
    }
    case 'legendFinale': {
      const pitch = hz(scoresRoot(rival) + 7 + rival.finale)
      rush(t, 480, 2900, .25, .085)
      tone(t, pitch * .5, .42, .12, pitch * .25, 'triangle')
      bell(t + .045, pitch * 2, .085, .54)
      break
    }
    case 'ward':
      rush(t, 710, 5300, 0.29, 0.14)
      flourish(t, [440, 660, 880, 1320], 0.06, 0.083)
      break
    case 'rift':
      rush(t, 230, 2700, .92, .124, .26)
      tone(t, 166, .79, .046, 520, 'sine', .19)
      break
    case 'arrival':
      rush(t, 4300, 620, .52, .074, .04)
      bell(t, 784, .056, 1.15)
      break
    case 'click':
      tone(t, 735, 0.108, 0.103, 490)
      tone(t, 1320, 0.055, 0.038, 830)
      break
    case 'build':
      for (let i = 0; i < 2; i++) {
        const at = t + i * 0.095
        tone(at, 235 + 65 * i, 0.165, 0.14, 132 + 32 * i, 'triangle')
        rush(at, 1800, 430, 0.105, 0.11)
      }
      bell(t + 0.17, 784, 0.059)
      break
    case 'upgrade':
      flourish(t, [523, 659, 784, 1047], 0.075, 0.08)
      break
    case 'sell':
      bell(t, 1568, 0.052, 0.42)
      bell(t + 0.08, 1175, 0.054, 0.54)
      break
    case 'start':
      flourish(t, [294, 392, 587], 0.115, 0.107)
      rush(t, 480, 130, 0.46, 0.18)
      break
    case 'archer':
      tone(t, random(490, 550), 0.14, 0.046, 172, 'triangle')
      rush(t, 4100, 800, 0.25, 0.079, 0.016)
      break
    case 'cannon':
      tone(t, random(135, 158), 0.48, 0.19, 36, 'triangle')
      rush(t, 1850, 172, 0.29, 0.2)
      rush(t + 0.018, 360, 85, 0.67, 0.32)
      break
    case 'frost':
      bell(t, pick([784, 988, 1175]), 0.036, 0.59)
      rush(t, 1350, 6200, 0.45, 0.071, 0.05)
      break
    case 'storm':
      rush(t, 5600, 430, 0.21, 0.11)
      rush(t + 0.073, 2600, 640, 0.25, 0.105)
      tone(t, 370, 0.28, 0.052, 68, 'triangle')
      break
    case 'venom':
      for (let i = 0; i < 3; i++) {
        const hz = random(270, 470)
        tone(t + 0.049 * i, hz, 0.108, 0.047, hz * 2.1, 'sine', 0.012)
      }
      rush(t, 1200, 340, 0.23, 0.068)
      break
    case 'rune':
      bell(t, 659, 0.028, 0.45)
      bell(t + 0.066, 988, 0.022, 0.58)
      tone(t, 330, 0.34, 0.039, 659, 'sine', 0.04)
      break
    case 'solar':
      tone(t, 925, 0.275, 0.054, 214, 'triangle')
      tone(t, 1387, 0.21, 0.021, 349, 'sine')
      rush(t, 4300, 1200, 0.28, 0.06)
      break
    case 'quake':
      tone(t, 146, 0.52, 0.145, 41, 'triangle')
      rush(t, 430, 72, 0.61, 0.24)
      rush(t + 0.083, 980, 150, 0.31, 0.12)
      break
    case 'prism':
      for (const [i, n] of [784, 988, 1175].entries()) bell(t + i * 0.034, n, 0.027, 0.39)
      rush(t, 1980, 5300, 0.12, 0.058)
      break
    case 'chrono':
      for (const [i, n] of [880, 587, 440].entries()) {
        tone(t + 0.081 * i, n, 0.16, 0.039, n * 0.985, 'triangle')
        rush(t + 0.081 * i, 2500, 1300, 0.067, 0.073)
      }
      tone(t + 0.12, 181, 0.35, 0.053, 541, 'sine', 0.1)
      break
    case 'moon':
      tone(t, 440, 0.28, 0.046, 985, 'sine', 0.044)
      tone(t + 0.041, 660, 0.28, 0.024, 1477, 'sine', 0.066)
      rush(t, 7600, 700, 0.28, 0.044, 0.041)
      break
    case 'grove':
      rush(t, 2500, 350, .18, .082)
      tone(t, 317, .13, .071, 110, 'triangle')
      break
    case 'gale':
      rush(t, 640, 4900, .24, .118, .04)
      tone(t, 940, .19, .025, 1880)
      break
    case 'bell':
      bell(t, 392, .049, 1.1)
      bell(t + .045, 588, .02, .72)
      break
    case 'tide':
      rush(t, 4200, 190, .38, .104, .064)
      tone(t, 133, .22, .071, 319)
      break
    case 'wisp':
      tone(t, 659, .142, .046, 1320)
      tone(t + .104, 988, .124, .031, 1480)
      break
    case 'lotus':
      for (const [i, n] of [523, 659, 784, 1046].entries()) bell(t + i * .06, n, .022, .34)
      break
    case 'phoenix':
      rush(t, 430, 3500, .37, .114)
      tone(t, 490, .31, .028, 1150, 'triangle', .058)
      break
    case 'void':
      tone(t, 268, .48, .072, 58, 'triangle')
      tone(t, 401, .42, .042, 81)
      rush(t, 4500, 260, .48, .079)
      break
    case 'groveImpact':
    case 'phoenixImpact':
      rush(t, 2600, 310, .23, .086)
      tone(t, 173, .17, .06, 58)
      break
    case 'galeImpact':
    case 'tideImpact':
      rush(t, 900, 4500, .19, .091)
      break
    case 'bellImpact':
    case 'lotusImpact':
    case 'wispImpact':
      bell(t, 1047, .022, .28)
      break
    case 'voidImpact':
      tone(t, 115, .27, .086, 42)
      break
    case 'firework':
    case 'salute':
      tone(t, 480, 0.49, 0.038, 1350, 'sine', 0.02)
      rush(t, 700, 5100, 0.435, 0.077)
      break
    case 'saluteImpact':
      rush(t, 1200, 183, 0.4, 0.159)
      tone(t, 155, 0.39, 0.12, 62, 'triangle')
      for (let i = 0; i < 8; i++) rush(t + random(0.035, 0.29), random(1300, 6800), 810, 0.074, 0.064)
      break
    case 'archerImpact':
      rush(t, 1850, 420, 0.092, 0.053)
      tone(t, 293, 0.082, 0.035, 190, 'triangle')
      break
    case 'frostImpact':
      for (let i = 0; i < 4; i++) tone(t + i * 0.023, random(1150, 2300), 0.14, 0.017, random(860, 1540))
      rush(t, 6530, 1800, 0.157, 0.042)
      break
    case 'cannonImpact':
      rush(t, 980, 150, 0.31, 0.14)
      tone(t, 105, 0.285, 0.1, 45, 'sine')
      break
    case 'bossFall':
      rush(t, 1420, 94, 1.14, .21, .09)
      tone(t, 158, 1.06, .16, 36, 'triangle', .025)
      break
    case 'bossShatter':
      tone(t, 124, .78, .29, 34, 'sine')
      rush(t, 880, 92, .63, .34)
      for (const delay of [.02, .06, .09, .16, .22, .34, .41])
        rush(t + delay, random(2300, 5900), 620, .19, .13)
      break
    case 'bossLanding':
      tone(t, 145, .64, .21, 39, 'triangle')
      rush(t, 620, 90, .69, .28)
      rush(t + .06, 3600, 620, .44, .12)
      break
    case 'boss':
      for (const n of [110, 164.81]) {
        tone(t, n, 0.89, 0.094, n * 0.98, 'triangle', 0.095)
        tone(t + 0.29, n * 1.5, 1.03, 0.055, n * 1.49, 'triangle', 0.07)
      }
      break
    case 'meteorImpact':
      tone(t, 163, 0.85, 0.29, 37, 'triangle')
      rush(t, 1540, 87, 0.87, 0.36)
      rush(t + 0.17, 472, 68, 0.76, 0.25)
      break
    case 'spell':
      rush(t, 330, 3850, 0.78, 0.19, 0.18)
      flourish(t, [392, 587, 784, 988, 1175, 1568], 0.05, 0.057)
      break
    case 'kill':
      tone(t, random(250, 320), 0.127, 0.072, 118)
      rush(t, 920, 300, 0.145, 0.066)
      break
    case 'leak':
      tone(t, 277, 0.38, 0.135, 196, 'triangle')
      tone(t + 0.13, 208, 0.57, 0.15, 131, 'triangle')
      break
    case 'wave':
      flourish(t, [523, 784, 988], 0.097, 0.077)
      break
    case 'win':
      flourish(t, [392, 523, 659, 784, 988, 1047], 0.127, 0.085)
      bell(t + 0.635, 523, 0.078, 2.1)
      bell(t + 0.635, 659, 0.053, 1.85)
      break
    case 'collapse':
      // The gate gives way first, followed by the heavy central tower.
      rush(t + .15, 1340, 155, .49, .21)
      rush(t + .38, 510, 93, .64, .25, .02)
      rush(t + .78, 340, 70, .83, .32, .03)
      for (const delay of [.27, .49, .63, .93, 1.08, 1.23])
        rush(t + delay, 2170, 420, .18, .09)
      break
    case 'lose':
      flourish(t, [392, 349, 311, 196], 0.24, 0.08)
      tone(t + 0.72, 98, 1.9, 0.117, 98, 'triangle', 0.06)
      break
  }
}

// Original chamber score in D minor. The game calls this on render frames,
// but the Web Audio clock schedules all notes, even during 3x combat.
export const mixLevels = { music: 55, effects: 80 }
for (const channel in mixLevels) {
  try {
    const saved = localStorage.getItem('realm-volume-' + channel)
    if (saved !== null && Number.isFinite(+saved)) mixLevels[channel] = Math.min(100, Math.max(0, +saved))
  } catch {}
}
export function setMix(channel, level) {
  if (!Object.hasOwn(mixLevels, channel) || !Number.isFinite(level)) return
  mixLevels[channel] = Math.min(100, Math.max(0, level))
  try {
    localStorage.setItem('realm-volume-' + channel, String(mixLevels[channel]))
  } catch {}
  if (ctx)
    (channel === 'music' ? musicBus : effectsBus).gain.setTargetAtTime(
      mixLevels[channel] / 100,
      ctx.currentTime,
      0.02,
    )
}
import { playlist, duelTracks } from './music.js'
const scoresRoot = rival => duelTracks[rival.index][0].notesByBar[0].chord[0]
const pickTrack = playlist()
let track
export function soundtrack(game, skip = false) {
  const pair = game.rival && duelTracks[game.rival.index]
  const movement = pair && track === pair[1] ? 1 : 0
  const selected = pair ? pair[skip ? 1 - movement : movement] : pickTrack(game.level?.chapter ?? 0, skip)
  if (track !== selected) {
    track = selected
    beat = 0
    nextBeat = (ctx?.currentTime ?? 0) + 0.035
  }
  return track.name
}
let musicBus,
  effectsBus,
  writingMusic = false,
  beat = 0,
  nextBeat = 0
const hz = (n) => 440 * 2 ** ((n - 69) / 12)
export function scoreFrame(game, menu) {
  if (!enabled || !ctx || ctx.state !== 'running' || document.hidden) return
  // Select the next theme before scheduling. A track change must never
  // replay the elapsed lifetime of the audio context as a burst of notes.
  soundtrack(game, beat >= 128)
  const now = ctx.currentTime
  if (nextBeat < now - 0.035) nextBeat = now + 0.035
  const battle = game.phase === 'wave' && !menu
  const danger = battle && game.enemies.some((e) => e.type === 'boss')
  const step = 30 / (track.bpm + (danger ? 14 : battle ? 4 : -12))
  writingMusic = true
  try {
    while (nextBeat < now + 0.19) {
      const t = Math.max(now + 0.004, nextBeat),
        bar = Math.floor(beat / 8) % 16,
        k = beat % 8
      const { chord, melody } = track.notesByBar[bar],
        root = hz(chord[0]),
        season = game.sale
      const phrase = melody[k], voice = track.voice
      if (mixLevels.music > 0) {
        if (k === 0) {
          tone(t, root * 0.5, step * 9, 0.103, root * 0.5, 'triangle', 0.12)
          for (const n of chord.slice(0, 3)) {
            const pitch = hz(n + 12)
            tone(t, pitch, step * 10, 0.027, pitch * 1.001, 'triangle', 0.25)
            tone(t, pitch * 0.997, step * 9, 0.013, pitch * 0.998, 'sine', 0.37)
          }
        }
        const arpeggio = track.arpeggio
        if (battle || k % 2 === 0) {
          const n = hz(chord[arpeggio[k]] + (voice === 2 ? 0 : 12))
          tone(t, n, 0.72, 0.044, n, 'triangle', 0.009)
          tone(t, n * 2, 0.31, 0.011, n * 2, 'sine', 0.01)
        }
        if (phrase) {
          const note = hz(phrase)
          if (voice === 1) bell(t, note, 0.05, 1.12)
          else tone(t, note, step * [3.1, 2, 1.7, 3.8][voice], 0.061, note * 1.002,
            voice === 2 ? 'triangle' : 'sine', voice === 2 ? 0.008 : 0.063)
          if (voice === 3) tone(t, note / 2, step * 2.5, 0.032, note * 0.498, 'triangle', 0.1)
          tone(t, note * 2, step * 2, 0.009, note * 1.998, 'sine', 0.078)
          if (season) bell(t + 0.018, note * 2, 0.017, 0.98)
        }
        if (battle && (k === 0 || k === track.accent || (danger && (k === 3 || k === 6)))) {
          tone(t, 129, 0.325, 0.131, 49, 'sine', 0.008)
          rush(t, 330, 90, 0.25, 0.091)
        }
        if (battle && (k === 2 || k === 6)) {
          rush(t, 2300, 740, 0.18, 0.037, 0.008)
          tone(t, 212, 0.114, 0.029, 165, 'triangle')
        }
        if (danger && k % 2 === 1) tone(t, root, step * 0.79, 0.068, root * 0.999, 'triangle', 0.02)
        if (season && !battle && k === 6) rush(t, 8300, 5400, 0.265, 0.014, 0.013)
      }
      beat++
      nextBeat += step
    }
  } finally {
    writingMusic = false
  }
}
