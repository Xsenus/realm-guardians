// Fresh Chromium profile. Set the browser preference, then verify the actual CSS pixel ratio.
import { chromium } from 'playwright-core'
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import assert from 'node:assert/strict'
import { serveBuild } from './browser.mjs'

const temp = mkdtempSync(join(tmpdir(),'rg-zoom-'))
const defaultProfile = join(temp,'Default')
mkdirSync(defaultProfile)
const zoom = Math.log(1.25)/Math.log(1.2)
writeFileSync(join(defaultProfile,'Preferences'),JSON.stringify({
  partition:{default_zoom_level:{x:zoom}},profile:{default_zoom_level:zoom},
}))
const executable = process.env.CHROMIUM || process.env.CHROMIUM_PATH ||
  (existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined)
let context
try {
  context = await chromium.launchPersistentContext(temp,{
    executablePath: executable === 'bundled' ? undefined : executable,
    args:['--enable-unsafe-swiftshader','--window-size=1440,900'],viewport:null,
  })
  const page = context.pages()[0]
  const errors = []
  page.setDefaultTimeout(60000)
  page.on('pageerror',e=>errors.push(e.message))
  await serveBuild(page,'https://zoom.test','dist',errors)
  const start = Date.now()
  await page.goto('https://zoom.test/index.html')
  await page.locator('#boot').waitFor({state:'detached'})
  const ms = Date.now()-start
  const [width,height,ratio,content] = await page.evaluate(()=>
    [innerWidth,innerHeight,devicePixelRatio,document.documentElement.scrollWidth])
  assert.equal(ratio,1.25)
  assert.equal(width,content)
  mkdirSync('test-results',{recursive:true})
  await page.screenshot({path:'test-results/zoom.jpg'})
  await page.locator('.home .primary').click()
  await page.locator('#launch').click()
  await page.locator('#pause').click()
  await page.getByRole('button',{name:'Главное меню'}).click()
  await page.getByRole('button',{name:/Продолжить бой/}).waitFor()
  assert.deepEqual(errors,[])
  console.log('PASS Chromium 125%, menu, launch, pause, return', {width,height,ratio,ms})
} finally {
  await context?.close()
  rmSync(temp,{recursive:true,force:true})
}
