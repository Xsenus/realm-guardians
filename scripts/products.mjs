import { productIds } from '../src/products.js'
// Generate the original 256 px product illustrations using vector paths.
// Run with node scripts/products.mjs. No game or network connection required.
import { chromium } from 'playwright-core'
import { mkdir, writeFile } from 'node:fs/promises'

const target = new URL('../promo/products/', import.meta.url)
await mkdir(target, { recursive: true })
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium',
  args: ['--no-sandbox'],
})
try {
  const page = await browser.newPage()
  for (const id of productIds) {
    const url = await page.evaluate(illustrate, id)
    await writeFile(new URL(id + '.png', target), Buffer.from(url.split(',')[1], 'base64'))
  }
} finally {
  await browser.close()
}

function illustrate(id) {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1024
  const c = canvas.getContext('2d')
  c.scale(4, 4)
  c.lineJoin = c.lineCap = 'round'
  const ink = '#251737',
    bronze = '#9b440c',
    ivory = '#fff9ce'
  function stops(g, colors) {
    colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color))
    return g
  }
  const gradient = (y, b, ...colors) => stops(c.createLinearGradient(0, y, 0, b), colors)
  const gold = (y, b) => gradient(y, b, '#ffffbe', '#ffef6c', '#ffba13', '#ec7800')
  const blue = (y, b) => gradient(y, b, '#39eaff', '#2797ff', '#2355e6', '#1e2091')
  function paint(path, fill, stroke, width = 3) {
    if (fill) {
      c.fillStyle = fill
      c.fill(path)
    }
    if (stroke) {
      c.lineWidth = width
      c.strokeStyle = stroke
      c.stroke(path)
    }
  }
  const p = (d, ...style) => paint(new Path2D(d), ...style)
  const line = (d, stroke, width) => p(d, null, stroke, width)
  function oval(x, y, a, b, ...style) {
    const shape = new Path2D()
    shape.ellipse(x, y, a, b, 0, 0, Math.PI * 2)
    paint(shape, ...style)
  }
  function box(x, y, w, h, r, ...style) {
    const shape = new Path2D()
    shape.roundRect(x, y, w, h, r)
    paint(shape, ...style)
  }
  function at(x, y, s, angle, fn) {
    c.save()
    c.translate(x, y)
    c.rotate(angle)
    c.scale(s, s)
    fn()
    c.restore()
  }
  function star(x, y, r) {
    oval(x, y, r * 2, r * 2, stops(c.createRadialGradient(x, y, 0, x, y, r * 2), ['#fffdb5db', '#ffef8000']))
    at(x, y, r, 0, () =>
      p('M0 -1.44Q.12 -.18 1.13 0Q.12 .11 0 1.44Q-.13 .13 -1.13 0Q-.14 -.16 0 -1.44', '#fff'),
    )
  }
  function coin(x, y, r, angle = 0) {
    at(x, y, r / 25, angle, () => {
      oval(0, 3.5, 25, 25, '#cc6410', '#68310f', 2.7)
      oval(0, 0, 25, 25, gold(-25, 25), '#a8530a', 1.5)
      oval(0, 0.6, 18.5, 18.5, '#d57406', ivory, 1.35)
      oval(0, 2.2, 17, 16, gold(15, -14))
      p('M0 -12L11 2L0 17L-11 2Z', '#bf6208')
      p('M0 -15L11 0L0 14L-11 0Z', '#ffffab')
      p('M0 -15L11 0L0 14Z', '#ffce24')
      line('M-19 -11Q-13 -22 1 -22', ivory, 3)
    })
  }
  function stack(x, y, n) {
    for (let i = 0; i < n; i++)
      at(x + (i % 2) * 2, y - i * 9, 1, 0, () => {
        p('M-27 -1V6C-27 17 27 17 27 6V-1Z', '#f68900', '#813b0a', 2.5)
        line('M-18 5V10M-13 6V11', '#ffda25', 3)
        oval(0, -1, 27, 7, '#ffd824', '#a95808', 1.5)
        oval(-1, -1, 23, 5, '#ffae12', ivory, 1.8)
      })
  }
  function gem(x, y, s) {
    at(x, y, s, 0, () => {
      p('M0 -19L15 0L0 19L-15 0Z', '#194293', '#722d10', 2)
      p('M0 -16L12 0L0 15L-12 0Z', '#10baff')
      p('M0 -16V0H-12Z', '#baffff')
      p('M12 0L0 15V0Z', '#2353d3')
    })
  }
  const backgrounds = {
    no_ads: ['#e0ffff', '#26caff', '#1966cf', '#421988'],
    royal_treasury: ['#ffdb9b', '#df6cff', '#8331cc', '#331453'],
    reserve_100: ['#baffff', '#3cdce3', '#1573ca', '#152866'],
    reserve_1500: ['#ffc688', '#f97859', '#ce374a', '#591655'],
    reserve_4000: ['#fffed6', '#ffbd33', '#d05222', '#592552'],
    reserve_500: ['#fff77f', '#53df92', '#00a584', '#10476c'],
  }
  c.fillStyle = stops(c.createRadialGradient(122, 107, 19, 128, 120, 189), backgrounds[id])
  c.fillRect(0, 0, 256, 256)
  for (let i = 0; i < 16; i++)
    at(126, 113, 1, (i * Math.PI) / 8, () => p('M0 0L220 -17L220 17Z', '#ffffff1b'))
  oval(128, 226, 102, 13, '#26074444')
  if (id === 'no_ads') {
    // Gilded shield with a raised, crossed-out strip of film.
    p('M128 15L229 47V118Q222 192 128 242Q34 192 27 118V47Z', bronze, ink, 5)
    p('M128 14L229 46V111Q220 188 128 234Q36 188 27 111V46Z', gold(18, 218), ink, 3.3)
    p('M30 48L128 17L226 48L128 26L30 54Z', ivory)
    p('M128 34L210 60V111Q203 172 128 213Q53 172 46 111V60Z', blue(40, 210), '#8e400c', 4)
    p('M128 37L207 62V111Q200 169 128 210Z', '#1e249752')
    p('M49 63L128 37L207 63L128 47L57 70L49 111Z', '#a4f5ff')
    for (const [x, y] of [
      [37, 55],
      [219, 55],
      [128, 222],
    ]) {
      oval(x, y, 4.8, 4.8, '#b5590b')
      oval(x, y - 1.4, 4, 4, ivory)
    }
    gem(128, 50, 0.8)
    box(58, 77, 140, 91, 13, ink, ink, 4)
    box(58, 73, 140, 91, 13, gradient(72, 167, '#fff', '#a1c4f6'), ink, 4)
    box(62, 89, 132, 59, 7, gradient(89, 148, '#25204f', '#494279'))
    for (let i = 0; i < 7; i++) for (const y of [78, 152]) box(66 + i * 18.7, y, 11, 7, 2, '#32375c')
    p('M110 95L154 118L110 143Z', '#fff', '#cccffe', 2)
    line('M74 178L183 62', ink, 22)
    line('M74 178L183 62', '#a71039', 16)
    line('M74 174L183 58', '#ff3131', 14)
    line('M71 172L180 56', '#ff9780', 3)
    star(41, 44, 14)
    star(214, 128, 10)
    star(173, 197, 7)
  } else if (id === 'royal_treasury') {
    // Open chest. Staves, gold bands and an enamel inset frame the crown.
    p('M41 129L29 60Q23 29 49 26L166 13Q192 13 200 42L216 115Z', gold(10, 132), ink, 5)
    p('M184 20L202 48L214 104L198 104Z', '#cf740b')
    p('M38 46L165 26Q182 25 184 43L197 100L52 119Z', '#7a3913', bronze, 3)
    p('M45 52L166 32Q174 31 177 44L188 90L59 108Z', gradient(33, 98, '#43192b', '#ad343d', '#dc4148'))
    line('M34 44Q38 30 52 30L141 20', ivory, 3)
    p('M25 125L72 97L212 90L223 163L179 208L34 221Z', '#673311', ink, 5)
    for (const [x, y, a] of [
      [54, 99, -0.42],
      [79, 108, 0.25],
      [183, 90, 0.24],
      [203, 107, 0.72],
      [156, 94, 0.2],
      [42, 125, -0.1],
    ])
      coin(x, y, 19, a)
    at(117, 80, 1, -0.16, () => {
      p('M-47 -24L-23 -5L0 -35L24 -4L47 -24L36 26H-36Z', gold(-35, 20), bronze, 3)
      p('M-41 -14L-25 0L-31 21Z', '#f68703')
      p('M42 -14L27 0L30 20Z', '#d76801')
      for (const [x, y] of [
        [-47, -24],
        [0, -35],
        [47, -24],
      ])
        oval(x, y, 6, 6, gold(y - 6, y + 6), bronze, 2)
      box(-38, 13, 76, 14, 5, gold(13, 27), bronze, 2)
      gem(0, -3, 0.88)
    })
    for (const [x, y, a] of [
      [87, 124, 0.5],
      [126, 121, -0.25],
      [159, 115, -0.46],
      [183, 119, 0.25],
    ])
      coin(x, y, 20, a)
    p('M25 127L171 115L220 103L224 173L178 212L34 221Z', gold(110, 215), ink, 5)
    p('M172 118L220 106L222 173L178 210Z', '#c36511')
    p('M182 130L211 118L214 169L186 190Z', '#753021', bronze, 2)
    p('M42 143L157 133L163 196L49 204Z', gradient(128, 201, '#ec6a33', '#9d281c', '#70211b'), bronze, 3)
    line('M46 164L160 155M47 184L161 174', '#761921', 3)
    line('M31 132L168 120L216 108', ivory, 3.5)
    line('M36 211L172 201', '#ffdd58', 4)
    for (const x of [63, 130]) p('M' + x + ' 128l15 -1l7 75l-15 1Z', gold(132, 197), bronze, 2)
    at(106, 150, 1, -0.08, () => {
      box(-20, -17, 40, 44, 6, '#8a3810', ink, 3)
      box(-20, -21, 40, 44, 6, gold(-20, 23), bronze, 2)
      gem(0, 0, 0.91)
    })
    stack(195, 211, 3)
    coin(161, 207, 24, 0.26)
    coin(216, 208, 19, -0.28)
    star(47, 34, 12)
    star(165, 78, 14)
    star(57, 165, 9)
    star(213, 182, 8)
  } else if (id === 'reserve_100') {
    stack(66, 174, 6)
    stack(179, 191, 9)
    stack(124, 212, 3)
    coin(129, 108, 58, 0.16)
    coin(67, 199, 28, -0.41)
    coin(168, 202, 26, 0.5)
    star(50, 66, 15)
    star(194, 61, 11)
    star(151, 165, 13)
  } else if (id === 'reserve_1500' || id === 'reserve_4000') {
    const wagon = id === 'reserve_4000'
    const chest = (x, y, scale, a) =>
      at(x, y, scale, a, () => {
        box(-73, -64, 146, 103, 16, gradient(-64, 40, '#ffbe48', '#a74d15', '#63311b'), ink, 5)
        box(-64, -55, 128, 90, 9, gradient(-55, 35, '#4d252d', '#bd6231'), '#ffd276', 4)
        for (let i = -2; i <= 2; i++) stack(i * 25, 8, i % 2 ? 5 : 4)
        coin(-31, -36, 20, -0.28)
        coin(9, -26, 20, 0.27)
        coin(42, -28, 20, -0.47)
        box(-78, -4, 156, 69, 7, gradient(0, 61, '#bf6427', '#743213'), ink, 5)
        box(-77, -6, 154, 12, 4, gold(-5, 6), bronze, 2)
        box(-76, 50, 152, 12, 3, gold(50, 60), bronze, 2)
        for (const j of [-50, 50]) box(j - 8, -5, 16, 68, 3, gold(-5, 65), bronze, 2)
        box(-19, 2, 38, 38, 5, gold(3, 39), bronze, 3)
        gem(0, 21, 0.75)
      })
    if (wagon) {
      chest(74, 98, 0.65, -0.12)
      chest(174, 85, 0.69, 0.09)
      box(24, 142, 208, 38, 8, gradient(140, 174, '#bc5532', '#863e25'), ink, 5)
      chest(126, 128, 0.77, 0)
      for (const x of [61, 195]) {
        oval(x, 184, 34, 34, '#733424', ink, 6)
        oval(x, 184, 28, 28, '#bf6223', ivory, 3)
        for (let j = 0; j < 4; j++) at(x, 184, 1, (j * Math.PI) / 4, () => box(-3, -27, 6, 54, 2, '#ffe358'))
        oval(x, 184, 12, 12, '#ffbf39', bronze, 3)
      }
      stack(143, 223, 4)
      coin(107, 201, 24, -0.31)
    } else {
      chest(123, 123, 1.12, -0.1)
      stack(54, 210, 4)
      stack(184, 209, 5)
      coin(92, 198, 28, 0.01)
      coin(204, 211, 23, 0.5)
    }
    star(61, 49, 14)
    star(150, 35, 12)
    star(212, 142, 12)
    star(80, 166, 10)
  } else {
    // Folded leather coin purse with a braided blue cord.
    p(
      'M84 80Q72 51 48 43L65 24L90 29L108 14L140 23L162 19L184 39L153 82Z',
      gradient(18, 90, '#f89035', '#89411f'),
      ink,
      5,
    )
    p('M58 40L68 30L90 35L111 21L139 29L162 25L177 39L149 46L115 37L85 49Z', '#743120')
    p('M59 45L84 49L105 76L85 75Z', '#ffb450')
    p('M112 37L120 77L135 75L147 46Z', '#bc5b26')
    p(
      'M84 76Q26 121 22 169Q16 219 83 223L162 221Q229 205 208 150Q196 116 152 76Z',
      stops(c.createRadialGradient(79, 122, 15, 106, 158, 103), ['#ffc164', '#de7129', '#a74418', '#6f2920']),
      ink,
      5,
    )
    p('M39 198Q24 149 82 98L61 135L43 182L71 155L57 201Z', '#ffb353')
    p('M165 101L179 158L202 185L192 142Z', '#873418')
    p('M90 80L102 84L71 134Z', '#ae411f')
    p('M122 80L146 84L160 127Z', '#88311e')
    c.setLineDash([5, 6])
    line('M42 193Q81 223 174 199M62 120L80 99', '#ffcd6f', 3)
    c.setLineDash([])
    at(117, 77, 1, -0.11, () => {
      box(-42, -12, 84, 27, 11, '#1f228c', ink, 4)
      box(-42, -12, 84, 18, 9, blue(-12, 11), '#263073', 2)
      for (let i = -32; i <= 24; i += 12) line('M' + i + ' -8l8 10', '#61f6ff', 3)
      gem(0, 0, 0.89)
    })
    line('M148 78Q192 58 195 93T159 101M149 83L173 123', ink, 12)
    line('M148 78Q192 58 195 93T159 101M149 83L173 123', '#256aff', 7)
    oval(173, 123, 8, 8, gold(114, 130), bronze, 2)
    coin(106, 152, 42, -0.1)
    stack(204, 203, 4)
    coin(174, 208, 24, -0.28)
    coin(219, 216, 18, 0.22)
    star(83, 124, 11)
    star(186, 49, 12)
    star(212, 170, 8)
    star(26, 127, 6)
  }
  const out = document.createElement('canvas')
  out.width = out.height = 256
  const dest = out.getContext('2d', { alpha: false })
  dest.imageSmoothingQuality = 'high'
  dest.drawImage(canvas, 0, 0, 256, 256)
  return out.toDataURL('image/png')
}
