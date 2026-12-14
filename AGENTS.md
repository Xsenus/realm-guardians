# Стражи рубежа

Область — весь репозиторий. Версия и команды — в `package.json`. Перед правкой проверь `git status -sb` и текущий diff. Состояние работы — ветка, задача или PR и результаты проверок. Для параллельных задач раздели файлы и используй отдельные worktree. Передай следующему исполнителю ветку, SHA, изменённые контракты, проверки и остаток работы.

| Задача | С чего начать | Узкая проверка |
| --- | --- | --- |
| Волны, башни, экономика | src/game.js, campaign.js, routes.js | node --test test/towers.test.js |
| Возврат в бой и прогресс | src/save.js, progress.js, account.js | node --test test/save.test.js test/campaign.test.js |
| SDK, покупки и цены | src/platform.js, account.js, ads.js, holiday.js, market.js | node --test test/account.test.js test/ads.test.js test/holiday.test.js |
| ВК, ОК, веб-профили | src/vk.js, vk-account.js, web-login.js, web-market.js, server/auth.js, http.js, store.js, web.js, identity.js | node --test test/vk-launch.test.js и npm run vk && npm run test:vk |
| Заказы сайта и чеки | server/checkout.js, receipts.js, robokassa.js, schema.sql, grants.sql | Интеграционный тест по docs/VK.md на выделенной тестовой БД |
| Интерфейс, 3D, звук | src/main.js, scene.js, fx.js, magic.js, audio.js | npm run build && npm run test:campaign |
| Сборка | vite.config.js, scripts/archives.py, package.py, yandex.py, vk.py | npm run test:packaging |

- Для чистой копии выполни `npm ci`. Быстрая проверка — `npm run check`. Перед выпуском — `npm run verify`. Среда, генераторы и ревью описаны в README.
- Сохрани шаг 1/60 с, совместимость сохранений, ключи SDK и ID товаров. Не используй боевые платежи. Публикация требует отдельного поручения.
- Открывай нужный раздел docs/TECHNICAL.md по задаче. Не редактируй вручную dist, release, src/maps.js, docs/strategies.html и SHA256SUMS.txt. Ветка downloads содержит отдельную историю архивов.

- Для изменений серверной части отдельно запускай `npm run test:vk:server` после `npm run vk` только с выделенной тестовой БД и ограниченной ролью. Не подключайся к рабочей БД. В `npm run verify` этот тест не входит.
- При изменении комплектации сверь списки файлов в scripts/package.py и scripts/release-test.mjs. Для новых публичных полей указывай имена настроек в docs/VK.md без реальных контактов, логинов, ключей и запросов пользователей.
