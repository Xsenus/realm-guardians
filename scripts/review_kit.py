"""Assemble a LOCAL review folder from an explicit list. Never fill release-only slots with demos."""
import argparse
import csv
import json
from pathlib import Path
import subprocess
from zipfile import ZipFile

from archives import ROOT, read_file, write_zip, manifest
from preflight import read, verify
from publication import CHANNELS, initialize, report


def clips(folder):
    folder.mkdir(exist_ok=True, parents=True)
    for name, seconds in [('promo', 15), ('highlight', 11)]:
        for width in (1280, 1152):
            path = folder / (name + ('' if width == 1280 else '-1152') + '.mp4')
            audio = ['-c:a', 'aac', '-af', 'afade=t=out:st=14.5:d=0.5'] if name == 'promo' else ['-an']
            subprocess.run(['ffmpeg', '-n', '-v', 'error', '-threads', '2', '-i', str(ROOT / 'promo/trailer.mp4'),
                            '-t', str(seconds), '-vf', f'scale={width}:-2,setsar=1', '-c:v', 'libx264',
                            '-threads', '2', '-pix_fmt', 'yuv420p', '-crf', '20', *audio,
                            '-movflags', '+faststart', str(path)], check=True)
            streams = json.loads(subprocess.check_output([
                'ffprobe', '-v', 'error', '-show_streams', '-of', 'json', str(path)]))['streams']
            if ([s['codec_name'] for s in streams] != (['h264', 'aac'] if name == 'promo' else ['h264'])
                    or streams[0]['width'] != width or streams[0]['height'] != width * 9 // 16
                    or any(abs(float(s['duration']) - seconds) > .05 for s in streams)):
                raise ValueError(path)
            subprocess.run(['ffmpeg', '-xerror', '-v', 'error', '-threads', '2', '-i', str(path), '-f', 'null', '-'], check=True)


def assemble(root):
    rows = read('preflight.tsv')
    verify(rows)
    inventory = {r['Проверка']: r for r in rows if r['ID'].startswith('INV-')}
    initialize(root, dict(platforms=list(CHANNELS), languages=['ru', 'en'], devices=['desktop', 'mobile']))

    def put(name, data):
        path = root / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(data.encode() if isinstance(data, str) else data)

    def copy(name, source):
        put(name, read_file(source))

    def card(source):
        data = json.loads(read_file(source))
        return '\n\n'.join('## ' + key + '\n\n' + ('—' if value is None else
                          ', '.join(value) if isinstance(value, list) else str(value))
                          for key, value in data.items()) + '\n'

    checklist = root / 'checklist.tsv'
    with checklist.open(encoding='utf-8-sig', newline='') as f:
        checks = list(csv.DictReader(f, delimiter='\t'))
    for check in checks:
        key = check['path'].replace('/ru/', '/{lang}/').replace('/en/', '/{lang}/')
        item = inventory[key]
        check.update(status=item['Результат'], evidence=item['ID'] + ' · ' + item['Доказательство или причина'])
    with checklist.open('w', encoding='utf-8-sig', newline='') as f:
        writer = csv.DictWriter(f, checks[0].keys(), delimiter='\t', lineterminator='\n')
        writer.writeheader()
        writer.writerows(checks)
    copy('release.md', 'docs/publishing/preflight.md')
    copy('preflight.tsv', 'docs/publishing/preflight.tsv')
    for name in ('rights.md', 'products.tsv', 'legal-review.md', 'rustore-faq.md', 'sources.tsv'):
        copy(name, 'docs/publishing/' + name)
    put('README.md', '# Только для проверки · 2.5.0\n\nСначала откройте release.md и preflight.tsv. '
        'В report.tsv проверено наличие файлов. Черновики документов, статические веб-превью Android и имитации SDK '
        'не подтверждают готовность подачи. Отдельно нужны аватар разработчика, выбранный серверный ZIP Яндекса и подписанный store APK. '
        'Не загружайте этот комплект в кабинет.\n')
    for target, source in {
        'sources/rights.md': 'docs/publishing/rights.md', 'sources/art/art.mjs': 'scripts/art.mjs',
        'sources/art/tower-art.js': 'src/tower-art.js', 'sources/trailer.mjs': 'scripts/trailer.mjs',
        'qa/results.md': 'docs/publishing/preflight.md', 'commerce/products.tsv': 'docs/publishing/products.tsv',
        'vk/launch.md': 'docs/publishing/vk.md', 'ok/launch.md': 'docs/publishing/ok.md',
        'web/deploy.md': 'docs/publishing/web.md', 'web/preview/cover.png': 'promo/cover.png',
        'web/build/vk-game.zip': 'release/vk-game.zip', 'web/offline/TowerDefense.html': 'release/TowerDefense.html',
        'rustore/technical.md': 'docs/RUSTORE-MONETIZATION.md', 'rustore/faq.md': 'docs/publishing/rustore-faq.md',
        'rustore/icon.png': 'promo/rustore/icon.png', 'yandex/events/season.md': 'docs/NEW-YEAR.md',
        'yandex/events/new-year.png': 'promo/new-year.png', 'yandex/common/hero-desktop.png': 'promo/hero.png',
    }.items():
        copy(target, source)
    audit = read_file('docs/audit.md').decode().split('## Повторная проверка замечания VK')[1].split('**Текст для ответа')[0]
    put('qa/review.md', '# Обучение · VK 4.2.4.1' + audit)
    put('qa/links.md', '# Исторические ориентиры из docs/publishing/example.md\n\n'
        'VK 54961054 · ОК 512005173376 · Яндекс 671747 · RuStore 2063806913 · https://guardians.xsenplay.ru/\n\n'
        'Проверка доступа, версии и состояния кабинетов не выполнялась.\n')
    put('commerce/tests.md', '# Только имитации\n\nПокупка, отмена и повторы — scripts/money-test.mjs. '
        'Серверный вариант — scripts/ledger-browser-test.mjs. Встроенные клиенты — scripts/vk-test.mjs. '
        'Android — scripts/android-store-smoke.mjs и test/android-shop.test.js. '
        'Платёж, чек, возврат и сверка на стенде остаются открытыми.\n')
    for name in ('new.jpg', 'resume.jpg'):
        copy('qa/evidence/' + name, 'test-results/return/' + name)
    for name in ('start', 'launch'):
        copy(f'vk/attachments/lesson-{name}.png', f'test-results/lesson-{name}.png')
    for name in ('icon', 'cover', 'maskable', 'hero-mobile'):
        copy(f'yandex/common/{name}.png', f'promo/{name}.png')
    for name in ('catalog.csv', 'catalog-new-year.csv'):
        copy('yandex/products/' + name, 'promo/products/' + name)
    with ZipFile(ROOT / 'release/Realm-Guardians-VK-Media.zip') as source:
        text = source.read('store-ru.txt').decode()
        put('vk/card.md', '# VK · черновик\n\n' + text + '\n')
        put('ok/card.md', '# ОК · сверить наследование текста и графики VK\n\n' + text + '\n')
        for name in source.namelist():
            if name.startswith(('icons/', 'images/', 'screenshots/battle-')):
                put('vk/' + name, source.read(name))
            if name.startswith('products/'):
                put('commerce/icons/' + Path(name).name, source.read(name))
    put('ok/payments.md', '# Заказ в ОК пока не подтверждён\n\nПроверить выбранную сеть и валюту, запрос цены через VK, '
        'отдельное подтверждение ОК, отмену, повтор, выдачу и восстановление. Прежняя ошибка при попытке на 7 ОК не является результатом новой проверки.\n')
    for lang in ('ru', 'en'):
        text = card(f'promo/store-{lang}.json')
        put(f'copy/{lang}/facts.md', text)
        put(f'yandex/{lang}/card.md', text)
        folder = 'promo/' if lang == 'ru' else 'promo/en/'
        for view in ('mobile', 'desktop'):
            for number in range(1, 4):
                name = f'{view}-{number}.jpg'
                copy(f'yandex/{lang}/{view}/{name}', folder + ('screenshots/' if lang == 'ru' else '') + name)
        for ratio, name in [('16x9', 'trailer'), ('9x16', 'vertical')]:
            copy(f'yandex/{lang}/gameplay-{ratio}.mp4', folder + name + '.mp4')
            copy(f'sources/gameplay/{lang}/{name}.mp4', folder + name + '.mp4')
    put('rustore/card.md', '# Черновик store · контакт не подтверждён\n\n' + card('promo/rustore/listing-commerce.json'))
    for device in ('phone', 'tablet'):
        for name in ('01-menu', '02-battle', '03-campaign', '04-training'):
            copy(f'rustore/{device}/web-preview-{name}.jpg', f'test-results/rustore-preview/{device}/{name}.jpg')
    put('rustore/ads/verification.md', '# Допуск не подтверждён\n\nСверить приложение, блоки rewarded и interstitial, '
        'настройку возраста, выбор пользователя, способ проверки РСЯ и подтверждённые строки продавца.\n')
    for target in ('web/legal/terms', 'web/legal/privacy', 'rustore/legal/terms', 'rustore/legal/privacy', 'rustore/legal/return'):
        copy(target + '.draft.md', 'docs/publishing/legal-review.md')
    clips(root / 'vk/video')
    result = report(root)
    payload = {p.relative_to(root).as_posix(): p.read_bytes() for p in root.rglob('*') if p.is_file()}
    payload['SHA256SUMS.txt'] = manifest(payload)
    write_zip(root.with_suffix('.zip'), payload)
    return result


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('folder', type=Path)
    folder = parser.parse_args().folder.resolve()
    if (ROOT / 'build') not in folder.parents or folder.suffix or folder.with_suffix('.zip').exists():
        parser.error('Укажите новое имя папки без расширения внутри build/')
    raise SystemExit(assemble(folder))
