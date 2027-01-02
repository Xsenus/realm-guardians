// Reference strategies used by the balance tests, not loaded in the game.
const plans = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 1, 16, 14, 3, 16, 15, 3, 16, 14, 15, 3, 17, 14, 16, 14, 17, 14, 16, 16, 17, 9, 14, 16, 16, 15, 16, 18, 16, 14, 16, 14, 14, 14, 1, 17, 16, 14, 17, 14, 14, 14, 14, 18, 17, 6, 15, 17, 14, 16, 14, 15, 14, 17, 14, 14, 14, 14, 18, 14, 18, 16, 3, 17, 18, 17, 16, 16, 14, 17, 16, 22, 16, 22, 20, 16, 16, 17, 16, 6, 21, 19, 18, 22, 16, 6, 18, 20, 17, 17]
export default plans
// Alternate layouts for harder final waves, keyed by displayed map number.
const changes = { 62: 21, 75: 23, 77: 20, 78: 14, 82: 24, 85: 21, 87: 18, 89: 14, 90: 25, 93: 21, 95: 21, 97: 26, 99: 21 }
export const legendPlans = plans.map((style,i) => changes[i + 1] ?? style)

const titans = { 77:22, 85:27, 92:21 }
const dragons = { 77:22, 78:16, 83:17, 85:28 }
export const trialPlans = [plans,legendPlans,...[titans,dragons].map(layout =>
  legendPlans.map((style,i) => layout[i+1] ?? style))]
