import { execFileSync } from 'node:child_process'

execFileSync(process.execPath, ['node_modules/vite/bin/vite.js','build','--mode','android'], {
  env:{ ...process.env, RG_ANDROID_SHOP:'1' }, stdio:'inherit',
})
