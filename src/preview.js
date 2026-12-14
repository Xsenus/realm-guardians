import * as T from 'three'
import { tower } from './towers.js'
import { enemy } from './enemies.js'
import { pose, statusArt } from './strike.js'
import { Effects } from './fx.js'
import { isNew } from './roster.js'
import { shotDuration, towerStats } from './game.js'

// Reuse a single small context. The preview owns no player or battle state.
let renderer, release
export function stopPreview() {
  release?.()
  release = null
}
export function displayTower(host,type,level,mod) {
  stopPreview()
  renderer ??= new T.WebGLRenderer({alpha:true,antialias:true})
  const w = 800, h = 440, px = 100
  renderer.setSize(w,h,false)
  const scene = new T.Scene(), cam = new T.OrthographicCamera(-4,4,2.2,-2.2,.1,50)
  cam.position.set(0,6.2,10)
  cam.lookAt(0,1.32,0)
  cam.updateMatrixWorld()
  const sun = new T.DirectionalLight(0xfff3df,2.45)
  sun.position.set(-6,10,5)
  const model = tower(type,level,mod), targetModel = enemy('guard')
  const source = { type,lvl:level,x:-1.68,z:0,...towerStats(type,level,mod) }
  const target = { type:'guard',x:1.78,z:0 }
  model.position.x=source.x
  targetModel.position.x=target.x
  targetModel.rotation.y=-Math.PI/2
  scene.add(sun,new T.HemisphereLight(0xffffff,0xfcd9ff,2.14),model,targetModel)
  const canvas=document.createElement('canvas')
  canvas.width=w
  canvas.height=h
  host.replaceChildren(renderer.domElement,canvas)
  const view = {
    px, preview:true, mobs:new Map([[target,targetModel]]),towerObjs:new Map([[source,model]]),
    screen(x,z,y) {
      const p=new T.Vector3(x,y,z).project(cam)
      return [(p.x+1)*w/2,(1-p.y)*h/2]
    },
  }
  const fx = new Effects(view,canvas)
  const flying = isNew(type) || ['archer','cannon','frost','salute'].includes(type)
  let raf,last=performance.now(),time=0,next=.54,fire=0,shot,spin=0
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  const frame = now => {
    if(!host.isConnected) return stopPreview()
    raf=requestAnimationFrame(frame)
    if(now-last<30) return
    const dt=Math.min(.06,(now-last)/1000) * .72
    last=now
    if(document.hidden) return
    time+=dt
    fire=Math.max(0,fire-dt/model.userData.recovery)
    for(const k of ['mark','poison','slow','deep'])target[k]=Math.max(0,(target[k]||0)-dt)
    if (!reduced) target.x=1.77+.19*Math.cos(time*2)
    targetModel.position.x=target.x
    if(!reduced) spin+=dt
    const angle=type==='phoenix'||type==='bell' ? .46+.29*Math.sin(spin*1.5) : 1.19+.36*Math.cos(spin*1.7)
    model.userData.angle=angle
    if(time>=next) {
      fire=1
      next=time+1.85
      const duration=shotDuration(type)
      // Keep the entire high arc in the compact stage without changing battle shots.
      shot={type,lvl:level,tower:source,target,mod,chain:[target],duration,time:duration,
        arcScale:type==='salute' ? .52 : type==='phoenix' ? .73 : .9}
      fx.fire(shot)
      if(!flying){
        if(type==='venom')target.poison=1.34
        if(type==='rune')target.mark=1.35
        if(type==='quake'&&mod===1)target.slow=1
        if(type==='chrono'&&mod===2)target.slow=1.7
        shot=null
      }
    }
    model.userData.tick(spin,angle,fire)

    fx.ctx.clearRect(0,0,w,h)
    if(shot){
      shot.time-=dt
      if(shot.time>0)fx.shot(shot,px)
      else {
        if(type==='grove'||type==='frost'||(type==='cannon'&&mod===2)){
          target.slow=1.24
          if(type==='grove'||(type==='frost'&&mod===2))target.deep=1.24
        }
        fx.impact(shot)
        shot=null
      }
    }
    targetModel.userData.tick(spin,spin*.67)
    pose(targetModel,target,dt)
    renderer.render(scene,cam)
    fx.animate(dt,px)
    statusArt(fx,target,targetModel,px,time)
  }
  raf=requestAnimationFrame(frame)
  release=()=>{
    cancelAnimationFrame(raf)
    scene.traverse(o=>{
      o.geometry?.dispose()
      o.material?.map?.dispose()
      o.material?.dispose()
    })
    renderer.renderLists.dispose()
    host.replaceChildren()
  }
}
