// Seven rigid meshes. The body and head share the common locomotion rig,
// the tail and two shoulder joints pivot independently during the cast.
const sides = [-1,1]
const {sin,cos,PI} = Math
const gold = 0xffb53f, white = 0xfff1ca, ink = 0x191529, copper = 0xc36a31
function eye(h,s,x,y,z,r,c) {
  h.oval(ink,[s*x,y,z],[r*1.25,r*1.32,r*.75])
  h.oval(c,[s*x,y,z+.38*r],[r,r,r*.75])
  h.oval(ink,[s*x,y,z+r],[r*.4,r*.61,r*.29])
  h.oval(white,[s*x-r*.18,y+.31*r,z+1.23*r],[r*.24,r*.23,r*.14])
}
function jewel(p,x,y,z,r,c) {
  p.band(gold,[x,y,z],r)
  p.oval(c,[x,y,z],[r,r,r*.74])
  p.oval(white,[x-.19*r,y+.27*r,z+.6*r],[.22*r,.22*r,.17*r])
}
function quadruped([body,h,left,right,tail,west,east],r) {
  const {color,scale,metal,opening,finale} = r
  const elk = r.tier===9
  const fur = elk ? 0xb56631 : 0x58638d
  const neck = elk ? [0,.965,.367] : [0,.713,.394]
  const joint = [.224,.493,.228]
  body.ball(metal,[0,.501,0],[.318,.311,.543])
  body.ball(fur,[0,.553,.156],[.349,.339,.368])
  body.pipe(white,[0,.464,.233],neck,.23,.184)
  h.ball(fur,[0,0,0],[.322,.285,.313])
  h.oval(white,[0,-.093,.204],[.234,.179,.221])
  h.pipe(elk?fur:white,[0,-.06,.2],[0,-.118,.435],.181,.119)
  h.oval(ink,[0,-.08,.44],[.104,.057,.058])
  jewel(h,0,.135,.27,.059,color)
  for(const s of sides) {
    eye(h,s,.136,.013,.255,.066,color)
    h.box(metal,[s*.153,.07,.274],[.211,.047,.061],[0,s*.12,s*.34])
    h.pipe(metal,[s*.203,.164,0],[s*(elk ? .474 : .325),elk ? .274 : .5,-.047],.142,.005,5)
    h.pipe(scale,[s*.21,.19,.075],[s*(elk ? .428 : .306),elk ? .26 : .423,.008],.076,0,5)
    if(elk) {
      const knee=[s*.39,.453,-.108]
      h.pipe(gold,[s*.139,.187,-.01],knee,.071,.061)
      h.pipe(gold,knee,[s*.608,.772+.013*opening,-.17],.067,.006)
      for(let j=0;j<2+finale%3;j++){
        const a=[s*(.249+.096*j),.309+.11*j,-.08]
        h.pipe(j===1?scale:gold,a,[a[0]-s*.044,a[1]+.23,a[2]-.07],.041,0)
      }
    } else {
      h.pipe(white,[s*.125,-.154,.327],[s*.128,-.324,.384],.037,.001)
      for(let j=0;j<3;j++)
        h.pipe(j===1?scale:metal,[s*.188,.049-.094*j,-.018],[s*(.484-j*.033),.08-.169*j,-.066],.156,0,5)
    }
    const front=s<0?west:east, rear=s<0?left:right
    rear.pipe(fur,[.196*s,.49,-.266],[.224*s,.102,-.326],.15,.077)
    rear.oval(ink,[.224*s,.071,-.293],[.102,.078,.132])
    front.pipe(fur,[0,0,0],[s*.025,-.405,.093],.123,.07)
    front.pipe(gold,[s*.022,-.284,.067],[s*.025,-.353,.076],.095,.092)
    front.oval(ink,[s*.026,-.426,.125],[.097,.071,.123])
    for(let i=0;i<2+opening%3;i++)
      body.oval(i%2?gold:scale,[s*.26,.634,.048-i*.116],[.088,.118,.098],[0,0,-s*.55])
  }
  tail.pipe(fur,[0,0,0],[0,.23,-.328],.073,.176)
  tail.pipe(color,[0,.23,-.328],[0,.351+.024*finale,-.558],.176,0)
  return {neck,joint,pivot:[0,.51,-.358],tilt:-.14,scale:elk ? 1.49 : 1.75,stride:elk ? 1.38 : 1.1}
}
function owl([body,h,left,right,fan,west,east],r) {
  const {color,scale,metal,opening,finale}=r
  body.ball(metal,[0,.493,0],[.382,.438,.28])
  body.ball(white,[0,.432,.108],[.281,.336,.22])
  for(let i=0;i<3;i++) body.oval(i===1?gold:scale,[0,.28+.117*i,.315],[.066+.017*i,.073,.028])
  h.ball(metal,[0,.01,0],[.451,.335,.315])
  for(const s of sides){
    h.oval(white,[s*.18,.005,.187],[.214,.223,.142])
    eye(h,s,.171,.025,.285,.131,color)
    h.pipe(scale,[.035*s,.15,.344],[s*.482,.33+.012*opening,.034],.077,.003,5)
    const foot=s<0?left:right
    for(let i=0;i<3;i++)foot.pipe(gold,[s*.12,.196,0],[s*(.08+i*.039),.056,.158],.047,.015)
    const wing=s<0?west:east
    wing.ball(scale,[s*.082,0,0],[.221,.196,.206])
    for(let i=0;i<5;i++){
      const a=[s*.095,.068-.047*i,-.058*i]
      const b=[s*(.77-.069*i+.016*finale),.21-.15*i,-.095*i]
      wing.pipe(i%2?metal:scale,a,b,.111,.008,5)
      wing.pipe(i%2?color:white,[.63*b[0],.63*b[1],b[2]*.74],b,.057,.002,5)
    }
    jewel(wing,s*.132,.018,.162,.076,color)
  }
  h.pipe(gold,[0,-.057,.246],[0,-.202,.436],.102,.005,5)
  for(let i=-2;i<=2;i++) fan.pipe(i%2?metal:scale,[0,0,0],[.158*i,-.202,-.532+.05*Math.abs(i)],.102,.036,5)
  return {neck:[0,.861,.101],joint:[.307,.615,0],pivot:[0,.379,-.195],tilt:-.21,scale:1.6,stride:1.25}
}
function turtle([body,h,left,right,shell,west,east],r) {
  const {color,metal,scale,opening,finale}=r
  body.ball(white,[0,.322,0],[.474,.237,.551])
  shell.ball(metal,[0,0,0],[.569,.405,.602])
  shell.ball(gold,[0,-.105,0],[.613,.078,.636])
  for(let i=0;i<8;i++){
    const a=PI*i/4
    shell.oval(i%2?scale:metal,[.394*cos(a),.133,.409*sin(a)],[.197,.209,.198])
    shell.pipe(gold,[.449*cos(a),.082,.451*sin(a)],[.601*cos(a),.262+.025*(opening%5),.598*sin(a)],.064,0)
  }
  shell.oval(scale,[0,.319,0],[.274,.18,.266])
  shell.pipe(color,[0,.43,0],[0,.628+.027*finale,0],.142,0,6)
  h.ball(scale,[0,0,.077],[.245,.205,.251])
  h.oval(white,[0,-.092,.147],[.231,.124,.199])
  h.box(ink,[0,-.082,.326],[.185,.018,.025])
  for(const s of sides){
    eye(h,s,.119,.039,.266,.066,color)
    const leg=s<0?left:right
    leg.pipe(metal,[s*.286,.334,-.296],[s*.42,.065,-.407],.139,.119)
    leg.oval(scale,[s*.422,.082,-.416],[.155,.094,.179])
    const arm=s<0?west:east
    arm.pipe(scale,[0,0,0],[s*.139,-.223,.178],.141,.186)
    for(let j=0;j<3;j++)arm.pipe(white,[s*(.073+j*.076),-.22,.157],[s*(.074+j*.099),-.276,.364],.062,.003)
  }
  return {neck:[0,.374,.505],joint:[.347,.307,.205],pivot:[0,.531,-.056],tilt:-.22,scale:1.94,stride:.92}
}
function insect([body,h,left,right,tail,west,east],r) {
  const {color,metal,scale,opening,finale} = r
  const blade = r.tier===13
  const neck = blade?[0,.965,.159]:[0,.417,.33]
  const joint = blade?[.192,.681,.108]:[.317,.31,.234]
  body.ball(metal,[0,.318,0],[.346,.216,.426])
  body.pipe(scale,[0,.306,0],neck,.24,.14)
  for(let i=0;i<3;i++) body.oval(i%2?gold:scale,[0,.474,.024-.152*i],[.303-.038*i,.119,.125])
  h.oval(metal,[0,0,0],[.325,.195,.221])
  jewel(h,0,.081,.198,.065,scale)
  for(const s of sides){
    eye(h,s,.194,.044,.117,blade ? .107 : .068,color)
    h.pipe(white,[s*.102,-.043,.182],[s*.06,-.164,.319],.054,.003)
    h.pipe(gold,[s*.11,.091,.073],[s*.266,.28+opening*.016,-.016],.032,0)
    for(let i=0;i<3;i++){
      const leg = (s<0)===(i%2===0)?left:right
      const knee=[s*(.506+.04*sin(opening+i)),blade ? .406 : .247,.137-.223*i]
      leg.pipe(scale,[s*.106,.295,0],knee,.071,.061,5)
      leg.pipe(metal,knee,[s*.641,.018,knee[2]*1.43],.069,.008,5)
    }
    const arm=s<0?west:east
    if(blade) {
      arm.pipe(scale,[0,0,0],[s*.29,-.222,.184],.083,.112)
      arm.pipe(metal,[s*.29,-.222,.184],[s*.437,.307,.297],.12,.084)
      arm.pipe(color,[s*.437,.307,.297],[s*.152,.684+finale*.026,.414],.097,.002,5)
      for(let j=0;j<4;j++)arm.pipe(gold,[s*(.31+j*.034),-.129+.096*j,.207+j*.023],[s*(.142+j*.034),-.075+.096*j,.25+j*.023],.036,0,5)
    } else {
      arm.pipe(metal,[0,0,0],[s*.301,0,.211],.084,.092)
      arm.ball(scale,[s*.31,0,.25],[.181,.142,.199])
      for(const wing of [-1,1])arm.pipe(metal,[s*.327+wing*.07,.014,.327],[s*.26+wing*.12,.118,.612],.096,.008,5)
      jewel(arm,s*.321,.112,.29,.061,color)
    }
  }
  if(blade) {
    tail.oval(scale,[0,.155,-.165],[.234,.197,.364],[-.58,0,0])
    tail.pipe(color,[0,.212,-.221],[0,.516,-.529],.138,0,6)
  } else {
    let a=[0,0,0]
    for(let i=1;i<=7;i++){
      const b=[.062*sin(i+opening),i*.112,-.311*sin(i*.578)]
      tail.pipe(i%2?metal:scale,a,b,.141-.008*i,.132-.009*i)
      a=b
    }
    tail.oval(gold,a,[.112,.126,.118])
    tail.pipe(color,a,[0,.596,.456+.018*finale],.102,.003,6)
  }
  return {neck,joint,pivot:[0,.401,-.305],tilt:-.14,scale:blade ? 1.52 : 1.75,stride:.92}
}
function ray([body,h,left,right,tail,west,east],r) {
  const {color,metal,scale,opening,finale}=r
  body.ball(metal,[0,.579,-.077],[.436,.185,.584])
  body.oval(white,[0,.512,.008],[.398,.158,.53])
  h.ball(scale,[0,.01,0],[.383,.168,.267])
  h.oval(ink,[0,-.055,.199],[.206,.059,.089])
  h.oval(white,[0,-.096,.182],[.203,.049,.097])
  for(const s of sides){
    eye(h,s,.216,.072,.153,.068,color)
    const horn=s<0?left:right
    horn.pipe(scale,[s*.266,.526,.266],[s*.366,.47,.588],.114,.078)
    horn.pipe(color,[s*.366,.47,.588],[s*.219,.61,.754],.084,.002)
    const wing=s<0?west:east
    const tip=[s*(.86+.024*finale),.21,-.217]
    const spine=[s*.36,.143,-.073]
    const edge=[0,0,.386], end=[0,0,-.558]
    wing.web(scale,edge,spine,tip)
    wing.web(metal,tip,spine,end)
    wing.web(metal,edge,end,spine)
    wing.web(white,end,tip,edge)
    wing.pipe(color,spine,tip,.037,.006)
    wing.pipe(gold,edge,tip,.06,.008)
    for(let j=0;j<3+opening%3;j++)
      wing.oval(color,[s*(.1+.125*j),.068+.043*j,.057-.036*j],[.054,.031,.069])
  }
  tail.pipe(metal,[0,0,0],[0,.226,-.657],.103,.04)
  tail.pipe(color,[0,.226,-.657],[0,.51,-.885],.059,0)
  return {neck:[0,.626,.354],joint:[.224,.57,0],pivot:[0,.59,-.378],tilt:-.26,scale:1.53,stride:1.62}
}
function engine([body,h,left,right,rotor,west,east],r) {
  const {color,scale,metal,opening,finale}=r
  body.box(metal,[0,.576,0],[.74,.499,.486])
  body.box(copper,[0,.565,.064],[.795,.298,.42])
  jewel(body,0,.571,.302,.127,scale)
  h.box(ink,[0,0,0],[.47,.312,.381])
  h.box(scale,[0,.118,0],[.552,.149,.45])
  h.box(gold,[0,.067,.028],[.593,.051,.445])
  for(let j=-1;j<=1;j++) h.box(copper,[j*.068,-.113,.201],[.032,.071,.023])
  for(const s of sides){
    h.box(color,[s*.118,.002,.196],[.152,.055,.024],[0,0,s*.188])
    body.pipe(copper,[s*.304,.71,-.121],[s*.386,1.076+.018*opening,-.217],.082,.071)
    body.pipe(ink,[s*.386,1.07+.018*opening,-.217],[s*.4,1.126+.018*opening,-.231],.1,.111)
    const leg=s<0?left:right
    leg.box(metal,[s*.228,.244,0],[.23,.29,.209])
    leg.box(copper,[s*.23,.111,.052],[.308,.213,.362])
    leg.box(ink,[s*.234,.047,.061],[.312,.086,.371])
    const arm=s<0?west:east
    arm.pipe(ink,[0,0,0],[s*.204,-.213,.083],.132,.092)
    arm.box(scale,[s*.099,.009,0],[.285,.263,.379],[0,0,-s*.228])
    arm.box(copper,[s*.211,-.33,.102],[.344,.321,.418])
    jewel(arm,s*.21,-.318,.334,.094,color)
    for(let i=0;i<3;i++)arm.box(metal,[s*(.105+i*.104),-.47,.21],[.092,.107,.253])
  }
  rotor.band(gold,[0,0,0],.436)
  const teeth=8+finale
  for(let j=0;j<teeth;j++){
    const a=2*PI*j/teeth
    rotor.box(j%2?copper:color,[.541*cos(a),.541*sin(a),0],[.208,.113,.113],[0,0,a])
  }
  return {neck:[0,.929,.065],joint:[.398,.713,0],pivot:[0,.815,-.339],tilt:-.22,scale:1.66,stride:1.27}
}
export const clanModels = [quadruped,quadruped,owl,turtle,insect,insect,ray,engine]

export function poseClan(parts,rig,tier,t,phase,bounce,cast) {
  const [body,head,left,right,tail] = parts
  const flying = tier===10 || tier===14
  const lift = flying ? .078+.064*sin(t*3) : 0
  body.position.y += lift
  head.position.y += lift
  tail.position.y = rig.pivot[1]+bounce+lift
  if (tier===15) tail.rotation.z = t+cast*2
  else if (tier===11) {
    tail.rotation.y = .076*sin(phase)+cast*.7
    tail.position.y += .076*cast
    head.position.z = rig.neck[2]-.187*cast
  } else {
    tail.rotation.y = .29*sin(phase+t)
    tail.rotation.x = tier===12 ? .21*sin(t*3)+.74*cast : .14*cos(t*4)+.32*cast
  }
  if (tier===9) head.rotation.x += .83*cast
  if (tier===10) head.rotation.y += .37*sin(t*2)
  for(const s of sides) {
    const arm=parts[s<0 ? 5 : 6],leg=s<0?left:right
    const step=s*sin(phase)
    arm.position.y = rig.joint[1]+bounce+lift
    if(flying) {
      leg.position.y = lift+bounce
      leg.position.z = .035*step
      arm.rotation.z = s*((tier===10 ? .54 : .28)*sin(t*(tier===10 ? 5.4 : 3.3))+cast*.48)
      arm.rotation.y = s*.15*cos(t*3)
    } else if(tier===12||tier===13) {
      arm.rotation.x = .18*step-.21+cast*(tier===12?-.58:1.04)
      arm.rotation.y = s*(.19*sin(t*3+s)-.49*cast)
    } else {
      arm.rotation.x = .24*step-cast*(tier===15 ? 1.29 : .69)
      arm.rotation.z = s*(.115*cos(t*2)+cast*.24)
    }
  }
}
