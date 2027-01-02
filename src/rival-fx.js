import { stasisReady } from './astral.js'
import { counterReady } from './elements.js'
import { sight, towerRate, windup, mirrorTarget, invulnerableBeat } from './rivals.js'
import { openingFrames, finaleFrames, plated } from './legends.js'
import { magneticPair } from './orders.js'

const { sin, cos, PI } = Math
const tau = PI * 2
const reduced = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')

function orbit(fx, x, y, radius, count, time, color, jewel = false) {
  const c = fx.ctx
  for (let i = 0; i < count; i++) {
    const a = i * tau / count + time
    const u = x + radius * cos(a), v = y + radius * 0.79 * sin(a)
    c.save()
    c.translate(u, v)
    c.rotate(a)
    const r = Math.max(2, radius * 0.1)
    if (jewel) {
      c.fillStyle = color
      c.beginPath()
      c.moveTo(-2 * r, 0)
      c.lineTo(0, -r)
      c.lineTo(1.7 * r, 0)
      c.lineTo(0, r)
      c.fill()
      fx.line([[-r, 0], [r, 0]], 1.5, '#ffffff')
    } else fx.line([[-r, 0], [r, 0]], 2, color)
    c.restore()
  }
}

function tether(fx, start, end, color, time, lightning) {
  const [x, y] = start, [u, v] = end, points = []
  for (let i = 0; i <= 16; i++) {
    const f = i / 16
    const offset = lightning ? 16 * sin(i * 35 + time * 38) : -fx.view.px * 0.8
    points.push([x + (u - x) * f, y + (v - y) * f + sin(f * PI) * offset])
  }
  fx.line(points, lightning ? 7 : 4, color + '88')
  fx.line(points, lightning ? 2 : 1, '#fffce1')
  const [a, b] = points[Math.floor(time * 23) % 17]
  fx.halo(a, b, 13, color)
  fx.circle(a, b, 3, '#ffffff')
}

function markedTower(fx, target, d, r, s, t) {
  const { id, color, metal } = r
  const [x, y] = fx.point(target, 0.2)
  const [u, v] = fx.point(target, 1.5)
  const c = fx.ctx
  if (d.warning) {
    fx.ring(target.x, target.z, 1.12, color, t, true)
    orbit(fx, x, y, s * 1.08, 4, -t, color, true)
    return
  }
  if (r.power) {
    const rate = towerRate(fx.view.game, target)
    const range = sight(fx.view.game, target)
    if (id === 'magnet' && rate < 1) {
      // Draw a single connection for each pair, using the combat radius.
      for (const other of fx.view.game.towers) {
        if (!magneticPair(target, other)) continue
        if (other.id < target.id && d.targets.includes(other.id)) continue
        const [a, b] = fx.point(other, 1)
        const start = fx.point(target, 1)
        const f = .5 + .45 * sin(t * 5 + target.id)
        fx.line([start, [a, b]], 4, metal + 'ae')
        fx.line([start, [a, b]], 1.5, color)
        const dx = start[0] + (a - start[0]) * f, dy = start[1] + (b - start[1]) * f
        fx.halo(dx, dy, s * .55, color)
        fx.circle(dx, dy, 2.4, '#ffffff')
      }
    }
    if (!rate && (id === 'cave' || id === 'mason')) {
      // Scatter rocks around the base. Keep the centre clear for the
      // disable symbol and stop the fall once the rubble has settled.
      const rise = reduced?.matches ? 0 : Math.max(0, 1 - (r.duration - d.active) / 40)
      for (let i = 0; i < 7; i++) {
        const a = i * tau / 7
        const dx = x + s * .83 * cos(a)
        const dy = y + s * (.42 * sin(a) - rise ** 2 * (2 + i / 3))
        const size = s * (.23 + .04 * (i % 3))
        fx.line([[dx - size,dy],[dx,dy - size],[dx + size,dy]], size, metal)
        fx.line([[dx - size,dy],[dx,dy - size]], 2, color)
      }
    }
    if (id === 'rust' || (id === 'magma' && !rate)) {
      for (let i = 0; i < 8; i++) {
        const f = (t * .93 + i * .37) % 1
        const dx = x + s * (.86 + .07 * sin(7 * f)) * (i % 2 ? 1 : -1)
        const dy = y - s * (id === 'rust' ? 1 - f : f * 1.8)
        fx.circle(dx, dy, (1 - f) * s * .16, i % 3 ? color : '#ffe08a')
      }
    }
    if (id === 'anchor') {
      const w = s * .46
      fx.circle(u, v, w * 1.28, metal)
      fx.line([[u,v-w],[u,v+w],[u-w,v]], 2.4, color)
      fx.line([[u-w*.58,v-w*.4],[u+w*.58,v-w*.4]], 2, color)
      fx.line([[u,v+w],[u+w,v]], 2.4, color)
    }
    if (!rate) {
      fx.circle(u,v,s*.44,metal)
      for (const sign of [-1,1]) fx.line([[u - s*.22,v - sign*s*.22],[u + s*.22,v + sign*s*.22]],2.5,color)
      fx.ring(target.x,target.z,1,color,t)
    } else if (rate < 1 || range < 1) {
      orbit(fx,u,v,s*.76,5,-t,color)
      if (range > 0 && range < 1) fx.ring(target.x,target.z,target.range * range,color,t)
    }
    return
  }
  const elapsed = (r.duration - d.active) / 60
  if (['roots', 'storm'].includes(id) && towerRate(fx.view.game, target)) return
  if (id === 'storm' || id === 'void') tether(fx, fx.body(d.enemy), [u, v], color, t, id === 'storm')
  if (id === 'hush') {
    fx.ring(target.x, target.z, 2, color, t, true)
    return
  }
  if (id === 'feast') tether(fx, [u, v], fx.body(d.enemy), color, t, false)
  if (id === 'echo' || id === 'lone') {
    for (const sign of [-1, 1]) {
      const a = sign * s * .52
      fx.line([[u - a, v - s * .52], [u + a, v + s * .52]], 5, metal)
      fx.line([[u - a, v - s * .52], [u + a, v + s * .52]], 2, color)
    }
    if (id === 'echo') orbit(fx, u, v, s, 7, -t, color)
    else tether(fx, [u, v], fx.body(d.enemy), color, t, false)
  }
  if (id === 'ruin') {
    for (let i = 0; i < 13; i++) {
      const a = i * 2.4, travel = Math.min(1, elapsed * 2, d.active / 28)
      const lift = elapsed < 0.5 ? Math.abs(sin(elapsed * tau)) : 0
      const X = x + cos(a) * s * travel, Y = y + s * (0.62 * sin(a) - lift * (1 + i % 3))
      c.save()
      c.translate(X, Y)
      c.rotate(a + lift)
      c.fillStyle = i % 3 ? '#695261' : metal
      c.fillRect(-s * 0.18, -s * 0.19, s * 0.37, s * 0.35)
      c.fillStyle = i % 3 ? '#c1a8a6' : color
      c.fillRect(-s * 0.18, -s * 0.19, s * 0.37, s * 0.1)
      c.restore()
    }
  } else if (id === 'ice') {
    for (let i = -3; i <= 3; i++) {
      const size = s * Math.min(1, elapsed * 5, d.active / 18)
      const a = x + size * i * 0.26, b = y + size * (0.38 - Math.abs(i) * 0.1)
      const tip = [a + size * i * 0.11, b - size * (i % 2 ? 1.35 : 1.9)]
      c.fillStyle = i % 2 ? '#36aef4ce' : '#79efffb8'
      c.beginPath()
      c.moveTo(a - size * 0.25, b)
      c.lineTo(...tip)
      c.lineTo(a + size * 0.28, b)
      c.fill()
      fx.line([[a - size * 0.21, b], tip, [a, b - size * 0.49]], 1.6, '#e7ffff')
    }
    orbit(fx, u, v, s, 5, t, '#e8ffff', true)
  } else if (id === 'venom' || id === 'mist') {
    for (let i = 0; i < 12; i++) {
      const f = (t * 0.56 + i * 0.37) % 1
      const X = x + s * sin(7 * i + t), Y = y - f * s * 2
      fx.halo(X, Y, s * (1 - 0.63 * f), color)
      if (id === 'venom') {
        fx.circle(X, Y, s * 0.14, metal)
        fx.circle(X - 1, Y - 1, s * 0.08, color)
      }
    }
  } else if (id === 'time') {
    orbit(fx, u, v, s, 12, 0, color)
    fx.line([[u, v - s * 0.69], [u, v], [u + s * 0.6 * cos(t), v + s * 0.6 * sin(t)]], 2, '#fff9be')
  } else if (id === 'roots') {
    for (const sign of [-1, 1]) {
      const path = Array.from({ length: 20 }, (_, i) => [u + sign * s * 0.68 * sin(i * 0.65), y - i * s * 0.09])
      fx.line(path, 5, '#49341b')
      fx.line(path, 2, color)
    }
  } else if (id === 'night') {
    fx.circle(u, v, s * 0.74, color)
    fx.circle(u - 3, v - 2, s * 0.69, '#180e42da')
  }
  fx.ring(target.x, target.z, 1.05, color, -t, true)
}

// The graphics read the same live guards, shield charges and timing as
// combat. A resumed attack starts at its current phase without replaying it.
function powerArt(fx, r, d, s, t, x, y) {
  const { id, color, metal } = r
  const { game } = fx.view
  const boss = d.enemy
  const age = 1 - d.active / r.duration
  const [u, v] = fx.point(boss, .1)
  const radius = s * 1.34
  if (id === 'mirror') {
    const guard = mirrorTarget(game)
    if (guard) {
      tether(fx, [x, y], fx.body(guard), color, t, false)
      orbit(fx, ...fx.body(guard), .76 * s, 4, -t, color, true)
    }
  } else if (['surf', 'canopy', 'relay'].includes(id)) {
    for (const e of game.enemies) {
      if (e === boss || Math.hypot(e.x - boss.x, e.z - boss.z) > 5) continue
      const [a, b] = fx.body(e)
      if (id === 'relay') {
        tether(fx, [a, b], [x, y], color, t, false)
      } else if (id === 'surf') {
        const [p, q] = fx.point(e)
        for (let k = 0; k < 3; k++) fx.line(Array.from({ length: 10 }, (_, j) =>
          [p + (j - 4.5) * s * .18, q + s * (.17 * k - .27 + .17 * sin(t * 7 + j * .81))]), 3, k ? color : '#fff')
      } else {
        const arc = Array.from({ length: 13 }, (_, j) => [a - s * .9 * cos(j * PI / 12), b - s * sin(j * PI / 12)])
        fx.line(arc, 3, color)
        fx.ctx.fillStyle = color + '42'
        fx.ctx.fill()
        orbit(fx, a, b - s * .75, .56 * s, 3, t, color, true)
      }
    }
  } else if (id === 'burrow' || id === 'comet') {
    const sand = id === 'burrow'
    const size = sand ? 1 : .26 + d.boost / 235
    for (let i = 0; i < 16; i++) {
      const [a, b] = game.road.at(Math.max(0, boss.d - i * .17 * size))
      const [p, q] = fx.view.screen(a, b, sand ? .1 : .76)
      const w = s * size * (1 - i / 17)
      fx.halo(p, q, w, color)
      fx.circle(p + sin(t * 7 + 4 * i) * w, q - w * (.5 + .4 * cos(i + t * 9)), w * .17, i % 2 ? '#fff5cb' : metal)
    }
  } else if (id === 'kiln') {
    fx.ring(boss.x, boss.z, 3, color, t, true)
    for (let i = 0; i < 18; i++) {
      const a = i * tau / 18 + t * .3
      const [p, q] = fx.view.screen(boss.x + cos(a) * 3, boss.z + sin(a) * 3, .1)
      const h = s * (.39 + .25 * sin(i * 9 + t * 8))
      fx.line([[p, q], [p - 2, q - h * .54], [p + 2, q - h]], 3, color)
      fx.circle(p, q, 2, '#fff3a1')
    }
  } else if (id === 'well' || id === 'spores') {
    for (let i = 0; i < 12; i++) {
      const f = (i * .73 + t * .64) % 1
      const a = x + s * sin(i * 3 + t * 3), b = v - f * s * 3.2
      fx.halo(a, b, s * .45, color)
      if (id === 'well' || boss.poison > 0) {
        const w = s * .15
        fx.line([[a - w, b], [a + w, b]], 2, '#fff')
        fx.line([[a, b - w], [a, b + w]], 2, '#fff')
      } else {
        fx.circle(a, b, s * .14, metal)
        fx.circle(a - 1, b - 1, s * .09, color)
      }
    }
  } else if (id === 'gust' || id === 'gong') {
    for (let i = 0; i < 3; i++) {
      const f = (age + i / 3) % 1
      if (id === 'gong') fx.ring(boss.x, boss.z, 1 + f * 7, color)
      else {
        const arc = Array.from({ length: 17 }, (_, j) => {
          const a = j * .22 + i * 2.094 + t * 8
          const w = s * (1 + 3.4 * age + j / 10)
          return [u + w * cos(a), v - s * f * 3 + .54 * w * sin(a)]
        })
        fx.line(arc, 5, color + '6f')
        fx.line(arc.slice(7), 2, '#efffff')
      }
    }
  } else if (id === 'taunt') {
    for (let i = 0; i < 4; i++) {
      const a = i * PI / 2 + t
      const spike = (w, angle) => [x + radius * w * cos(angle), y + radius * w * sin(angle)]
      fx.line([spike(1.25, a - .16), spike(.9, a), spike(1.25, a + .16)], 4, color)
    }
  } else if (id === 'wax') {
    orbit(fx, x, y, radius * 1.17, d.facets, t * 2, color, true)
  } else if (id === 'anvil' || (id === 'pulse' && invulnerableBeat(game)) || (id === 'ransom' && game.gold >= 100)) {
    const sides = id === 'anvil' ? 6 : 32
    fx.line(Array.from({ length: sides + 1 }, (_, i) =>
      [x + radius * sin(i * tau / sides), y + radius * cos(i * tau / sides)]), 3, color)
    fx.ctx.fillStyle = color + '37'
    fx.ctx.fill()
    if (id === 'ransom') for (let i = 0; i < 8; i++) {
      const a = i * PI / 4 + t
      const p = x + radius * sin(a), q = y + radius * cos(a)
      fx.circle(p, q, 4, metal)
      fx.circle(p, q, 3, color)
    }
  }
}

// The same two-part emblem is used by the book and the live duel.
// The first half stays attached to the marked towers, the second follows
// the moving targets, including the half-second armour swaps.
function legendArt(fx, r, d, s, t, x, y) {
  const { color, metal, opening, finale } = r
  const { game } = fx.view
  const gold = '#ffdb83'
  if (d.active > finaleFrames) {
    const f = (r.duration - d.active) / openingFrames
    orbit(fx,x,y,s * (1.7 - .5 * f), 8, t, gold, true)
    for (const tower of game.towers) {
      if (!d.targets.includes(tower.id)) continue
      const [u,v] = fx.point(tower,1)
      if (opening === 0 || opening === 4) {
        for (const side of [-1,1]) {
          const left = u + side * s * .85
          fx.line([[left,v+s*.54],[left,v-s*.7],[left-side*s*.28,v-s*.7]],4,metal)
          fx.line([[left,v+s*.54],[left,v-s*.7],[left-side*s*.28,v-s*.7]],1.5,gold)
        }
      } else if (opening === 3 || opening === 8) {
        for (let i=0; i<6; i++) {
          const a = i * 2.4 + t
          const k = (t + i * .17) % 1
          fx.circle(u + .9 * s * sin(a), v + s * (.6 - 1.65 * k), s * .13 * (1 - k),
            opening === 3 ? '#c1ff69' : '#ff824b')
        }
      } else if (opening === 2 || opening === 5) {
        const extent = s * (opening === 2 ? .4 + f : .65)
        for (const side of [-1,1]) {
          const a = u + side * s * .63
          fx.line([[a - 3,v+extent*.45],[a,v-extent],[a+3,v+extent*.45]],3,'#89e8ff')
        }
      } else {
        orbit(fx,u,v,s * .88, opening === 7 ? 8 : 3 + opening, -t, color, true)
        if (opening === 1 && !towerRate(game,tower)) tether(fx,[x,y],[u,v],gold,t,false)
      }
    }
    return
  }
  const elapsed = finaleFrames - d.active
  if (elapsed < 24 && !reduced?.matches) fx.ring(d.enemy.x,d.enemy.z,elapsed / 6,gold)
  if (finale === 7) {
    fx.ring(d.enemy.x,d.enemy.z,2,color,t,true)
    orbit(fx,x,y,s * 1.25, 12, -t*2, metal, true)
    return
  }
  if (finale === 1) fx.ring(d.enemy.x,d.enemy.z,5,gold,t)
  if (finale === 2) {
    for (const side of [-1,1]) {
      const a = x + s * side
      fx.line([[a+side*s*.44,y-s*.84],[a,y],[a+side*s*.44,y+s*.84]],4,gold)
    }
    return
  }
  for (const e of game.enemies) {
    if (finale === 6) {
      if (d.active > 120 || d.active % 60 !== 0 && d.active % 60 < 36) continue
      const [u,v] = fx.body(e)
      const h = v - s * (1 + (elapsed - 30) % 60 / 36)
      fx.line([[u-4,h],[u+4,h]], 2.5,'#99ffc9')
      fx.line([[u,h-4],[u,h+4]], 2.5,'#99ffc9')
    } else if (finale === 1 || finale === 4) {
      if (finale === 4 ? !plated(d,e) : e === d.enemy || Math.hypot(e.x-d.enemy.x,e.z-d.enemy.z)>5) continue
      const [u,v] = fx.body(e)
      const w = s * (e === d.enemy ? .98 : .53)
      fx.line([[u-w,v-w],[u+w,v-w],[u+w*.8,v+w*.5],[u,v+w],[u-w*.8,v+w*.5],[u-w,v-w]],2,gold)
      fx.ctx.fillStyle = color + '42'
      fx.ctx.fill()
    } else if (r.power.speed(d,e) > 1) {
      const [u,v] = fx.body(e)
      for (let i=0;i<2;i++) {
        const h = v - s * (.45 + i * .31 + .12 * sin(7*t))
        fx.line([[u-s*.28,h],[u,h-s*.24],[u+s*.28,h]],2.5,i ? gold : color)
      }
    }
  }
}

// The outline follows the affected tower, not its position at cast time.
function mythStrike(fx,r,s,t,x,y,age) {
  const size = s * Math.min(1,age*8+.2,(1-age)*7)
  const {color,scale,tier} = r
  if (tier===4) {
    const point=(i,k)=>[x+size*k*cos(i*PI/4),y+size*k*.82*sin(i*PI/4)]
    for(let i=0;i<8;i++) fx.line([[x,y],point(i,1)],1.2,color)
    for (const k of [.48,.93]) {
      const ring=[]
      for(let i=0;i<8;i++) ring.push(point(i,k),point(i+.5,k*.79))
      ring.push(ring[0])
      fx.line(ring,1.3,'#ecfffc')
    }
  } else if (tier===5) {
    for(const side of [-1,1]) {
      const edge=x+side*size*(.84-.26*sin(PI*age))
      const claw=[[x,y-size*.72],[edge,y-size*.39],[edge,y+size*.35],[x,y+size*.73]]
      fx.line(claw,6,'#a4341c')
      fx.line(claw,3,color)
      for(let i=-1;i<=1;i++) fx.line([[edge,y+i*.21*size],[edge-side*size*.14,y+i*.21*size]],2,scale)
    }
  } else if (tier===6) {
    for(let i=0;i<7;i++) {
      const a=i*tau/7+t*4
      const u=x+size*cos(a)*.69, v=y+size*sin(a)*.54
      const tip=[u+.16*s*sin(i+t*7),v-size*(.38+.28*sin(a))]
      fx.line([[u,v],tip],4,'#ff6027')
      fx.line([[u,v],tip],1.6,'#ffed82')
    }
    fx.halo(x,y,size*.87,'#ff6a30')
  } else {
    const active = (age*60)%30 < 20
    const radius = size*(active ? .85 : .49)
    for(let i=0;i<2;i++) {
      const points=[]
      for(let k=0;k<4;k++){
        const a=t*3+PI*i+k*tau/3
        points.push([x+radius*cos(a),y+radius*sin(a)])
      }
      fx.line(points,active ? 2.2 : 1, i ? color : scale)
    }
    fx.circle(x,y,.105*size,color)
  }
}

// The first 42 frames mark the actual targets. A resting mantis blade
// follows the same alternating groups as the tower reload calculation.
function clanStrike(fx,r,s,t,x,y,age,stopped) {
  const {color,metal,scale,tier} = r
  const w = s * (reduced?.matches ? .9 : Math.min(1,.32+age*6,(1-age)*8))
  const stroke = (points,c=color) => {
    fx.line(points,4,metal)
    fx.line(points,1.8,c)
  }
  if (tier===8) {
    for(let i=-1;i<=1;i++) {
      const u=x+i*w*.36
      stroke([[u-.34*w,y+.68*w],[u-.17*w,y],[u+.46*w,y-.72*w]],i ? color : '#fff3ce')
    }
  } else if (tier===9) {
    for(const side of [-1,1]) {
      const dx=side*w
      stroke([[x,y+.78*w],[x+dx*.6,y+.37*w],[x+dx*.49,y-.22*w],[x+dx*.85,y-.87*w]])
      stroke([[x+dx*.51,y-.16*w],[x+dx*.28,y-.61*w]],scale)
      stroke([[x+dx*.57,y+.22*w],[x+dx*.91,y-.1*w]],scale)
    }
  } else if (tier===10) {
    const wide = .18+.32*(1+cos(4*PI*age))
    stroke([[x-w,y],[x,y-wide*w],[x+w,y],[x,y+wide*w],[x-w,y]])
    fx.circle(x,y,.44*w*wide,metal)
    fx.circle(x,y,.27*w*wide,color)
  } else if (tier===11) {
    const shell=[]
    for(let i=0;i<7;i++) shell.push([x+w*sin(i*PI/3),y+w*cos(i*PI/3)])
    stroke(shell)
    fx.ctx.fillStyle=color+'38'
    fx.ctx.fill()
    for(let i=0;i<6;i+=2) stroke([[x,y],shell[i]],scale)
  } else if (tier===12) {
    for(let i=0;i<5;i++){
      const u=x+(i-2)*w*.36, v=y+w*((t*2+i*.4)%1-.5)*1.5
      fx.line([[u,v-w*.41],[u,v]],2,scale)
      fx.circle(u,v,w*.16,metal)
      fx.circle(u,v,w*.11,color)
    }
  } else if (tier===13) {
    for(const side of [-1,1]) {
      const dx=side*w, tip=stopped ? -.19 : .48
      stroke([[x+dx*.63,y+.8*w],[x+dx*.8,y-.38*w],[x+dx*tip,y-.78*w],
        [x+dx*.52,y-.16*w],[x+dx*.63,y+.8*w]],stopped ? '#fff9b8' : color)
    }
  } else if (tier===14) {
    for(let j=-1;j<=1;j++){
      const wave=[]
      for(let i=-4;i<=4;i++) wave.push([x+w*.24*i,y+w*(.39*j+.19*sin(i-t*12))])
      stroke(wave,age<.5 ? color : scale)
    }
  } else {
    orbit(fx,x,y,w*.89,8,t*3,scale,true)
    stroke([[x+w*.29,y-w],[x-w*.32,y+.07*w],[x+w*.31,y-.07*w],[x-w*.26,y+w]],'#fffac2')
  }
}

// The same sun or moon on the caster signals that a meteor can still interrupt it.
// Each path is also the small rune above the lord's broken-seal target.
const runes=[
  [[-.72,.7],[-.44,-.38],[-.21,.08],[.1,-1],[.7,.37],[.38,.8],[-.72,.7]],
  [[-.92,.04],[-.3,-.74],[.43,-.68],[.79,-.08],[.15,-.29],[-.17,.23],[.48,.57],[.96,.28]],
  [[-.66,.71],[-.7,-.19],[.04,-.73],[.79,-.79],[.64,.15],[.21,.56],[-.66,.71],[.18,-.21]],
  [[.52,-1],[-.56,.08],[.1,.08],[-.33,1],[.63,-.23],[.02,-.23],[.52,-1]],
]
function elementStrike(fx,r,s,t,x,y,age){
  const w=Math.max(9,s*.78)*(.72+.28*sin(PI*age))
  fx.halo(x,y,w*1.52,r.color)
  for(let i=-1;i<=1;i++){
    const u=x+i*w*.6
    const a=age*PI*2+i
    let path
    if(r.school===0){
      const h=y-w*(1.12+.35*sin(a*2))
      path=[[u-w*.24,y+w*.28],[u,h+w*.47],[u+w*.16*cos(a),h],[u+w*.18,y+w*.16]]
    }else if(r.school===1){
      path=[]
      for(let j=-4;j<=4;j++)path.push([x+w*j*.27,y+w*(i*.46+.23*sin(j*.91-a))])
    }else if(r.school===2){
      const v=y-w*(.89+.26*cos(a)), bend=u+.31*w*sin(a)
      path=[[u,y+w*.4],[bend,y],[u,v],[u+w*.24,v+w*.2],[u,v+w*.32],[u,v]]
    }else{
      const k=w*.43*cos(t*22+i)
      path=[[u+k,y-w*1.25],[u-k*.3,y-w*.39],[u+k,y-w*.42],[u,y+w*.34]]
    }
    fx.line(path,5,r.metal)
    fx.line(path,2.4,i===0?r.scale:r.color)
  }
}

// A trail connects the moving stars. Each sky follows its own trajectory.
function astralStrike(fx,r,s,t,x,y,age) {
  const size=Math.max(9,s*.88)*(.74+.26*sin(PI*age))
  const path=[]
  for(let i=0;i<9;i++){
    const u=i/8, a=tau*(u+age), h=u*2-1
    let dx,dy
    switch(r.sky){
      case 0: dx=h; dy=.65*h-.55+1.4*age; break
      case 1: dx=h; dy=.42*sin(2*a)+.34*cos(a); break
      case 2: dx=h*cos(a*2); dy=h*sin(a*2); break
      case 3: dx=cos(a); dy=.57*sin(a)-.42*dx; break
      case 4: dx=cos(a); dy=sin(a); dx*=.72+.35*cos(age*tau*3); break
      case 5: dx=h; dy=.4*sin(a)+(i%2?-.7:.3); break
      case 6: dx=h; dy=1.6*((u+age*2)%1)-.8; break
      default: dx=u*cos(2*a); dy=.82*u*sin(2*a)
    }
    path.push([x+size*dx,y+size*dy])
  }
  fx.halo(x,y,size*1.6,r.color)
  fx.line(path,4,r.metal)
  fx.line(path,1.8,r.color)
  for(let i=0;i<path.length;i+=2){
    const [u,v]=path[i], w=Math.max(2,size*(.13+.05*sin(i+8*t)))
    fx.line([[u-w,v],[u+w,v]],2,r.scale)
    fx.line([[u,v-w*1.7],[u,v+w*1.7]],2,r.scale)
    fx.circle(u,v,w*.62,'#fff')
  }
}

function sealLight(fx,r,s,t,x,y) {
  const size=Math.max(7,s*(.33+.025*sin(8*t)))
  const v=y-s*1.6
  fx.halo(x,v,size*2.7,r.color)
  fx.circle(x,v,size,r.scale)
  if (r.astral) {
    const star=[]
    for(let i=0;i<=8;i++){
      const a=i*PI/4+t, radius=size*(i%2?.33:1.24)
      star.push([x+cos(a)*radius,v+sin(a)*radius])
    }
    fx.line(star,3,r.metal)
    fx.line(star,1.4,'#ffcc42')
    orbit(fx,x,v,size*1.65,3+r.sky,-t,r.color,true)
  } else if (r.counter) {
    fx.line(runes[r.school].map(([a,b])=>[x+a*size*.8,v+b*size*.8]),2,r.metal)
    orbit(fx,x,v,size*1.46,4,t,r.color,true)
  } else if (r.tier>=24) {
    fx.circle(x+size*.36,v-size*.27,size*.83,r.metal)
    orbit(fx,x,v,size*1.65,3,-t,r.color,true)
  } else {
    fx.circle(x,v,size*.7,'#fffada')
    for(let i=0;i<8;i++){
      const a=i*PI/4+t, u=cos(a)*size, w=sin(a)*size
      fx.line([[x+1.22*u,v+1.22*w],[x+1.7*u,v+1.7*w]],2,r.scale)
    }
  }
}

function eclipseStrike(fx,r,s,t,x,y,age) {
  const w=Math.max(8,s*.72)*(.68+.32*sin(PI*age))
  const {color,metal,scale}=r
  const mark=r.tier%8
  const sign=r.tier<24 ? 1 : -1
  const stroke=(points,c=color)=>{
    fx.line(points,4,metal)
    fx.line(points,1.9,c)
  }
  fx.halo(x,y,w*1.65,color)
  if(mark===0){
    for(let i=-1;i<=1;i++){
      const a=x+i*w*.44
      stroke([[a-w*.46*sign,y+w*.89],[a,y],[a+w*.19*sign,y-w*.78]],i?color:scale)
    }
  }else if(mark===1){
    for(let i=0;i<2;i++)orbit(fx,x,y,w*(.4+(age*2+i*.5)%1),8,t*sign,i?color:scale,true)
    fx.circle(x,y,.27*w,scale)
  }else if(mark===2 || mark===3){
    for(const side of [-1,1]){
      const dx=side*w, dy=mark===2?w:-w
      const u=x+dx*(.8-age*.33)
      stroke([[x+dx*.17,y+dy*.57],[u,y+dy*.44],[x+dx*.69,y-dy*.91],[u+dx*.25,y+dy*.62],[x+dx*.17,y+dy*.57]])
    }
  }else if(mark===4){
    for(const side of [-1,1]) for(let i=0;i<2;i++) {
      const dx=side*w*(.37+(age+i*.5)%1)
      stroke([[x+dx*.51,y-w*.63],[x+dx,y],[x+dx*.51,y+w*.63]],i?color:scale)
    }
  }else if(mark===5){
    const hex=[]
    for(let i=0;i<=6;i++)hex.push([x+w*cos(t*sign+PI*i/3),y+w*sin(t*sign+PI*i/3)])
    stroke(hex)
    orbit(fx,x,y,w*.55,3,-t,scale,true)
  }else if(mark===6){
    for(let i=0;i<6;i++) {
      const a=i*PI/3+age*sign
      fx.circle(x+w*age*cos(a),y+w*age*sin(a),w*(.49-.3*age),i%2?metal:color)
    }
  }else{
    for(let i=-1;i<=1;i++) {
      const line=[]
      for(let j=-4;j<=4;j++)line.push([x+w*j/4,y+w*(i*.51+.22*cos(j+t*sign*12))])
      stroke(line,i?color:scale)
    }
  }
}

function ancientArt(fx,r,d,s,t,x,y) {
  const {color,metal,scale,opening,power:{rule}} = r
  const {game} = fx.view
  if (r.power.breakable) sealLight(fx,r,s,t,x,y)
  const finish=r.finish??finaleFrames
  if (d.active > finish) {
    const age = (r.duration - d.active) / (r.duration - finish)
    for (const tower of game.towers) {
      if (!d.targets.includes(tower.id)) continue
      const [a,b] = fx.point(tower,.35)
      if (r.astral) {
        astralStrike(fx,r,s,t,a,b-.45*s,age)
      } else if (r.counter) {
        elementStrike(fx,r,s,t,a,b-.45*s,age)
      } else if (r.tier >= 16) {
        eclipseStrike(fx,r,s,t,a,b-.45*s,age)
      } else if (r.tier >= 8) {
        clanStrike(fx,r,s,t,a,b-.45*s,age,towerRate(game,tower)===0)
      } else if (r.tier >= 4) {
        mythStrike(fx,r,s,t,a,b-.45*s,age)
      } else if (r.tier === 2) {
        // Angular rock pillars climb around each stunned tower.
        for(let i=0;i<5;i++){
          const theta = i*tau/5 + opening
          const u = a + cos(theta)*s*.87, v = b + sin(theta)*s*.49
          const h = Math.min(1, age*7, (1-age)*5)*s*(.55+.28*cos(i*8+opening))
          const w = s*.18
          fx.line([[u-w,v],[u-w*.66,v-h],[u,v-h-w],[u+w,v-h*.75],[u+w,v],[u-w,v]],1.5,color)
          fx.ctx.fillStyle = metal
          fx.ctx.fill()
          fx.line([[u-w*.66,v-h],[u,v-h-w],[u+w,v-h*.75]],2.5,scale)
        }
      } else {
        const end = fx.point(tower,1.05)
        const launch = fx.point(d.enemy,1.45)
        // Keep long breaths translucent and taper to a fan of embers.
        fx.line([launch,end],3,scale+'88')
        for (let i=0;i<9;i++) {
          const f = (i/9 + t*1.72) % 1
          const dx = s*f*.36*sin(i*7+opening+t*8)
          const u=launch[0]+(end[0]-launch[0])*f+dx
          const v=launch[1]+(end[1]-launch[1])*f-s*.83*sin(f*PI)
          fx.circle(u,v,s*(.064+.16*f),i%2 ? color : scale)
        }
      }
    }
    return
  }
  const elapsed = finish-d.active
  orbit(fx,x,y,s*1.52,3+r.finale,-t,color,true)
  for(const e of game.enemies) {
    const shield = rule.armour?.(d,e,game) < 1
    const boost = rule.pace?.(d,e,game) > 1
    const pulse = r.astral ? (elapsed-12)%24 : r.counter ? (elapsed-27)%54 : (elapsed-25)%50
    const healing = rule.mend && pulse >= 0 && pulse < 22 && rule.mend(d,e)
    if (!shield && !boost && !healing) continue
    const [u,v] = fx.body(e)
    const w=s*(e === d.enemy ? .97 : .55)
    if (shield) {
      for (const side of [-1,1]) {
        const path = [[u,v-w],[u+side*w,v-w*.6],[u+side*w*.8,v+w*.5],[u,v+w]]
        fx.line(path,4,metal)
        fx.line(path,2,color)
      }
    } else if (boost) {
      const a = w * (.3+.15*Math.sin(t*7))
      for(const side of [-1,1]) fx.line([[u+side*w,v+a],[u+side*w,v-a],[u+side*w*.52,v-w]],2.5,color)
    } else {
      const h=v-w*(.75+pulse/15)
      fx.line([[u-w*.3,h],[u+w*.3,h]],3,'#a5ffcb')
      fx.line([[u,h-w*.3],[u,h+w*.3]],3,'#a5ffcb')
    }
  }
}

function orderArt(fx, r, d, s, t, x, y) {
  const { id, color, metal, power } = r
  const { game } = fx.view
  const boss = d.enemy
  const age = r.duration - d.active
  const elapsed = age / 60
  const [u,v] = fx.point(boss)
  const c = fx.ctx
  const ward = (cx, cy, radius, sides) => {
    const path = Array.from({length: sides + 1}, (_,i) => {
      const a = i * tau / sides
      return [cx + radius * sin(a), cy + radius * cos(a)]
    })
    fx.line(path, Math.max(2, s * .075), color)
    c.fillStyle = color + '33'
    c.fill()
  }
  const life = (a,b) => {
    const w = Math.max(3, s * .17)
    const h = b - s * (.6 + .5 * (t % 1))
    fx.halo(a,h,w * 3,color)
    fx.line([[a - w,h],[a + w,h]], 2, '#fff')
    fx.line([[a,h - w],[a,h + w]], 2, '#fff')
  }
  const trail = (e, length) => {
    for (let i = 0; i < length; i++) {
      const p = game.road.at(Math.max(0, e.d - .18 * i))
      fx.halo(...fx.view.screen(...p, .16), s * .54 * (1 - i / length), color)
    }
  }
  if (id === 'sirocco') {
    const phase = age * PI / 90
    const a = fx.point(d, .12)
    for (const sign of [-1,1]) {
      const b = fx.view.screen(d.x + 23 * cos(phase + .676 * sign), d.z + 23 * sin(phase + .676 * sign), .12)
      fx.line([a,b], 2, color + 'b0')
    }
    const b = fx.view.screen(d.x + 23 * cos(phase), d.z + 23 * sin(phase), .12)
    fx.line([a,b], 8, color + '5a')
    fx.line([a,b], 2, '#fff2b5')
  } else if (id === 'ridge') {
    const target = game.towers.find(a => d.targets.includes(a.id))
    if (target) {
      for (let i=0; i<24; i++) {
        const [p,q] = fx.view.screen(i - 12, target.z + sin(7 * i + t), .4)
        fx.line([[p-3,q],[p+3,q]], 1.5, '#fff')
        fx.line([[p,q-3],[p,q+3]], 1.5, '#fff')
      }
    }
  } else if (id === 'resin' || id === 'drought') {
    for (let i=0; i<37; i++) {
      const a = (innerWidth * (.238 * i + .03 * t)) % innerWidth
      const b = innerHeight * ((i * .191 + t * .43) % 1)
      if (id === 'resin') fx.line([[a,b],[a-1,b+7]], 2, color + 'ae')
      else fx.line([[a,b],[a+9,b-2]], 2, color + '9d')
    }
  } else if (id === 'briar') {
    const target = game.towers.find(a => d.targets.includes(a.id))
    if (target) tether(fx, fx.point(target,1.3), [x,y], color, t, false)
  } else if (id === 'vault' || id === 'rift' || id === 'maelstrom') {
    const moving = id === 'rift' ? d.charge : true
    if (moving) {
      const destination = id === 'vault' ? game.road.at(d.enemy.d + 2) : [boss.x,boss.z]
      const b = fx.view.screen(...destination,.15)
      tether(fx,fx.point(d,.1),b,color,t,false)
      orbit(fx,...b,s * 1.18,7,t * 2,color,true)
    }
    if (id === 'maelstrom') for (let j=0; j<3; j++) {
      const path = Array.from({length: 19}, (_,i) => {
        const angle = j * tau / 3 + t * 3 + i * .17
        return [u + s * i * .14 * cos(angle),v + s * i * .11 * sin(angle)]
      })
      fx.line(path,2,color)
    }
  } else if (id === 'scarab' && !d.charge || id === 'reef') {
    life(x,y)
    if (id === 'reef') for (const side of [-1,1]) {
      for (let j=0;j<4;j++) {
        const a = u + side * (.55 + j * .18) * s
        const rise = s * (.81 + .26 * sin(j * 3.9))
        fx.line([[a,v],[a+side*2,v-rise]],4,metal)
        fx.line([[a,v-rise*.6],[a-side*6,v-rise*.8]],3,color)
      }
    }
  } else if (id === 'ash' || id === 'bat') {
    for (const sign of [-1,1]) for (let i=0; i<5; i++) {
      const a = x + s * sign * (1.11 + .16 * i)
      const b = y + s * (.6 - .245 * i + .18 * sin(4*t+i*.4))
      fx.line([[x + s * sign * .55,y+s*.29],[a,b],[a - s*sign*.14,b+s*.22]],3,color)
    }
  } else if (id === 'ore' || id === 'gear' || id === 'flint' || id === 'fuse') {
    const n = id === 'ore' ? Math.ceil(d.charge) : id === 'gear' ? 3 - d.charge : id === 'fuse' ? 6 : d.charge
    orbit(fx,x,y,s * 1.35,n,t*2,color,true)
    if (id === 'fuse') tether(fx, [u,v], [x+s*.71,y-s], color, t, true)
  } else if (id === 'trunk') {
    fx.ring(boss.x,boss.z,3,color,-t,true)
  } else if (id === 'eclipse' && d.active <= 180) {
    fx.halo(x,y,s*1.76,color)
    trail(boss,18)
  } else if (id === 'glacier' && boss.slow > 0 || id === 'chisel' && d.charge ||
      id === 'floe' && boss.hp >= boss.max / 2 || id === 'veil' && !mirrorTarget(game)) {
    ward(x,y,s*1.26,id === 'chisel' ? 5 : id === 'floe' ? 4 : id === 'veil' ? 18 : 8)
  }
  if (power.priority) {
    let target, score = -Infinity
    for (const e of game.enemies) {
      const value = power.priority(d,e)
      if (value > score) { target = e; score = value }
    }
    if (target) orbit(fx,...fx.body(target),s,4,t,color,true)
  }
  if (power.speed || ['fern','dew','swarm','eclipse'].includes(id)) {
    const partner = id === 'binary' && mirrorTarget(game)
    if (partner) tether(fx,[x,y],fx.body(partner),color,t,false)
    if (id === 'sail' || id === 'dew') fx.ring(boss.x,boss.z,5,color,t)
    for (const e of game.enemies) {
      if (e === boss) continue
      const [a,b] = fx.body(e)
      if (id === 'fern' && power.hidden(d,e)) orbit(fx,a,b,s*.66,5,-t,color,true)
      if (id === 'dew' && Math.hypot(e.x-boss.x,e.z-boss.z) <= 5)
        orbit(fx,a,b,s*(1 - (age%60)/90),6,t,color)
      if (id === 'swarm') life(a,b)
      if (id === 'eclipse' && d.active > 180) ward(a,b,s*.66,6)
      if (['sail','drum','chime','coffer'].includes(id)) {
        const speed = power.speed(d,e,game)
        if (!speed) fx.ring(e.x,e.z,.58,color)
        else if (speed > 1) {
          const w = s * .24
          fx.line([[a-w,b],[a,b-w],[a+w,b]],2.5,color)
          if (id === 'coffer') fx.circle(a,b+2,3,'#ffde5c')
        }
      }
    }
  }
  if (id === 'bat' || id === 'flint') trail(boss, 9)
  if (id === 'magma' && Math.abs(elapsed - 2) < .3)
    fx.ring(boss.x,boss.z,(elapsed - 1.7)*11,color)
}

export function furyArt(fx, e, s, time) {
  const t = reduced?.matches ? 0 : time
  const [x, y] = fx.point(e)
  for (let i = 0; i < 9; i++) {
    const f = (i * .57 + t * 1.56) % 1
    const a = x + s * cos(i * 2.4)
    const b = y - f * s * 1.35
    fx.line([[a - 2, b + s * .26], [a, b]], 3, '#ff562c')
    fx.circle(a, b, 2, '#ffdd6e')
  }
}

export function rivalEffects(fx) {
  const { view, ctx: c } = fx
  const { game, px: s } = view
  const { rival: r, duel: d } = game
  const { id, color } = r
  const t = reduced?.matches ? 0 : view.time
  c.save()
  const [gx, gy] = fx.point(view.gate.position, 1.2)
  fx.halo(gx, gy, 2.7 * s, color)
  for (let i = 0; i < 22; i++) {
    const f = (t * 0.21 + i * 0.713) % 1
    const x = gx + cos(7 * i + t) * (1 + f) * s
    const y = gy + s * (id === 'ice' ? 3 * f - 2 : 1 - f * 3)
    fx.circle(x, y, s * 0.08 * sin(f * PI), i % 2 ? color : '#fffada')
  }
  if (!d) return c.restore()
  const [x, y] = fx.body(d.enemy)
  const f = 1 - d.warning / windup
  const pulse = d.active / r.duration
  const radius = Math.max(s * 1.25, 16)
  const key = color + !!d.warning + innerWidth + 'x' + innerHeight
  if (fx.shadeKey !== key) {
    const shade = c.createRadialGradient(innerWidth / 2, innerHeight / 2, 0, innerWidth / 2, innerHeight / 2, Math.hypot(innerWidth, innerHeight) / 2)
    shade.addColorStop(0.5, color + '00')
    shade.addColorStop(1, color + (d.warning ? '58' : '28'))
    fx.shade = shade
    fx.shadeKey = key
  }
  c.fillStyle = fx.shade
  c.fillRect(0, 0, innerWidth, innerHeight)
  fx.ring(d.enemy.x, d.enemy.z, 1.23, color, t)
  orbit(fx, ...fx.point(d.enemy), radius, 6, t, color, true)
  if (d.warning || d.active) {
    for (const tower of game.towers) {
      const marked = id === 'kiln' && d.active ? towerRate(game, tower) < 1 : d.targets.includes(tower.id)
      if (marked) markedTower(fx, tower, d, r, s, t)
    }
    if (id === 'venom' || id === 'roots') {
      const size = id === 'venom' ? 3 : d.warning ? 1 : (1 - pulse) * 9
      fx.ring(d.x, d.z, size, color, t, true)
    }
    if (d.warning) {
      if (d.targets.length > 0 && d.targets.length <= 3) {
        for (const tower of game.towers) if (d.targets.includes(tower.id)) tether(fx, [x, y], fx.point(tower, 1.3), color, t, false)
      }
      orbit(fx, x, y, radius * (2 - f), 12, t * 1.5, stasisReady(r,d) ? '#6afcff' : counterReady(r,d) ? '#ffda56' : color, true)
      fx.halo(x, y, radius * f * 1.7, color)
    } else {
      const elapsed = (r.duration - d.active) / 60
      if (elapsed < 0.65) {
        const a = elapsed / 0.65
        c.globalAlpha = 1 - a
        fx.ring(d.enemy.x, d.enemy.z, 1 + 4 * a, color, t, true)
        orbit(fx, x, y, radius * (1 + 2.6 * a), 14, a, color, true)
        c.globalAlpha = 1
      }
      if (r.tier > 1) ancientArt(fx,r,d,s,t,x,y)
      else if (r.legend) legendArt(fx, r, d, s, t, x, y)
      else if (r.power) orderArt(fx, r, d, s, t, x, y)
      else powerArt(fx, r, d, s, t, x, y)
      if (id === 'blink') tether(fx, fx.point(d, 1), [x, y], color, t, true)
      if (id === 'bloom' || id === 'drain' || id === 'pack') {
        for (const e of game.enemies) if (e !== d.enemy && Math.hypot(e.x - d.enemy.x, e.z - d.enemy.z) <= 5) {
          const pos = fx.body(e)
          fx.halo(...pos, s, color)
          if (id === 'drain') tether(fx, pos, [x, y], color, t, false)
          if (id === 'bloom') {
            fx.line([[pos[0] - 5, pos[1]], [pos[0] + 5, pos[1]]], 3, '#fff9e4')
            fx.line([[pos[0], pos[1] - 5], [pos[0], pos[1] + 5]], 3, '#fff9e4')
          }
          if (id === 'pack') fx.ring(e.x, e.z, 0.6, color)
        }
      }
      if (id === 'gravity') {
        for (const shot of game.shots) if (shot.tower)
          tether(fx, fx.point(shot.tower, 1.5), fx.body(shot.target), color, t * 0.15, false)
      }
      if (id === 'rush') {
        for (let i = 1; i < 12; i++) {
          const [a, b] = game.road.at(Math.max(0, d.enemy.d - i * 0.16))
          fx.halo(...view.screen(a, b, 0.3), s * (1 - i / 13), i % 2 ? '#ffbc21' : color)
        }
      }
      if (['aegis', 'purge', 'void', 'gravity', 'shell', 'silence'].includes(id)) {
        const n = id === 'shell' ? 6 : 32
        const path = Array.from({ length: n + 1 }, (_, i) => [x + radius * cos(i * tau / n), y + radius * sin(i * tau / n)])
        fx.line(path, 3, color)
        c.fillStyle = id === 'void' ? '#3d114787' : color + '33'
        c.fill()
        orbit(fx, x, y, radius, 8, -t, color, true)
        if (id === 'silence') fx.line([[x - s, y - s], [x + s, y + s]], 3, color)
      }
      if (id === 'thief') for (let i = 0; i < 12; i++) {
        const a = i * 2.4
        fx.circle(x + cos(a) * s * 3 * pulse, y + sin(a) * s * 3 * pulse, 4, '#ffd947')
      }
    }
  }
  c.restore()
}
