// Render the catalogue art with the actual in-game models.
// Run with no arguments for all five files or specify the desired names,
// e.g. node scripts/art.mjs hero maskable
// CHROMIUM can be set for systems without /usr/bin/chromium.
import { launchBrowser } from './browser.mjs'
import { readFile, writeFile, mkdir } from 'node:fs/promises'

const browser = await launchBrowser(['--enable-unsafe-swiftshader', '--use-angle=swiftshader'])
try {
  const page = await browser.newPage()
  const root = new URL('../', import.meta.url)
  await mkdir(new URL('promo/', root), { recursive: true })
  await page.route('http://art.test/**', async (route) => {
    const path = new URL(route.request().url()).pathname
    if (['/latin.woff2', '/cyrillic.woff2'].includes(path))
      return route.fulfill({
        contentType: 'font/woff2',
        body: await readFile(
          new URL(
            'node_modules/@fontsource/russo-one/files/russo-one-' + path.slice(1, -6) + '-400-normal.woff2',
            root,
          ),
        ),
      })
    if (path === '/')
      return route.fulfill({
        contentType: 'text/html',
        body: '<script type="importmap">{"imports":{"three":"/node_modules/three/build/three.module.js"}}</script>',
      })
    if (!/^\/(src|node_modules\/three\/build)\/[\w.-]+\.js$/.test(path)) return route.abort()
    await route.fulfill({
      contentType: 'text/javascript',
      body: await readFile(new URL(path.slice(1), root)),
    })
  })
  await page.goto('http://art.test/')
  const formats = ['icon', 'cover', 'hero', 'maskable', 'new-year']
  // Render platform exports from the original high-resolution scene.
  const exports = {
    'universal-576': ['icon',576,576], 'catalog-278': ['icon',278,278],
    'small-150': ['icon',150,150], 'favicon-32': ['icon',32,32],
    'snippet-1120': ['cover',1120,630], 'hero-mobile': ['maskable',1400,1400],
  }
  const names = process.argv.slice(2).flatMap(name => name === '--platforms' ? Object.keys(exports) : [name])
  for (const name of names.length ? names : formats) {
    if (!formats.includes(name) && !Object.hasOwn(exports, name)) throw Error('Unknown artwork format ' + name)
    const data = await page.evaluate(compose, exports[name] || [name])
    await writeFile(new URL('promo/' + name + '.png', root), Buffer.from(data.split(',')[1], 'base64'))
  }
} finally {
  await browser.close()
}

async function compose([name, width, height]) {
  const T = await import('three')
  const { enemy } = await import('/src/enemies.js')
  const { tower } = await import('/src/towers.js')
  const { castle, portal } = await import('/src/landmarks.js')
  const icon = name === 'icon',
    maskable = name === 'maskable',
    hero = name === 'hero'
  const w = icon || maskable ? 512 : hero ? 1560 : name === 'new-year' ? 928 : 800,
    h = icon || maskable ? 512 : hero ? 520 : name === 'new-year' ? 540 : 470,
    ss = 3
  let seed = 187
  const rand = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
  const renderer = new T.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true })
  renderer.setSize(w * ss, h * ss)
  const canvas = document.createElement('canvas')
  canvas.width = w * ss
  canvas.height = h * ss
  const ctx = canvas.getContext('2d')
  ctx.scale(ss, ss)
  const gradient = ctx.createLinearGradient(0, 0, 0, h)
  gradient.addColorStop(0, hero ? '#3838b4' : '#0966d8')
  gradient.addColorStop(0.45, hero ? '#6bd1ff' : '#52dcff')
  gradient.addColorStop(0.69, '#e1fdff')
  gradient.addColorStop(0.71, '#d5ed64')
  gradient.addColorStop(1, '#559b28')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, w, h)
  function poly(points, fill) {
    ctx.beginPath()
    for (const [x, y] of points) ctx.lineTo(x, y)
    ctx.closePath()
    ctx.fillStyle = fill
    ctx.fill()
  }
  function ellipse(x, y, a, b, c) {
    ctx.beginPath()
    ctx.ellipse(x, y, a, b, 0, 0, Math.PI * 2)
    ctx.fillStyle = c
    ctx.fill()
  }
  function radial(x, y, r, color) {
    const g = ctx.createRadialGradient(x, y, 1, x, y, r)
    g.addColorStop(0, color)
    g.addColorStop(1, 'rgba(255,255,255,0)')
    ellipse(x, y, r, r, g)
  }
  function glint(x, y, r) {
    radial(x, y, r * 2.2, '#fffab8aa')
    poly(
      [
        [x - r, y],
        [x - r * 0.24, y - r * 0.19],
        [x, y - r * 1.4],
        [x + r * 0.24, y - r * 0.19],
        [x + r, y],
        [x + r * 0.24, y + r * 0.19],
        [x, y + r * 1.4],
        [x - r * 0.24, y + r * 0.19],
      ],
      '#fff',
    )
  }
  const sunX = w * 0.46,
    sunY = h * 0.5
  radial(sunX, sunY, 340, '#fffecc')
  for (let a = 0; a < 6.25; a += 0.32) {
    const reach = hero ? 1000 : 650
    const ray = (t) => [sunX + reach * Math.cos(t), sunY + reach * Math.sin(t)]
    poly([[sunX, sunY], ray(a), ray(a + 0.035 + rand() * 0.1)], '#ffffff29')
  }
  function cloud(x, y, s) {
    for (const [u, v, r] of [
      [-1, 0, 0.4],
      [-0.48, -0.1, 0.65],
      [0.25, -0.27, 0.8],
      [1, 0.03, 0.43],
    ])
      ellipse(x + u * s, y + v * s, r * s, r * s * 0.82, '#f1fcff')
    ellipse(x, y + s * 0.2, 1.7 * s, 0.27 * s, '#f1fcff')
  }
  cloud(16, 127, 64)
  cloud(w - 48, 110, 52)
  cloud(w * 0.52, 189, 50)
  if (hero) {
    cloud(460, 163, 64)
    cloud(1150, 132, 71)
  }
  for (let i = 0; i < (hero ? 32 : 15); i++) {
    const x = rand() * w,
      y = 147 + rand() * 115
    poly(
      [
        [x - 124, 335],
        [x, y],
        [x + 140, 335],
      ],
      '#58afcb',
    )
    poly(
      [
        [x - 124, 335],
        [x, y],
        [x + 16, 335],
      ],
      '#86d4e5',
    )
    poly(
      [
        [x - 34, y + ((335 - y) * 34) / 124],
        [x, y],
        [x + 39, y + ((335 - y) * 39) / 140],
        [x + 7, y + 24],
        [x - 11, y + 39],
      ],
      '#dcfaff',
    )
  }
  function tree(x, y, s) {
    for (let i = 0; i < 3; i++) {
      const r = (0.31 - i * 0.048) * s,
        b = y - i * s * 0.22
      poly(
        [
          [x - r, b],
          [x, b - 0.6 * s],
          [x + r, b],
        ],
        ['#0c7e75', '#149e65', '#3abe58'][i],
      )
      poly(
        [
          [x - r, b],
          [x, b - 0.6 * s],
          [x - r * 0.125, b - 0.061 * s],
        ],
        ['#31a870', '#53c65c', '#88dd49'][i],
      )
    }
  }
  ellipse(w / 2, 446, w, 163, '#addb45')
  for (let i = 0; i < (hero ? 135 : 72); i++) tree(rand() * w, 289 + rand() * 53, 45 + rand() * 95)
  ellipse(w / 2, 490, w * 0.95, 173, '#93cf30')
  if (hero)
    poly(
      [
        [221, 349],
        [283, 345],
        [753, 384],
        [1230, 328],
        [1469, 343],
        [1514, 443],
        [1055, 490],
        [640, 520],
        [119, 520],
        [417, 404],
      ],
      '#ffc665',
    )
  else
    poly(
      [
        [130, 317],
        [221, 312],
        [650, 378],
        [744, h],
        [0, h],
        [0, 430],
        [410, 396],
      ],
      '#ffc665',
    )
  for (let i = 0; i < (hero ? 180 : 85); i++) {
    const x = rand() * w,
      y = 328 + rand() * 170
    ellipse(x, y, 3 + rand() * 13, 2 + rand() * 2, '#fff5b740')
  }
  tree(25, 377, 184)
  tree(w - 11, 402, 211)
  if (hero) {
    const hue = ctx.createLinearGradient(0, h, 0, 0)
    hue.addColorStop(0, '#f68e361a')
    hue.addColorStop(0.58, '#8562d64f')
    hue.addColorStop(1, '#6044ad20')
    ctx.fillStyle = hue
    ctx.fillRect(0, 0, w, h)
  }
  const scene = new T.Scene()
  const camera = new T.OrthographicCamera(0, w, h, 0, 0.1, 5000)
  camera.position.z = 2400
  const warm = new T.DirectionalLight(0xffedd0, 2.6)
  warm.position.set(-0.6, 0.88, 0.6)
  const rim = new T.DirectionalLight(0xffe487, 3.45)
  rim.position.set(0.75, 0.83, -0.87)
  scene.add(warm, rim, new T.HemisphereLight(0xe5efff, 0xffd1ec, 1.68))
  function place(obj, x, y, z, s, angle, tilt = 0, roll = 0) {
    obj.position.set(x, h - y, z)
    obj.rotation.set(tilt, angle, roll, 'ZXY')
    obj.scale.multiplyScalar(s)
    scene.add(obj)
    return obj
  }
  function unit(type, x, y, z, s, angle, roll) {
    const o = place(enemy(type), x, y, z, s, angle, 0, roll)
    o.children[1].rotation.x = -0.017
    o.children[2].position.z = 0.08
    o.children[3].position.y = 0.05
    return o
  }
  function render(outline) {
    renderer.render(scene, camera)
    if (outline) {
      const mask = document.createElement('canvas')
      mask.width = w * ss
      mask.height = h * ss
      const m = mask.getContext('2d')
      m.drawImage(renderer.domElement, 0, 0)
      m.globalCompositeOperation = 'source-in'
      m.fillStyle = '#211842'
      m.fillRect(0, 0, w * ss, h * ss)
      for (let a = 0; a < 6.27; a += Math.PI / 8)
        ctx.drawImage(mask, outline * Math.cos(a), outline * Math.sin(a) + 1, w, h)
    }
    ctx.drawImage(renderer.domElement, 0, 0, w, h)
    scene.children.filter((o) => o.isGroup).forEach((o) => scene.remove(o))
  }
  function lightning(zap) {
    ctx.lineJoin = 'round'
    ctx.lineCap = 'round'
    for (const [width, color] of [
      [37, '#9200ff19'],
      [21, '#9600ff55'],
      [13, '#b43dff'],
      [8, '#f2adff'],
      [4, 'white'],
    ]) {
      ctx.beginPath()
      for (const [x, y] of zap) ctx.lineTo(x, y)
      ctx.lineWidth = width
      ctx.strokeStyle = color
      ctx.stroke()
    }
  }
  if (name === 'new-year') {
    for (const lang of ['latin', 'cyrillic']) {
      const font = new FontFace('Fest', 'url(/' + lang + '.woff2)')
      await font.load()
      document.fonts.add(font)
    }
    const night = ctx.createLinearGradient(0, 0, w, h)
    night.addColorStop(0, '#090c34')
    night.addColorStop(0.44, '#29215f')
    night.addColorStop(0.78, '#006aa6')
    night.addColorStop(1, '#7cf7f5')
    ctx.fillStyle = night
    ctx.fillRect(0, 0, w, h)
    radial(760, 213, 330, '#57ebffbd')
    radial(184, 400, 303, '#cd3db455')
    for (let i = 0; i < 175; i++) {
      const x = rand() * w,
        y = rand() * h,
        r = 0.3 + rand() * 1.8
      ellipse(x, y, r, r, '#c4f7ffb3')
    }
    function pine(x, y, k) {
      for (let n = 0; n < 4; n++) {
        const size = k * (1 - 0.13 * n),
          v = y - n * 38 * k
        const tri = (r, t, color) =>
          poly(
            [
              [x - 58 * r, v + t],
              [x, v - 110 * r + t],
              [x + 58 * r, v + t],
            ],
            color,
          )
        tri(size, 0, '#164477')
        tri(size * 0.87, -12 * size, '#76c6ec')
        tri(size * 0.78, -22 * size, '#dcf3ff')
      }
    }
    for (let i = 0; i < 19; i++) pine(i * 55 + rand() * 35, 468, 0.18 + rand() * 0.52)
    pine(904, 420, 1.22)
    pine(489, 448, 0.74)
    pine(3, 479, 1.08)
    ellipse(460, 615, 970, 216, '#8fc6ec')
    ellipse(704, 608, 784, 198, '#defaff')
    ellipse(350, 617, 646, 163, '#adc3ef')
    ellipse(560, 635, 782, 161, '#f0fbff')
    function fireworks(x, y, r, colors) {
      for (let i = 0; i < 26; i++) {
        const a = (i * 2 * Math.PI) / 26,
          d = r * (0.64 + 0.44 * rand())
        const at = (t) => [x + Math.cos(a) * d * t, y + Math.sin(a) * d * t + 0.23 * t * t * d]
        for (let j = 2; j < 14; j++) {
          ctx.globalAlpha = 0.28 + j * 0.05
          ctx.beginPath()
          ctx.moveTo(...at(j / 14))
          ctx.lineTo(...at((j + 1) / 14))
          ctx.lineWidth = 2.95 - j * 0.11
          ctx.strokeStyle = colors[i % colors.length]
          ctx.stroke()
        }
        ctx.globalAlpha = 1
        const [u, v] = at(1.02)
        ellipse(u, v, 2.3, 2.3, '#fff7d0')
        if (i % 4 === 2) glint(u, v, 5)
      }
      radial(x, y, r * 0.58, '#ffcb80')
    }
    fireworks(816, 95, 116, ['#ffd44e', '#fd96e9', '#fff3a9'])
    fireworks(535, 107, 96, ['#cf72ff', '#79ffff', '#ffe05e'])
    for (const [x, y, r] of [
      [660, 431, 156],
      [821, 465, 98],
      [492, 462, 86],
    ])
      ellipse(x, y, r, 22, '#333c844a')
    const column = place(tower('salute', 3), 665, 436, 60, 137, -0.07, 0.22, -0.049)
    column.userData.tick(1, 0.01, 0)
    render(4)
    const beam = place(tower('prism', 2), 826, 473, 100, 95, 0.03, 0.24, -0.08)
    beam.userData.tick(0.48)
    render(4)
    const crystal = place(tower('frost', 3), 515, 464, 40, 79, 0.28, 0.29, 0.03)
    crystal.userData.tick(0.77)
    render(3)
    for (const [x, y, r] of [
      [480, 287, 12],
      [590, 145, 9],
      [751, 255, 9],
      [799, 309, 11],
      [876, 367, 12],
      [556, 399, 9],
      [908, 76, 6],
      [415, 220, 8],
      [155, 76, 8],
      [56, 332, 7],
    ])
      glint(x, y, r)
    function label(msg, x, y, size, fill, line = 6) {
      ctx.font = size + 'px Fest'
      ctx.lineJoin = 'round'
      ctx.textAlign = 'center'
      ctx.strokeStyle = '#111538'
      ctx.lineWidth = line
      ctx.strokeText(msg, x, y + 4)
      ctx.fillStyle = fill
      ctx.fillText(msg, x, y)
    }
    label('НОВОГОДНИЙ', 243, 145, 48, '#e3faff')
    label('ДОЗОР', 243, 214, 80, '#ffffff')
    const amber = ctx.createLinearGradient(0, 246, 0, 351)
    amber.addColorStop(0, '#fffee4')
    amber.addColorStop(0.39, '#ffe56f')
    amber.addColorStop(1, '#ff9e19')
    label('−20%', 241, 355, 144, amber, 12)
    poly(
      [
        [38, 382],
        [451, 382],
        [429, 413],
        [451, 445],
        [38, 445],
        [61, 413],
      ],
      '#881933',
    )
    poly(
      [
        [32, 376],
        [445, 376],
        [423, 407],
        [445, 438],
        [32, 438],
        [55, 407],
      ],
      '#e22a51',
    )
    label('ДО 31 ДЕКАБРЯ', 241, 418, 32, '#fff9ed', 2)
    for (let i = 0; i < 40; i++) {
      const x = rand() * w,
        y = rand() * h,
        r = 0.8 + rand() * 2.7
      if (x > 438 || y < 77 || y > 450) ellipse(x, y, r, r, '#ffffffc0')
    }
  } else if (maskable) {
    // Check all model vertices, including the tips of both ears.
    // Outlines extend by up to six additional pixels.
    function safe(obj) {
      obj.updateMatrixWorld()
      const p = new T.Vector3()
      obj.traverse((mesh) => {
        if (!mesh.isMesh) return
        const a = mesh.geometry.attributes.position
        for (let i = 0; i < a.count; i++) {
          p.fromBufferAttribute(a, i).applyMatrix4(mesh.matrixWorld)
          if (Math.hypot(p.x - w / 2, p.y - h / 2) + 6 > w * 0.4)
            throw Error('Model exceeds maskable safe zone')
        }
      })
    }
    ellipse(253, 433, 106, 16, '#7f452b55')
    radial(252, 207, 213, '#fffbd1cf')
    safe(unit('goblin', 245, 431, 0, 309, -0.18, -0.03))
    render(4.5)
    glint(348, 205, 11)
    glint(147, 106, 9)
    glint(353, 114, 6)
  } else if (hero) {
    ellipse(1350, 385, 190, 27, '#5a283c55')
    place(castle(), 294, 354, -400, 73, -0.37, 0.115)
    render(1.75)
    const gate = place(portal(), 1352, 378, -380, 131, -0.27, 0.27)
    gate.userData.tick(0.9)
    render(0)
    for (const [x, y, rx, ry] of [
      [117, 460, 105, 29],
      [505, 479, 164, 26],
      [980, 427, 164, 26],
      [740, 478, 94, 16],
      [1211, 464, 85, 14],
      [1416, 482, 78, 16],
    ])
      ellipse(x, y, rx, ry, '#7f452b55')
    const ice = place(tower('frost', 3), 118, 462, 20, 106, -0.31, 0.19, 0.022)
    ice.userData.tick(1.49)
    const storm = place(tower('storm', 3), 487, 486, 20, 164, 0.25, 0.14, -0.047)
    storm.userData.tick(0.4)
    render(2.6)
    unit('boss', 983, 422, 20, 191, -0.43, 0.078)
    render(3.8)
    unit('guard', 1417, 482, 260, 167, -0.47, 0.056)
    unit('goblin', 744, 477, 260, 187, -0.33, 0.077)
    unit('runner', 1213, 466, 260, 193, -0.65, 0.067)
    render(2.8)
    lightning([
      [548, 183],
      [613, 160],
      [646, 174],
      [702, 148],
      [737, 177],
      [769, 162],
      [829, 220],
    ])
    radial(829, 220, 91, '#ffb4ff')
    glint(829, 220, 32)
    glint(574, 177, 13)
    glint(634, 59, 11)
    glint(703, 209, 7)
    glint(370, 93, 9)
    glint(80, 67, 13)
    glint(90, 257, 15)
    glint(1148, 87, 10)
    glint(1481, 135, 12)
    glint(1241, 244, 8)
  } else if (icon) {
    place(castle(), 248, 351, -630, 72, -0.36, 0.08)
    render(1.6)
    unit('goblin', 228, 693, 0, 486, -0.18, -0.07)
    render(5)
    glint(402, 344, 14)
    glint(72, 61, 13)
    glint(391, 66, 8)
  } else {
    place(castle(), 193, 326, -400, 67, -0.37, 0.1)
    render(1.25)
    ellipse(564, 382, 142, 22, '#7f452b55')
    ellipse(700, 449, 77, 15, '#7f452b55')
    ellipse(387, 451, 73, 15, '#7f452b55')
    const storm = place(tower('storm', 3), 136, 497, 20, 106, 0.3, 0.14, -0.052)
    storm.userData.tick(0.4)
    render(2.4)
    unit('boss', 560, 381, 20, 153, -0.44, 0.065)
    render(3.1)
    unit('guard', 697, 451, 260, 142, -0.47, 0.056)
    unit('goblin', 390, 449, 260, 158, -0.33, 0.077)
    render(2.5)
    const zap = [
      [173, 293],
      [240, 259],
      [266, 275],
      [304, 238],
      [334, 248],
      [435, 214],
    ]
    lightning(zap)
    radial(435, 214, 73, '#ffb4ff')
    glint(435, 214, 27)
    glint(200, 287, 11)
    glint(315, 126, 8)
    glint(257, 297, 7)
    glint(333, 68, 9)
    glint(71, 42, 11)
  }
  const output = document.createElement('canvas')
  output.width = width || w
  output.height = height || h
  const final = output.getContext('2d', { alpha: false })
  final.imageSmoothingQuality = 'high'
  const scale = Math.max(output.width / w, output.height / h)
  final.drawImage(canvas, (output.width - w * scale) / 2, (output.height - h * scale) / 2, w * scale, h * scale)
  renderer.dispose()
  return output.toDataURL('image/png')
}
