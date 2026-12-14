// Short-lived reactions belong to the model, never to a saved enemy.
const { sin, cos, PI } = Math
const turn = 2 * PI
const profiles = {
  // duration, backwards lean, twist, lift, compression
  archer:[.22,.19,.09,0,.03], cannon:[.39,.27,.1,.17,.17], frost:[.34,.09,0,0,.05],
  storm:[.28,.06,.21,.03,.06], venom:[.43,.12,.07,0,.12], solar:[.29,.19,.04,0,.07],
  quake:[.42,.13,.11,.24,.2], rune:[.37,.04,.15,.04,.05], prism:[.29,.08,.14,0,.05],
  chrono:[.43,-.16,.13,.07,.04], moon:[.28,.12,.31,0,.035], salute:[.4,.2,.14,.12,.1],
  grove:[.43,.08,.1,0,.17], gale:[.34,.22,.29,.07,.04], bell:[.39,.13,.06,0,.13],
  tide:[.37,.21,.1,.1,.06], wisp:[.29,.12,.15,.04,.04], lotus:[.44,.06,.16,.07,.045],
  phoenix:[.41,.17,.17,.14,.09], void:[.47,-.15,.21,.15,.18],
}
export function react(fx,shot,color) {
  const {type,lvl=1,mod,chain,tower}=shot
  const shape=profiles[type]
  if(!shape)return
  for (const e of chain) {
    const m=fx.view.mobs.get(e)
    if(!m)continue
    const u=m.userData
    if(type==='frost'||type==='grove'||(type==='cannon'&&mod===2)||(type==='quake'&&mod===1)||(type==='chrono'&&mod===2))
      u.chill=type
    const scale=(.67+.16*lvl+(mod?.14:0))*(e.type==='boss'?.46:1)*(e===chain[0]?1:.7)
    const angle=Math.atan2(e.x-tower.x,e.z-tower.z)
    u.strike={shape,angle,scale,type,age:0,tint:parseInt(color.slice(1),16)}
  }
}

// Apply after walking so feet keep their gait and bodies never drift off the path.
export function pose(m,e,dt) {
  const u=m.userData, hit=u.strike, mat=u.material
  const rooted=u.chill==='grove', stunned=u.chill==='quake'||u.chill==='cannon'||u.chill==='chrono'
  if(!(e.slow>0))u.chill=null
  mat.color.setHex(e.slow>0 ? (rooted?0xb1f793:stunned?0xffdf9b:0x83e2ff) : e.poison>0 ? 0xb8ff81 : e.mark>0 ? 0xff9aec : 0xffffff)
  if(!hit){
    mat.emissive.setHex(e.slow>0 ? (rooted?0x183407:stunned?0x332005:0x003049) : 0)
    mat.emissiveIntensity=1
    return
  }
  const [length,lean,twist,lift,compress]=hit.shape
  const t=hit.age/length
  const recoil=sin(PI*t**.54)*(1-t)*hit.scale
  const shake=hit.type==='storm'?sin(26*t):hit.type==='bell'?cos(15*t):1
  const forward=hit.angle-m.rotation.y
  const [body,head,left,right]=m.children
  const bend=lean*recoil*shake
  body.rotation.x=bend*cos(forward)
  body.rotation.z-=bend*sin(forward)
  body.rotation.y=twist*recoil*shake
  const squash=compress*recoil*(hit.type==='void'?1:cos(t*7))
  body.scale.set(1+squash*.32,1-squash,1+squash*.32)
  const rise=lift*hit.scale*sin(PI*t)**2
  body.position.y+=rise
  left.position.y+=rise*.86
  right.position.y+=rise*.86
  head.position.y+=rise-squash*.68
  head.rotation.x+=bend*cos(forward)*1.24
  head.rotation.y+=twist*recoil*shake*1.3
  head.rotation.z-=bend*sin(forward)
  mat.emissive.setHex(hit.tint)
  mat.emissiveIntensity=(.18+.39*hit.scale)*Math.max(0,1-t*1.85)**2
  hit.age+=dt
  if(hit.age>=length) {
    body.rotation.x=body.rotation.y=0
    body.scale.setScalar(1)
    u.strike=null
  }
}

// Tiny effects follow the enemy's rendered lane. Leave the face and HP bar clear.
export function statusArt(fx,e,m,s,time) {
  if(!(e.slow>0||e.poison>0||e.mark>0))return
  const c=fx.ctx
  const [x,y]=fx.point(e,.12),w=s*(e.type==='boss'?.67:.43)
  const phase=time*3+(m.userData.seed||0)
  c.save()
  if(e.slow>0){
    const deep=e.deep>0,rooted=m.userData.chill==='grove'
    const clock=m.userData.chill==='chrono'
    const stunned=m.userData.chill==='quake'||m.userData.chill==='cannon'||clock
    const count=deep?5:3
    c.globalAlpha=Math.min(1,e.slow*4)*.86
    c.strokeStyle=rooted?'#98dc41':stunned?'#ffb955':'#aafaff'
    c.lineWidth=Math.max(1,s*.037)
    c.beginPath()
    c.ellipse(x,y,w,w*.48,0,0,turn)
    c.stroke()
    for(let i=0;i<count;i++){
      const k=i/(count-1)-.5
      const a=x+w*k*1.96,b=y+w*(.4-k*k*1.4)
      const h=w*(deep?.78:.43)*(.87+.13*sin(phase+i))
      if(rooted) {
        const side=i%2?-1:1
        fx.line([[a,b],[a+w*.13*side,b-h*.44],[a-w*.12*side,b-h*.91]],w*.12,'#7ec542')
        fx.circle(a-w*.12*side,b-h*.91,w*.098,'#dbff7c')
        continue
      }
      if(clock) {
        const v=phase*.6+i*turn/count
        fx.line([[x+w*cos(v)*.64,y+w*sin(v)*.29],[x+w*cos(v)*1.18,y+w*sin(v)*.56]],w*.096,'#ffe981')
        continue
      }
      if(stunned) {
        const v=phase*1.8+i*turn/3
        fx.circle(x+w*cos(v),y-w*.65+.27*w*sin(v),.13*w,'#ffdf79')
        continue
      }
      c.fillStyle=i%2?'#e0ffff':'#5ae0ff'
      c.beginPath()
      c.moveTo(a-w*.17,b)
      c.lineTo(a+k*h,b-h)
      c.lineTo(a+w*.17,b)
      c.fill()
    }
  }
  if(e.poison>0)for(let i=0;i<3;i++){
    const p=((time*.98+i/3+(m.userData.seed||0))%1)
    const r=w*(.12+.1*sin(PI*p))
    const a=x+(i%2?-1:1)*w*(.83+.22*sin(phase+i)),b=y-w*1.8*p
    c.globalAlpha=Math.min(1,e.poison*3)*sin(PI*p)
    fx.circle(a,b,r,'#6aaf12')
    fx.circle(a-r*.18,b-r*.28,r*.66,'#edff7a')
  }
  if(e.mark>0){
    const r=w*(1.02+.1*sin(phase*1.9))
    c.globalAlpha=Math.min(1,e.mark*4)
    for(const side of [-1,1]) {
      const a=x+side*r, b=y-w*.72
      fx.line([[a-side*w*.28,b-w*.38],[a,b],[a-side*w*.28,b+w*.38]],Math.max(1.3,w*.14),'#ff68db')
      fx.circle(a,b,.09*w,'#fff3fc')
    }
  }
  c.restore()
}
