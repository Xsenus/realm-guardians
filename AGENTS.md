# Стражи рубежа

Область — весь репозиторий. Версия и команды — в `package.json`. Перед правкой проверь `git status -sb` и текущий diff. Состояние работы — ветка, задача или PR и результаты проверок. Для параллельных задач раздели файлы и используй отдельные worktree. Передай следующему исполнителю ветку, SHA, изменённые контракты, проверки и остаток работы.

| Задача | С чего начать | Узкая проверка |
| --- | --- | --- |
| Волны, башни, экономика | src/game.js, campaign.js, routes.js | node --test test/towers.test.js |
| Возврат в бой и прогресс | src/save.js, progress.js, account.js | node --test test/save.test.js test/campaign.test.js |
| SDK, покупки и цены | src/platform.js, account.js, ads.js, holiday.js, market.js | node --test test/account.test.js test/ads.test.js test/holiday.test.js |
| Интерфейс, 3D, звук | src/main.js, scene.js, fx.js, magic.js, audio.js | npm run build && npm run test:campaign |
| Сборка | vite.config.js, scripts/archives.py, package.py, yandex.py | npm run test:packaging |

- Для чистой копии выполни `npm ci`. Быстрая проверка — `npm run check`. Перед выпуском — `npm run verify`. Среда, генераторы и ревью описаны в README.
- Сохрани шаг 1/60 с, совместимость сохранений, ключи SDK и ID товаров. Не используй боевые платежи. Публикация требует отдельного поручения.
- Открывай нужный раздел docs/TECHNICAL.md по задаче. Не редактируй вручную dist, release, src/maps.js, docs/strategies.html и SHA256SUMS.txt. Ветка downloads содержит отдельную историю архивов.
