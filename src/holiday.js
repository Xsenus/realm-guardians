import { productIds } from './products.js'

// One-off campaign. End is exclusive and uses Moscow time regardless of device zone.
export const from = Date.parse('2026-12-12T00:00:00+03:00')
export const until = Date.parse('2027-01-01T00:00:00+03:00')
export function inSeason(now) {
  return now >= from && now < until
}
export function holiday(sdk) {
  if (sdk?.vkEmbedded) return false
  let now
  try {
    now = sdk?.serverTime?.()
  } catch {}
  return inSeason(Number.isFinite(now) ? now : Date.now())
}
export const goldPrice = (regular, sale) => (sale ? (regular * 4) / 5 : regular)
// Used only to verify the seasonal label. Payment prices always come from the SDK.
export const listPrice = {
  no_ads: 150,
  royal_treasury: 100,
  reserve_100: 10,
  reserve_500: 40,
  reserve_1500: 95,
  reserve_4000: 230,
}
export function seasonalProduct(p) {
  return (
    Object.hasOwn(listPrice, p.id) &&
    p.priceCurrencyCode === 'YAN' &&
    Number(p.priceValue) === goldPrice(listPrice[p.id], true)
  )
}

export function seasonalCatalog(catalog) {
  return (
    catalog.length === productIds.length &&
    productIds.every((id) => catalog.some((p) => p.id === id && seasonalProduct(p)))
  )
}
