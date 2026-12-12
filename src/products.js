// Only product identities and benefits live in the client. Prices and
// currency are resolved by Yandex. Keep old IDs stable across releases.
export const packs = { reserve_100: 100, reserve_500: 500, reserve_1500: 1500, reserve_4000: 4000 }
export const quantity = (id) => (Object.hasOwn(packs, id) ? packs[id] : 0)
export const productIds = ['no_ads', 'royal_treasury', ...Object.keys(packs)]
