// Four heraldic silhouettes. Weapons and pauldrons share their shoulder
// pivot, so a casting arm and its equipment also fall as one fragment.
const gold=0xffb534, gleam=0xfff0ac, ink=0x19142f, sides=[-1,1]
const enamel=[0xe74623,0x2084cf,0x3c9b57,0x834ade]

function crest(h,{school,color,scale,opening,finale}) {
  const edge=enamel[school]
  const rise=.44+.012*opening
  for(const s of sides){
    const x=s*(.33+.009*finale)
    if(school===0){
      h.pipe(gold,[s*.22,.08,0],[x,.22,0],.106,.084,6)
      h.pipe(edge,[x,.22,0],[x*.87,rise,-.09],.093,0,6)
      h.oval(scale,[s*.11,.29,0],[.083,.16,.07],[0,0,-s*.4])
    }else if(school===1){
      for(let j=0;j<3;j++){
        const tip=[x+.14*s,.18-.123*j,-.12]
        h.web(j===1?color:edge,[s*.22,.2-j*.11,.04],tip,[s*.24,-.05-j*.08,.02])
        h.pipe(scale,[s*.22,.2-j*.11,.04],tip,.027,0,4)
      }
      h.pipe(gold,[0,.19,.15],[s*.17,.32,.13],.045,.033,5)
      h.pipe(gleam,[s*.17,.3,.13],[s*.18,rise,.1],.048,0,5)
    }else if(school===2){
      h.pipe(gold,[s*.19,.12,0],[x,.29,0],.065,.047,5)
      h.pipe(gold,[x,.28,0],[x*.79,rise,-.03],.05,.014,5)
      h.pipe(gleam,[x,.29,0],[x*1.29,.37,-.01],.041,.006,5)
      h.oval(color,[x*.89,rise-.056,.01],[.065,.14,.06],[0,0,s*.49])
      h.oval(edge,[x*1.12,.19,.01],[.16,.07,.07],[0,0,s*.38])
    }else{
      for(let j=0;j<3;j++)
        h.oval(j===1?scale:edge,[s*(.33-j*.035),.12+j*.077,0],[.08,.233,.061],[0,0,-s*(1.17-.27*j)])
      h.web(gleam,[s*.07,.18,.17],[x,rise,0],[s*.21,.17,.13])
    }
  }
  h.oval(school===0?color:gold,[0,.29,.12],[.095,rise-.24,.104],[.22,0,0])
  h.oval(scale,[0,.17,.29],[.065,.104,.055])
}

function weapon(p,s,{role,color,scale,metal}){
  const x=s*.112,y=-.214,z=.27
  if(s<0 && role!==1 && role!==5){
    if(role===3){
      p.pipe(gold,[x,y-.25,z],[x,y+.36,z],.017)
      p.oval(scale,[x,y+.38,z],[.049,.092,.03])
    }else{
      const size=role===0?.285:.13
      p.pipe(gold,[x,y,z],[x,y,z+.064],size,size*.93,8)
      p.pipe(metal,[x,y,z+.06],[x,y,z+.09],size*.84,size*.74,8)
      p.oval(color,[x,y,z+.092],[size*.58,size*.8,.064])
      p.oval(gleam,[x,y,z+.13],[size*.27,size*.51,.054])
    }
    return
  }
  const top=[.09,.22,.49,.25,.25,.08,.54,.21][role]
  p.pipe(ink,[x,-.4,z],[x,top,z],.034)
  p.oval(gold,[x,-.393,z],[.049,.059,.049])
  if(role===0||role===5){
    const tip=[x+s*.14,role===0?.48:.61,z]
    p.box(gold,[x,.009,z],[.32,.048,.077])
    p.web(scale,[x-s*.079,0,z],[x+s*.065,0,z],tip)
    p.web(color,[x+s*.065,0,z],[x+s*.155,.32,z],tip)
    p.pipe(gold,[x,0,z],[x+s*.067,.3,z],.036,.01,4)
  }else if(role===1){
    for(const dir of sides){
      p.web(color,[x,.2,z],[x+dir*.195,.32,z],[x+dir*.195,.018,z])
      p.pipe(scale,[x+dir*.195,.32,z],[x+dir*.195,.018,z],.024,.045,5)
    }
    p.oval(gold,[x,.187,z],[.066,.136,.07])
  }else if(role===2){
    p.band(gold,[x,.49,z],.131)
    p.oval(color,[x,.49,z],[.109,.127,.106])
    for(const dir of sides)p.oval(scale,[x+.162*dir,.612,z],[.044,.106,.039],[0,0,-dir*.44])
  }else if(role===3){
    for(const dir of sides){
      const tip=[x-.058,y+.49*dir,z]
      const elbow=[x+.125,y+.27*dir,z]
      p.pipe(gold,[x,y,z],elbow,.048,.038)
      p.pipe(color,elbow,tip,.05,.009)
      p.pipe(gleam,tip,[x-.058,y,z],.008)
    }
  }else if(role===4){
    p.box(metal,[x,.19,z],[.46,.22,.21])
    for(const dir of sides)p.box(gold,[x+.194*dir,.19,z],[.069,.263,.256])
    p.oval(scale,[x,.19,z+.11],[.097,.097,.063])
  }else if(role===6){
    p.oval(gold,[x,.52,z],[.078,.207,.079])
    p.oval(scale,[x,.53,z+.04],[.046,.18,.053])
    p.web(color,[x,.4,z],[x+.34,.23,z-.14],[x,.21,z])
  }else{
    p.pipe(gold,[x,.046,z],[x,.29,z],.169,.072,9)
    p.pipe(metal,[x,.07,z],[x,.116,z],.163,.15,9)
    p.oval(scale,[x,.015,z],[.068,.089,.072])
    p.band(gleam,[x,.321,z],.056)
  }
}

export function elementModel([body,h,left,right,mantle,west,east],r){
  const {color,school,metal,scale,opening,finale}=r
  const edge=enamel[school]
  body.ball(metal,[0,.515,0],[.317,.25,.217])
  body.pipe(gold,[0,.35,0],[0,.41,0],.25,.236,8)
  body.oval(gold,[0,.56,.206],[.133,.148,.055])
  body.oval(scale,[0,.56,.25],[.075,.095,.051])
  h.ball(edge,[0,.016,0],[.33,.327,.299])
  h.oval(ink,[0,-.015,.168],[.301,.182,.164])
  h.oval(metal,[0,-.16,.203],[.222,.143,.126])
  for(let i=-1;i<=1;i++)h.box(ink,[i*.055,-.15,.315-Math.abs(i)*.01],[.022,.114,.028])
  for(const s of sides){
    const foot=s<0?left:right, arm=s<0?west:east
    foot.oval(ink,[s*.139,.209,0],[.115,.193,.111])
    foot.box(metal,[s*.139,.09,.04],[.22,.156,.286])
    foot.oval(edge,[s*.139,.19,.074],[.131,.135,.108])
    foot.box(gold,[s*.139,.094,.18],[.228,.045,.02])
    h.box(gold,[s*.139,.084,.269],[.317,.055,.086],[0,s*.386,s*.257])
    h.oval(scale,[s*.118,.008,.3],[.082,.038,.036],[0,s*.32,s*.27])
    h.oval(gold,[s*.246,-.088,.179],[.064,.154,.064],[0,0,-s*.25])
    arm.pipe(ink,[0,0,0],[s*.112,-.222,.19],.105,.078)
    arm.oval(gold,[0,0,0],[.205,.162,.2])
    arm.oval(edge,[s*.016,.037,0],[.2,.149,.206])
    arm.oval(color,[s*.066,.048,.163],[.079,.077,.068])
    arm.oval(metal,[s*.112,-.222,.19],[.119,.112,.121])
    weapon(arm,s,r)
    for(let i=0;i<3;i++){
      const end=[s*(.47+.112*i+.007*opening),.44-i*.24+.015*finale,-.24]
      const base=[s*.09,.14-i*.122,0]
      if(school===0||school===3){
        mantle.web(i===1?edge:color,base,end,[s*.33,-.36-i*.056,-.12])
        mantle.pipe(scale,base,end,.029,0,4)
      }else{
        mantle.oval(i===1?color:edge,[end[0]*.63,end[1]*.6,-.13],[.12,.35,.086],[.24,0,-s*(.8+i*.49)])
        mantle.pipe(scale,base,end,.021,0,4)
      }
    }
  }
  crest(h,r)
  return {joint:[.31,.63,0],neck:[0,.9,.04],pivot:[0,.65,-.18],scale:1.55,stride:1.15,tilt:-.14}
}

export function poseElement([body,head,,,mantle,west,east],rig,r,t,phase,bounce,cast){
  const beat=Math.sin(t*(3+r.school)+phase*.25)
  body.rotation.y=.095*Math.sin(phase)-.18*cast
  head.position.y+=cast*.043
  mantle.position.y=rig.pivot[1]+bounce+.032*beat+.074*cast
  mantle.rotation.x=.16*beat-.34*cast
  mantle.rotation.y=.23*Math.sin(phase+t)
  for(const s of sides){
    const arm=s<0?west:east
    arm.position.y=rig.joint[1]+bounce+.084*cast
    arm.rotation.x=.23*s*Math.sin(phase)-cast*(r.role===4?.96:.61)
    arm.rotation.z=s*(.055+.044*beat+cast*(s<0?.35:.23))
    arm.rotation.y=s*(.13+.09*beat-.41*cast)
  }
}
