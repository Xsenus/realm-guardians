import * as T from 'three'
import { makeTerrain, Batch } from './terrain'
import { castle, portal } from './landmarks'
import { collapseDuration } from './collapse.js'
import { createIntro } from './intro.js'
import { createBossIntro, emergeBoss } from './boss.js'
import { createBossFall } from './boss-fall.js'
import { tower } from './towers'
import { enemy, portraitCamera } from './enemies'
import { stats } from './game'
import { finaleFrames } from './legends.js'
import { sight, towerRate, windup } from './rivals.js'
import { pose } from './strike.js'
import { Effects } from './fx'
import { TowerBatch } from './tower-batch.js'
import { MobBatch } from './mob-batch.js'
const V = T.Vector3
const tau = Math.PI * 2
const overscan = 1.5

function lights(scene, shadow) {
  const sun = new T.DirectionalLight(0xffedc9, 2.16)
  sun.position.set(-8, 14, -5)
  if (shadow) {
    sun.castShadow = true
    Object.assign(sun.shadow.camera, { left: -21, right: 21, top: 20, bottom: -20, near: 0.1, far: 54 })
    sun.shadow.mapSize.set(2048, 2048)
    sun.shadow.normalBias = 0.035
    sun.shadow.bias = -0.00019
    sun.shadow.radius = 2.45
  }
  scene.add(sun, new T.HemisphereLight(0xfff9ff, 0xc6c2fb, 1.78))
  const fill = new T.DirectionalLight(0xd9ebff, 0.43)
  fill.position.set(3, 4, 6)
  scene.add(fill)
}

function dispose(root) {
  root.removeFromParent()
  root.traverse((m) => {
    if (!m.geometry) return
    m.geometry.dispose()
    m.material.map?.dispose()
    m.material.dispose()
    if (m.isInstancedMesh) m.dispose()
  })
}

function foundation() {
  const b = new Batch()
  b.tube(0, 0, 0, 0.925, 0.93, 0.103, 12, 0x605551)
  b.tube(0, 0.1, 0, 0.913, 0.88, 0.11, 12, 0x968883)
  b.tube(0, 0.21, 0, 0.86, 0.82, 0.05, 12, 0xe8d6ab)
  b.tube(0, 0.26, 0, 0.71, 0.696, 0.013, 12, 0x9e8c79)
  b.tube(0, 0.273, 0, 0.672, 0.664, 0.012, 12, 0xb9a78d)
  for (let i = 0; i < 12; i++) {
    const a = (i * tau) / 12
    b.box(0.78 * Math.cos(a), 0.254, 0.78 * Math.sin(a), 0.145, 0.008, 0.026, 0x8b7967, a)
  }
  const group = new T.Group(),
    base = b.mesh()
  group.add(base)
  const plus = new Batch()
  for (const [size, y, h, c] of [
    [0.84, 0, 0.055, 0x6f5439],
    [0.735, 0.055, 0.068, 0xfffcdf],
  ]) {
    plus.box(0, y, 0, size, h, size * 0.32, c)
    plus.box(0, y, 0, size * 0.32, h + 0.001, size, c)
  }
  const mesh = plus.mesh({ emissive: 0x302610 })
  mesh.castShadow = false
  mesh.receiveShadow = false
  mesh.position.y = 0.304
  group.add(mesh)
  return group
}

export class View {
  constructor(canvas) {
    this.canvas = canvas
    const renderer = (this.renderer = new T.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    }))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = T.PCFShadowMap
    renderer.shadowMap.autoUpdate = false
    this.scene = new T.Scene()
    lights(this.scene, true)
    this.camera = new T.OrthographicCamera(-12, 12, 7, -7, 0.1, 100)
    this.towerObjs = new Map()
    this.mobs = new Map()
    this.falls = new Set()
    this.icons = {}
    this.portraits = new Map()
    this.cache = document.createElement('canvas')
    this.cache.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:-1'
    canvas.before(this.cache)
    this.fx = new Effects(this)
    this.shadowGeo = new T.CircleGeometry(0.46, 14)
    this.shadowMat = new T.MeshBasicMaterial({
      color: 0x1f132d,
      transparent: true,
      opacity: 0.33,
      depthWrite: false,
    })
    this.batteries = new TowerBatch(this.scene)
    this.crowd = new MobBatch(this.scene, this.shadowGeo, this.shadowMat)
    this.scene.onBeforeRender = () => {
      if (!this.world.visible && !this.intro && !this.ending) {
        this.crowd.collect(this.mobs)
        this.batteries.collect(this.towerObjs)
      }
    }
    this.lanes = []
    this.heading = {x:0,z:0}
    this.range = new T.Mesh(
      new T.CircleGeometry(1, 96),
      new T.MeshBasicMaterial({ color: 0x36dbe7, transparent: true, opacity: 0.21, depthWrite: false }),
    )
    this.range.rotation.x = -Math.PI / 2
    const rim = new T.Mesh(
      new T.RingGeometry(0.989, 1, 96),
      new T.MeshBasicMaterial({ color: 0xd2ffff, transparent: true, opacity: 0.94, depthWrite: false }),
    )
    this.range.add(rim)
    this.scene.add(this.range)
    this.outline = new T.Mesh(
      new T.RingGeometry(0.964, 1.02, 48),
      new T.MeshBasicMaterial({ color: 0xfffbac, transparent: true, opacity: 0.96, depthWrite: false }),
    )
    this.outline.rotation.x = -Math.PI / 2
    this.scene.add(this.outline)
    this.resize()
    this.time = 0
  }
  // First paint needs only the visible tray. Other icons are generated once,
  // on demand, offscreen so changing pages never resizes the battlefield.
  towerIcon(type) {
    if (this.icons[type]) return this.icons[type]
    const scene = new T.Scene()
    const cam = new T.OrthographicCamera(-1.49, 1.49, 1.49, -1.49, 0.1, 50)
    cam.position.set(0, 5.6, 10)
    cam.lookAt(0, 1.15, 0)
    const sun = new T.DirectionalLight(0xfff3df, 2.45)
    sun.position.set(-6, 10, 5)
    scene.add(sun, new T.HemisphereLight(0xffffff, 0xfcd9ff, 2.14))
    const obj = tower(type)
    scene.add(obj)
    this.icons[type] = this.thumbnail(scene, cam, 240)
    dispose(obj)
    return this.icons[type]
  }
  portraitOf(type, rival) {
    const key = rival ? 'boss-' + rival.id : type
    if (this.portraits.has(key)) return this.portraits.get(key)
    const m = enemy(type, rival),
      scene = new T.Scene()
    scene.add(m)
    lights(scene, false)
    try {
      const url = this.thumbnail(scene, portraitCamera(m), 152)
      // One full page of seals plus the regular troop portraits.
      if (this.portraits.size >= 24) this.portraits.delete(this.portraits.keys().next().value)
      this.portraits.set(key,url)
      return url
    } finally {
      m.userData.material.dispose()
    }
  }
  thumbnail(scene, cam, size) {
    const r3 = this.renderer
    // The icon tray and the portraits have fixed resolutions. Keep one
    // scratch surface of each size for the lifetime of the renderer.
    this.tiles ??= new Map()
    if (!this.tiles.has(size)) {
      const tile = new T.WebGLRenderTarget(size, size, { samples: 4, colorSpace: T.SRGBColorSpace })
      const image = document.createElement('canvas')
      image.width = image.height = size
      const ctx = image.getContext('2d')
      this.tiles.set(size, {tile,image,ctx,data:ctx.createImageData(size,size),pixels:new Uint8Array(size*size*4)})
    }
    const {tile,image,ctx,data,pixels} = this.tiles.get(size)
    const previous = r3.getRenderTarget()
    try {
      r3.setRenderTarget(tile)
      r3.render(scene, cam)
      r3.readRenderTargetPixels(tile, 0, 0, size, size, pixels)
    } finally {
      r3.setRenderTarget(previous)
    }
    // WebGL returns scanlines bottom-up, ImageData starts at the top.
    const stride = size * 4
    for (let y = 0; y < size; y++)
      data.data.set(pixels.subarray(y * stride, (y + 1) * stride), (size - y - 1) * stride)
    ctx.putImageData(data, 0, 0)
    return image.toDataURL()
  }
  resize() {
    const w = innerWidth, h = innerHeight, ratio = w / h
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize)
    const pixels = Math.min(devicePixelRatio, 2, 2200 / Math.max(w, h))
    const scale = this.game?.level.scale || 1
    const prev = this.viewport
    if (!prev || prev.w !== w || prev.h !== h || prev.dpr !== devicePixelRatio) {
      this.fx.resize()
      if (prev?.pixels !== pixels) this.renderer.setPixelRatio(pixels)
      this.renderer.setSize(w, h, false)
    } else if (prev.rem === rem && prev.scale === scale) return
    this.viewport = { w, h, dpr: devicePixelRatio, pixels, scale, rem }
    const portrait = (this.portrait = ratio <= 10 / 11)
    const cam = this.camera
    const height =
      scale *
      (portrait ? Math.max(21.9 / (1 - (24.7 * rem) / h), 13.6 / ratio) : Math.max(14.25, 25.2 / ratio))
    const width = height * ratio
    this.px = w / width
    Object.assign(cam, { left: -width / 2, right: width / 2, top: height / 2, bottom: -height / 2 })
    const look = new V(portrait ? (2.74 * rem) / this.px : 0, 0, 0.02)
    cam.position.copy(portrait ? new V(14, 24, 0) : new V(0, 18, 15)).add(look)
    cam.lookAt(look)
    cam.updateProjectionMatrix()
    cam.updateMatrixWorld()
    if (this.castle) this.orient()
    this.dirty = true
  }
  screen(x, z, y = 0) {
    const v = (this.projection ??= new V()).set(x,y,z).project(this.camera)
    return [((v.x + 1) * innerWidth) / 2, ((1 - v.y) * innerHeight) / 2]
  }
  ground(x, y) {
    const ray = new T.Raycaster()
    ray.setFromCamera(new T.Vector2((2 * x) / innerWidth - 1, 1 - (2 * y) / innerHeight), this.camera)
    return ray.ray.intersectPlane(new T.Plane(new V(0, 1, 0), 0), new V())
  }
  resetCamera() {
    if (this.intro?.boss) {
      this.intro.fade(0)
      const { boss, fall, scale } = this.intro
      if (fall) {
        fall.dispose()
        this.falls.delete(fall)
      } else {
        const model = this.mobs.get(boss)
        const { shadow } = model.userData
        shadow.visible = model.visible = true
        model.scale.setScalar(scale)
        model.rotation.x = 0
        shadow.scale.setScalar(1.9)
      }
    }
    this.intro = this.ending = null
    this.cache.style.transform = ''
    this.camera.zoom = 1
    this.camera.clearViewOffset()
    this.px = this.viewport.w / (this.camera.right - this.camera.left)
    this.dirty = true
  }
  load(game) {
    if (this.ending || this.intro) this.resetCamera()
    if (this.root) {
      this.clearMobs()
      this.batteries.clear()
      dispose(this.root)
      this.fx.list = []
      this.ghost = null
      this.towerObjs.clear()
    }
    this.game = game
    this.renderer.localClippingEnabled = game.rival?.id === 'burrow'
    this.resize()
    this.root = new T.Group()
    this.scene.add(this.root)
    this.world = makeTerrain(game)
    this.root.add(this.world)
    this.flow = this.world.children[0]
    this.root.add(this.flow)
    const { path, pads } = game.level
    const [x, z] = path[0],
      [a, b] = path.at(-1)
    this.castle = castle()
    this.gate = portal(game.rival)
    this.castle.position.set(a, 0, b - 0.69)
    this.gate.position.set(x, 0, z - 0.35)
    this.orient()
    this.root.add(this.castle, this.gate)
    this.pads = pads.map(([x, z]) => {
      const pad = foundation()
      pad.position.set(x, 0, z)
      this.root.add(pad)
      return pad
    })
    game.towers.forEach((t) => this.place(t))
    this.dirty = true
  }
  orient() {
    this.castle.rotation.y = this.portrait ? 0.82 : -0.885
    this.gate.rotation.y = this.portrait ? 1.13 : 0.845
  }
  startIntro(boss, fall) {
    if (boss) {
      const center = fall?.origin ?? this.gate.position
      const extras = []
      for (const [enemy, model] of this.mobs) if (enemy !== boss) extras.push(model)
      for (const tower of this.towerObjs.values())
        if (tower.position.distanceTo(center) < 4.5) extras.push(tower)
      this.intro = createBossIntro(boss, this.mobs.get(boss)?.scale.x, extras, fall)
    } else this.intro = createIntro(this.game.road, this.game.level.scale)
    this.dirty = true
  }
  // One wide terrain render covers the whole move. Keep the 3D models and
  // effects at native resolution, with the same offsets as the background.
  prepareCamera(collapse) {
    const { camera } = this
    camera.zoom = 1
    camera.clearViewOffset()
    this.anchor = this.fx.point(this.castle.position, collapse ? 1 : 0)
    camera.zoom = 1 / overscan
    camera.updateProjectionMatrix()
    collapse?.(collapseDuration)
    // Supersample the moving scenery on 1× displays within the existing
    // drawing-buffer limit. Only the cached image needs the extra pixels.
    const { w, h, pixels } = this.viewport
    const density = this.intro ? Math.min(2, 2200 / Math.max(w, h)) : pixels
    if (density > pixels) this.renderer.setPixelRatio(density)
    try {
      this.bake()
    } finally {
      if (density > pixels) this.renderer.setPixelRatio(pixels)
    }
  }
  moveCamera(zoom, dx, dy) {
    const { camera, viewport: { w, h } } = this
    this.px = w * zoom / (camera.right - camera.left)
    camera.zoom = zoom
    camera.setViewOffset(w, h, dx, dy, w, h)
    this.cache.style.transform = `translate(${-dx}px,${-dy}px) scale(${zoom * overscan})`
  }
  followRoad(frame) {
    if (this.dirty) this.prepareCamera()
    const { camera, viewport: { w, h } } = this
    const { x, z, portal, castle, retreat } = frame
    camera.zoom = 1
    camera.clearViewOffset()
    const [u, v] = this.screen(x, z)
    const close = Math.min(3.55, Math.min(.145 * h, .17 * w) * (camera.right - camera.left) / w)
    const zoom = 1 + (.47 + (close - 1.47) * (portal + .83 * castle)) * (1 - retreat)
    const dx = (u - w / 2) * zoom
    const dy = (v - h / 2) * zoom - h * (.045 + .075 * (portal + castle))
    this.moveCamera(zoom, dx * (1 - retreat), dy * (1 - retreat))
  }
  focusBoss({ focus, advance, thud, topple, shake }) {
    if (this.dirty) this.prepareCamera()
    const { camera, viewport: { w, h } } = this
    const { fall } = this.intro
    camera.zoom = 1
    camera.clearViewOffset()
    const [u, v] = this.fx.point(fall?.origin ?? this.gate.position, .8)
    const px = w / (camera.right - camera.left)
    // Leave room for reaching forelegs, the turtle shell and the rotor.
    const tier = this.intro.boss.rival?.tier
    const height = tier>=64 ? .193 : tier === 4 ? .176 : tier === 8 || tier === 11 || tier === 15 ? .199 : .222
    const close = Math.min(5.8, Math.min(height * h, (fall ? .192 : .216) * w) / px)
    const zoom = 1 + (close - 1) * focus
    // Interpolate the subject's screen position so zooming in can't push it
    // off the edge on the way to the centre.
    const side = fall ? -.61 * topple * focus : advance
    const down = fall ? (.22 * topple + .14 * shake) * focus : .46 * advance + .1 * thud * focus
    const dx = (u - w / 2) * close * focus + px * zoom * side
    const dy = ((v - h / 2) * close - .047 * h) * focus + px * zoom * down
    this.moveCamera(zoom, dx, dy)
  }
  startEnding(lost) {
    this.ending = { age: 0, collapse: lost ? this.castle.userData.shatter() : null }
    this.dirty = true
  }
  focusCastle(age) {
    const { camera, viewport: { w, h, scale } } = this
    const { collapse } = this.ending
    if (this.dirty) this.prepareCamera(collapse)
    collapse?.(age)
    // Let the final hit land, then frame the standing castle lower to leave
    // room above its pennant, including on narrow portrait screens.
    const f = collapse ? T.MathUtils.smoothstep(age, 0, 1.14) : T.MathUtils.smoothstep(age, .2, 1.1)
    const target = collapse ? Math.min(2.35, 1.86 * scale)
      : Math.min(2.8, Math.min(.116 * h, .145 * w) * (camera.right - camera.left) / w)
    const zoom = 1 + (target - 1) * f
    const shift = zoom - 1 + (collapse ? .84 : 1) * f
    const dx = (this.anchor[0] - w / 2) * shift
    const dy = (this.anchor[1] - h / 2) * shift - (collapse ? 0 : .18 * h * f)
    this.moveCamera(zoom, dx, dy)
  }
  place(t, remove = false) {
    if (!this.batteries.dirty) this.batteries.clear()
    if (this.towerObjs.has(t)) dispose(this.towerObjs.get(t))
    this.towerObjs.delete(t)
    this.pads[t.id].visible = remove
    if (!remove) {
      const obj = tower(t.type, t.lvl, t.mod)
      obj.position.set(t.x, 0, t.z)
      obj.userData.angle = t.type === 'cannon' ? -0.75 : 0.7
      this.root.add(obj)
      this.towerObjs.set(t, obj)
    }
    this.dirty = true
  }
  clearMobs() {
    for (const fall of this.falls) fall.dispose()
    this.falls.clear()
    for (const m of this.mobs.values()) {
      m.userData.shadow.removeFromParent()
      m.removeFromParent()
      m.userData.material.dispose()
    }
    this.mobs.clear()
    this.lanes.length = 0
  }
  // With a fixed camera the forest and baked shadows need drawing only
  // when the viewport or construction changes. Keep the river animated.
  bake() {
    const { renderer, cache, scene, world } = this
    this.dirty = false
    const size = renderer.getDrawingBufferSize(new T.Vector2())
    if (cache.width !== size.x) cache.width = size.x
    if (cache.height !== size.y) cache.height = size.y
    this.range.visible = false
    this.outline.visible = false
    world.visible = true
    this.flow.visible = false
    scene.background = null
    const hidden = []
    // Troops and their contact shadows never cast into the static terrain.
    const skipped = []
    for (const model of this.mobs.values()) {
      for (const node of [model, model.userData.shadow]) if (node.visible) {
        node.visible = false
        skipped.push(node)
      }
    }
    for (const node of this.root.children) {
      if (node === world || !node.visible) continue
      node.traverse((o) => {
        if (o.isMesh && o.material.colorWrite) {
          hidden.push([o.material, o.material.depthWrite])
          o.material.colorWrite = false
          o.material.depthWrite = false
        }
      })
    }
    renderer.shadowMap.needsUpdate = true
    renderer.render(scene, this.camera)
    const ctx = cache.getContext('2d')
    ctx.clearRect(0, 0, cache.width, cache.height)
    ctx.drawImage(this.canvas, 0, 0)
    for (const node of skipped) node.visible = true
    for (const [m, d] of hidden) {
      m.colorWrite = true
      m.depthWrite = d
    }
    world.visible = false
    this.flow.visible = true
  }
  event(key, o, animate = true) {
    const fx = this.fx
    if (key === 'spawn') {
      const m = enemy(o.type, o.rival)
      m.traverse((p) => {
        p.castShadow = false
      })
      m.userData.seed=this.time*2.7
      m.userData.trailHP=o.hp/o.max
      m.position.set(o.x,0,o.z)
      this.mobs.set(o, m)
      this.root.add(m)
      const shadow = (m.userData.shadow = new T.Mesh(this.shadowGeo, this.shadowMat))
      shadow.rotation.x = -Math.PI / 2
      shadow.scale.setScalar(o.type === 'boss' ? 1.9 : 1.15)
      this.root.add(shadow)
    }
    if (key === 'kill' || key === 'leak') {
      const m = this.mobs.get(o)
      if (!m) return
      const {x,y,z}=m.position
      fx.departed.set(o,{x,y,z,height:m.userData.height})
      this.mobs.delete(o)
      if (animate && key === 'kill' && o.type === 'boss') {
        const fall = createBossFall(o, m)
        this.falls.add(fall)
        return fall
      }
      m.userData.shadow.removeFromParent()
      m.removeFromParent()
      m.userData.material.dispose()
      if (key === 'kill') {
        fx.pop(o, '+' + o.gold, '#ffdf63')
        fx.burst(o, '#fff1a6', 0.69)
      } else {
        fx.pop(o, '−' + o.damage, '#ff614e')
        fx.burst(o, '#ff4d3c', 1.15)
      }
    }
    if (key === 'fire') {
      const u = this.towerObjs.get(o.tower).userData
      const pos=fx.anchor(o.target)
      u.angle = Math.atan2(pos.x - o.tower.x, pos.z - o.tower.z)
      u.fire = 1
      u.target = o.target
      fx.fire(o)
    }
    if (key === 'impact') fx.impact(o)
    if (key === 'build' || key === 'upgrade') {
      this.towerObjs.get(o).userData.pop = 0.32
      fx.burst(o, '#fff19a', 1.39)
    }
    if (key === 'sell') fx.burst(o, '#ffdf88', 1)
  }
  selection() {
    const { chosen, pad = -1, hover = -1, focus } = this.intro ? {} : this.input
    const id = focus ? focus.id : pad >= 0 ? pad : hover
    this.outline.visible = id >= 0 && chosen !== 'meteor'
    if (this.outline.visible) this.outline.position.copy(this.pads[id].position).setY(0.04)
    const ghost = chosen && chosen !== 'meteor' && hover >= 0 && this.pads[hover].visible
    if (ghost && this.ghost?.name !== chosen) {
      if (this.ghost) dispose(this.ghost)
      this.ghost = tower(chosen)
      this.ghost.traverse((m) => {
        if (m.material) {
          m.material.transparent = true
          m.material.opacity = 0.73
          m.castShadow = false
        }
      })
      this.root.add(this.ghost)
    }
    if (this.ghost) {
      this.ghost.visible = !!ghost
      if (ghost) this.ghost.position.copy(this.pads[hover].position).setY(0.25)
    }
    const existing = this.game.towers.find((t) => t.id === id)
    const radius = ghost ? stats[chosen].range : existing && existing.range * sight(this.game, existing)
    this.range.visible = !!radius && chosen !== 'meteor'
    if (this.range.visible) {
      const [x, z] = this.game.level.pads[id]
      this.range.position.set(x, 0.055, z)
      this.range.scale.set(radius, radius, 1)
    }
    this.pads.forEach((p, i) => {
      if (!p.visible) return
      const highlight = i === id && chosen !== 'meteor'
      const plus = p.children[1]
      plus.material.emissive.setHex(
        highlight ? 0xffae27 : chosen && chosen !== 'meteor' ? 0x777439 : 0x302610,
      )
      plus.scale.setScalar(highlight ? 1.22 : 1)
      plus.visible = !this.intro && !(i === hover && ghost)
      plus.position.y = 0.35 + 0.041 * Math.sin(2.6 * this.time + i)
    })
  }
  draw(dt) {
    const realTime = dt
    const featured = this.intro?.fall
    if (this.intro) {
      this.intro.age += dt
      this.intro.pose = this.intro.frame(this.intro.age)
      if (this.intro.boss) {
        this.intro.fade(this.intro.pose.focus)
        this.focusBoss(this.intro.pose)
        if (featured) dt *= .14 + .56 * (1 - this.intro.pose.focus)
      } else this.followRoad(this.intro.pose)
    } else if (this.ending) {
      this.ending.age += dt
      this.focusCastle(this.ending.age)
    }
    this.time += dt
    const t = this.time
    if (this.intro?.boss && !featured) dt = 0
    if (this.dirty) this.bake()
    for (const obj of [this.world, this.gate, this.castle]) obj.userData.tick(t)
    this.selection()
    for (const [tower, obj] of this.towerObjs) {
      const u = obj.userData
      if (
        u.target &&
        u.target.hp > 0 &&
        Math.hypot(u.target.x - tower.x, u.target.z - tower.z) < tower.range + 0.4
      ) {
        const pos=this.mobs.get(u.target)?.position || u.target
        u.angle = Math.atan2(pos.x - tower.x, pos.z - tower.z)
      }
      const rate = towerRate(this.game, tower)
      if (rate) u.tick(t, u.angle, u.fire || 0)
      if (!rate && this.game.rival.id === 'ruin') {
        const left = this.game.duel.active
        obj.scale.y = Math.max(0.13, 1 - Math.min(this.game.rival.duration - left, left) / 22)
        u.broken = true
        continue
      } else if (u.broken) {
        obj.scale.setScalar(1)
        u.broken = false
      }
      if (u.fire) u.fire = Math.max(0, u.fire - dt * rate / u.recovery)
      if (u.pop) {
        u.pop = Math.max(0, u.pop - dt)
        const f = 1 - u.pop / 0.32
        obj.scale.setScalar(1 - 0.75 * (1 - f) ** 3 + 0.145 * Math.sin(f * Math.PI))
      }
    }
    // Only neighbours within one stride influence lane separation. Compute
    // each pair once, even when the column fills the entire road.
    const lanes = this.lanes
    lanes.length = 0
    for (const [e, m] of this.mobs) {
      m.userData.offset = 0
      m.userData.unit = e
      lanes.push(m)
    }
    lanes.sort((a, b) => a.userData.unit.d - b.userData.unit.d)
    for (let i = 0; i < lanes.length; i++) {
      const u = lanes[i].userData
      for (let j = i + 1; j < lanes.length; j++) {
        const v = lanes[j].userData
        const gap = v.unit.d - u.unit.d
        if (gap >= 1.22) break
        const shift = (v.unit.speed >= u.unit.speed ? 1 : -1) * Math.min(.36, (1.22 - gap) * .72)
        u.offset += shift
        v.offset -= shift
      }
    }
    for (const [e, m] of this.mobs) {
      const u = m.userData,
        {x,z} = this.game.road.at(e.d + 0.08,this.heading)
      m.rotation.y = Math.atan2(x - e.x, z - e.z)
      const ground =
        Math.abs(e.x - this.world.userData.bx) < 1.35 && Math.abs(e.z - this.world.userData.bz) < 1 ? 0.28 : 0
      // Shift passing units to opposite edges of the lane, without
      // changing the simulation's distances or tower coverage.
      u.lane = (u.lane || 0) + (T.MathUtils.clamp(u.offset, -0.38, 0.38) - (u.lane || 0)) * Math.min(1, dt * 11)
      m.position.set(e.x + Math.cos(m.rotation.y) * u.lane, ground, e.z - Math.sin(m.rotation.y) * u.lane)
      if (this.intro?.boss === e) {
        emergeBoss(this, m)
        continue
      }
      u.shadow.position.copy(m.position)
      u.shadow.position.y += 0.03
      const d = e === this.game.duel?.enemy ? this.game.duel : null
      let cast = 0
      if (d?.warning) cast = T.MathUtils.smoothstep(windup - d.warning, 0, windup)
      if (d?.active) cast = 1 - T.MathUtils.smoothstep(e.rival.duration - d.active, 0, 15)
      if (d?.active && e.rival.tier && Math.abs(d.active - (e.rival.finish ?? finaleFrames)) < 16)
        cast = T.MathUtils.smoothstep(16 - Math.abs(d.active - (e.rival.finish ?? finaleFrames)), 0, 16)
      let depth = 0
      if (d && e.rival.id === 'burrow') {
        depth = T.MathUtils.smoothstep(Math.min(d.active, e.rival.duration - d.active), 0, 24)
        u.shadow.scale.setScalar(1.9 - depth)
      }
      u.tick(t, e.d, cast, depth)
      pose(m,e,dt)
    }
    for (const fall of this.falls) {
      if (fall === featured) fall.draw(this.intro.age, this.portrait)
      else {
        fall.age += dt * 3
        if (fall.age < fall.duration) fall.draw(fall.age, this.portrait)
        else {
          fall.dispose()
          this.falls.delete(fall)
        }
      }
    }
    try {
      this.renderer.render(this.scene, this.camera)
    } finally {
      this.batteries.restore()
      this.crowd.restore()
    }
    this.fx.draw(realTime)
  }
}
