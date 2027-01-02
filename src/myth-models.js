// The first four meshes follow the same hit and walk rig as the other
// troops. Each pair of outer joints has its own local centre of rotation.
const ink = 0x19152f, bone = 0xffefc6, brass = 0xf6ad3d, red = 0xff4928
const sides = [-1,1]
const {sin,cos} = Math
function gem(part,at,r,color) {
  part.band(brass,at,r)
  part.oval(color,at,[r,r,r*.75])
  part.oval(bone,[at[0]-.02,at[1]+.025,at[2]+r*.64],[r*.24,r*.23,r*.14])
}
function spider([body,h,left,right,abdomen,west,east],r) {
  const {color,scale,metal,opening,finale} = r
  body.ball(metal,[0,.44,0],[.38,.29,.45])
  abdomen.ball(ink,[0,0,-.17],[.4,.373,.435])
  for (let i=0;i<3;i++) abdomen.oval(i===1 ? metal : scale,[0,.127,-.02-i*.14],[.41-.025*i,.29,.21])
  for (let i=-1;i<=1;i++) abdomen.pipe(i?brass:color,[i*.16,.31,-.27],[i*.26,.63+.03*finale-.18*Math.abs(i),-.41],.095,0)
  h.ball(metal,[0,0,0],[.343,.273,.24])
  gem(h,[0,.17,.176],.069,color)
  for(const s of sides) {
    for(let i=0;i<4;i++) {
      // Alternating tripods overlap by half a stride on opposite sides.
      const leg = (i%2===0)===(s<0) ? left : right
      const z = .31-i*.215, x = .79-.045*Math.abs(i-1.5)
      const knee=[s*x,.59+.082*sin(opening+i),z*1.6]
      leg.pipe(metal,[s*.19,.407,z],knee,.071,.061,5)
      leg.oval(i%2?brass:scale,knee,[.093,.09,.09])
      leg.pipe(ink,knee,[s*(x+.205),.018,z*2.15],.083,.013,5)
      leg.pipe(color,[s*(x+.065),knee[1]*.70,z*1.78],[s*(x+.09),knee[1]*.59,z*1.84],.074,.061,5)
    }
    for(let i=0;i<3;i++) {
      const size=.092-.021*i
      const x=s*(.11+.085*i), y=.058*i
      h.oval(ink,[x,y,.216-.05*i],[size+.023,size+.023,size])
      h.oval(color,[x,y,.25-.04*i],[size,size,size])
      h.oval(ink,[x,y,.25-.04*i+size*.86],[.017,size*.68,.021])
    }
    h.pipe(bone,[s*.1,-.096,.18],[s*.077,-.311,.308],.054,.003,6)
    const claw=s<0?west:east
    claw.pipe(scale,[0,0,0],[s*.143,-.045,.23],.087,.116,6)
    claw.pipe(brass,[s*.143,-.045,.23],[s*.015,-.235,.292],.09,0,5)
    h.pipe(brass,[s*.19,.12,-.05],[s*(.23+.01*opening),.31+.035*(opening%4),-.04],.081,0)
  }
  return {neck:[0,.54,.371],pivot:[0,.553,-.26],joint:[.229,.412,.311],tilt:-.14,scale:1.93,stride:.93}
}
function crab([body,h,left,right,crown,west,east],r) {
  const {metal,scale,color,opening,finale} = r
  body.ball(metal,[0,.422,0],[.571,.3,.43])
  body.oval(scale,[0,.561,-.04],[.58,.224,.46])
  body.oval(bone,[0,.333,.19],[.454,.174,.26])
  for(let i=0;i<3;i++) body.box(metal,[0,.35+i*.045,.443],[.18+i*.06,.018,.02])
  for(let i=-1;i<=1;i++) crown.pipe(i?brass:color,[.147*i,0,0],[.237*i,.276+finale*.012-.09*Math.abs(i),-.085],.105,.005,5)
  h.oval(metal,[0,0,.033],[.286,.124,.172])
  gem(h,[0,0,.204],.083,color)
  for(const s of sides) {
    const eye = [s*.194,.226+.018*(opening%4),.091]
    h.pipe(ink,[s*.138,0,0],eye,.055,.067)
    h.ball(bone,eye,[.128,.134,.117])
    h.oval(ink,[eye[0]-s*.025,eye[1],.186],[.068,.088,.05])
    h.oval(color,[eye[0]-s*.035,eye[1]+.02,.224],[.032,.04,.021])
    h.box(metal,[eye[0],eye[1]+.102,.182],[.245,.054,.064],[0,0,s*.22])
    for(let i=0;i<4;i++) {
      const z=.225-i*.153
      const leg=(i%2===0)===(s<0)?left:right
      const knee=[s*(.622+.072*sin(i)),.222,z*1.58]
      leg.pipe(metal,[s*.28,.36,z],knee,.086,.055)
      leg.pipe(brass,knee,[s*.789,.025,z*2.1],.068,.018)
    }
    const claw=s<0?west:east
    claw.pipe(metal,[0,0,0],[s*.268,.103,.155],.086,.092)
    claw.oval(scale,[s*.283,.188,.19],[.22,.219,.182])
    claw.oval(metal,[s*.284,.21,.232],[.202,.185,.161])
    claw.pipe(metal,[s*.372,.26,.23],[s*.399,.542+.012*opening,.247],.144,.012,6)
    claw.pipe(brass,[s*.18,.258,.225],[s*.068,.433,.254],.102,.014,5)
    for(let i=0;i<2+finale%3;i++) claw.oval(color,[s*(.165+.059*i),.241-.023*i,.371],[.024,.033,.026])
    body.pipe(brass,[s*.36,.586,-.154],[s*.62,.814+.01*opening,-.273],.104,0,5)
  }
  return {neck:[0,.578,.253],pivot:[0,.708,-.146],joint:[.408,.368,.14],tilt:-.19,scale:1.86,stride:1.06}
}
function phoenix([body,h,left,right,tail,west,east],r) {
  const {metal,scale,color,opening,finale}=r
  body.ball(metal,[0,.529,0],[.291,.405,.345])
  body.oval(red,[0,.498,.13],[.274,.317,.3])
  for(let i=0;i<4;i++) body.oval(i%2?brass:color,[0,.32+i*.09,.362],[.102+.032*i,.122,.075])
  h.oval(scale,[0,0,0],[.231,.22,.266])
  h.pipe(brass,[0,-.054,.153],[0,-.126,.428],.126,.018,5)
  h.pipe(ink,[0,-.101,.145],[0,-.147,.391],.087,.01,5)
  for(let i=-2;i<=2;i++){
    const a= Math.abs(i)
    tail.pipe(i%2?red:brass,[0,.02,0],[i*.216,-.113,-1.15+.18*a],.101,.014,6)
    tail.oval(i%2?color:scale,[i*.187,-.062,-.862+.133*a],[.118,.103,.334],[-.18,-i*.223,0])
    h.pipe(i%2?brass:color,[0,.104,0],[i*.094,.455-.078*a+.01*opening,-.215],.061,0,4)
  }
  for(const s of sides) {
    h.oval(ink,[s*.126,.039,.19],[.087,.084,.085])
    h.oval(bone,[s*.127,.029,.225],[.072,.061,.071])
    h.oval(ink,[s*.114,.033,.29],[.026,.041,.018])
    h.box(metal,[s*.15,.109,.214],[.208,.055,.051],[0,s*.31,s*.33])
    const leg=s<0?left:right
    leg.pipe(brass,[s*.121,.36,0],[s*.159,.128,.09],.063,.039)
    for(let i=-1;i<=1;i++) leg.pipe(bone,[s*.159,.138,.09],[s*.17+.06*i,.063,.193],.035,0)
    const wing=s<0?west:east
    wing.oval(metal,[s*.218,.118,0],[.384,.204,.186],[0,0,s*.47])
    const n=6+finale%3
    for(let i=0;i<n;i++) {
      const f=i/(n-1)
      const end=[s*(.973-.403*f*f),.681-1.187*f+.034*(opening%3),-.235*f]
      const root=[s*.211,.231-f*.208,.034]
      wing.pipe(i%2?brass:red,root,end,.136,0,5)
      wing.pipe(i%2?scale:color,[s*.22,root[1],.124],[end[0]*.78,end[1]*.86,end[2]+.105],.096,0,6)
    }
    wing.oval(brass,[s*.175,.144,.158],[.187,.143,.087])
    gem(wing,[s*.163,.154,.211],.088,scale)
  }
  return {neck:[0,.919,.221],pivot:[0,.461,-.209],joint:[.18,.618,0],tilt:-.199,scale:1.58,stride:1.27}
}
function mage([body,h,left,right,halo,west,east],r) {
  const {metal,scale,color,opening,finale}=r
  body.pipe(metal,[0,.122,0],[0,.682,0],.402,.195,9)
  body.pipe(scale,[0,.129,0],[0,.226,0],.42,.381,9)
  body.pipe(brass,[0,.204,0],[0,.244,0],.395,.372,9)
  body.box(ink,[0,.457,.252],[.155,.409,.062],[-.256,0,0])
  for(let i=0;i<3;i++) body.box(color,[0,.322+i*.113,.324-i*.029],[.054,.054,.019],[0,0,.785])
  body.oval(scale,[0,.638,-.042],[.454,.17,.33])
  gem(body,[0,.601,.296],.114,color)
  h.ball(metal,[0,0,0],[.316,.28,.291])
  h.oval(ink,[0,-.046,.137],[.252,.207,.214])
  h.pipe(scale,[0,.102,0],[0,.355,-.081],.317,.081,6+opening%5)
  h.pipe(metal,[0,.303,-.071],[.171,.424+.01*opening,-.157],.116,.007,5)
  h.band(brass,[0,.139,.234],.062)
  for(const s of sides) {
    h.oval(color,[s*.089,-.024,.331],[.036,.068,.018],[0,0,-s*.235])
    h.pipe(brass,[s*.23,.127,.146],[s*.307,-.208,.22],.053,.009,5)
    const leg=s<0?left:right
    leg.oval(ink,[s*.168,.11,.094],[.123,.109,.155])
    const arm=s<0?west:east
    arm.pipe(scale,[0,0,0],[s*.198,-.166,.212],.12,.164)
    arm.pipe(brass,[s*.182,-.159,.194],[s*.205,-.17,.23],.171,.175,8)
    arm.oval(ink,[s*.228,-.17,.279],[.097,.094,.102])
    if(s===1) {
      arm.pipe(brass,[.226,-.522,.291],[.226,.298,.291],.032,.049)
      gem(arm,[.226,.348,.291],.127,color)
      for(let j=0;j<3;j++) arm.pipe(scale,[.226,.28,.27],[.226+.15*(j-1),.612-.093*Math.abs(j-1),.257],.05,0,5)
    } else arm.oval(color,[-.28,-.022,.343],[.092,.106,.091])
  }
  halo.band(brass,[0,0,0],.412)
  for(let i=0;i<5+finale;i++){
    const theta=i*2*Math.PI/(5+finale)
    halo.box(i%2?scale:color,[.502*cos(theta),.502*sin(theta),0],[.116,.096,.073],[0,0,theta+.78])
  }
  return {neck:[0,.906,.044],pivot:[0,.906,-.271],joint:[.273,.624,0],tilt:-.26,scale:1.69,stride:1.5}
}
export const mythModels = [spider,crab,phoenix,mage]

export function poseMyth(parts,rig,tier,time,phase,bounce,cast) {
  const [body,h,left,right,centre] = parts
  const hover = tier>=6 ? .102+.066*sin(time*3+phase*.14) : 0
  body.position.y += hover
  h.position.y += hover
  centre.position.y = rig.pivot[1]+bounce+hover
  if (tier===4) {
    centre.rotation.x = .18*sin(phase)+cast*.44
    centre.rotation.y = .12*cos(phase)
  } else if (tier===5) {
    centre.rotation.z = -.095*sin(phase)
    centre.position.y += cast*.1
  } else if (tier===6) {
    centre.rotation.x = -.35+.17*cos(time*4)
    centre.rotation.y = .18*sin(time*3)
  } else centre.rotation.z = time*.66 + cast*1.4
  for(const s of sides) {
    const arm=parts[s<0?5:6]
    arm.position.y = rig.joint[1]+bounce+hover
    if(tier===4) {
      arm.rotation.y = s*(.25*sin(phase+s)-cast*.46)
      arm.rotation.x = -.31*cast
    } else if(tier===5) {
      arm.rotation.z = s*(.21*cos(phase+s)+cast*.62)
      arm.rotation.x = .15*sin(phase)-.46*cast
    } else if(tier===6) {
      arm.rotation.z = s*(.48*sin(time*5+phase*.12)+cast*.28)
      arm.rotation.y = s*.23*cos(time*5)
    } else {
      arm.rotation.x = -.15+.162*sin(time*3+s)-.92*cast
      arm.rotation.z = s*(.077*cos(time*2.3)+cast*.23)
    }
    if(hover) (s<0?left:right).position.y=hover
  }
}
