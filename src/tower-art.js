// Distinct silhouettes are built from the same batched geometry as the original towers.
const pi=Math.PI, tau=2*pi, {sin,cos}=Math
const glow=c=>c+0x1000000
const gold=0xffbc4d, brass=0xb16a28, white=0xfff6ce, dark=0x26233e
const palette={
  grove:[0x723627,0x278750,0xceff56],
  gale:[0x245193,0x8cdeeb,0xbfffff],
  bell:[0x842441,0xdb7a22,0xffe96a],
  tide:[0x112e7b,0x0f89e6,0x62faff],
  wisp:[0x155652,0x4dbca0,0x78ffbe],
  lotus:[0x652075,0xf04d96,0xff9ad9],
  phoenix:[0x9e2121,0xf54c1f,0xffb01d],
  void:[0x30135f,0x7725da,0xcd8eff],
}
function gem(p,x,y,z,r,h,c,tip) {
  p.at([x,y,z],[0,0,0],()=>p.profile(6,[[0,-h],[r,0,c],[r*.8,h*.4,tip],[0,h,c]]))
}
function hoop(p,r,y,w,col,n=16) {
  const at=i=>[r*cos(i*tau/n),y,r*sin(i*tau/n)]
  for(let i=0;i<n;i++) p.rod(at(i),at(i+1),w,col,w,5)
}
function petal(p,x,y,z,w,col,edge) {
  const a=[0,0,0], b=[x-w,y*.54,z*.7], c=[x,y,z], d=[x+w,y*.54,z*.7], m=[x,y*.47,z*.87]
  p.tri(a,b,m,col); p.tri(a,m,d,edge); p.tri(b,c,m,edge); p.tri(c,d,m,col)
  p.tri(a,d,c,col); p.tri(c,b,a,edge)
}
export function enchanted(Part,foundation,root,level,type) {
  const [stone,paint,light]=palette[type]
  const spark=glow(light), trim=level===1?brass:level===2?0xcccce9:gold
  const base=new Part(), head=new Part(), moving=new Part()
  const y=1.16+.13*(level-1)
  const sides=type==='bell'||type==='wisp'?4:type==='void'?6:8
  foundation(base,trim,stone,8)
  base.profile(sides,[[.62,.31],[.6,.47,paint],[.53,.56,trim],[.42,y-.24,stone],
    [.6,y-.12,paint],[.63,y-.03,trim],[.51,y,stone],[0,y,paint]])
  base.repeat(sides,()=>{
    base.box([0,.72,.48],[.118,.36,.075],dark)
    base.box([0,.74,.525],[.05,.23,.025],spark)
  })
  if(level>=2) {
    base.repeat(4,()=>{
      base.rod([0,.27,.66],[0,y-.08,.54],.14,paint,.082,5)
      gem(base,0,y+.01,.55,.105,.2,trim,spark)
    },pi/4)
    hoop(base,.59,.48,.038,spark,12)
  }
  if(level===3) {
    base.repeat(8,()=>{
      base.rod([0,.49,.56],[0,.8,.74],.094,gold,.02,5)
      base.box([0,y-.09,.599],[.148,.124,.067],spark)
    })
    hoop(base,.51,y-.25,.06,gold)
  }
  switch(type) {
    case 'grove':
      head.rod([0,0,0],[0,.67,0],.3,0x754128,.2)
      head.repeat(5+level, i=>{
        const h=.5+.21*(i%2)
        head.rod([0,.12,0],[0,h,.53],.11,0x985428,.062)
        head.rod([0,h,.53],[.07,h+.28,.72],.092,0xf2e382,0)
        gem(head,0,h,.55,.305,.27,0x1f854a,0x7ed83a)
      })
      gem(head,0,.9,0,.43,.48,0x51ad1c,light)
      moving.repeat(3,()=>gem(moving,0,.64,.44,.122,.21,0xf03c58,glow(0xff6264)))
      break
    case 'gale':
      head.rod([0,0,0],[0,.61,0],.17,0xb6e2fd,.1)
      head.repeat(3,()=>head.rod([0,.08,.42],[.36,.64,.4],.11,paint,.04))
      moving.repeat(3+level,()=>{
        moving.rod([0,0,.14],[.1,0,.58],.082,trim,.032)
        petal(moving,.19,.21,.88,.22,paint,spark)
      })
      gem(moving,0,0,0,.27,.28,paint,glow(white))
      break
    case 'bell':
      for(const s of [-1,1]) head.rod([s*.54,-.04,0],[s*.54,1.03,0],.115,stone,.093,6)
      head.box([0,1.06,0],[1.52,.15,.27],gold)
      head.box([0,1.19,0],[1.14,.16,.37],stone)
      gem(head,0,1.33,0,.185,.22,trim,spark)
      moving.profile(12,[[0,0],[.19,-.08,gold],[.35,-.25,0xffde54],[.4,-.57,0xe4861f],
        [.53,-.69,gold],[.55,-.78,spark],[0,-.78,dark]])
      moving.rod([0,-.63,0],[0,-.91,0],.11,brass,.124)
      hoop(moving,.38,-.43,.038,stone)
      break
    case 'tide':
      head.profile(9,[[.25,0],[.7,.34,0x226fed],[.72,.45,0x9edaff],[0,.45,spark]])
      head.repeat(3,()=>{
        head.rod([0,.2,.34],[.18,.75,.55],.14,0x2a9bf2,.086)
        head.rod([.18,.75,.55],[.4,.9,.29],.108,0x7ceaff,.028)
      })
      gem(moving,0,.84,0,.42,.55,0x197cff,glow(0x64e7ff))
      moving.repeat(5,()=>gem(moving,0,.68,.54,.084,.12,white,spark))
      break
    case 'wisp':
      head.repeat(4,()=>head.rod([0,0,.47],[0,.95,.47],.064,trim,.064),pi/4)
      head.profile(8,[[.52,.88],[.65,1,trim],[.52,1.1,stone],[.15,1.32,paint],[0,1.5,gold]])
      gem(moving,0,.41,0,.334,.44,glow(0x32eaaa),glow(white))
      moving.repeat(3,()=>gem(moving,0,.32,.68,.11,.19,paint,spark))
      break
    case 'lotus':
      head.repeat(7,()=>petal(head,0,.49,.86,.3,0xb82482,0xff82bc))
      moving.repeat(6,()=>petal(moving,0,.86,.52,.265,0xff65bc,0xffc6df))
      gem(moving,0,.66,0,.32,.47,gold,glow(0xffea81))
      break
    case 'phoenix':
      head.rod([0,0,0],[0,.6,0],.24,0xdd3619,.32)
      gem(head,0,.85,.08,.32,.39,0xff590a,light)
      head.rod([0,.91,.19],[0,.78,.62],.142,gold,0)
      for(const s of [-1,1]) {
        head.box([s*.145,.94,.31],[.075,.072,.08],glow(white))
        for(let i=0;i<4;i++) {
          const a=[s*.08,.2,.03], b=[s*(.95-i*.115),1.15-i*.19,-.27-i*.075]
          moving.rod(a,b,.17,i%2?0xffbe29:paint,.01,5)
          moving.rod([s*.27,.52,-.04],[b[0],b[1]+.14,b[2]],.066,spark,0,4)
        }
      }
      break
    case 'void':
      head.repeat(4,()=>{
        head.rod([0,0,.38],[0,.34,.72],.17,paint,.13,5)
        head.rod([0,.34,.72],[0,.9,.77],.135,stone,0,5)
        gem(head,0,.56,.73,.105,.17,trim,spark)
      })
      gem(moving,0,0,0,.44,.48,0x140926,0x40166b)
      hoop(moving,.49,0,.058,spark)
      moving.at([0,0,0],[.8,0,.4],()=>hoop(moving,.62,0,.034,glow(0xfc78f1)))
      break
  }
  base.addTo(root,'sanctum')
  const a=head.addTo(root,type), b=moving.addTo(root,'focus')
  root.userData.muzzleY=y+.76
  return (time,angle,f)=>{
    const pulse=sin(f*pi), wave=sin(time*3)
    a.position.y=b.position.y=y
    a.rotation.y=b.rotation.y=angle
    switch(type){
      case 'grove': b.rotation.y=time*.7; a.scale.y=1+.06*wave+.2*pulse; break
      case 'gale': b.position.y+=.72; b.rotation.z=.32; b.rotation.y=time*2.2+f*2;break
      case 'bell': b.position.y+=1.02;b.rotation.z=sin(time*2)*.12+sin(8*f)*.68*f;break
      case 'tide': a.rotation.y=time*1.4;b.rotation.y=-time;b.position.y+=.11*wave+.3*pulse;break
      case 'wisp': a.rotation.y=.5;b.rotation.y=time*1.9;b.position.y+=.12*wave;b.scale.setScalar(1+.38*pulse);break
      case 'lotus': a.rotation.y=time*.39;b.rotation.y=-time*.68;b.scale.y=1+.2*wave+.4*pulse;break
      case 'phoenix':
        a.position.y+=.09*wave
        b.position.y=a.position.y
        b.scale.y=.94+.36*sin(time*5)+.47*pulse
        b.scale.x=1.12+.11*cos(time*5)
        break
      case 'void': b.position.y+=.78+.075*wave;b.rotation.x=time*.9;b.rotation.y=-time*1.3;b.scale.setScalar(1+.35*pulse);break
    }
  }
}

// Branch A orbits the crown. Branch B sends a second pulse up from the plinth.
// The tower's own hue, polygon count and motion distinguish each school.
// Each pair has different moving silhouettes as well as a shared branch color.
const motifs = {
  archer:['volley','sight'], cannon:['shower','wave'], frost:['snow','fang'],
  storm:['bolt','flare'], venom:['swarm','drop'], solar:['sun','blade'],
  quake:['shower','caldera'], rune:['charm','sight'], prism:['rainbow','spear'],
  chrono:['clock','hourglass'], moon:['coins','twins'], salute:['stars','flare'],
  grove:['leaves','fang'], gale:['blades','spiral'], bell:['chimes','wave'],
  tide:['foam','breaker'], wisp:['comets','volley'], lotus:['leaves','drop'],
  phoenix:['feathers','sun'], void:['horizon','twins'],
}
export function ascension(Part,root,index,tint,mod,type){
  const p=new Part(), bright=glow(tint)
  const motif=motifs[type][mod-1]
  const count=motif==='twins'?2:3+index%4, speed=.7+index*.053
  const accent=glow(mod===1?0xffdc58:0x8fffff)
  const stroke=(x,y,X,Y,col=bright,r=.031)=>p.rod([x,y,.84],[X,Y,.84],r,col,r*.68,4)
  p.repeat(count,i=>{
    const h=(i%2)*.14
    switch(motif){
      case 'volley':case 'spear':case 'blade':
        stroke(-.22,-.12,.14,.18,accent)
        p.rod([.06,.12,.84],[.28,.3,.84],motif==='blade'?.12:.087,bright,0,4)
        if(motif==='spear')stroke(-.05,.13,.11,-.02,accent)
        break
      case 'sight':case 'charm':case 'hourglass':
        for(const side of [-1,1]){
          const y=motif==='hourglass'?.17:0
          stroke(side*.16,y,0,.2,accent)
          stroke(side*.16,-y,0,-.2)
        }
        if(motif==='sight')stroke(-.24,0,.24,0)
        break
      case 'shower':case 'swarm':case 'foam':
        gem(p,0,h,.84,.108,.115,bright,accent)
        gem(p,.13,h+.17,.8,.056,.074,accent,bright)
        if(motif==='foam')gem(p,-.14,h+.12,.76,.072,.082,glow(white),accent)
        break
      case 'wave':case 'breaker':case 'chimes':
        p.at([0,.11,.84],[pi/2,0,0],()=>hoop(p,.165,0,.022,bright,8))
        if(motif==='chimes'){
          stroke(0,.11,0,.32,accent)
          gem(p,0,.04,.84,.056,.07,accent,bright)
        }
        else stroke(-.11,-.03,.15,.18,accent)
        break
      case 'snow':case 'sun':case 'flare':case 'stars':
        for(let j=0;j<3;j++){
          const a=j*pi/3
          stroke(-.17*cos(a),h-.17*sin(a),.17*cos(a),h+.17*sin(a),j===0?accent:bright,.024)
        }
        if(motif!=='snow')gem(p,0,h,.84,.085,.11,accent,glow(white))
        if(motif==='flare')stroke(0,.06,0,.39,accent,.05)
        break
      case 'bolt':
        stroke(-.085,.22,.04,.03)
        stroke(.04,.03,-.085,.03,accent)
        stroke(-.085,.03,.09,-.23)
        break
      case 'clock':case 'coins':case 'horizon':case 'twins':
        p.at([0,.05,.87],[pi/2,0,0],()=>hoop(p,.174,0,.029,accent,10))
        if(motif==='clock'){stroke(0,.05,.104,.05);stroke(0,.05,0,.204)}
        else if(motif==='twins')gem(p,0,.04,.87,.13,.15,bright,glow(white))
        else gem(p,0,.04,.87,.119,.119,motif==='coins'?accent:dark,bright)
        break
      case 'leaves':case 'feathers':case 'blades':
        p.at([-.1,-.12,.84],[0,0,-.52],()=>gem(p,0,.18,0,.11,.275,bright,accent))
        if(motif==='feathers')stroke(-.19,-.08,.01,.32,glow(white))
        break
      case 'comets':case 'rainbow':case 'spiral':
        gem(p,0,h,.84,.11,.16,motif==='rainbow'?glow([0xff7777,0xffce38,0x48ffaa,0x709bff,0xeb73ff][i%5]):accent,bright)
        p.rod([0,h,.84],[-.48,h-.13,.72],.054,bright,0,4)
        break
      case 'caldera':case 'drop':case 'fang':
        p.rod([0,0,.79],[0,.44,.95],.119,bright,0,5)
        if(motif==='drop')gem(p,0,.01,.81,.091,.13,accent,bright)
        else stroke(-.1,0,.1,0,accent)
        break
    }
  })
  if(['horizon','spiral','caldera'].includes(motif))hoop(p,.82,0,.023,bright)
  const halo=p.addTo(root,'specialization')
  return (t,f)=>{
    const a=t*speed
    if(mod===1){
      halo.position.y=1.8+.24*sin(a*2)+.41*f
      halo.rotation.y=a+f*.65
      halo.rotation.z=(motif==='horizon'?.49:.19)*sin(a)
      if(motif==='clock')halo.rotation.y=-a
      halo.scale.setScalar(1+.1*sin(a*3)+f*.18)
    } else {
      halo.position.y=.36+1.21*(.5-.5*cos(2*a))+.47*f
      halo.rotation.y=motif==='spiral'?-a*2:-a*.5
      if(motif==='twins')halo.rotation.x=.49*sin(1.8*a)
      halo.scale.setScalar(.94+.13*cos(2*a)+.22*f)
    }
  }
}
