// Local production bundle. The clock drives the normal game loop. Collect
// submission time separately from the readback fence on the WebGL canvas.
import { launchBrowser, serveBuild } from './browser.mjs'
import { run } from './strategy.mjs'
import plans from './plans.mjs'
import { snapshot } from '../src/save.js'
import assert from 'node:assert/strict'
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs'

mkdirSync('test-results', { recursive: true })
const browser = await launchBrowser([], { chromiumSandbox: true })
try {
  for (const index of [4, 99]) {
    const file = 'test-results/stress-' + index + '.json'
    let data
    if (process.argv.includes('--reuse') && existsSync(file)) data = JSON.parse(readFileSync(file))
    else {
      run(index, plans[index], true, null, g => {
        if (g.duel && g.enemies.length > (data?.enemies.length ?? 0)) data = snapshot(g)
      })
      writeFileSync(file, JSON.stringify(data))
    }
    const p = await browser.newPage({ viewport: { width: 960, height: 540 }, reducedMotion: 'reduce' })
    const errors = []
    p.on('pageerror', e => errors.push(e.message))
    p.on('console', m => { if (m.type() === 'error') errors.push(m.text()) })
    await serveBuild(p, 'https://bench.test', 'dist', errors)
    await p.addInitScript(saved => {
      Date.now = () => Date.UTC(2027, 0, 3)
      localStorage.setItem('realm-battle-v1', JSON.stringify(saved))
      localStorage.setItem('realm-stars', JSON.stringify(Array(saved.index).fill(3)))
      localStorage.setItem('realm-muted', '1')
      const queue = []
      window.requestAnimationFrame = f => queue.push(f)
      let calls = 0, triangles = 0
      const proto = WebGL2RenderingContext.prototype
      for (const name of ['drawArrays','drawElements','drawArraysInstanced','drawElementsInstanced']) {
        const original = proto[name]
        proto[name] = function (...args) {
          calls++
          triangles += args[name.includes('Arrays') ? 2 : 1] / 3 * (name.endsWith('Instanced') ? args.at(-1) : 1)
          return original.apply(this, args)
        }
      }
      window.benchmark = () => {
        const gl = document.querySelector('#game').getContext('webgl2')
        const pixel = new Uint8Array(4)
        const results = []
        let time = performance.now()
        document.querySelector('.pause .primary').click()
        for (let i = 0; i < 68; i++) {
          const begin = performance.now()
          time += 1000 / 60
          calls = triangles = 0
          for (const callback of queue.splice(0)) callback(time)
          const sent = performance.now()
          gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel)
          if (i >= 8) results.push({ calls, triangles, submit: sent - begin, fenced: performance.now() - begin })
        }
        const percentile = (field, n) => +results.map(r => r[field]).sort((a,b) => a-b)[Math.ceil(n * results.length)-1].toFixed(2)
        return { calls: percentile('calls', .5), triangles: percentile('triangles', .5),
          cpuMedianMs: percentile('submit', .5), cpuP95Ms: percentile('submit', .95),
          fencedMedianMs: percentile('fenced', .5), glError: gl.getError() }
      }
    }, data)
    await p.goto('https://bench.test/index.html')
    await p.waitForSelector('#boot', { state: 'detached' })
    const result = await p.evaluate(() => window.benchmark())
    console.log(JSON.stringify({ map: index + 1, enemies: data.enemies.length, towers: data.towers.length, ...result }))
    assert.ok(result.calls > 0 && result.glError === 0)
    assert.deepEqual(errors, [])
    await p.close()
  }
} finally {
  await browser.close()
}
