// Directional primitives used by the launch and contact passes.
import { react } from './strike.js'
import { between, colors, glyph, rainbow, ray, shard, star } from './brushes.js'
const {sin,cos,PI}=Math, turn=2*PI
const polar=(p,a,r,ratio=1)=>[p[0]+cos(a)*r,p[1]+sin(a)*r*ratio]
const angle=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0])
export function arc(fx,p,r,a,sweep,width,col,flat=1,rotate=0){
  const c=fx.ctx
  c.beginPath()
  c.ellipse(...p,r,r*flat,rotate,a,a+sweep,sweep<0)
  c.strokeStyle=col
  c.lineWidth=Math.max(.88,width)
  c.lineCap='round'
  c.stroke()
}

// A curved, tapered blade, feather, leaf or petal. The bright inner edge turns
// with the object, unlike a sprite whose reflection stays on one side.
export function quill(fx,p,a,length,width,col,bend=0) {
  const c=fx.ctx
  c.save()
  c.translate(...p)
  c.rotate(a)
  c.beginPath()
  c.moveTo(0,0)
  c.quadraticCurveTo(length*.35,bend-width,length,bend)
  c.quadraticCurveTo(length*.49,bend+width,0,0)
  c.fillStyle=col
  c.fill()
  c.beginPath()
  c.moveTo(0,0)
  c.quadraticCurveTo(length*.35,bend-width,length,bend)
  c.quadraticCurveTo(length*.49,bend-width*.31,0,0)
  c.fillStyle='#fffde5b0'
  c.fill()
  c.restore()
}

export function launch(fx,shot) {
  const {type,lvl=1,mod,origin,target}=shot
  const col=colors[type]
  const edge=mod===1?'#ffe576':mod===2?'#98ffff':'#fffedc'
  const count=lvl+1
  const c=fx.ctx
  fx.add(.19+lvl*.035,(f,s)=>{
    const p=fx.point(origin,origin.h), a=angle(p,fx.body(target))
    const r=s*(.27+lvl*.073)*(.5+1.16*Math.sqrt(f))
    c.globalAlpha=.95*(1-f*f)
    fx.halo(...p,r*1.28,col)
    if(type==='archer'||type==='cannon'){
      for(const dir of [-1,1]){
        for(let j=0;j<lvl;j++){
          const q=polar(p,a+dir*(.64+j*.4),f*s*(.72-j*.11))
          quill(fx,q,a+dir*(.62+j*.32),r*(1-f)*1.12,s*(type==='cannon'?.19:.094),j?col:edge)
        }
      }
    } else if(type==='storm'||type==='solar'||type==='prism'){
      for(let i=0;i<3+lvl;i++){
        const v=turn*i/(3+lvl)+f*1.7
        const q=polar(p,v,r)
        if(type==='storm')fx.line([p,polar(p,v+.45,r*.54),q],.046*s,i%2?edge:col)
        else shard(fx,q,r*.32,v+(type==='prism'?PI/2:0),type==='prism'?rainbow[i%5]:edge)
      }
    } else if(['grove','lotus','phoenix','moon'].includes(type)){
      for(let i=0;i<2*count;i++){
        const v=turn*i/(2*count)+f*(mod===2?-2:2)
        quill(fx,polar(p,v,.14*r),v,r*(1-f*.6),r*.24,i%2?col:edge,r*.23)
      }
    } else if(type==='frost'||type==='rune'||type==='chrono'||type==='void'){
      glyph(fx,p,r,mod===2?f*2:-f*2,col,type==='frost'?6:4)
      if(lvl>=2)glyph(fx,p,r*.7,f*2,edge,type==='frost'?3:4)
    } else {
      for(let i=0;i<count;i++){
        const v=i*turn/count+f*3
        arc(fx,p,r,v,turn/count*.67,s*.052,i%2?edge:col,.68)
        if(lvl>1)fx.circle(...polar(p,v,r,.68),s*.065,edge)
      }
    }
    if(lvl===3)star(fx,p,r*(1-f)*.93,a,edge,mod?6:4)
    else fx.circle(...p,s*.102*(1-f),edge)
  })
}

export function contact(fx,shot) {
  const {type,lvl=1,mod,target,origin,chain}=shot
  const col=colors[type],c=fx.ctx
  const edge=mod===1?'#ffdf67':mod===2?'#96ffff':'#fffce8'
  const scale=(.66+.145*lvl+(mod?.11:0))*(target.type==='boss'?1.18:1)
  const from=origin||shot.tower
  react(fx,shot,col)
  const n=lvl+2
  const life=type==='archer'?.27:type==='storm'?.34:.45
  fx.add(life,(f,s)=>{
    const p=fx.body(target),a=angle(fx.point(from,from.h),p)
    const u=s*scale
    const ease=1-(1-f)**3,r=u*(.24+.53*ease),pulse=sin(PI*f)**.6
    c.globalAlpha=1-f*f
    if(f<.34){
      fx.halo(...p,u*(.46+f),col)
      star(fx,p,u*(.31-.86*f),a,edge)
    }
    // Secondary hits stay attached to the correct lane, even on a bend.
    for(let i=1;i<Math.min(chain.length,8);i++){
      const q=fx.body(chain[i])
      if(f<.55)arc(fx,q,s*(.1+.34*ease),f*5,PI*1.35,s*.041,col,.7)
      if(mod===1&&type==='lotus')quill(fx,between(p,q,ease),angle(p,q),u*.27,u*.16,col)
    }
    switch(type){
      case 'archer': {
        const fast=mod===1
        for(let i=0;i<n;i++){
          const v=a+(i-(n-1)/2)*.48
          const q=polar(p,v,r*(fast?1.34:1))
          fx.line([between(p,q,.15+.78*f),q],u*(.061-.035*f),i%2?col:'#ffb631')
        }
        if(lvl>1)for(const side of [-1,1]) {
          const q=polar(p,a+side*PI/2,r*.51)
          quill(fx,q,a-.26*side,u*.36*pulse,u*.078,edge)
        }
        if(mod===2)for(let i=0;i<4;i++){
          const v=PI*i/2
          arc(fx,p,u*(.7-.24*ease),v+.2,1.15,.044*u,edge)
          fx.line([polar(p,v,u*.33),polar(p,v,u*.62)],.038*u,edge)
        }
        break
      }
      case 'cannon': {
        if(lvl>=2)for(let i=0;i<n;i++){
          const v=turn*i/n+.44
          const q=polar(p,v,r*(mod===1?1.94:1.35),.68)
          q[1]-=u*pulse*(i%2?.78:.43)
          shard(fx,q,s*(.12+.05*pulse),v+7*f,i%2?edge:'#e06a32')
        }
        if(mod===2)for(let j=0;j<3;j++)arc(fx,p,r*(.74+j*.29),2.1*j+f*4,4,u*.065,'#8feaff',.39)
        break
      }
      case 'storm': {
        for(const e of chain.slice(0,5)){
          const q=fx.body(e)
          for(let j=0;j<lvl;j++){
            const v=turn*j/lvl+f*6
            fx.line([polar(q,v,r*.46),polar(q,v+.48,r*.81),polar(q,v+1.03,r*.44),polar(q,v+1.75,r*.89)],.048*u,j?col:edge)
          }
        }
        if(mod===2)ray(fx,[polar(p,-1.48,2.9*u),polar(p,-1.71,1.34*u),polar(p,-1.27,1.16*u),p],.12*u*(1-f),col)
        break
      }
      case 'frost':
        for(let i=0;i<n;i++){
          const v=turn*i/n
          const q=polar(p,v,r*.96,.36)
          q[1]+=u*.38
          c.globalAlpha=.72*(1-f*f)
          shard(fx,q,(mod===2?.45:.234)*u*pulse,-PI/2+cos(v)*.5,i%2?col:edge)
        }
        if(mod===1)for(let i=0;i<6;i++)star(fx,polar(p,turn*i/6+4*f,r*1.56,.64),.15*u,f,col,6)
        break
      case 'venom':
        for(let j=0;j<n+(mod===1?4:0);j++){
          const q=polar(p,j*2.4,r*(mod===1?1.66:.82),.69)
          q[1]-=u*f*(.25+(j%3)*.24)
          fx.circle(...q,u*(.09+.042*(j%3))*pulse,j%2?col:'#70bc26')
          fx.circle(q[0]-.04*u,q[1]-.04*u,.048*u*pulse,'#faffc1')
        }
        if(mod===2)for(const v of [-.27,.27])shard(fx,polar(p,0,v*u),u*.36*pulse,PI/2-v,edge)
        break
      case 'solar':
        if(lvl>1)arc(fx,p,r*.88,0,turn,.048*u,'#ffba32')
        for(let j=0;j<2*n;j++) {
          const v=PI*j/n+f*.78
          quill(fx,polar(p,v,r*.66),v,u*pulse*(j%2?.21:.45),.089*u,j%2?edge:col)
        }
        if(mod===2)for(const v of [.78,2.36])ray(fx,[polar(p,v,-r),polar(p,v,r)],.089*u*pulse,'#ff6724')
        break
      case 'quake':
        if(lvl>1)for(let i=0;i<n;i++){
          const q=polar(p,i*turn/n,r*1.07,.42)
          q[1]+=s*(.32-.74*pulse)
          shard(fx,q,s*.15,i+f*6,mod===1?'#ff4814':'#ba7659')
        }
        break
      case 'rune':
        for(let i=0;i<lvl;i++)glyph(fx,p,(.71-.18*i)*u*(1.3-.58*pulse),(i%2?-1:1)*f*2.1,i?edge:col,mod===2?4:3)
        if(mod===1)arc(fx,p,r*1.78,0,turn,.048*u,col,.62)
        break
      case 'chrono':
        for(let j=0;j<n;j++){
          const v=turn*j/n-f*4
          const q=polar(p,v,r)
          fx.line([polar(q,v-.6,-.16*u),q,polar(q,v+.65,.16*u)],.05*u,j%2?col:edge)
        }
        if(mod===2)fx.ring(target.x,target.z,ease*2,'#88edff')
        break
      case 'prism':
        for(let j=0;j<2+lvl;j++){
          const v=turn*j/(lvl+2)+f
          shard(fx,polar(p,v,r),u*(mod===2?.34:.21)*pulse,v+PI/2,rainbow[j])
        }
        break
      case 'moon':
        if(f>.26)for(let i=0;i<(mod===2?2:1);i++)
          arc(fx,p,r*(1.3-f*.58),a+PI*i+f*3-2.6,2.44,.092*u*pulse,mod===1?'#ffdc72':'#dfc4ff',.78)
        break
      case 'salute':
        if(lvl>1)for(let i=0;i<n;i++){
          const q=polar(p,i*turn/n,r*1.6)
          if(mod===1)fx.line([q,polar(p,(i+2)*turn/n,r*1.6)],s*.035,'#f5d481')
          star(fx,q,u*.23*pulse,f*4,rainbow[i])
        }
        if(mod===2)star(fx,p,u*.95*pulse,f,edge,8)
        break
      case 'grove':
        for(let j=0;j<lvl;j++){
          const v=f*4+j*turn/lvl
          const q=[p[0],p[1]+u*(.36-j*.16)]
          arc(fx,q,r*.77,v,4.84,.086*u,'#598c31',.41)
          quill(fx,polar(q,v,r*.77,.41),v-.7,u*.34,u*(mod===2?.056:.16),mod===2?'#ffed83':col)
        }
        break
      case 'gale':
        for(let j=0;j<lvl+(mod===2?2:0);j++){
          const q=[p[0],p[1]+u*(.32-.22*j)]
          arc(fx,q,r*(.62+.17*j),-f*8+j,4.75,.06*u,j%2?edge:col,.39,-.17)
        }
        break
      case 'bell':
        for(let j=0;j<lvl;j++)arc(fx,p,r*(.5+j*.22),0,turn,u*.045,j%2?edge:col,.78)
        if(mod===2)star(fx,p,.56*u*pulse,PI/4,edge,8)
        break
      case 'tide':
        for(let j=0;j<2*lvl;j++){
          const v=PI+(j+.4)*PI/(2*lvl)
          const q=polar(p,v,r*(mod===2?1.54:1))
          q[1]+=u*(.67*f*f-.06)
          quill(fx,q,v+.32,.32*u*pulse,.117*u,j%2?edge:col,.12*u)
        }
        break
      case 'wisp':
        for(let j=0;j<lvl;j++){
          const q=polar(p,turn*j/lvl+f*6,r,.7)
          q[1]-=f*u*.88
          star(fx,q,.27*u*pulse,f*4,j%2?edge:col)
          fx.circle(...q,.064*u*pulse,'#f3fff4')
        }
        break
      case 'lotus':
        for(let j=0;j<n+2;j++){
          const v=turn*j/(n+2)-PI/2+.27*f
          quill(fx,polar(p,v,r*.36),v,r*pulse*(mod===1?1.04:.8),u*.17,j%2?col:'#ffbdd0',u*.092)
        }
        if(mod===2)star(fx,p,u*.39*pulse,f*3,'#fcfe92',6)
        break
      case 'phoenix':
        for(const d of [-1,1])for(let j=0;j<n;j++){
          const v=-PI/2+d*(.48+.24*j-.72*f)
          quill(fx,p,v,u*(1.44-.15*j)*pulse,.16*u,j%2?'#ffd955':col,d*.26*u)
        }
        break
      case 'void': {
        const size=u*(.045+.27*pulse)
        for(let j=0;j<lvl;j++)arc(fx,p,(1.52+.35*j)*size,j*turn/lvl-f*7,4.32,.06*u,j%2?edge:col,.46,j-.62)
        fx.circle(...p,size,'#170c34')
        arc(fx,p,size,-f*5,turn,u*.036,'#ffafff')
        break
      }
    }
  })
}
