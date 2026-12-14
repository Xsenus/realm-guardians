import { isNew } from './roster.js'
import { between, pos, arcs, colors, rainbow, star, shard, ray, glyph } from './brushes.js'
import { arc, launch, contact, quill } from './attack-art.js'
export { contact }
const { sin, cos, PI, random } = Math
const turn = 2 * PI
export function castFx(fx, shot) {
  const { tower, type, chain, origin, mod } = shot
  const c = fx.ctx,
    col = colors[type],
    source = () => fx.point(origin, origin.h)
  const endpoints = chain.slice(0,9)
  const dest = () => fx.body(endpoints[0])
  const phase = random() * turn
  const lvl=shot.lvl||1
  launch(fx,shot)
  if (!isNew(type) && !['archer','cannon','frost','salute'].includes(type)) contact(fx,shot)
  if (type === 'cannon') {
    const ax = sin(fx.view.towerObjs.get(tower).userData.angle)
    fx.add(0.49, (f, s) => {
      const [x, y] = source()
      for (let i = 0; i < 6; i++) {
        c.globalAlpha = 0.48 * (1 - f)
        fx.circle(
          x + s * f * (ax * 0.55 + cos(i * 2) * 0.38),
          y - s * f * (0.8 + sin(i * 2) * 0.5),
          s * (0.075 + 0.2 * f),
          i % 2 ? '#ffe1ac' : '#cec3ac',
        )
      }
    })
  } else if (type === 'quake') {
    const size=3+lvl*2
    const cracks = Array.from({ length: size }, (_, k) =>
      Array.from({ length: 6 }, () => phase + (k * turn) / size + random() * 0.26),
    )
    fx.add(0.64, (f, s) => {
      const r = tower.range * Math.min(1, Math.sqrt(f * 1.9))
      c.globalAlpha = (1 - f) ** 0.76
      if (r > 0) fx.ring(tower.x, tower.z, r, mod === 1 ? '#ff913a' : '#ff5c34')
      for (const crack of cracks) {
        const path = crack.map((a, j) =>
          fx.view.screen(tower.x + (sin(a) * r * j) / 5, tower.z + (cos(a) * r * j) / 5, 0.08),
        )
        if(lvl===3 && f<.74){
          const k=mod===2?2:3
          const a=crack[k]+.37
          const q=fx.view.screen(tower.x+sin(a)*r*.88,tower.z+cos(a)*r*.88,.1)
          fx.line([path[k],q],s*.048,mod===1?'#ff642c':'#ffcd61')
        }
        fx.line(path, s * 0.124, '#621a27')
        fx.line(path, s * 0.064, mod===1?'#ff3120':'#ff672e')
        fx.line(path, s * 0.021, '#ffeb76')
        const p = path[4]
        if(lvl>1)shard(fx, [p[0], p[1] - 0.72 * s * sin(f * PI)], (mod===2?.22:.12)*s, phase+f*6, mod===1?'#ffdb46':'#eb4c28')
      }
    })
  } else if (type === 'storm') {
    // Re-strike the same branching arc, keeping its bends stable between pulses.
    const paths = endpoints.map(() => Array.from({ length: 12 }, () => random() - 0.5))
    fx.add(0.32, (f, s) => {
      let a = source()
      for (const [i, e] of endpoints.entries()) {
        const b = fx.body(e),
          progress = f - i * 0.05
        if (progress < 0) break
        const ps = [a],
          dx = b[0] - a[0],
          dy = b[1] - a[1],
          len = Math.max(1, Math.hypot(dx, dy))
        for (let j = 1; j < 12; j++) {
          const [x, y] = between(a, b, j / 12),
            k = paths[i][j] * s * (progress < 0.38 ? 0.52 : -0.36)
          ps.push([x - (dy * k) / len, y + (dx * k) / len])
        }
        ps.push(b)
        c.globalAlpha = (1 - f) * (0.69 + 0.3 * cos(progress * 17))
        for (const j of lvl===1?[]:lvl===2?[5]:[3,8]) {
          const [x, y] = ps[j],
            k = j === 3 ? 1 : -1
          fx.line(
            [
              [x, y],
              [x - dy * k * 0.11, y + dx * k * 0.11],
              [x + dx * 0.085 - dy * k * 0.2, y + dy * 0.085 + dx * k * 0.2],
            ],
            0.036 * s,
            '#ecd4ff',
          )
        }
        if(lvl===3 && (!i||mod===1)){
          const fork=ps.map(([x,y],k)=>{
            const d=sin(k*PI/12)*sin(k*.75-f*6)*s*.39
            return [x-d*dy/len,y+d*dx/len]
          })
          fx.line(fork,.041*s,mod===2?'#8cfafa':'#e4b5ff')
        }
        ray(fx, ps, (.048+.019*lvl+(mod===2&&i===0?.055:0)) * s, col)
        fx.halo(...b, s * 0.56, col)
        star(fx, b, s * 0.25, phase + f, '#ffefff')
        a = b
      }
    })
  } else if (type === 'solar') {
    fx.add(0.39, (f, s) => {
      const a = source(),
        b = dest(),
        w = (0.028 + (.039*lvl+.022) * sin(PI * Math.pow(f, 0.62))) * s
      c.globalAlpha = 1 - f * f
      for (const dir of lvl===1?[]:lvl===2?[1]:[-1,1]) {
        const ps = Array.from({ length: 13 }, (_, i) => {
          const p = between(a, b, i / 12),
            d = sin((i * PI) / 12) * 0.17 * s * dir
          return [p[0] + sin(i * 0.8 - f * 11) * d, p[1] + cos(i * 0.8 - f * 11) * d]
        })
        fx.line(ps, 0.042 * s, '#ffd13c')
      }
      if(lvl===3){
        const phi=Math.atan2(b[1]-a[1],b[0]-a[0])
        for(let i=0;i<(mod===1?3:2);i++){
          const pos=between(a,b,(f*1.5+i*.41)%1)
          arc(fx,pos,.31*s,0,turn,.044*s,mod===2?'#ff7549':'#fff5a6',.36,phi+PI/2)
        }
      }
      ray(fx, [a, b], w, mod===2?'#ff7633':col)
      fx.halo(...b, s * 0.74, col)
      star(fx, b, s * (0.42 + 0.2 * cos(13 * f)), phase + f, '#fffba6', 6)
    })
  } else if (type === 'venom') {
    fx.add(0.54, (f, s) => {
      const a = source(),
        b = dest(),
        t = Math.min(1, f * 3.6)
      if(lvl>=2)for(let i=0;i<(lvl===3?2:1);i++){
        const v=Math.max(0,t-.11)
        const q=between(a,b,v)
        q[1]-=sin(PI*v)*s*(i?1.3:.26)
        fx.circle(...q,s*(mod===1?.16:.1),i?'#daff5c':'#6bd922')
        if(mod===2)shard(fx,q,.23*s,f*5,'#e8ff80')
      }
      for (let i = 0; i < 1+2*lvl; i++) {
        const h = Math.max(0, t - i * 0.06)
        const p = between(a, b, h)
        p[1] -= sin(PI * h) * s * 0.72
        c.globalAlpha = (1 - f) * (1 - i * 0.092)
        fx.circle(...p, (0.154 - i * 0.015) * s, col)
        if (!i) fx.circle(p[0] - 0.04 * s, p[1] - 0.059 * s, 0.043 * s, '#f8ffde')
      }
      if (t < 1) return
      for (const e of endpoints) {
        const p = fx.body(e)
        fx.halo(...p, s * 0.55, col)
        for (let i = 0; i < 5; i++) {
          const a = phase + 2.4 * i,
            r = s * (f - 0.28)
          fx.circle(
            p[0] + r * cos(a),
            p[1] + r * (sin(a) - 0.78),
            s * (0.05 + i * 0.012),
            i % 2 ? '#8eed49' : '#deff65',
          )
        }
      }
    })
  } else if (type === 'rune') {
    fx.add(0.51, (f, s) => {
      const a = source(),
        b = dest()
      c.globalAlpha = 1 - f
      const ps = []
      for (let i = 0; i <= 18; i++) {
        const p = between(a, b, i / 18)
        p[1] -= sin((i * PI) / 18) * s * 0.56
        ps.push(p)
        if (lvl>1 && i % 4 === 1) star(fx,p,.096*s,f*4,col)
        if (lvl===3 && i%6===3)glyph(fx,p,s*.144,f*3,mod===2?'#ffe6ff':col,4)
      }
      if (f < 0.44) ray(fx, ps, 0.066 * s, col)
      for (const e of endpoints) {
        const p = fx.body(e)
        glyph(fx, p, s * (0.63 - 0.31 * f), f * 1.9, col)
        if(lvl>=2)glyph(fx, p, s * (0.35 - 0.21 * f), -f * 2.4, '#ffddff', 4)
      }
    })
  } else if (type === 'prism') {
    fx.add(0.36, (f, s) => {
      const a = source(),
        b = between(a, dest(), 0.31)
      c.globalAlpha = 1 - f ** 1.2
      ray(fx, [a, b], (.045+.025*lvl)*s,'#b8fff8')
      if(lvl===3)glyph(fx,b,.38*s,f*4,mod===1?'#ffe586':col,3)
      for (const [i, e] of endpoints.entries()) {
        const p = fx.body(e),
          color = rainbow[i]
        const q = between(b, p, Math.min(1, f * 5 + 0.35))
        if(lvl>=2) {
          const prism=between(b,q,(f*2+i*.35)%1)
          shard(fx,prism,.17*s,Math.atan2(q[1]-b[1],q[0]-b[0]),color)
        }
        if(lvl===3&&i===0)for(const side of [-1,1]){
          const pt=between(b,q,.45)
          pt[1]+=s*.31*side
          fx.line([b,pt,q],.044*s,side===1?'#ffe776':'#ff81d9')
        }
        ray(fx, [b, q], s * (mod===2&&!i?.158:.073), color)
        fx.halo(...q, 0.32 * s, color)
        star(fx, q, 0.24 * s, phase + f * 2, color)
      }
      shard(fx, b, 0.29 * s, PI / 2 + f, col)
    })
  } else if (type === 'chrono') {
    const past = shot.before || pos(shot.target),
      now = shot.target
    if(fx.view.preview)past.x+=mod===1?1.32:.82
    fx.add(0.64, (f, s) => {
      const a = source(),
        b = fx.point(past, 0.43),
        p = fx.point(now, 0.4)
      c.globalAlpha = (1 - f) ** 0.75
      if (f < 0.38) ray(fx, [a, b], 0.079 * s, col)
      if(lvl===3){
        for(let j=0;j<(mod===1?6:4);j++){
          const q=between(a,b,(j*.24+2-f*1.5)%1)
          fx.line([[q[0]+s*.094,q[1]-.141*s],q,[q[0]+s*.094,q[1]+.141*s]],s*.048,mod===2?'#a7ffff':'#ffdb73')
        }
      }
      for (let i = 0; i < lvl; i++) {
        const q = between(b, p, Math.min(1, Math.max(0, 2.1 * f - i * 0.17)))
        const r = s * (0.73 - 0.26 * f)
        c.globalAlpha = (1 - f) * (1 - 0.26 * i)
        c.beginPath()
        c.arc(...q, r, 0, turn)
        c.strokeStyle = i ? '#ffe991' : '#ffbe39'
        c.lineWidth = 0.055 * s
        c.stroke()
        if (i) continue
        const tip = (a, k) => [q[0] + r * cos(a) * k, q[1] + r * sin(a) * k]
        for (let j = 0; j < 12; j++)
          fx.line([tip((j * PI) / 6, 0.8), tip((j * PI) / 6, 1)], 0.036 * s, '#fff69b')
        fx.line([tip(-f * 7, 0.73), q, tip(-f * 2 - 2, 0.53)], 0.075 * s, '#fff9ce')
      }
    })
  } else if (type === 'moon') {
    fx.add(0.47, (f, s) => {
      const a = source()
      for (const [i, e] of endpoints.entries()) {
        const b = fx.body(e),
          at = (t) => {
            const p = between(a, b, t)
            p[1] -= s * sin(t * PI) * (i ? -0.68 : 0.89)
            return p
          }
        const t = Math.min(1, f * 2.75)
        const p = at(t),
          angle = Math.atan2(b[1] - a[1], b[0] - a[0])
        c.globalAlpha = 1 - f * f
        fx.line(
          Array.from({ length: 10 }, (_, j) => at(Math.max(0, t - j * 0.05))),
          s * 0.073,
          '#ce9dff88',
        )
        fx.halo(...p, s * 0.5, col)
        for(let j=1;j<lvl;j++){
          const q=at(Math.max(0,t-j*.18))
          arc(fx,q,s*(.43-.056*j),-1.14,2.28,s*.048,mod===1?'#ffda5a':'#c69dff',.91,angle)
          if(lvl===3)star(fx,[q[0],q[1]+s*.24*j],s*.109,f*6,'#fffbe1')
        }
        if(mod===2 && !i && endpoints.length===1){
          const q=between(a,b,t)
          q[1]+=sin(t*PI)*s*.84
          arc(fx,q,.37*s,-1.48,2.96,.091*s,'#b1f5ff',.76,angle)
        }
        c.save()
        c.translate(...p)
        c.rotate(angle + sin(f * 6) * 0.4)
        c.beginPath()
        c.moveTo(0, -s * 0.45)
        c.quadraticCurveTo(0.65 * s, 0, 0, 0.45 * s)
        c.quadraticCurveTo(0.24 * s, 0, 0, -0.45 * s)
        c.fillStyle = mod===1?'#ffeb93':'#f0eaff'
        c.fill()
        c.restore()
        if (t === 1) star(fx, b, 0.38 * s, f * 2, '#d2baff', 5)
      }
    })
  }
}
export function impactFx(fx, shot) {
  const { type, mod, lvl=1 } = shot,
    o = shot.target,
    c = fx.ctx
  const col = colors[type] || '#ff9130'
  if (isNew(type)) {
    const others=shot.chain.slice(1,9)
    const radius=type==='bell'?2.3:type==='phoenix'&&others.length?(mod===1?2.8:1.9):
      others.length&&['tide','grove'].includes(type)?1.65:.79
    fx.add(.52,(f,s)=>{
      const p=fx.body(o), spread=Math.sqrt(f), pulse=sin(PI*f)
      c.globalAlpha=1-f*f
      if(type==='bell'||type==='tide'||(radius>1 && type!=='grove')) {
        fx.ring(o.x,o.z,radius*spread,col)
        if(type==='bell' && mod!==1)fx.ring(o.x,o.z,.8*spread,'#fff6b9')
      }
      for(const e of others) {
        const q=fx.body(e)
        if(f<.44)fx.line([p,between(p,q,Math.min(1,f*5))],.043*s,col)
        if(type==='gale')arc(fx,q,s*.41,4*f,4.3,s*.061,col,.49)
        else if(type==='void')arc(fx,q,s*(.46-.36*f),-f*6,5.3,s*.058,col)
        else if(type!=='lotus')star(fx,q,s*(.08+.13*pulse),f*3,col)
      }
      const n=type==='lotus'?3+lvl:2+lvl
      for(let i=0;i<n;i++) {
        const a=i*turn/n+(type==='grove'?0:type==='void'?-4*f:f*2)
        const r=s*(type==='void'?1-spread:spread)*radius
        const q=[p[0]+cos(a)*r,p[1]+sin(a)*r*.63]
        if(type==='grove') {
          const x=q[0],y=q[1]+s*.4
          fx.line([[x,y],[x+s*.12,y-s*.4*pulse],[x-s*.08,y-s*.83*pulse]],s*.09,col)
          shard(fx,[x-s*.08,y-s*.83*pulse],s*.18,4.2,'#e0ff92')
        } else if(type==='lotus'||type==='phoenix'||type==='gale'){
          if(type==='gale')quill(fx,q,a+PI/2,s*.46*pulse,s*.075,col,s*.17)
          else if(type==='phoenix')quill(fx,q,a+.8,s*.37*pulse,s*.12,i%2?col:'#fff2ba')
          else if(mod===1)shard(fx,q,s*(.09+.12*pulse),a,i%2?col:'#fff2ba')
        } else if(type==='tide'||type==='wisp') {
          fx.circle(q[0],q[1]-s*pulse*(i%2?.64:1.1),s*(.04+.09*pulse),i%2?col:'#edffff')
        } else star(fx,q,s*.15,a,col)
      }
      if(type==='void'&&mod===1)arc(fx,p,s*(1.42-spread),f*3,turn,s*.052,'#ffbe7f',.6)
    })
    return
  }
  if (type === 'salute') {
    const r = mod === 1 ? 2.55 : 1.85
    fx.burst(o, '#ffdf68', r * 0.65, 0.93, 3+3*lvl)
    fx.add(0.76, (f, s) => {
      const p = fx.point(o, 0.82)
      c.globalAlpha = 1 - f * f
      for (let i = 0; i < 5+lvl*5; i++) {
        const a = (i * turn) / (5+lvl*5),
          rad = (i % 2 ? 0.58 : 1) * s * r
        const at = (t) => [
          p[0] + rad * cos(a) * t ** 0.55,
          p[1] + rad * (sin(a) * t ** 0.55 * 0.85 + 0.56 * t * t - 0.33 * t),
        ]
        const b = at(f)
        fx.line([at(Math.max(0, f - 0.13)), b], 0.05 * s, rainbow[i % 5])
        star(fx, b, s * 0.124 * (1 - f * 0.73), a + 4 * f, i % 3 ? rainbow[i % 5] : '#fffcea')
      }
    })
  } else if (type === 'frost') {
    fx.burst(o, col, 0.63, 0.45, 7)
    fx.add(0.46, (f, s) => {
      const r = mod === 1 ? 1.8 : 0.78
      c.globalAlpha = 1 - f * f
      if (mod === 1) fx.ring(o.x, o.z, r * Math.sqrt(f), col)
      for (let i = 0; i < 2*lvl+1; i++) {
        const a = (i * turn) / (2*lvl+1),
          d = r * (0.29 + 0.63 * f)
        const p = fx.view.screen(o.x + d * cos(a), o.z + d * sin(a), 0.32 + 0.45 * sin(PI * f))
        shard(fx, p, s * (0.16 + 0.21 * sin(PI * f)), a + f * 0.85, i % 2 ? '#97fcff' : '#3dbaff')
      }
    })
  }
}
// Both cameras are orthographic. Project the end points and vertical axis once
// per shot, then sample the curved path without allocating more 3D vectors.
export function projectile(fx, shot, s) {
  const { origin, target, type, lvl=1, mod }=shot
  const t=Math.min(1,Math.max(0,1-shot.time/shot.duration))
  const a=fx.point(origin,origin.h), b=fx.body(target)
  const top=fx.point(origin,origin.h+1)
  const arcHeight=arcs[type]??({salute:2.75,cannon:1.58,frost:.69,archer:.31})[type]
  const rise=(top[1]-a[1])*arcHeight*(shot.arcScale??1)
  const u=s*(.7+.125*lvl+(mod?.1:0))
  const col=colors[type], edge=mod===1?'#ffe276':mod===2?'#99faff':'#fff8ca'
  const at=(v,side=0)=>{
    const p=between(a,b,v)
    const k=v*(1-v)*4
    p[1]+=rise*k
    if(side){
      const dx=b[0]-a[0],dy=b[1]-a[1],m=k*side*u/Math.max(1,Math.hypot(dx,dy))
      p[0]-=dy*m
      p[1]+=dx*m
    }
    return p
  }
  const p=at(t), q=at(t-.025)
  const angle=Math.atan2(p[1]-q[1],p[0]-q[0])
  const c=fx.ctx
  const offset=(v,r)=>[p[0]+cos(v)*u*r,p[1]+sin(v)*u*r]
  const forward=(x,y=0)=>[p[0]+u*(x*cos(angle)-y*sin(angle)),p[1]+u*(x*sin(angle)+y*cos(angle))]
  const trail=(side,width,color,span=.36,twist=0)=>{
    const ps=[]
    for(let j=0;j<=7;j++){
      const v=Math.max(0,t-span*j/7)
      ps.push(at(v,side*(twist?sin(v*twist):1)))
    }
    fx.line(ps,width*u*1.85,color+'36')
    fx.line(ps,width*u,color)
    fx.line(ps.slice(0,4),Math.max(.96,width*u*.32),'#fffdee')
  }
  const sides=[-1,1]
  c.save()
  if(lvl>1)fx.halo(...p,u*(mod?.69:.53),col)
  switch(type){
    case 'archer': {
      if(lvl>=2)trail(0,.065,mod===2?'#63dfff':'#ffd74d',.64)
      if(lvl===3)for(const d of sides) {
        const path=[forward(-.08),forward(-.32,d*.14),forward(-.72,d*.12)]
        fx.line(path,.05*u,edge)
        quill(fx,path[1],angle+d*2.85,.37*u,.063*u,mod===1?'#74ffc2':'#ff8b30')
        if(mod===1)trail(d*.34,.04,'#96ffd0',.47)
      }
      fx.line([forward(-.71),p],.097*u,'#46253a')
      fx.line([forward(-.71),p],.044*u,'#ffd679')
      for(const d of sides)quill(fx,forward(-.49),angle+d*2.56,u*.27,.094*u,mod===2?'#59b3ff':'#ff7431')
      if(mod===2)arc(fx,p,.28*u,0,turn,.048*u,edge,.33,angle+PI/2)
      shard(fx,p,.195*u,angle,edge)
      break
    }
    case 'cannon': {
      const fire=mod===2?'#66cdff':'#ff8932'
      for(let j=2+lvl*2;j>0;j--){
        const f=j/(3+lvl*2), v=at(Math.max(0,t-.05*j))
        c.globalAlpha=(1-f)*.76
        fx.circle(v[0],v[1]-f*s*.18,u*(.065+f*.16),j<4?fire:'#dfb5a2')
      }
      c.globalAlpha=1
      if(lvl>1)quill(fx,p,angle+PI,u*.93,.3*u,fire,.14*u*sin(t*26))
      fx.circle(...p,.244*u,'#261b34')
      fx.circle(...forward(.015,-.05),.174*u,'#514560')
      if(lvl===3)for(let i=0;i<3;i++)arc(fx,p,u*.246,t*12+i*turn/3,1.44,.06*u,fire)
      fx.circle(...forward(.018,-.13),.059*u,'#fff1c9')
      if(mod===1)for(const d of sides)fx.circle(...at(t,.46*d),u*.092,'#ffcf42')
      if(mod===2)for(const d of sides)arc(fx,p,u*(.42+.07*d),angle-.98,1.96,u*.036,edge)
      break
    }
    case 'frost':
      trail(0,.11,col,.39)
      if(lvl>1)for(const d of sides){
        const v=angle+d*2.55
        shard(fx,offset(v,.23),.236*u,v,'#449bff')
        if(lvl===3)trail(d*.24,.045,edge,.54,9)
      }
      shard(fx,p,u*(mod===2?.62:.37),angle,col)
      if(mod===1)for(let j=0;j<6;j++){
        const v=t*7+j*PI/3
        shard(fx,offset(v,.38),u*.138,v,'#c5faff')
      }
      if(mod===2)for(const d of sides)shard(fx,forward(.02,d*.18),.35*u,angle,'#639cff')
      break
    case 'salute':
      for(let i=0;i<lvl;i++)trail((i-(lvl-1)/2)*.39,.082,rainbow[i],.43,9)
      for(let j=0;j<lvl*2;j++){
        const pt=at(Math.max(0,t-.074*j),.27*sin(j*12+t*7))
        star(fx,pt,.116*u,t*6,rainbow[j%5])
      }
      star(fx,p,u*(mod===2?.56:.35),t*8,edge,5)
      if(lvl>1)star(fx,p,.21*u,-t*6,col,5)
      if(mod===1)for(const d of sides)star(fx,at(t,d*.54),u*.15,-t*9,'#fffbbc')
      break
    case 'grove':
      trail(0,.081,'#77c346',.5)
      for(let i=1;i<=lvl;i++){
        const v=Math.max(0,t-i*.104)
        quill(fx,at(v),angle+(i%2?1:-1)*2.4,.36*u,.14*u,i%2?col:'#b9ed49',.11*u)
      }
      fx.circle(...p,u*.187,'#754333')
      for(let i=0;i<2+lvl;i++){
        const v=t*5+turn*i/(2+lvl)
        quill(fx,p,v,u*(mod===2?.58:.36),u*(mod===2?.055:.129),i%2?col:edge,u*.064)
      }
      if(mod===1)for(const d of sides)trail(d*.35,.054,'#b7ef48',.6,8)
      break
    case 'gale':
      for(let i=0;i<lvl+1;i++){
        const v=i*turn/(lvl+1)+t*8
        arc(fx,p,u*.4,v,4/(lvl+1),.069*u,i%2?col:edge)
        quill(fx,offset(v,.41),v-1.79,.38*u,.073*u,col,-.14*u)
      }
      if(lvl>1)for(const d of sides)trail(d*(mod===1?.52:.21),u>38?.037:.055,col,mod===1?.88:.46)
      if(mod===2)for(let i=0;i<3;i++)arc(fx,p,u*(.49+.074*i),i-t*9,3.46,.039*u,edge,.48,angle+.72)
      break
    case 'bell':
      for(let j=0;j<=lvl;j++){
        const v=at(Math.max(0,t-j*.107))
        const r=(.2+(lvl-j)*.1)*u
        arc(fx,v,r,0,turn,.056*u,j%2?'#ffffcd':col,.37,angle+PI/2)
        if(mod===1)arc(fx,v,r*.52,0,turn,.033*u,edge,.37,angle+PI/2)
      }
      if(mod===2)ray(fx,[forward(-.6),forward(.22)],.118*u,col)
      break
    case 'tide':
      trail(0,.17,'#3886ff',.47)
      for(let j=0;j<lvl;j++){
        const v=at(Math.max(0,t-.079*j),.18*sin(t*6+j))
        arc(fx,v,u*(.24+j*.079),angle-1.6,2.94,.115*u,j===0?'#bafaff':col)
      }
      if(lvl>=2)for(let i=1;i<=(mod===1?10:4);i++){
        const q=at(Math.max(0,t-.047*i),sin(t*8+i*2.4)*.4)
        fx.circle(...q,u*(.065+i%2*.034),i%2?edge:'#ffffff')
      }
      if(mod===2)for(const d of sides)quill(fx,p,angle+d*2.11,u*.72,u*.19,'#45ebff',-u*.39*d)
      break
    case 'wisp':
      for(let j=0;j<lvl;j++){
        const d=j===1?-1:j===2?1:0
        trail(d*.31,.082,j?edge:col,mod===1?.86:.42,11)
        if(j)star(fx,at(t,d*.31*sin(t*11)),.156*u,t*7,edge)
      }
      quill(fx,p,angle+PI,u*(mod===1?.87:.52),u*.32,col,sin(t*8)*u*.11)
      if(mod===2)for(const d of sides)quill(fx,p,angle+2*d,.59*u,.093*u,edge,-.23*u*d)
      fx.circle(...p,.154*u,'#fbffeb')
      break
    case 'lotus':
      for(let j=0;j<lvl+3;j++){
        const v=turn*j/(lvl+3)+t*5
        quill(fx,p,v,u*.46,u*.162,j%2?'#ff6db6':'#ffbed2',.131*u)
      }
      for(let j=0;j<lvl-1;j++)quill(fx,at(Math.max(0,t-(j+1)*.17)),t*9+j*3,u*.32,u*.154,col)
      fx.circle(...p,u*.128,mod===2?'#fffa52':'#fff5c7')
      if(mod===1)for(let j=0;j<3;j++)shard(fx,offset(2.095*j-t*3,.55),u*.185,2.095*j-t*3,edge)
      if(mod===2)trail(0,.074,'#ffda51',.5)
      break
    case 'phoenix':
      for(const d of sides){
        const v=angle+d*(1.62+.51*sin(t*14))
        for(let j=0;j<lvl;j++)quill(fx,p,v+.34*j*d,u*(.69-.12*j),u*.161,j%2?'#ffc843':col,u*d*.28)
        if(lvl===3)trail(d*.22,.066,mod===2?'#c389ff':'#ff772d',.55,7)
      }
      quill(fx,p,angle+PI,u*.72,.18*u,mod===2?'#fe559f':'#ffbd23')
      shard(fx,p,.313*u,angle,'#fff7b7')
      if(mod===1)for(let j=0;j<5;j++)star(fx,at(Math.max(0,t-j*.096),.46*sin(t*15+j)),.103*u,t*8,edge)
      break
    case 'void':
      for(let j=0;j<lvl;j++)arc(fx,p,u*(.36+j*.098),-t*6+j,5.17,.055*u,j%2?edge:col,.38,j*.69-.55)
      fx.circle(...p,u*(mod===1?.35:.24),'#16052b')
      arc(fx,p,u*(mod===1?.35:.24),0,turn,u*.039,'#f0c5ff')
      if(lvl>1)for(let i=1;i<=5;i++){
        const v=at(Math.max(0,t-i*.057),.16*sin(t*9+i))
        fx.circle(...v,u*(.11-.014*i),i%2?'#b477f2':'#50308b')
      }
      if(mod===2)for(const d of sides)fx.circle(...offset(t*5+d*PI/2,.63),u*.114,edge)
      break
  }
  c.restore()
}
