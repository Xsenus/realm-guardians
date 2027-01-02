// Seven independent joints for the solar and lunar animals. The four
// limb meshes double as wings, tentacles or fins in the flying rigs.
const {PI,sin,cos} = Math
const sides = [-1,1]
const dark=0x1b1933, ivory=0xffefcc, gold=0xffad31, silver=0xabc8e7
const jewel = (p,x,y,z,r,c) => {
  p.oval(gold,[x,y,z],[r*1.3,r*1.4,r*.61])
  p.oval(c,[x,y,z+.38*r],[r,1.08*r,r*.5])
  p.oval(ivory,[x-.3*r,y+.36*r,z+.77*r],[r*.24,r*.23,r*.14])
}
function eyes(h,r,x,y,z,w) {
  for (const s of sides) {
    h.oval(dark,[s*x,y,z],[w*1.28,w*1.3,w*.93])
    h.oval(r.color,[s*x,y,z+w*.33],[w,w*1.05,w*.92])
    h.oval(dark,[s*x,y,z+w*.96],[w*.42,w*.72,w*.48])
    h.oval(ivory,[s*x-w*.2,y+w*.39,z+w*1.31],[w*.26,w*.24,w*.17])
  }
}
function crest(p,r,y,z) {
  const size=2+r.opening%3
  for(let i=-size;i<=size;i++){
    const x=i*.065
    p.pipe(i%2?gold:r.color,[x,y,z],[x*1.31,y+.16-.023*Math.abs(i)+r.finale*.009,z-.034],.059,0,5)
  }
  jewel(p,0,y+.031,z+.058,.065,r.color)
}

function beast([body,h,left,right,tail,west,east],r,f,night) {
  const {color,metal,scale,opening,finale}=r
  const fur=(night?[0xe67b24,0xf5ebce,0x8497b2,0x411b36]:[0xe9a33d,0x994924,0x8e5140,0x418044])[f]
  const low=f===3, bear=f===1
  const neck=[0,low ? .51 : bear ? .839 : .713,low ? .426 : .389]
  const y=low ? .32 : .524
  const width=low ? .32 : bear ? .408 : .365
  body.ball(fur,[0,y,0],[width,.33,.585])
  body.ball(ivory,[0,y-.095,.103],[width*.89,.218,.44])
  body.pipe(metal,[0,y,.16],neck,.315,.241)
  h.ball(fur,[0,0,0],[.351,.315,.311])
  if (f===0 && !night) {
    for(let i=0;i<14;i++){
      const a=i*PI/7
      h.pipe(i%2?metal:0xb8461c,[.208*sin(a),.21*cos(a),-.051],
        [.534*sin(a),.506*cos(a),-.108],.169,.012,5)
    }
  }
  if(low) {
    h.box(fur,[0,-.055,.287],[.439,.168,.553])
    h.box(ivory,[0,-.167,.279],[.424,.075,.542])
    for(const s of sides){
      for(let j=0;j<4;j++)h.pipe(ivory,[.21*s,-.087,.139+.105*j],[.235*s,-.189,.137+.105*j],.046,.003)
      h.oval(dark,[.13*s,.024,.493],[.038,.029,.054])
      if(night)for(let j=0;j<3;j++)
        h.pipe(j===1?color:0xf55126,[s*.25,.085-.065*j,-.038],[s*(.55-.033*j),.253-.17*j,-.15],.082,.008)
    }
    eyes(h,r,.194,.113,.168,.079)
  } else {
    h.oval(ivory,[0,-.094,.227],[.253,.187,.178])
    if(f===2){
      h.oval(night?fur:0xe98f80,[0,-.061,.355],[.189,.119,.074])
      if(night)h.pipe(ivory,[0,.005,.369],[0,.345,.458],.115,.002)
      for(const s of sides){
        h.oval(dark,[s*.08,-.041,.409],[.025,.042,.024])
        if(!night)h.pipe(ivory,[s*.139,-.161,.32],[s*.264,.071,.436],.07,.004)
      }
    }else{
      h.oval(dark,[0,-.037,.394],[.105,.068,.046])
      h.pipe(dark,[0,-.038,.397],[0,-.143,.399],.016)
      for(const s of sides) {
        h.pipe(dark,[0,-.143,.398],[s*.108,-.113,.37],.016)
        if(f===0)h.pipe(ivory,[s*.111,-.125,.355],[s*.125,-.258,.392],.039,0)
      }
    }
    for(const s of sides){
      if(night&&bear)h.oval(dark,[s*.17,.045,.211],[.135,.121,.1])
      if(f===2) h.pipe(metal,[s*.187,.129,-.028],[s*.405,.376,-.093],.143,0)
      else{
        h.ball(bear&&night?dark:fur,[s*.24,.224,-.048],[.146,.146,.1])
        h.oval(night?metal:0xad5943,[s*.24,.234,.017],[.081,.081,.035])
      }
      if(night&&f===0)for(let j=0;j<3;j++){
        h.pipe(dark,[s*.29,.029-j*.071,.1],[s*.17,.005-j*.07,.246],.04,.006,5)
        body.pipe(dark,[s*.201,.79,.208-j*.21],[s*.39,.533,.148-j*.21],.072,0)
      }
    }
    eyes(h,r,.158,.051,night&&bear ? .276 : .237,.072)
  }
  crest(h,r,.212,.126)
  const joint=[width*.8,y,.228]
  for(const s of sides){
    const arm=s<0?west:east,leg=s<0?left:right
    const hide=bear&&night?dark:fur
    const foot=low ? .17 : .066
    leg.pipe(hide,[s*width*.61,y,-.274],[s*(width*.8+foot),.139,-.378],.167,.11)
    leg.oval(hide,[s*(width*.8+foot),.081,-.328],[.133,.096,.156])
    arm.pipe(hide,[0,0,0],[s*foot,-y+.11,.12],.159,.117)
    arm.pipe(metal,[s*foot*.8,-y+.213,.079],[s*foot,-y+.119,.12],.149,.15)
    arm.oval(hide,[s*foot,-y+.086,.152],[.131,.103,.151])
    for(let j=-1;j<2;j++)arm.pipe(ivory,[s*foot+j*.057,-y+.075,.249],[s*foot+j*.063,-y+.048,.339],.036,0,5)
    jewel(arm,s*foot,-y+.162,.239,.045,color)
    for(let j=0;j<2+opening%3;j++){
      const z=.101-j*.135
      body.pipe(low?color:scale,[s*.125,y+.235,z],[s*.169,y+.42+.013*finale,z-.089],.085,0,5)
    }
  }
  if(low) {
    tail.pipe(fur,[0,0,0],[0,.147,-.74],.247,.018)
    for(let j=0;j<4;j++)tail.pipe(color,[0,.185,-.133*j],[0,.302,-.133*j-.09],.063,0)
  }else if(bear)tail.ball(fur,[0,0,-.091],[.192,.166,.178])
  else{
    tail.pipe(fur,[0,0,0],[.145,.24,-.198],.079,.054)
    tail.pipe(fur,[.145,.24,-.198],[.192,.53,-.11],.054,.042)
    tail.oval(f===0?metal:color,[.193,.535,-.11],[.091,.134,.09])
  }
  return {neck,joint,pivot:[0,y,-.421],tilt:-.19,scale:low?1.54:1.6,stride:1.29}
}
function flyer([body,h,left,right,tail,west,east],r,f,night){
  const {metal,color,scale,opening,finale}=r
  const insect=f===5
  const coat=insect?gold:night?0x777795:metal
  body.ball(coat,[0,.58,0],[.317,.315,.351])
  h.ball(coat,[0,0,0],[.341,.278,.267])
  eyes(h,r,.152,.017,.19,insect ? .116 : .086)
  h.oval(dark,[0,-.097,.235],[.095,.032,.031])
  for(const s of sides){
    const wing=s<0?west:east,foot=s<0?left:right
    foot.pipe(metal,[s*.162,.462,0],[s*.25,.186,.157],.092,.061)
    for(let j=0;j<3;j++)foot.pipe(ivory,[s*.25,.189,.147],[s*(.192+.056*j),.119,.303],.033,0)
    if(insect){
      h.pipe(dark,[s*.122,.195,.037],[s*.274,.432,-.024],.029,.018)
      h.oval(color,[s*.274,.432,-.024],[.054,.067,.054])
      for(let j=0;j<2;j++){
        const tip=[s*(.854-j*.224+.016*finale),.42-j*.38,-.045-j*.317]
        const mid=[s*.442,.408-j*.451,.156-j*.365],back=[s*.421,.102-j*.357,-.236-j*.29]
        wing.web(j?scale:ivory,[0,0,0],mid,tip)
        wing.web(j?ivory:color,[0,0,0],back,tip)
        wing.pipe(silver,[0,0,0],tip,.029,.012)
        wing.pipe(metal,mid,tip,.023,.005)
        wing.pipe(metal,[0,0,0],mid,.026,.021)
      }
      if(night)h.pipe(ivory,[s*.091,-.086,.226],[s*.05,-.229,.321],.043,.003)
    }else{
      h.pipe(coat,[s*.166,.087,-.023],[s*.356,.485,-.083],.152,.008,5)
      h.pipe(night?ivory:color,[s*.181,.135,.034],[s*.32,.416,.011],.094,.007,5)
      h.pipe(ivory,[s*.067,-.079,.211],[s*.076,-.236,.302],.042,.002)
      const elbow=[s*.452,.459,-.11]
      wing.pipe(coat,[0,0,0],elbow,.089,.059)
      wing.pipe(ivory,elbow,[s*.531,.625,-.047],.062,0)
      let last=[0,0,0]
      for(let j=0;j<5;j++){
        const tip=[s*(.154+j*.171+.011*opening),-.27+.159*j+(j%2 ? .147 : 0),-.192]
        wing.web(j%2?metal:scale,last,elbow,tip)
        wing.pipe(coat,elbow,tip,.044,.006)
        last=tip
      }
      if(night)jewel(wing,s*.452,.458,-.052,.075,color)
    }
  }
  if(insect){
    tail.ball(dark,[0,0,-.162],[.257,.244,.347])
    for(let i=0;i<2+opening%2;i++)tail.oval(night?color:gold,[0,0,-.121-i*.115],[.268-i*.012,.253-i*.013,.072])
    tail.pipe(ivory,[0,0,-.395],[0,-.134,-.694],.105,0)
  }else{
    tail.pipe(metal,[0,0,0],[0,.225,-.586],.125,.027)
    tail.pipe(color,[0,.225,-.586],[0,.319,-.69-.022*finale],.102,0,4)
  }
  jewel(h,0,.151,.208,.063,color)
  return {neck:[0,.807,.224],joint:[.224,.663,0],pivot:[0,.58,-.227],tilt:-.22,scale:1.57,stride:1.26}
}
function marine([body,h,left,right,tail,west,east],r,f,night){
  const {metal,color,scale,opening,finale}=r
  const squid=f===6
  const skin=squid?(night?0x6755bb:0xe24b71):(night?0x253c63:0x537db3)
  if(squid){
    body.ball(skin,[0,.637,0],[.408,.424,.401])
    h.ball(skin,[0,0,0],[.406,.322,.287])
    if(night)body.pipe(skin,[0,.726,0],[0,1.326,-.19],.373,.014)
    else crest(h,r,.247,.043)
    eyes(h,r,.183,.027,.194,.09)
    h.oval(metal,[0,-.071,.252],[.072,.075,.055])
    h.oval(dark,[0,-.071,.293],[.049,.046,.023])
    for(const s of sides)for(const fore of [true,false]){
      const arm=fore?(s<0?west:east):(s<0?left:right)
      const x=fore?0:s*.201,y=fore?0:.563,z=fore?0:-.102
      for(let j=0;j<2;j++){
        const knee=[x+s*(.184+.129*j),y-.298,z+(fore ? .143 : -.225)]
        const end=[x+s*(.295+.236*j),y-.365,z+(fore ? .491 : -.488)+.081*j]
        arm.pipe(skin,[x,y,z],knee,.154,.118)
        arm.pipe(skin,knee,end,.119,.069)
        arm.pipe(color,end,[end[0]+s*.035,end[1]+.17+.014*finale,end[2]+.086],.07,.002)
        for(let k=0;k<2+opening%2;k++)arm.oval(ivory,[end[0]-s*.025*k,end[1]+.052,end[2]-.07*k],[.04,.04,.04])
      }
    }
    tail.oval(metal,[0,0,0],[.271,.226,.261])
    jewel(h,0,.151,.254,.067,color)
    return {neck:[0,.699,.125],joint:[.201,.563,.071],pivot:[0,.631,-.194],tilt:-.14,scale:1.62,stride:1.45}
  }
  body.ball(skin,[0,.578,-.056],[.345,.329,.641])
  body.pipe(skin,[0,.591,.132],[0,.556,-.723],.335,.122)
  body.pipe(skin,[0,.829,-.136],[0,1.172+opening*.017,-.439],.164,0,5)
  h.ball(skin,[0,0,0],[.363,.293,.407])
  h.oval(dark,[0,-.084,.223],[.293,.142,.209])
  h.oval(ivory,[0,-.155,.162],[.314,.137,.263])
  for(const s of sides){
    const fin=s<0?west:east,leg=s<0?left:right
    fin.pipe(skin,[0,0,0],[s*.509,-.081,-.246],.164,.005,5)
    fin.pipe(scale,[0,.05,.05],[s*.482,-.067,-.22],.051,.004)
    leg.pipe(skin,[s*.193,.536,-.247],[s*.443,.484,-.528],.144,.003,5)
    if(night){
      // White eye patches, saddle and trailing edges keep the dark
      // silhouette readable in the night portal and in small portraits.
      h.oval(ivory,[s*.27,.092,.153],[.112,.092,.167])
      body.oval(silver,[s*.108,.825,-.258],[.097,.05,.192])
      body.oval(ivory,[s*.268,.512,-.079],[.086,.092,.299])
      fin.pipe(color,[s*.091,.025,-.104],[s*.463,-.07,-.256],.049,.005)
    }
    else for(let j=0;j<4;j++)h.pipe(ivory,[s*(.031+j*.054),-.052,.421-.013*j],[s*(.039+j*.058),-.127,.436-.012*j],.031,0)
    const tip=night?[s*.38,.156,-.371]:[0,s*(.291+.018*finale),-.315]
    tail.pipe(skin,[0,0,0],tip,.146,.006,5)
    if(night)tail.pipe(scale,[0,.072,0],tip,.047,.005,5)
  }
  eyes(h,r,.204,.044,.31,.058)
  jewel(h,0,.185,.284,.054,color)
  return {neck:[0,.597,.347],joint:[.21,.598,.039],pivot:[0,.56,-.63],tilt:-.23,scale:1.6,stride:1.67}
}
export function eclipseModel(parts,r){
  const f=r.tier%8
  const create=f<4 ? beast : f<6 ? flyer : marine
  return create(parts,r,f,r.tier>=24)
}
export function poseEclipse(parts,rig,tier,t,phase,bounce,cast){
  const [body,head,left,right,tail,west,east]=parts
  const f=tier%8
  const lift=f<4 ? 0 : .073+.056*sin(t*3)
  body.position.y+=lift
  head.position.y+=lift+.06*cast
  tail.position.y=rig.pivot[1]+bounce+lift
  tail.rotation.y=(f===7 ? .49 : .25)*sin(phase+t*2)
  tail.rotation.x=.14*cos(t*3)+.49*cast
  if(f===2)head.rotation.x+=.85*cast
  if(f===7)head.rotation.y+=.15*sin(t*3)
  for(const s of sides){
    const arm=s<0?west:east,leg=s<0?left:right
    const stride=s*sin(phase)
    arm.position.y=rig.joint[1]+bounce+lift
    if(f<4){
      arm.rotation.x=stride*.34-cast*(f===1?1.25:.62)
      arm.rotation.z=s*.16*cast
      arm.position.y+=Math.max(0,-s*cos(phase))*.046
    }else{
      leg.position.y=lift+bounce+.042*s*sin(t*4)
      leg.position.z=.044*stride
      if(f===6){
        arm.rotation.y=s*(.22*sin(phase+t*3)+.56*cast)
        arm.rotation.x=-.26*sin(t*3+s)-.9*cast
      }else{
        const beat=f===5 ? 13 : f===4 ? 5 : 3
        arm.rotation.z=s*((f===7 ? .22 : .48)*sin(beat*t)+.47*cast)
        arm.rotation.y=s*.15*sin(phase)
      }
    }
  }
}
