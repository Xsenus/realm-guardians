import { stasisStart } from './astral.js'
import { finaleFrames } from './legends.js'
import { tr } from './locale.js'
import { Game, stats } from './game.js'

// Called on the lethal breach, while weather, prices and tower access still
// describe this battle. A later visit to the results keeps the same advice.
export function defeatTip(game, enemy) {
  const { towers, gold, traits } = game
  if (!towers.length) return tr(
    'Поставьте Стрелка у поворота до начала волны. Там он дольше держит врагов под огнём.',
    'Build an Archer near a bend before the wave starts. Enemies stay in range longer there.',
  )
  if (enemy === 'boss' && game.level.index >= 90) return tr(
    'Здесь вожак разрушает замок одним прорывом. Сосредоточьте огонь нескольких башен на одном повороте.',
    'One boss can destroy this castle. Cover the same bend with several towers.',
  )
  const free = towers.find(t => t.lvl === 3 && !t.mod)
  if (free) return tr(
    `У башни «${stats[free.type].name}» III уровня остался бесплатный бонус. Нажмите на неё и выберите специализацию.`,
    `Your level III ${stats[free.type].name} has a free bonus available. Tap the tower to choose one.`,
  )
  if ((enemy === 'boss' || enemy === 'guard') && !towers.some(t => t.type === 'archer' && t.mod === 2))
    return tr('Улучшите Стрелка до III уровня и выберите «Охотника». Он наносит двойной урон вожакам и латникам.',
      'Upgrade an Archer to level III and choose Hunter for double damage against bosses and guards.')
  const upgrade = towers.find(t => t.lvl < game.rank(t.type) && game.upgradePrice(t) <= gold)
  if (upgrade) {
    const price = game.upgradePrice(upgrade)
    const coins = { one: 'монету', few: 'монеты', many: 'монет' }[new Intl.PluralRules('ru').select(price)]
    return tr(
      `До прорыва вы могли усилить башню «${stats[upgrade.type].name}» за ${price} ${coins}. Улучшите её перед волной.`,
      `You could afford a ${price}-coin upgrade for ${stats[upgrade.type].name}. Upgrade before enemies reach it.`,
    )
  }
  if (!game.casts) return tr(
    'Метеорит остался неиспользованным. Цельтесь чуть впереди группы, чтобы удар накрыл сразу нескольких врагов.',
    'Your Meteor went unused. Aim just ahead of a group to hit several enemies at once.',
  )
  if (enemy === 'runner' || enemy === 'mage') {
    if (game.weather?.code === 'm' || traits.has('chill') || towers.some(t => t.type === 'frost'))
      return tr('Быстрые враги прошли оборону. Прикройте последний участок дороги второй линией огня.',
        'Fast enemies broke through. Cover the final stretch with a second line of towers.')
    return tr('Поставьте Лёд рядом со Стрелком. Замедление даст Стрелку время на дополнительные выстрелы.',
      'Place Frost next to an Archer. Slowing enemies gives the Archer time to fire more shots.')
  }
  if (enemy === 'goblin') return tr('Поставьте Пушку у поворота. Её снаряды заденут сразу нескольких гоблинов.',
    'Place a Cannon near a bend. Its blast can hit several goblins at once.')
  return tr('Накройте один поворот огнём нескольких башен. Коснитесь каждой, чтобы проверить радиус стрельбы.',
    'Cover one bend with several towers. Tap each tower to check its range.')
}

// Keep the campaign map immutable. Marking this as the final wave adds a boss.
export function newPractice(emit, solo = false) {
  const game = new Game(0, emit)
  game.level = { ...game.level, waves: 1 }
  if (solo) {
    // Enough to specialise one Archer or build two Cannons before the attack.
    game.level.built = []
    game.towers = []
    game.gold = game.level.startGold = 220
  }
  return game
}

// Show the objective during preparation, leaving the choice of strategy to the player.
export function soloObjective(game, { pad, chosen, focus }) {
  if (game.wave || pad >= 0 || chosen || focus) return null
  return {
    text: game.towers.length
      ? tr('Сохраните все 20 жизней. В этой волне есть вожак.', 'Keep all 20 lives. A boss will join this wave.')
      : tr('Отбейте волну без потерь. Выбирайте башни сами.', 'Keep all 20 lives. Choose your own towers.'),
  }
}

export function soloFeedback(game, bossEscaped) {
  if (game.lives === 20)
    return tr('Вы остановили всю волну и вожака. Попробуйте эту тактику в кампании!', 'You stopped the whole wave, including the boss. Try your strategy in the campaign!')
  if (!game.builds)
    return tr('Перед запуском поставьте башню у поворота. Так она дольше обстреливает врагов.', 'Build near a bend before starting. Your tower can fire at enemies for longer.')
  if (bossEscaped)
    return tr('Вожак прорвался. Против него особенно силён Стрелок III с бонусом «Охотник».', 'The boss got through. Try a level III Archer with the Hunter bonus against it.')
  if (!game.casts)
    return tr('Попробуйте накрыть метеоритом сразу несколько врагов. Цельтесь немного вперёд.', 'Try hitting several enemies with one Meteor. Aim a little ahead of them.')
  return tr('Попробуйте поставить башню между двумя участками дороги. Проверьте радиус огня касанием.', 'Try placing a tower between two stretches of road. Tap it to check its range.')
}

// Only run the simulation while waiting for a group, an impact or the final defence.
export function practiceLesson(game, { pad, chosen, focus }) {
  if (game.phase === 'won' || game.phase === 'lost') return null
  const site = 3
  const archer = game.towers.find(t => t.id === site)
  if (!archer) return pad !== site ? {
    step: 1, site,
    text: tr('Нажмите на «+» в кольце. Отсюда видны два участка дороги.', 'Tap the circled +. A tower here can cover two stretches of road.'),
  } : {
    step: 2, target: '[data-type="archer"]',
    text: tr('Выберите Стрелка за 70 монет. Он сам атакует врагов в радиусе башни.', 'Choose Archer for 70 coins. It fires at enemies in range automatically.'),
  }
  if (!game.wave) return {
    step: 3, target: '#launch',
    text: tr('Оборона готова. Начните волну. Каждый прорыв отнимает жизни замка.', 'Your defences are ready. Start the wave. Each enemy that gets through costs lives.'),
  }
  if (!game.casts) {
    if (game.enemies.length < 3) return {
      step: 4, running: true,
      text: tr('Дождитесь группы. Не тратьте метеорит на одиночного врага.', 'Wait for a group. Save your Meteor for more than one enemy.'),
    }
    if (chosen !== 'meteor') return {
      step: 4, target: '#spell',
      text: tr('Враги собрались вместе. Нажмите «Метеорит». Время остановлено.', 'The enemies are grouped up. Tap Meteor. The battle is paused.'),
    }
    const middle = game.enemies[1]
    return {
      step: 4, aim: game.road.at(middle.d + middle.speed * .44),
      text: tr('Ударьте в кольцо. Метеорит летит с задержкой, цельтесь чуть вперёд.', 'Tap the ring. Meteor takes time to land, so aim a little ahead.'),
    }
  }
  if (!game.kills) return {
    step: 4, running: true,
    text: tr('Метеорит уже в пути!', 'Meteor incoming!'),
  }
  if (archer.mod) return {
    step: 6, running: true,
    text: tr('Башня усилена! Следите за вожаком. Сохраните все 20 жизней для трёх звёзд.', 'Tower upgraded! Watch the boss. Keep all 20 lives for three stars.'),
  }
  const maxLevel = archer.lvl === 3
  if (focus !== archer) return {
    step: maxLevel ? 6 : 5, site, tower: true,
    text: maxLevel
      ? tr('Нажмите на Стрелка, чтобы выбрать бонус.', 'Tap the Archer to choose a bonus.')
      : tr('За врагов дают монеты. Нажмите на своего Стрелка, чтобы усилить его.', 'Defeated enemies earn you coins. Tap your Archer to upgrade it.'),
  }
  return maxLevel ? {
    step: 6, target: '[data-mod="1"]',
    instruction: tr('Выберите любой бонус бесплатно. Сменить его нельзя.', 'Pick either bonus for free. Your choice is permanent.'),
  } : {
    step: 5, target: '#upgrade',
    instruction: archer.lvl === 1
      ? tr('Улучшите Стрелка. Продажа вернёт лишь 70% монет.', 'Upgrade the Archer. Selling only returns 70% of your coins.')
      : tr('Улучшите ещё раз. На уровне III откроется бонус.', 'Upgrade again. Level III unlocks a bonus.'),
  }
}

// Derive each prompt from the real first battle, including a restored save.
// Tapping, dragging and keyboard shortcuts all change the same state.
export function lesson(game, { pad, chosen, focus, page }) {
  if (game.level.index || game.wave > 3 || !['ready', 'wave'].includes(game.phase)) return null
  const trained = game.towers.filter(t => t.mod).length
  if (trained >= 2 && game.wave) return { done: true }
  const step = trained ? 6 : 5
  if (focus) {
    if (!game.wave || focus.mod || game.rank(focus.type) < 3) return null
    if (focus.lvl === 3) return {
      step, target: '[data-mod="1"]',
      instruction: tr('Выберите бесплатный бонус.', 'Choose a free bonus.'),
    }
    return {
      step, target: '#upgrade',
      instruction: game.gold < game.upgradePrice(focus)
        ? tr('Копите монеты за победы над врагами.', 'Defeat enemies to earn coins.')
        : tr('Улучшите башню до уровня III.', 'Upgrade this tower to level III.'),
    }
  }
  if (chosen === 'meteor') return {
    step: 4, aim: true,
    text: tr('Ударьте по дороге чуть впереди врагов.', 'Strike the road just ahead of the enemies.'),
  }
  if (!game.wave) {
    const free = id => !game.towers.some(t => t.id === id)
    const site = free(3) ? 3 : game.level.pads.findIndex((_, i) => free(i))
    if (chosen && site >= 0) return {
      step: 2, site,
      text: tr('Поставьте башню на площадку с «+».', 'Place your tower on a + pad.'),
    }
    if (pad >= 0 && game.gold >= game.price('archer')) return page === 0 ? {
      step: 2, target: '[data-type="archer"]',
      text: tr('Выберите «Стрелка». Он стреляет сам.', 'Choose Archer. It fires automatically.'),
    } : {
      step: 2, target: '#swapPrev',
      text: tr('Вернитесь к первому набору башен.', 'Go back to the first tower set.'),
    }
    const hasNewTower = game.towers.some(t => !game.level.built.some(([id]) => id === t.id))
    if (!hasNewTower && site >= 0 && game.gold >= game.price('archer')) return {
      step: 1, site,
      text: tr('Защитите замок! Нажмите «+» у дороги.', 'Defend the castle! Tap a + by the road.'),
    }
    return {
      step: 3, target: '#launch',
      text: tr('Начните волну. Не пропустите врагов к замку!', 'Start the wave. Keep enemies away from the castle!'),
    }
  }
  if (chosen || pad >= 0) return null
  if (game.wave === 1 && game.phase === 'wave' && !game.casts) return {
    step: 4, target: '#spell',
    text: tr('Нажмите «Метеорит», чтобы ударить по группе врагов.', 'Tap Meteor to hit a group of enemies.'),
  }
  const tower = game.towers.find(t => !t.mod && game.rank(t.type) === 3)
  if (!tower) return null
  if (tower.lvl < 3 && game.gold < game.upgradePrice(tower)) return {
    step,
    text: tr('За врагов дают монеты. Копите их на улучшения.', 'Defeat enemies to earn coins for upgrades.'),
  }
  return {
    step, site: tower.id, tower: true,
    text: trained
      ? tr('Усильте ещё одну башню до уровня III.', 'Upgrade one more tower to level III.')
      : tr('Нажмите на башню и улучшите её за монеты.', 'Tap a tower and spend coins to upgrade it.'),
  }
}

// Let a real attack land first. The second wind-up waits for the student,
// then the same aim check as the six-step lesson teaches the counterattack.
export function newRivalPractice(emit = () => {}, rival, seal = false, stasis = false) {
  const game = newPractice()
  game.rival = rival
  // A tier III tower near the gate must not end these drills before
  // the second cast, when the player learns to block.
  const nearGate = rival.id === 'cave' || rival.id === 'rust'
  game.drill = { health: rival.id === 'void' || nearGate ? 900 : 420 }
  // Start the low-health skills with a wounded boss. This lets the
  // student see the actual shield and healing pulses on the first cast.
  if (rival.tier >= 2) {
    game.drill.wounded = rival.finale === 3
    game.drill.health = rival.tier === 2 && rival.finale === 3 ? 600 :
      rival.tier === 3 && rival.finale === 0 ? 1050 : 800
  }
  if (stasis && rival.astral && !seal) game.drill.stasis = true
  if (seal && rival.power?.breakable) game.drill.seal = true
  const rule = rival.power?.rule
  if (rule?.scout) game.drill.scout = true
  if (rule?.health) game.drill.health = rule.health
  game.level = { ...game.level, name: rival.name }
  game.build(0, rival.id === 'spores' ? 'venom' : rival.id === 'glacier' || rule?.frost ? 'frost' : 'archer', true)
  game.build(3, 'cannon', true)
  game.build(rival.tier >= 2 ? 1 : 4, 'archer', true)
  // Keep the rockfall and corrosion targets clear of the duel panel
  // on short landscape screens. Pad 1 is beside the central cannon.
  if (nearGate) game.build(1, 'archer', true)
  const archer = rival.id === 'void' ? game.towers[2] : game.towers.at(-1)
  game.gold = 500
  game.upgrade(archer)
  game.upgrade(archer)
  if (game.drill.scout) {
    game.build(6, 'archer', true)
    game.upgrade(game.towers.at(-1))
    game.upgrade(game.towers.at(-1))
  }
  game.emit = emit
  return game
}
export function rivalLesson(game, { chosen }) {
  if (game.phase === 'won' || game.phase === 'lost') return null
  const d = game.duel, r = game.rival
  if (game.drill.seal) {
    if (!game.wave) return {step:1,target:'#launch',text:tr(
      'Начните волну. На этот раз пропустите удар, чтобы разбить печать метеоритом.',
      'Start the wave. Let the attack land, then break the seal with a meteor.')}
    if (!d || game.casts) return {step:4,running:true,text:game.drill.broken
      ? tr('Печать разбита! Башни закончат бой. Для короны нужен оберег.',
        'Seal broken! Let the towers finish. Use the ward to earn a crown.')
      : tr('Метеорит в пути.','Meteor incoming.')}
    if (!d.active || d.active > (r.finish ?? finaleFrames)) return {step:2,running:true,text:tr(
      'Следите за боссом. Когда появится печать, время остановится.',
      'Watch the boss. Time will stop when the seal appears.')}
    if (chosen!=='meteor') return {step:3,target:'#spell',text:tr(
      'Печать активна. Выберите метеорит, пока действует второе умение.',
      'The seal is active. Select Meteor during the second ability.')}
    const speed = d.enemy.speed * (r.power.speed?.(d,d.enemy,game) ?? 1)
    return {step:4,aim:game.road.at(d.enemy.d + speed*.44),text:tr(
      'Ударьте в кольцо. Босс должен попасть в область взрыва.',
      'Strike the ring. Catch the boss in the blast.')}
  }
  if (!game.wave) return {
    step: 1, target: '#launch',
    text: r.name + ' · ' + r.effect + tr(' Начните волну.', ' Start the wave.'),
  }
  if (!d || game.casts) return {
    step: 4, running: true,
    text: tr('Башни закончат бой. В кампании срывайте каждую атаку.', 'Let the towers finish. In the campaign, block every attack.'),
  }
  if (d.blocked) {
    if (chosen !== 'meteor') return {
      step: 4, target: '#spell',
      text: tr('Атака сорвана! Вы получили 25 монет. Выберите метеорит.', 'Attack blocked! You earned 25 gold. Select Meteor.'),
    }
    return {
      step: 4, aim: game.road.at(d.enemy.d + d.enemy.speed * 0.44),
      text: tr('Ударьте в кольцо перед владыкой.', 'Strike the ring just ahead of the lord.'),
    }
  }
  if (d.casts >= 2 && d.warning && game.drill.stasis) {
    if (d.warning>stasisStart) return {step:3,running:true,text:tr(
      'Дождитесь голубой зоны на шкале.','Wait for the blue band on the meter.')}
    return {step:3,target:'#ward',text:tr(
      'Нажмите «Оберег» или E. Стазис замедлит всех врагов на дороге. На эту атаку можно ответить только раз.',
      'Tap Ward or E to slow all enemies on the road. You can only answer once per attack.')}
  }
  if (d.casts >= 2 && d.warning && r.counter) {
    if (d.warning>r.counter) return {step:3,running:true,text:tr(
      'Дождитесь золотой зоны на шкале оберега.','Wait for the ward meter to reach the gold band.')}
    if (r.astral) return {step:3,target:'#ward',text:tr(
      'Нажмите «Оберег» или E. Золотой контрудар снимет до 4% здоровья босса.',
      'Tap Ward or E. A gold counter takes up to 4% of the lord’s health.')}
    return {step:3,target:'#ward',text:tr(
      'Сейчас! Нажмите «Оберег» или E. Контрудар снимет до 2% здоровья босса.',
      'Now! Tap Ward or E to reflect up to 2% of the boss’s health.')}
  }
  if (d.casts >= 2 && d.warning) return {
    step: 3, target: '#ward',
    text: tr('Время остановлено. Нажмите «Оберег» или E, пока идёт отсчёт.', 'Time is paused. Tap Ward or press E during the countdown.'),
  }
  return {
    step: 2, running: true,
    text: r.tier && d.active ? (d.active > (r.finish ?? finaleFrames) ? r.start : r.end) :
      d.casts && !d.warning ? r.tip :
      tr('Посмотрите первую атаку. Оберег опробуем на следующей.', 'Watch the first attack. We’ll use the ward on the next one.'),
  }
}
