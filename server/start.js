import { identityConfig } from './identity.js'
import { paymentConfig } from './checkout.js'
import { androidConfig } from './rustore.js'
import pg from 'pg'
import { configuration, requireThat } from './auth.js'
import { gameServer } from './http.js'
import { publicDetails } from './web.js'

async function start() {
  const config = configuration(process.env)
  config.providers = process.env.RG_PUBLIC_LOGIN === 'yes' ? identityConfig(process.env) : {}
  config.publisher = publicDetails(process.env, Object.keys(config.providers).length > 0)
  config.vkAge = process.env.RG_VK_AGE?.trim()
  requireThat(!config.vkAge || /^(0|6|12|16|18)\+$/.test(config.vkAge))
  config.payment = paymentConfig(process.env)
  config.android = androidConfig(process.env,config)
  const { PGUSER, PGDATABASE, PGHOST, PGPORT, PORT = '8080' } = process.env
  requireThat(PGUSER && PGUSER !== 'postgres' && PGDATABASE && PGHOST && PGPORT)
  const pool = new pg.Pool({ max: 12, connectionTimeoutMillis: 3000, statement_timeout: 4000 })
  pool.on('error', () => console.error('Database connection lost'))
  await pool.query('SELECT player,vk_epoch,vk_storage,vk_migrate_local,vk_consent,vk_accepted_at FROM guardians.players LIMIT 0')
  const { rows:[rights] } = await pool.query("SELECT has_function_privilege('guardians.erase_vk_profile(text,uuid)','EXECUTE') AS allowed")
  requireThat(rights.allowed)
  const server = gameServer(pool, config)
  server.listen(Number(PORT), '127.0.0.1', () => console.log('Game listening on loopback. Payments ' + config.mode))
  const stop = () => server.close(() => pool.end())
  process.once('SIGINT', stop)
  process.once('SIGTERM', stop)
}
start().catch(() => {
  console.error('Cannot start game. Check server configuration and database access.')
  process.exitCode = 1
})
