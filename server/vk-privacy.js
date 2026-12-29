import { createHash, randomUUID } from 'node:crypto'
import { issueToken, requireThat } from './auth.js'
import { load, transaction } from './store.js'

export function notice({ publisher = {}, vkAge }) {
  const { operator, contact } = publisher
  requireThat(operator && contact && (!vkAge || /^(0|6|12|16|18)\+$/.test(vkAge)),503)
  const details = {
    operator, contact, age:vkAge || '',
    terms: [
      '«Стражи рубежа» — игра о защите крепости. Для игры в ВКонтакте нужен запуск из приложения VK. Отдельная регистрация не требуется.',
      'Оператор предоставляет право лично играть в приложении. Запрещены вмешательство в работу игры, автоматическая накрутка результатов и перепродажа игровых предметов.',
      'Если доступны покупки, цена в голосах и состав товара показаны до подтверждения в окне VK. Покупки привязаны к этому игровому профилю. Награда за рекламу выдаётся после завершённого просмотра.',
      'Если возникла проблема с доступом, покупкой или возвратом, обратитесь в поддержку. Для поиска платежа укажите номер заказа. Никогда не отправляйте пароль или код входа.',
      'Удаление профиля необратимо. Вместе с прогрессом исчезает доступ к резерву и покупкам этого профиля. Удаление само по себе не оформляет возврат. Права по закону сохраняются.',
    ],
    privacy: [
      'При загрузке сервер получает технические данные соединения, включая IP-адрес, для доставки игры и ограничения частоты запросов. Платформа передаёт приложению параметры запуска.',
      'После согласия игра отправляет подписанные параметры запуска своему серверу для проверки входа. Оператор связывает идентификаторы приложения и игрока VK с версией и временем согласия, прогрессом, резервом, переводами и заказами.',
      'Сохранения на сервере нужны для продолжения боя на другом устройстве. На устройстве также хранится копия прогресса. Имя из профиля остаётся на устройстве. Доступ к сообщениям, контактам и геопозиции не нужен.',
      'Показы рекламы и платежи, если они доступны, проходят через VK по правилам платформы. Игра обрабатывает номер и статус заказа, товар и цену для выдачи покупки, сверки и возвратов. Данные банковской карты игра не получает.',
      'Профиль хранится до удаления. Для отзыва согласия откройте «Профиль» → «Мои данные» → «Удалить профиль» или напишите в поддержку. Там же можно запросить доступ к данным и исправление ошибок.',
      'При удалении сервер стирает игровой профиль и историю переводов, отвязывает оплаченные заказы и очищает локальную копию на этом устройстве. Сведения о платежах сохраняются для учёта и возвратов. На других устройствах очистите данные игры в браузере. Копии в резервных архивах удаляются при их плановой ротации.',
    ],
  }
  const version = 'vk-1-' + createHash('sha256').update(JSON.stringify(details)).digest('hex').slice(0,16)
  return { ...details, version }
}

const esc = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
export function documentPage(config,name) {
  const data = notice(config)
  const title = name === 'terms' ? 'Пользовательское соглашение' : 'Политика конфиденциальности'
  return `<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title} · Стражи рубежа</title><style>body{max-width:44rem;margin:auto;padding:1rem;font:17px/1.6 system-ui;overflow-wrap:anywhere;color:#102543}h1{font-size:1.6rem;line-height:1.2}</style>
<main>Стражи рубежа · ВКонтакте ${data.age}<h1>${title}</h1>
<p>Оператор — ${esc(data.operator)}<br>Поддержка — ${esc(data.contact)}</p>
${data[name].map(line=>'<p>'+esc(line)+'</p>').join('')}<small>Редакция ${data.version}</small></main></html>`
}

// A single per-player lock covers new sessions, revocation and all profile mutations.
// Callback workers lock orders independently. No remote calls in this transaction.
export function withProfile(pool,config,user,work,accept = false) {
  if (user.network !== 'vk') return work(pool)
  return transaction(pool,async db => {
    await db.query('SELECT pg_advisory_xact_lock(hashtextextended($1,0))',[user.player])
    const { rows:[row] } = await db.query('SELECT vk_epoch,vk_consent,vk_storage,vk_migrate_local FROM guardians.players WHERE player=$1',[user.player])
    const version = notice(config).version
    if (!accept) requireThat(user.epoch && user.epoch === row?.vk_epoch && row.vk_consent === version,401)
    return work({ query:db.query.bind(db) },row,version)
  })
}

export function acceptProfile(pool,config,user,consent) {
  requireThat(consent === notice(config).version,428)
  return withProfile(pool,config,user,async (db,row,version) => {
    const initial = await load(db,user)
    // Renew authorization independently of the profile's local storage.
    // A legacy profile may still have a different save on another device.
    const renew = !row?.vk_epoch || row.vk_consent !== version
    const epoch = renew ? randomUUID() : row.vk_epoch
    const storageEpoch = row?.vk_storage || row?.vk_epoch || epoch
    const migrateLocal = Boolean(row && (!row.vk_epoch || row.vk_migrate_local))
    if (renew || !row.vk_storage) {
      await db.query(`UPDATE guardians.players SET vk_epoch=$2,vk_consent=$3,vk_accepted_at=now(),
        vk_storage=$4,vk_migrate_local=$5 WHERE player=$1`,[user.player,epoch,version,storageEpoch,migrateLocal])
    }
    return { ...initial, epoch, storageEpoch, migrateLocal,
      token:issueToken(config,user,epoch), contact:config.publisher.contact }
  },true)
}

export async function eraseProfile(db,user,data) {
  requireThat(user.network === 'vk' && user.epoch && data.confirm === user.epoch,403)
  const { rows:[row] } = await db.query('SELECT guardians.erase_vk_profile($1,$2) AS removed',[user.player,user.epoch])
  requireThat(row.removed,409)
  return { removed:true }
}

export function profileLimit(clock = Date.now) {
  const counts = new Map()
  let next = clock() + 60_000
  return (user,session = false) => {
    if (user.network !== 'vk') return
    const now = clock()
    if (now >= next) { counts.clear(); next = now + 60_000 }
    const key = (session ? 'open:' : 'play:') + user.player
    const n = counts.get(key) || 0
    requireThat(n < (session ? 30 : 180) && (n || counts.size < 100000),429)
    counts.set(key,n+1)
  }
}
