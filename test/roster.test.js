import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Game, types, mods } from '../src/game.js'
import { unlocks, rankFor, rewardsAt, newStats, towerOrder } from '../src/roster.js'
import { tower } from '../src/towers.js'
import { snapshot, restore } from '../src/save.js'

test('All 20 towers unlock without purchase, 40 free choices, separate thresholds',()=>{
  assert.deepEqual(Object.keys(unlocks),types)
  assert.equal(types.length,20)
  assert.deepEqual(types.filter(k=>rankFor(k,0)),['archer','cannon','frost','storm'])
  for(const k of types){
    assert.equal(mods[k].length,2)
    assert.equal(rankFor(k,90),3)
    assert.equal(rankFor(k,0,true),3)
    for(const [index,n] of unlocks[k].entries())if(n){
      assert.equal(rankFor(k,n-1),index)
      assert.equal(rankFor(k,n),index+1)
      assert.ok(rewardsAt(n).some(r=>r.type===k&&r.rank===index+1))
    }
  }
})
test('The tray always lists every buildable tower before locked previews, including with the pass',()=>{
  assert.deepEqual([...towerOrder].sort(), [...types].sort())
  assert.deepEqual(towerOrder.slice(0,6), ['archer','cannon','frost','storm','venom','grove'])
  assert.equal(types[12], 'grove')
  for (const pass of [false,true]) for(let clears=0;clears<=100;clears++){
    const available=types.filter(k=>rankFor(k,clears,pass)>0)
    assert.deepEqual(new Set(towerOrder.slice(0,available.length)),new Set(available))
  }
})
test('Opening a late map does not grant towers. Access does not grant gold',()=>{
  const g=new Game(99)
  g.setAccess(0)
  const pad=g.level.pads.findIndex((_,i)=>!g.towers.some(t=>t.id===i))
  g.gold=5000
  assert.equal(g.build(pad,'void'),false)
  g.setAccess(75)
  assert.ok(g.build(pad,'void'))
  const t=g.towers.at(-1)
  assert.equal(g.upgrade(t),false)
  g.setAccess(83)
  assert.ok(g.upgrade(t))
  assert.equal(g.upgrade(t),false)
  g.setAccess(0,true)
  assert.ok(g.upgrade(t))
  assert.ok(g.specialize(t,2))
  assert.equal(g.specialize(t,1),false)
  assert.equal(g.gold,5000-t.spent)
  g.setAccess(0)
  assert.equal(g.rank('void'),0)
  assert.equal(t.mod,2)
})
test('All stage models have finite geometry, animated and distinct specializations',()=>{
  for(const k of types){
    const variants=[]
    for(let stage=1;stage<=5;stage++){
      const root=tower(k,Math.min(stage,3),Math.max(stage-3,0))
      root.userData.tick(1.29,.85,.41)
      assert.ok(Number.isFinite(root.userData.muzzleY),k)
      let count=0
      root.traverse(m=>{
        if(!m.geometry) return
        const a=m.geometry.attributes.position
        assert.ok(a.array.every(Number.isFinite),k)
        count+=a.count
        m.geometry.dispose()
        m.material.dispose()
      })
      variants.push(count)
    }
    assert.notEqual(variants[3],variants[4],k)
    if(Object.hasOwn(newStats,k)) assert.equal(new Set(variants.slice(0,3)).size,3,k)
  }
})

test('Every new projectile resumes mid-flight with the same result for both branches',()=>{
  for(const type of Object.keys(newStats)) for(const mod of [1,2]){
    const game=new Game(99)
    game.towers=[]
    game.gold=2000
    assert.ok(game.build(0,type))
    const t=game.towers[0]
    assert.ok(game.upgrade(t) && game.upgrade(t) && game.specialize(t,mod))
    game.start()
    for(let i=0;i<2500 && !game.shots.length && game.phase==='wave';i++)game.update(1/60)
    assert.ok(game.shots.length,type)
    const loaded=restore(snapshot(game))
    assert.equal(loaded.shots[0].mod,mod)
    for(let i=0;i<60;i++){
      game.update(1/60)
      loaded.update(1/60)
    }
    assert.deepEqual(snapshot(loaded),snapshot(game),type)
  }
})

function attack(type,mod=0,properties={},distance=1){
  const g=new Game(0)
  g.cooldown=5
  g.spawn('runner')
  g.spawn('guard')
  const [t,e]=g.enemies
  Object.assign(t,{hp:1000,x:0,z:0,d:10},properties)
  Object.assign(e,{hp:1000,x:distance,z:0,d:t.d-distance})
  g.impact({type,mod,target:t,chain:[t],damage:100})
  return {g,t,e}
}
test('Roots, deep slow and gusts behind the leader',()=>{
  assert.ok(attack('grove').t.deep>0)
  assert.ok(attack('grove',1).e.slow>0)
  assert.equal(attack('grove',2,{slow:1}).t.hp,700)
  assert.equal(attack('gale',0,{},4).e.hp,1000)
  assert.equal(attack('gale',1,{},4).e.hp,935)
  assert.equal(attack('gale',2).t.d,8.8)
  assert.equal(attack('gale',2,{rewind:1}).t.d,10)
})
test('Bell dead zone, amplified ring, early and late tide',()=>{
  assert.equal(attack('bell',0,{},.4).e.hp,1000)
  assert.equal(attack('bell',1,{},.4).e.hp,900)
  assert.equal(attack('bell',2).t.hp,865)
  const mid={d:new Game(0).road.len*.56}
  assert.equal(attack('tide',0,mid).t.hp,900)
  assert.equal(attack('tide',1,mid).t.hp,800)
  assert.equal(attack('tide',2,{d:200}).e.hp,900)
})
test('Wisp restores meteor cooldown, lotus counts independent statuses',()=>{
  assert.equal(attack('wisp').g.cooldown,4.65)
  assert.equal(attack('wisp',1).g.cooldown,4.2)
  assert.equal(attack('wisp',2).t.hp,800)
  assert.equal(attack('lotus',1).e.hp,940)
  const debuffs={poison:1,slow:1,mark:1}
  assert.equal(attack('lotus',0,debuffs).t.hp,780)
  assert.equal(attack('lotus',2,debuffs).t.hp,660)
})
test('Phoenix requires a kill for full blast, void caps and splits damage',()=>{
  assert.equal(attack('phoenix').e.hp,1000)
  assert.equal(attack('phoenix',1,{hp:1},2.3).e.hp,880)
  assert.equal(attack('phoenix',2).e.hp,940)
  assert.equal(attack('void',0,{hp:20000}).t.hp,19800)
  assert.equal(attack('void',1,{hp:20000}).t.hp,19700)
  assert.equal(attack('void',2).e.hp,925)
})
