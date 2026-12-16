import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { launchBrowser } from './browser.mjs'

const vector = readFileSync('android/app/src/main/res/drawable/realm_icon.xml', 'utf8')
const paths = [...vector.matchAll(/<path\s+([^>]+)\/>/g)].map(([, attributes]) => {
  const value = name => attributes.match(new RegExp('android:' + name + '="([^"]+)"'))?.[1]
  return '<path d="' + value('pathData') + '" fill="' + value('fillColor') +
    '" stroke="' + (value('strokeColor') ?? 'none') + '" stroke-width="' + (value('strokeWidth') ?? '0') + '"/>'
})
assert.equal(paths.length, 3)
const offsetX = vector.match(/android:translateX="([0-9.]+)"/)?.[1]
const offsetY = vector.match(/android:translateY="([0-9.]+)"/)?.[1]
assert.ok(offsetX && offsetY)
const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="512" height="512">' +
  paths[0] + '<g transform="translate(' + offsetX + ' ' + offsetY + ')">' + paths.slice(1).join('') + '</g></svg>'
const browser = await launchBrowser()
try {
  const page = await browser.newPage({ viewport: { width: 512, height: 512 } })
  await page.setContent('<body style="margin:0">' + svg)
  await page.screenshot({ path: 'promo/rustore/icon.png', omitBackground: false })
} finally {
  await browser.close()
}
