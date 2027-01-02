// Shared by the local test suite and the original-media renderers.
import { chromium } from 'playwright-core'
import { existsSync } from 'node:fs'
import { join } from 'node:path'

export function launchBrowser(args = [], { chromiumSandbox } = {}) {
  const executablePath = process.env.CHROMIUM || process.env.CHROMIUM_PATH ||
    (existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined)
  return chromium.launch({ executablePath: executablePath === 'bundled' ? undefined : executablePath, args, chromiumSandbox })
}

// Only fulfill requests for this test's local origin. No real SDK/network fallback.
export async function serveBuild(page, origin, root, errors, sdk) {
  await page.route('**/*', (route) => {
    const url = new URL(route.request().url())
    if (url.origin !== origin) {
      errors.push('Unexpected external origin ' + url.origin)
      return route.abort()
    }
    if (sdk && url.pathname === '/sdk.js')
      return route.fulfill({ contentType: 'text/javascript', body: sdk })
    return route.fulfill({ path: join(root, url.pathname) })
  })
}
