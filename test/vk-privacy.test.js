import test from 'node:test'
import assert from 'node:assert/strict'
import { notice, documentPage, profileLimit } from '../server/vk-privacy.js'
import { levels, waveUnits } from '../src/game.js'
import { holiday, from } from '../src/holiday.js'
import { canWatch } from '../src/market.js'

test('VK documents fail closed and changes require fresh consent', () => {
  const publisher = { operator:'A & B',contact:'help@example.org' }
  const version = notice({publisher}).version
  for (const name of ['terms','privacy']) {
    const html = documentPage({publisher},name)
    assert.ok(html.includes('A &amp; B') && html.includes(version) && html.includes(publisher.contact))
  }
  assert.throws(()=>notice({}),{status:503})
  assert.throws(()=>notice({publisher,vkAge:'unknown'}),{status:503})
  assert.notEqual(notice({publisher,vkAge:'6+'}).version,version)
  assert.notEqual(notice({publisher:{...publisher,operator:'Studio'}}).version,version)
})

test('VK budgets separate sessions, saves and players and reset every minute', () => {
  let now = 100
  const limit = profileLimit(()=>now)
  const user = { network:'vk',player:'one' }
  for (let i=0;i<30;i++) limit(user,true)
  assert.throws(()=>limit(user,true),{status:429})
  for (let i=0;i<180;i++) limit(user)
  assert.throws(()=>limit(user),{status:429})
  limit({...user,player:'two'})
  limit({...user,network:'ok'})
  now += 60000
  limit(user,true)
  limit(user)
})

test('VK has no unapproved seasonal promotion or early reward prompt', () => {
  const sdk = { serverTime:()=>from,adv:{showRewardedVideo(){}},vkEmbedded:true }
  assert.equal(holiday(sdk),false)
  assert.equal(holiday({...sdk,vkEmbedded:false}),true)
  const account = { sdk,adSafe:true,owned:new Set() }
  assert.equal(canWatch(account),false)
  assert.equal(canWatch({...account,played:true}),true)
})

test('Even wave spawning alone takes over ten minutes for the full campaign at 3x', () => {
  // Lower bound from the spawn queue in Game.update. Ignore combat, menus and pauses.
  let waves = 0, seconds = 0
  for (const level of levels) {
    for (let wave=1;wave<=level.waves;wave++) {
      const delay = level.index < 10 ? Math.max(.47,1.08-wave*.048-level.index*.034)
        : (.78-.014*wave-.0014*level.index)/(level.traits.includes('swarm') ? 1.2 : 1)
      seconds += (waveUnits(level,wave).length-1)*delay/3
      waves++
    }
  }
  console.log('Campaign',levels.length,'maps,',waves,'waves, minimum',Math.floor(seconds),'seconds')
  assert.ok(seconds>600)
})
