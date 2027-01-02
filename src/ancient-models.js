// Part coordinates are local to the moving joint. The hands, tail and
// wing membranes remain ordinary triangle meshes for the impact shatter.
const ink = 0x18223d, gold = 0xf0a336, ivory = 0xffe6ba
const signs = [-1,1]
export function titan([body,head,left,right,hammer], { metal, scale, color, opening, finale }) {
  body.box(ink,[0,.44,0],[.62,.49,.39])
  body.pipe(gold,[0,.24,0],[0,.32,0],.35,.38,8)
  for (const sign of signs) {
    const leg = sign < 0 ? left : right
    leg.box(metal,[sign*.185,.132,0],[.27,.25,.3])
    leg.box(ink,[sign*.19,.07,.07],[.31,.14,.4])
    leg.box(scale,[sign*.19,.13,.18],[.29,.08,.19])
    for (let i=0;i<3;i++)
      body.box(i===2 ? scale : metal,[sign*(.169 + i*.027),.38+i*.13,.09],[.38,.134,.4],[0,0,sign*.15])
    body.oval(ink,[sign*.45,.54,0],[.208,.216,.247])
    body.box(metal,[sign*.48,.6,0],[.32,.19,.4],[0,0,sign*.14])
    body.box(gold,[sign*.49,.68,0],[.32,.04,.42],[0,0,sign*.14])
    for (let i=0;i<=opening%3;i++) {
      const x = sign*(.38+.09*i)
      body.pipe(color,[x,.69,0],[x+sign*.063,.82+opening*.014-i*.04,0],.063,0,5)
    }
    head.box(metal,[sign*.199,.01,.04],[.108,.34,.31],[0,0,-sign*.17])
    head.pipe(gold,[sign*.177,.11,0],[sign*(.25+.02*opening),.255+.06*(opening%4),-.095],.082,0,4)
    head.box(color,[sign*.081,.024,.218],[.116,.035,.038],[0,0,sign*.23])
    head.box(gold,[sign*.112,.077,.22],[.224,.043,.05],[0,0,sign*.24])
  }
  body.band(gold,[0,.54,.316],.144)
  body.oval(color,[0,.54,.316],[.147,.147,.116])
  body.box(ivory,[0,.54,.43],[.064,.064,.023],[0,0,.785])
  body.box(ink,[-.49,.355,.107],[.23,.29,.26],[-.32,0,0])
  body.box(scale,[-.5,.3,.2],[.266,.175,.273])
  for(let i=0;i<3;i++) body.box(metal,[-.59+i*.089,.25,.327],[.08,.14,.087])
  head.box(ink,[0,0,0],[.399,.366,.411])
  head.pipe(scale,[0,.108,0],[0,.249,0],.315,.17,5+opening%5)
  head.box(gold,[0,-.093,.204],[.215,.145,.05])
  for (let i=-1;i<=1;i++) head.box(ink,[i*.058,-.104,.237],[.025,.104,.01])
  head.oval(color,[0,.196,.206],[.065,.117,.072])
  // Right fist and haft rotate together about the shoulder.
  hammer.pipe(ink,[0,0,0],[.066,-.216,.165],.112,.13,6)
  hammer.box(metal,[.069,-.188,.174],[.231,.23,.251])
  hammer.pipe(gold,[.081,-.4,.175],[.081,.52,.175],.045,.06,6)
  hammer.oval(color,[.081,-.38,.175],[.078,.087,.078])
  const width = .245 + finale*.012
  hammer.pipe(metal,[.081,.413,-width],[.081,.413,width+.17],.154,.154,4+finale)
  for (const z of [-width,.17+width]) {
    hammer.pipe(gold,[.081,.413,z-.041],[.081,.413,z+.041],.185,.185,4+finale)
    hammer.pipe(color,[.081,.413,z-.058],[.081,.413,z+.058],.132,.132,4+finale)
  }
  for(let i=0;i<=finale%4;i++)
    hammer.pipe(scale,[.081,.52,.16-.086*i],[.081,.66,.16-.086*i],.05,0,4)
  return {neck:[0,.906,.03],tilt:-.28,scale:1.88,stride:1.62, pivot:[.46,.56,0]}
}

export function dragon([body,h,left,right,tail,west,east], {metal,scale,color,opening,finale}) {
  body.ball(metal,[0,.46,0],[.354,.339,.396])
  body.oval(scale,[0,.51,.09],[.35,.34,.385])
  for(let i=0;i<4;i++) body.oval(i%2 ? gold : ivory,[0,.31+i*.107,.362],[.24-.017*i,.087,.081])
  for(let i=0;i<4;i++) body.pipe(color,[0,.49+i*.076,-.26],[0,.59+i*.106,-.53+i*.06],.098,0,5)
  tail.pipe(metal,[0,0,0],[0,-.07,-.409],.185,.106,7)
  tail.pipe(scale,[0,-.07,-.409],[0,.12,-.815],.11,.03,6)
  tail.oval(color,[0,.113,-.803],[.088,.094,.18],[.54,0,0])
  h.ball(scale,[0,0,0],[.315,.263,.322])
  h.oval(metal,[0,-.1,.283],[.257,.161,.247])
  h.box(ink,[0,-.121,.417],[.35,.109,.115])
  h.box(0xe3544f,[0,-.161,.46],[.195,.03,.044])
  h.oval(scale,[0,-.05,.368],[.237,.104,.179])
  h.oval(ivory,[0,-.205,.327],[.182,.056,.158])
  h.oval(color,[0,.204,.149],[.089,.135,.112])
  for(const sign of signs) {
    const leg = sign < 0 ? left : right
    leg.oval(metal,[sign*.221,.24,-.067],[.165,.197,.191])
    leg.oval(scale,[sign*.238,.103,.015],[.161,.112,.224])
    for(let i=-1;i<=1;i++)
      leg.pipe(ivory,[sign*.226+.077*i,.071,.122],[sign*.226+.09*i,.033,.305],.056,0,5)
    leg.pipe(metal,[-sign*.25,.56,.14],[-sign*.37,.395,.33],.112,.084,6)
    leg.oval(scale,[-sign*.367,.4,.32],[.105,.114,.122])
    h.pipe(gold,[sign*.195,.119,-.058],[sign*.311,.242,-.211],.108,.072)
    h.pipe(ivory,[sign*.311,.242,-.211],[sign*(.345+opening*.018),.41+opening%3*.061,-.325],.081,0)
    h.oval(ink,[sign*.087,.015,.496],[.039,.028,.052])
    h.pipe(ivory,[sign*.149,-.07,.473],[sign*.136,-.184,.482],.038,0)
    h.oval(ink,[sign*.154,.053,.249],[.104,.112,.077])
    h.oval(color,[sign*.154,.051,.267],[.083,.095,.073])
    h.oval(ink,[sign*.146,.053,.331],[.016,.063,.012])
    h.box(metal,[sign*.19,.142,.239],[.23,.054,.084],[0,sign*.35,sign*.37])
    for(let i=0;i<2+opening%3;i++)
      h.pipe(scale,[sign*.223,.132-.079*i,.011],[sign*(.486-.033*i),.171-.111*i,-.126],.084,0)
    // Double-sided webbing follows the wrist and the outer spars.
    const wing = sign < 0 ? west : east
    const base = [0,0,0], wrist = [sign*.455,.55,-.13]
    wing.pipe(metal,base,wrist,.067,.054)
    wing.pipe(ivory,wrist,[sign*.46,.622,-.105],.058,0)
    const b = 3 + finale%3
    let prev = base
    for(let i=0;i<=b;i++){
      const f=i/b
      const end=[sign*(.844-.506*f*f),.306 + finale*.011-f*.618,-.2+.235*f]
      const middle=[(prev[0]+end[0])*.43,(prev[1]+end[1])*.5+.068,-.12+.128*f]
      wing.web(i%2 ? scale : metal,wrist,prev,middle)
      wing.web(scale,wrist,middle,end)
      wing.pipe(i===0 ? gold : metal,wrist,end,i===0 ? .045 : .022,.011,4)
      wing.oval(color,end,[.027,.04,.027])
      prev=end
    }
  }
  return {neck:[0,.82,.238],tilt:-.31,scale:1.73,stride:1.28,pivot:[0,.414,-.29]}
}
