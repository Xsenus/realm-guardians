// Стратегия для SDK, где setData может заменить документ целиком.
// Данные других выпусков не переносим в игровой объект и не удаляем при сохранении.
const interval = 300000
function slot(queue, n, checkOnly = false) {
  const now = performance.now()
  while (queue.length && now - queue[0] >= interval) queue.shift()
  if (queue.length + n > 100) throw Error('Player request limit')
  if (!checkOnly) queue.push(now)
}
function documentCopy(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw Error('Invalid player data')
  return JSON.parse(JSON.stringify(value))
}
function equal(a, b) {
  if (a === b) return true
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) !== Array.isArray(b)) return false
  const keys = Object.keys(a)
  return keys.length === Object.keys(b).length && keys.every(k => Object.hasOwn(b, k) && equal(a[k], b[k]))
}

// Метка хранит только случайный номер версии. Браузер без доступа к ней
// допускает одну пишущую страницу до её закрытия, чтобы не записать старый кэш SDK.
function browserGuard(name) {
  const key = name + ':document-revision'
  let storage, locks, lease, writable = false
  const isPage = typeof window !== 'undefined' && typeof window.addEventListener === 'function'
  try { locks = globalThis.navigator?.locks } catch {}
  function enter() {
    try {
      storage = globalThis.localStorage
      if (storage) {
        storage.getItem(key)
        // Проверяем запись и при существующей метке, не меняя чужую версию.
        const probe = key + ':probe:' + crypto.randomUUID()
        storage.setItem(probe, '1')
        storage.removeItem(probe)
      }
    } catch {
      storage = undefined
    }
    if (!isPage || !locks?.request) {
      // A revision marker alone cannot serialize overlapping SDK writes.
      writable = !isPage
      return Promise.resolve()
    }
    // У других страниц с доступной меткой может быть общая блокировка.
    // Без метки требуется единоличное владение до уничтожения контекста.
    return new Promise((resolve) => {
      const options = { mode: storage ? 'shared' : 'exclusive', ifAvailable: true }
      locks.request(key + ':session', options, lock => {
        writable = !!lock
        resolve()
        if (!lock) return
        // Блокировку освобождает браузер при уничтожении документа. Событие
        // pagehide ещё допускает финальное сохранение и возврат из BFCache.
        return new Promise(() => {})
      }).catch(() => { writable = false; resolve() })
    })
  }
  return {
    get writable() { return writable },
    async exclusive(task) {
      await (lease ??= enter())
      return locks?.request && isPage ? locks.request(key, task) : task()
    },
    initialize() {
      // Пустая метка после очистки хранилища не должна совпасть с первой версией.
      if (storage && !storage.getItem(key)) storage.setItem(key, crypto.randomUUID())
    },
    mark: () => storage?.getItem(key),
    advance() {
      if (!writable) throw Error('Reopen player profile in one tab')
      if (storage) storage.setItem(key, crypto.randomUUID())
    }
  }
}



export function documentPlayers(sdk, name, { guard = browserGuard(name), timeout = 3200, active = () => true, progressKey, conflict = () => {} } = {}) {
  let generation = 0, tail = Promise.resolve()
  const reads = [], writes = []
  return async () => {
    const turn = ++generation
    // Брать игрока под тем же замком, что и запись. Иначе новая вкладка
    // может запомнить свежую метку и старый кэш ещё не завершившегося заказа.
    let revision
    const raw = await guard.exclusive(() => {
      guard.initialize?.()
      revision = guard.mark()
      return sdk.getPlayer()
    })
    const uid = raw.getUniqueID?.()
    const authorized = raw.isAuthorized?.()
    if (authorized && !uid) throw Error('Player ID missing')
    let snapshot, uncertain, frozen = false
    function requireCurrent() {
      if (frozen || turn !== generation || !active() || uid !== raw.getUniqueID?.() ||
          authorized !== raw.isAuthorized?.())
        throw Error('Reopen player profile')
      if (guard.mark() !== revision) {
        frozen = true
        conflict()
        throw Error('Cloud profile changed')
      }
    }
    function run(work) {
      let timer
      const perform = () => {
        requireCurrent()
        return work()
      }
      const job = tail.then(() => guard.exclusive(perform))
      tail = job.catch(() => {})
      // Тайм-аут SDK не отменяет уже переданную запись. Не запускать поверх неё следующую.
      const deadline = new Promise((_, reject) => {
        timer = setTimeout(() => {
          frozen = true
          reject(Error('Player operation timed out'))
        }, timeout)
      })
      return Promise.race([job, deadline]).finally(() => clearTimeout(timer))
    }
    async function readFull() {
      const data = documentCopy(await raw.getData())
      requireCurrent()
      // Потерян ответ обычной записи. Разрешаем повтор после сверки всего документа.
      if (uncertain && equal(uncertain, data)) snapshot = data
      uncertain = undefined
      if (snapshot && !equal(snapshot, data)) {
        frozen = true
        conflict()
        throw Error('Cloud profile changed')
      }
      snapshot = data
      return data
    }
    const player = {
      get writable() {
        if (guard.writable === false || typeof raw.setData !== 'function') return false
        try { requireCurrent(); return true } catch { return false }
      },
      getUniqueID: () => uid,
      isAuthorized: () => authorized,
      getName: () => raw.getName?.(),
      getData: keys => run(async () => {
        slot(reads, 1)
        const data = await readFull()
        return structuredClone(keys === undefined ? data : Object.fromEntries(
          keys.filter(k => Object.hasOwn(data, k)).map(k => [k, data[k]])
        ))
      })
    }
    if (typeof raw.setData === 'function') {
      player.setData = (data, flush, validate) => {
        const update = documentCopy(data)
        return run(async () => {
          const single = progressKey && Object.hasOwn(update, progressKey) && Object.keys(update).length === 1
          if (!single) slot(reads, 2, true)
          slot(reads, 1)
          const before = await readFull()
          if (validate && (await validate(structuredClone(before))) === false) return
          requireCurrent()
          const next = { ...before, ...update }
          // Для единственного слота партии хватает проверки перед записью.
          // При нескольких слотах обязательно перечитать и сверить весь документ.
          const simple = single && Object.keys(next).length === 1
          if (single && !simple) slot(reads, 1, true)
          if (new TextEncoder().encode(JSON.stringify(next)).length > 200000) throw Error('Player data too large')
          slot(writes, 1)
          guard.advance()
          revision = guard.mark()
          try {
            await raw.setData(structuredClone(next), flush)
            requireCurrent()
            if (!simple) {
              slot(reads, 1)
              const actual = documentCopy(await raw.getData())
              requireCurrent()
              if (!equal(next, actual)) throw Error('Unconfirmed player write')
            }
            snapshot = next
          } catch (error) {
            if (simple) uncertain = next
            else frozen = true
            throw error
          } finally {
            // Вторая метка инвалидирует клиентов, открывшихся во время запроса без Web Locks.
            guard.advance()
            revision = guard.mark()
          }
        })
      }
    }
    return player
  }
}
