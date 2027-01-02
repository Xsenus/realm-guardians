// Reference strategies used by the balance tests, not loaded in the game.
const plans = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 1, 16, 14, 3, 16, 15, 3, 16, 14, 15, 3, 17, 14, 16, 14, 17, 14, 16, 16, 17, 9, 14, 16, 16, 15, 16, 18, 16, 14, 16, 14, 14, 14, 1, 17, 16, 14, 17, 14, 14, 14, 14, 18, 17, 6, 15, 17, 14, 16, 14, 15, 14, 17, 14, 14, 14, 14, 18, 14, 18, 16, 3, 17, 18, 17, 16, 16, 14, 17, 16, 22, 16, 22, 20, 16, 16, 17, 16, 6, 21, 19, 18, 22, 16, 6, 18, 20, 17, 17]
export default plans
// Alternate layouts for harder final waves, keyed by displayed map number.
const changes = { 62: 21, 75: 23, 77: 20, 78: 14, 82: 24, 85: 21, 87: 18, 89: 14, 90: 25, 93: 21, 95: 21, 97: 26, 99: 21 }
export const legendPlans = plans.map((style,i) => changes[i + 1] ?? style)

const titans = { 77:22, 85:27, 92:21 }
const dragons = { 77:22, 78:16, 83:17, 85:28 }
const spiders = { ...dragons, 73:16, 78:27, 88:25 }
const phoenixes = { ...dragons, 62:27, 64:21, 75:28, 78:27, 79:21, 88:25 }
const mages = { ...phoenixes, 40:17, 73:16, 89:22, 90:29, 92:24, 95:22 }
const clans = [
  { ...mages, 62:30 },
  { ...mages, 62:30, 98:25 },
  { ...mages, 94:24, 100:21 },
  { ...mages, 62:30, 90:31, 94:24 },
  { ...mages, 52:20, 62:30, 70:21, 84:26, 85:32, 87:26, 94:24, 95:24, 100:21 },
  { ...mages, 5:33, 62:30, 65:22, 70:24, 73:17, 79:24, 83:21, 85:32, 87:26, 94:24, 98:25, 100:21 },
  { ...mages, 5:33, 62:30, 65:22, 70:24, 73:17, 79:24, 83:21, 84:26, 87:26, 90:31, 94:24, 95:24, 98:25, 100:21 },
  { ...mages, 5:33, 8:33, 62:34, 65:22, 70:24, 73:17, 78:16, 79:24, 83:21, 84:35, 85:32, 87:26, 88:36, 90:31, 92:37, 94:24, 98:25, 100:21 },
]
const daylight = { ...clans[7], 32:40, 40:36, 47:32, 48:40, 52:40, 53:40, 58:40, 62:42, 63:37, 65:26, 73:21, 74:40, 75:46, 77:26, 78:41, 80:21, 82:37, 85:45, 88:40, 89:44, 90:39, 93:43, 94:37, 95:24, 99:40 }
const eclipse = [
  { ...daylight, 99:21 },
  daylight,
  daylight,
  daylight,
  daylight,
  daylight,
  daylight,
  daylight,
  { ...daylight, 100:38 },
  { ...daylight, 100:38 },
  daylight,
  daylight,
  { ...daylight, 100:38 },
  daylight,
  { ...daylight, 62:34 },
  { ...daylight, 40:40, 48:14, 62:34 },
]
// Precise counters cover the extra health. Only maps 78 and 99 need
// different placements from the previous series.
const elements = Array.from({length:32},(_,i)=>({
  ...eclipse.at(-1), 78:i<17?28:i<28?27:40, 99:i===31?40:21,
}))
const astral = Array.from({length:64},(_,i)=>({...elements.at(-1),99:i<55?17:40}))
const layouts = [titans,dragons,spiders,spiders,phoenixes,mages,...clans,...eclipse,...elements,...astral]
export const trialPlans = [plans,legendPlans,...layouts.map(layout =>
  legendPlans.map((style,i) => layout[i+1] ?? style))]
