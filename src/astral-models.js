// Seven rigid joints in the common boss rig. The last three carry the
// tail or shell and both sides of the hood, tentacles, wings or forelegs.
const gold=0xffbd49, ivory=0xfff3cf, black=0x171831
const sides=[-1,1]
const {sin,cos,PI}=Math

function face(h,r) {
  const {color,scale,metal,form,finale,opening}=r
  const bill=form===5, feline=form===3||form===7, mask=form===4
  h.ball(metal,[0,0,0],[.302,.263,.269])
  h.oval(color,[0,.111,-.02],[.314,.204,.257])
  for(const s of sides){
    const x=s*.133
    const tilt=[0,s*.44,s*.23]
    h.oval(black,[x,.025,.21],[.141,.121,.07],tilt)
    h.oval(scale,[x,.03,.254],[.082,.071,.041],tilt)
    h.oval(black,[x*.94,.028,.29],[.018,.056,.013],tilt)
    h.box(gold,[s*.14,.12,.228],[.257,.038,.071],[0,.44*s,s*.35])
    h.oval(color,[s*.213,-.089,.131],[.108,.16,.098],[0,0,s*.42])
    if(feline||bill){
      const size=form===3?.34:.237
      h.oval(metal,[x*1.52,.234,-.07],[.108,size,.082],[.1,0,-s*.31])
      h.oval(color,[x*1.59,.248,-.015],[.061,size*.69,.046],[.1,0,-s*.31])
    }
    if(form===0||form===2||form===7){
      h.pipe(ivory,[s*.092,-.088,.295],[s*.081,-.25,.331],.037,.003,5)
      h.pipe(gold,[s*.201,.136,-.08],[s*.31,.29,-.27],.086,.034)
      h.pipe(ivory,[s*.31,.29,-.27],[s*(.28+opening*.008),.366+finale*.012,-.37],.04,0,5)
    }
    if(mask){
      h.pipe(gold,[s*.17,-.124,.13],[s*.148,-.07,.406],.061,.012)
      h.pipe(metal,[s*.1,.166,.03],[s*.19,.377,.04],.046,.009,5)
      h.oval(scale,[s*.19,.377,.04],[.041,.051,.041])
    }
    if(form===6||form===1){
      h.pipe(color,[s*.074,-.1,.171],[s*.19,-.24,.325],.05,.029)
      h.pipe(scale,[s*.19,-.24,.325],[s*.221,-.13,.37],.029,.006)
    }
  }
  if(bill){
    h.oval(gold,[0,-.049,.307],[.143,.106,.181])
    h.pipe(gold,[0,-.052,.404],[0,-.19,.47],.077,.002,5)
  }else if(feline){
    const z=form===3?.32:.272
    h.oval(ivory,[0,-.092,z],[.155,.109,.131])
    h.oval(black,[0,-.052,z+.093],[.086,.061,.061])
  }else if(form===0||form===2){
    h.oval(black,[0,-.126,.196],[.176,.092,.146])
    h.oval(color,[0,-.061,.244],[.185,.074,.161])
    h.oval(metal,[0,-.188,.192],[.174,.054,.157])
  }
  h.oval(gold,[0,.17,.204],[.069,.098,.053])
  h.oval(scale,[0,.171,.245],[.041,.066,.029])
}

// A constellation's crown remains recognisable on the tiny collection card.
function diadem(h,r){
  const {sky,color,scale,opening,finale}=r
  const reach=.315+.011*opening
  if(sky===3||sky===7){
    h.band(gold,[0,.151,-.204],reach)
    if(sky===7)h.oval(black,[0,.34,-.16],[.162,.167,.041])
  }
  for(const s of sides){
    const x=s*(.24+.012*finale)
    if(sky===0||sky===6){
      for(let j=0;j<(sky===6?3:2);j++)
        h.oval(j===1?scale:color,[s*(.09+.056*j),.223,-.19],[.068,reach*.62,.079],[-.72,0,-s*(.29+j*.25)])
    }else if(sky===1||sky===5){
      for(let j=0;j<3;j++){
        const tip=[x*(1.55-j*.31),reach*(.32+j*.29),-.12]
        h.web(j===1?scale:color,[s*.091,.194,0],tip,[s*.25,.015,-.08])
        h.pipe(gold,[s*.204,.093,0],tip,.021,.002,4)
      }
    }else if(sky===2||sky===4){
      h.pipe(gold,[s*.11,.17,-.04],[x,reach,-.055],.06,.023,5)
      h.oval(scale,[x,reach,-.055],[.056,sky===4?.108:.058,.056])
      if(sky===4 && s>0)h.oval(color,[0,reach-.04,0],[.068,.16,.052])
    }else h.oval(scale,[s*reach,.172,-.192],[.064,.108,.069])
  }
}

function paw(p,r,s,x,z,front){
  const {metal,scale,color,form}=r
  const start=[x,.45,z], heel=[x+s*.039,.172,z-.083]
  p.pipe(metal,start,heel,.105,.069,6)
  p.oval(color,[x,.35,z],[.117,.179,.119])
  p.oval(front?gold:metal,[heel[0],.122,z],[.108,.093,.106])
  p.oval(form===5&&front?gold:metal,[heel[0],.071,z+.07],[.109,.078,.147])
  for(const dir of sides)p.pipe(scale,[heel[0]+dir*.033,.07,z+.118],[heel[0]+dir*.054,.029,z+.219],.038,0,5)
}
function wing(p,r,s){
  const {form,color,metal,scale,opening,finale}=r
  const width=.589+.012*opening
  const elbow=[s*.26,.291,-.063],tip=[s*width,.348+.016*finale,-.173]
  p.pipe(gold,[0,0,0],elbow,.093,.058)
  p.pipe(metal,elbow,tip,.063,.009)
  if(form===5){
    for(let i=0;i<5;i++){
      const c=[s*(.28+.046*i),.145-.05*i,-.133-i*.046]
      p.oval([ivory,scale,color,metal,gold][i],c,[width*.59,.092,.071],[0,s*.28,s*(.63-i*.115)])
    }
  }else{
    let last=tip
    for(let i=0;i<4;i++){
      const next=[s*width*(1.07-i*.19),.14-.108*i,-.261-.072*i]
      p.web(i%2?metal:color,elbow,last,next)
      p.pipe(i%2?scale:gold,elbow,next,.032,.006,5)
      last=next
    }
    p.web(color,[0,0,0],elbow,last)
    p.pipe(ivory,elbow,[s*.26,.441,-.069],.046,0,5)
  }
}
function tendril(p,r,s,i){
  const x=s*(.093+i*.104),z=.096-i*.095
  const knee=[x*1.37,.236+i*.013,z-.11]
  p.pipe(i%2?r.color:r.metal,[x,.57,z],knee,.071,.047,6)
  p.pipe(i%2?r.scale:r.color,knee,[x*1.7,.08+.025*i,z+.111],.05,.013,6)
  p.oval(r.scale,[x*1.7,.08+.025*i,z+.111],[.026,.046,.026])
}

export function astralModel([body,h,left,right,tail,west,east],r){
  const {form:f,metal,color,scale,opening,finale}=r
  const sea=f===1||f===6, flying=f===2||f===5||f===7
  const neck=f===0?[0,.938,.145]:sea?[0,.606,.204]:[0,.616,.356]
  const joint=f===0?[.134,.659,-.032]:sea?[.18,.531,0]:f===3?[.162,.016,0]:[.189,.56,-.052]
  const pivot=sea?[0,.678,-.105]:[0,.454,-.337]
  face(h,r)
  diadem(h,r)
  if(f===0){
    body.oval(metal,[0,.22,-.088],[.334,.206,.344])
    body.pipe(color,[0,.26,-.061],[0,.83,.069],.159,.186)
    for(let i=0;i<5;i++)body.oval(i%2?gold:ivory,[0,.353+i*.092,.113+.019*i],[.126,.068,.049])
    tail.pipe(metal,[0,-.23,.04],[.287,-.306,-.174],.131,.071)
    tail.pipe(color,[.287,-.306,-.174],[.493,-.123,-.187],.078,.005)
  }else if(sea){
    body.ball(metal,[0,.494,0],[.326,.177,.318])
    if(f===1){
      tail.ball(color,[0,.129,.114],[.472,.317,.45])
      tail.pipe(gold,[0,.022,.114],[0,.072,.114],.48,.46,12)
      for(let i=0;i<10;i++){
        const a=i*PI/5
        tail.oval(scale,[.39*cos(a),.188,.114+.39*sin(a)],[.047,.096,.05])
      }
    }else{
      tail.ball(color,[0,.076,-.084],[.344,.413,.386])
      for(const s of sides){
        for(let i=0;i<13;i++){
          const a=i*.737,radius=.352-i*.022
          tail.oval(i%3?ivory:gold,[s*(.22+i*.009),.063+radius*cos(a),-.075+radius*sin(a)],[.074,.095,.089])
        }
      }
    }
  }else{
    body.ball(metal,[0,.49,0],[.323,.261,.488])
    body.oval(color,[0,.474,.153],[.329,.246,.285])
    body.pipe(gold,[0,.502,.216],[0,.504,.278],.293,.258,10)
    body.oval(scale,[0,.364,.417],[.068,.086,.061])
    if(f===4){
      tail.oval(color,[0,.164,.173],[.416,.277,.47])
      tail.box(gold,[0,.372,.128],[.041,.067,.494])
      tail.pipe(metal,[0,.021,-.08],[0,.122,-.312],.126,.007)
    }else if(f===7){
      tail.pipe(metal,[0,0,0],[0,.233,-.296],.104,.064)
      tail.pipe(color,[0,.233,-.296],[0,.614,-.282],.069,.041)
      tail.oval(gold,[0,.642,-.25],[.102,.122,.115])
      tail.pipe(ivory,[0,.64,-.25],[0,.61,-.012],.049,0)
    }else{
      tail.pipe(metal,[0,0,0],[0,.158,-.299],.103,.078)
      tail.oval(f===5?ivory:color,[0,.208,-.381],[.128,.134,.217],[.46,0,0])
      tail.oval(scale,[0,.283,-.517],[.057,.069,.123],[.56,0,0])
    }
  }
  for(const s of sides){
    const leg=s<0?left:right,arm=s<0?west:east
    if(f===0){
      leg.oval(color,[s*.156,.122,.037],[.236,.115,.319])
      leg.oval(gold,[s*.236,.132,.157],[.129,.117,.146])
      arm.oval(color,[s*.192,0,0],[.298,.435,.115],[0,0,-s*.255])
      arm.oval(metal,[s*.23,.115,.079],[.179,.215,.055])
      arm.oval(scale,[s*.23,.155,.137],[.075,.127,.032])
      for(let i=0;i<3;i++)arm.pipe(gold,[s*.09,.24-i*.173,.05],[s*.439,.305-i*.2,.041],.021,.009)
    }else if(sea){
      for(let i=0;i<3;i++)tendril(leg,r,s,i)
      arm.pipe(color,[0,0,0],[s*.314,-.196,.181],.099,.044)
      arm.pipe(gold,[s*.314,-.196,.181],[s*.401,-.057,.302],.045,.014)
      arm.oval(scale,[s*.401,-.057,.302],[.046,.093,.056])
    }else if(f===4){
      for(let i=0;i<3;i++){
        const z=.24-i*.251
        leg.pipe(metal,[s*.104,.45,z],[s*.37,.257,z+.052],.073,.056)
        leg.pipe(gold,[s*.37,.257,z+.052],[s*.46,.016,z+.13],.063,.009)
      }
      arm.oval(metal,[s*.105,.146,-.136],[.175,.174,.35])
      arm.oval(scale,[s*.188,.241,-.102],[.096,.074,.208])
    }else if(f===3){
      paw(leg,r,s,s*.166,-.19,false)
      paw(arm,r,s,0,.196,true)
      for(let i=0;i<3;i++)body.oval(i===1?gold:color,[s*.26,.587-i*.088,.15],[.153,.069,.134],[0,0,-s*.37])
    }else{
      paw(leg,r,s,s*.151,-.179,false)
      paw(leg,r,-s,-s*.157,.146,true)
      wing(arm,r,s)
    }
  }
  // The number and spacing of gems identify both skills on a portrait.
  for(let i=0;i<3;i++)h.oval(i===1?scale:gold,[(i-1)*(.062+.005*opening),.262,.12],[.03,.044+.006*finale,.03])
  return {neck,joint,pivot,scale:flying?1.49:1.62,tilt:-.207,stride:f===3?1.5:1.28}
}
export function poseAstral(parts,rig,r,t,phase,bounce,cast){
  const [body,head,left,right,tail,west,east]=parts
  const f=r.form,sea=f===1||f===6
  const wave=sin(phase+t*2), beat=sin(t*(3.4+r.sky*.13))
  const lift=sea?.086+.055*beat:f===0?.016*beat:0
  body.position.y+=lift
  head.position.y+=lift+.043*cast
  tail.position.y=rig.pivot[1]+bounce+lift
  tail.rotation.y=sea?.17*wave:.41*wave
  tail.rotation.x=(f===7?.46:-.36)*cast+.083*beat
  if(f===0)head.position.x=.099*wave
  if(f===1)tail.scale.y=1+.09*beat+.187*cast
  if(f===6)tail.rotation.x+=.246*wave
  for(const s of sides){
    const arm=s<0?west:east,leg=s<0?left:right
    arm.position.y=rig.joint[1]+bounce+lift
    if(f===0||sea){
      leg.position.y=lift
      leg.position.z=.044*s*wave
      leg.rotation.x=sea?.17*s*wave:0
      arm.rotation.y=s*(.22*wave+.39*cast)
      arm.rotation.z=s*(.115*beat+(f===0?-.44:.71)*cast)
    }else if(f===3){
      const diagonal=s<0?right:left
      arm.position.y=rig.joint[1]+diagonal.position.y
      arm.position.z=diagonal.position.z
      arm.rotation.x=-.59*cast
    }else{
      arm.rotation.z=s*((f===4?.11:.32)*beat+(f===4?.98:.56)*cast)
      arm.rotation.y=s*(.088*wave+.23*cast)
    }
  }
}
