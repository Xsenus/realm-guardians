import { tr } from './locale.js'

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
