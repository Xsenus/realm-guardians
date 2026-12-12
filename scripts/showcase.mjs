// Reinvest the real sell prices of existing towers on map 21. No grants.
export function showcase(g) {
  if (g.level.index !== 20) return
  while (g.towers.length) g.sell(g.towers[0])
  for (const [id, type] of [
    [0, 'salute'],
    [2, 'moon'],
    [3, 'prism'],
    [6, 'chrono'],
  ]) {
    if (!g.build(id, type)) throw new Error('Insufficient showcase funds')
  }
  for (const t of g.towers) g.upgrade(t)
  for (const t of g.towers) if (g.upgrade(t)) g.specialize(t, 1)
}
