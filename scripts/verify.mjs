import { spawnSync } from 'node:child_process'

// Windows cmd can truncate a long inherited PATH in nested npm scripts.
// A developer may provide a short tool path just for this process tree.
if (process.env.RG_VERIFY_PATH) process.env.PATH = process.env.RG_VERIFY_PATH
for (const stage of ['check','verify:release']) {
  const result = spawnSync(process.execPath,[process.env.npm_execpath,'run',stage],{stdio:'inherit'})
  if (result.error) throw result.error
  if (result.status !== 0) process.exit(result.status ?? 1)
}
