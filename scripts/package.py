"""Package web, standalone, Yandex, VK and source releases from explicit file lists."""
from archives import ROOT as root, build_files, manifest, read_file, write_zip
from html import escape
import csv
import json
import re
import struct
import subprocess

release = root / 'release'
promo = root / 'promo'
meta = json.loads((promo/'store-ru.json').read_text(encoding='utf-8'))
assert meta['version'] == json.loads(read_file('package.json'))['version'], 'Mismatched product version'
web = (root/'scripts/kit-template.html').read_text(encoding='utf-8')
fields = [
    ('title', 'Название', 1, 50),
    ('shortDescription', 'Короткое описание', 1, 70),
    ('seoDescription', 'Описание для SEO', 50, 160),
    ('about', 'Об игре', 100, 1000),
    ('howToPlay', 'Как играть', 100, 1000),
    ('keywords', 'Ключевые слова', 1, 100),
    ('developerComment', 'Комментарий разработчика · game.zip', 1, 2048),
    ('developerCommentAdsOnly', 'Комментарий разработчика · game-ads-only.zip', 1, 2048),
]
comment_build = {'developerComment': 'full', 'developerCommentAdsOnly': 'ads'}
listing = (root/'docs/store-ru.md').read_text(encoding='utf-8')
sections = []
for key, label, low, high in fields:
    value = meta[key]
    assert low <= len(value) <= high and f'\n\n{value}\n\n' in listing, key
    heading = listing.split(f'\n\n{value}\n\n', 1)[0].splitlines()[-1]
    assert f'({len(value)},' in heading, key
    variant = f' data-build="{comment_build[key]}"' if key in comment_build else ''
    sections.append(f'<div class="entry"{variant}><div><h3>{label}</h3>'
                    f'<button aria-live="polite">Копировать</button></div>'
                    f'<pre>{escape(value)}</pre><span class="count">{len(value)} / {high}</span></div>')

english = json.loads(read_file('promo/store-en.json'))
assert english['version'] == meta['version'] and english['language'] == 'en'
for key, _, low, high in fields:
    assert low <= len(english[key]) <= high and not re.search('[А-Яа-яЁё]', english[key]), key

def figure(name, label):
    return (f'<figure><img src="promo/{name}" alt="{label}"><figcaption>{label} · '
            f'<a href="promo/{name}">{name.split("/")[-1]}</a></figcaption></figure>')

def image(name, width, height):
    path = promo/name
    if path.suffix == '.png':
        content = path.read_bytes()[:24]
        assert content[:8] == b'\x89PNG\r\n\x1a\n'
        size = struct.unpack('>II', content[16:24])
    else:
        size = dimensions(path)
    assert size == (width, height), name
    return figure(name, f'{width} × {height}')

def probe(path):
    data = subprocess.check_output([
        'ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries',
        'stream=width,height,codec_name:format=duration', '-of', 'json', str(path)
    ])
    return json.loads(data)

def dimensions(path):
    track = probe(path)['streams'][0]
    return track['width'], track['height']

def video(name, horizontal):
    path = promo/name
    info = probe(path)
    track = info['streams'][0]
    width, height = track['width'], track['height']
    assert width * (9 if horizontal else 16) == height * (16 if horizontal else 9)
    assert height >= 400 and path.stat().st_size <= 100_000_000
    assert track['codec_name'] == 'h264'
    assert 0 < float(info['format']['duration']) <= 28

def product_cards():
    columns = ['id', 'price', 'title_en', 'description_en', 'title_ru', 'description_ru']
    with (promo/'products/catalog.csv').open(encoding='utf-8-sig', newline='') as handle:
        reader = csv.DictReader(handle, strict=True)
        assert reader.fieldnames == columns, 'Unexpected product CSV headers'
        rows = list(reader)
    # Compare against the same products the client offers. No calls to the SDK.
    ids = set(json.loads(subprocess.check_output([
        'node', '--input-type=module', '-e',
        "import {productIds} from './src/products.js'; console.log(JSON.stringify(productIds))"
    ], cwd=root)))
    assert len(rows) == len(ids) == 6 and {row['id'] for row in rows} == ids, 'Unexpected product IDs'
    with (promo/'products/catalog-new-year.csv').open(encoding='utf-8-sig', newline='') as handle:
        sale = list(csv.DictReader(handle, strict=True))
    assert len(sale)==len(rows)
    for regular, reduced in zip(rows, sale):
        assert int(regular['price'])*4 == int(reduced['price'])*5
        assert {**regular, 'price':reduced['price']} == reduced
    cards = []
    for row in rows:
        sku = row['id']
        assert None not in row and all((row[key] or '').strip() for key in columns), sku
        assert re.fullmatch(r'[1-9][0-9]*', row['price']), sku
        assert max(len(row['description_en']), len(row['description_ru'])) <= 200, sku
        icon = f'products/{sku}.png'
        image(icon, 256, 256)
        title = escape(row['title_ru'])
        cards.append(
            f'<article><a href="promo/{icon}" download><img src="promo/{icon}" alt="{title}"></a>'
            f'<h3>{title}</h3><span>{sku} · <strong>{row["price"]} → {int(row["price"])*4//5}</strong></span>'
            f'<p>{escape(row["description_ru"])}</p>'
            f'<a href="promo/{icon}" download>{sku}.png</a></article>'
        )
    return ''.join(cards)

video('trailer.mp4', True)
video('vertical.mp4', False)
video('en/trailer.mp4', True)
video('en/vertical.mp4', False)
values = {
    'TAGS': escape(', '.join(meta['suggestedTags'])),
    'AGE': ''.join('<li>'+escape(s)+'</li>' for s in meta['ageReview']),
    'FIELDS': ''.join(sections),
    'PRODUCTS': product_cards(),
    'ART': image('icon.png',512,512)+image('cover.png',800,470)+image('maskable.png',512,512),
    'WINTER': image('new-year.png',928,540),
    'HERO': image('hero.png',1560,520)+image('hero-mobile.png',1400,1400),
    'DESKTOP': ''.join(image(f'screenshots/desktop-{i}.jpg',1920,1080) for i in range(1,4)),
    'MOBILE': ''.join(image(f'screenshots/mobile-{i}.jpg',1080,1920) for i in range(1,4)),
    'EN_DESKTOP': ''.join(image(f'en/desktop-{i}.jpg',1280,720) for i in range(1,4)),
    'EN_MOBILE': ''.join(image(f'en/mobile-{i}.jpg',720,1280) for i in range(1,4)),
}
for key, value in values.items():
    web = web.replace('%%'+key+'%%', value)
assert '%%' not in web

# The kit may contain only named media linked from the generated page.
# Never copy the entire promo/docs tree (local notes, drafts, credentials).
links = set(re.findall(r'(?:src|href)="([^"]+)"', web))
media = {name: read_file(name) for name in links if name.startswith('promo/')}
docs = ['START.txt', 'CHECKLIST.md', 'store-ru.md', 'MONETIZATION.md', 'strategies.html',
        'balance.csv', 'tolerance.csv', 'VERIFICATION.md', 'NEW-YEAR.md',
        'previews/store-desktop.png', 'previews/store-mobile.png', 'previews/bonus-only.png']
kit = {name: read_file('docs/' + name) for name in docs}
kit.update(media)
kit['NEW-YEAR.md'] = kit['NEW-YEAR.md'].replace(b'](../promo/', b'](promo/').replace(' В исходном проекте папка promo находится на уровень выше папки docs.'.encode(), b'')
kit['START.html'] = web.encode()
for name in ['game.zip', 'game-ads-only.zip']:
    kit[name] = read_file('release/' + name)
for link in links:
    assert link.startswith(('https://', '#')) or link in kit, link

# Keep source exports usable outside a Git checkout. Only include source
# modules one level deep and the explicit documentation/release artifacts.
backend = ['server/' + name for name in ('auth.js', 'yandex.js', 'http.js', 'web.js', 'identity.js', 'checkout.js', 'receipts.js', 'robokassa.js', 'rustore.js', 'rustore-docs.js', 'start.js', 'store.js', 'schema.sql', 'grants.sql', 'nginx.conf', 'vk-privacy.js', 'nginx-limits.conf')]
entries = ['.oxlintrc.json', '.gitignore', '.gitattributes', '.github/workflows/check.yml',
           '.github/workflows/xsenplay.yml', '.github/workflows/xsenplay-health.yml', '.github/xsenplay/release.json', '.github/xsenplay/stage.py', 'AGENTS.md',
           'README.md', 'index.html', 'package.json', 'package-lock.json', 'vite.config.js',
           'release/TowerDefense.html', 'release/game.zip', 'release/game-ads-only.zip',
           'docs/TECHNICAL.md', 'docs/previews/score.mp3', 'docs/VK.md', 'docs/ROBOKASSA.md', 'scripts/test-vk-local.ps1',
           'release/vk-game.zip', *backend]
entries.extend('docs/' + name for name in docs)
entries.extend(f'docs/{name}.md' for name in
               ('audit', 'audit-vk-rules', 'audit-vk', 'audit-yandex', 'audit-rustore'))
entries.append('PUBLISHING.md')
entries.extend(f'docs/publishing/{name}.md' for name in
               ('accounts', 'assets', 'example', 'kit', 'ok', 'rustore', 'template', 'vk', 'web', 'xsenplay', 'yandex',
                'preflight', 'rights', 'legal-review', 'rustore-faq'))
entries.extend(f'docs/publishing/{name}.tsv' for name in ('inventory', 'preflight', 'products', 'sources'))
for pattern in ['src/*.js', 'src/*.css', 'scripts/*.mjs', 'scripts/*.py', 'scripts/*-template.html',
                'test/*.test.js', 'test/test_*.py']:
    entries.extend(p.relative_to(root).as_posix() for p in root.glob(pattern)
                   if re.fullmatch(r'[a-zA-Z0-9_-]+(?:\.test)?\.[a-z]+', p.name))
# Only list the native source files needed to rebuild. Never export local.properties,
# copied WebView assets, Gradle caches, Android Studio files, build output or signing keys.
entries.extend([
    'capacitor.config.json', 'docs/RUSTORE.md', 'docs/RUSTORE-MONETIZATION.md', 'promo/rustore/listing-commerce.json',
    'promo/rustore/START.md', 'promo/rustore/listing.json', 'promo/rustore/review.md',
    'promo/rustore/icon.png', 'promo/rustore/screenshots/01-menu.jpg',
    'promo/rustore/screenshots/02-battle.jpg', 'promo/rustore/screenshots/03-campaign.jpg',
    'android/.gitignore', 'android/build.gradle', 'android/variables.gradle',
    'android/settings.gradle', 'android/capacitor.settings.gradle', 'android/gradle.properties',
    'android/gradlew', 'android/gradlew.bat', 'android/gradle/wrapper/gradle-wrapper.properties',
    'android/gradle/wrapper/gradle-wrapper.jar', 'android/app/.gitignore',
    'android/app/build.gradle', 'android/app/capacitor.build.gradle', 'android/app/proguard-rules.pro',
    'android/app/src/main/AndroidManifest.xml',
    'android/app/src/store/AndroidManifest.xml',
    'android/app/src/store/java/ru/xsenus/realmguardians/StoreBridge.java',
    'android/app/src/offline/java/ru/xsenus/realmguardians/StoreBridge.java',
    'android/app/src/main/java/ru/xsenus/realmguardians/MainActivity.java',
    'android/app/src/main/res/drawable/realm_icon.xml', 'android/app/src/main/res/layout/activity_main.xml',
    'android/app/src/main/res/values/strings.xml', 'android/app/src/main/res/values/styles.xml',
])
vk_images = {'universal-576.png': (576, 576), 'catalog-278.png': (278, 278),
             'small-150.png': (150, 150), 'favicon-32.png': (32, 32), 'snippet-1120.png': (1120, 630)}
for filename, size in vk_images.items():
    image(filename, *size)
    entries.append('promo/' + filename)
assert (promo/'favicon-32.png').stat().st_size < 50_000
gallery = [f'vk/map-{i}.jpg' for i in (1, 13, 21, 59, 100)]
for shot in gallery:
    image(shot, 1200, 600)
    entries.append('promo/' + shot)
project = {name: read_file(name) for name in entries}
project.update(media)
project.update({'dist/' + k: v for k, v in build_files('dist').items()})
deploy = {name: project[name] for name in ['package.json', 'package-lock.json', 'src/products.js', 'src/progress.js', *backend]}
deploy.update({'build/vk/' + k: v for k, v in build_files('build/vk', products=True).items()})
deploy['README.md'] = project['docs/VK.md']
deploy['ROBOKASSA.md'] = project['docs/ROBOKASSA.md']
deploy['RUSTORE-MONETIZATION.md'] = project['docs/RUSTORE-MONETIZATION.md']
card = {key: meta[key] for key in ('title', 'language', 'shortDescription', 'about', 'keywords')}
card['howToPlay'] = (
    'Нажмите «Играть». На первой карте начнётся обучение. Чтобы повторить его на этой карте, откройте «Как играть».\n\n'
    'Выберите площадку с плюсом и постройте башню у дороги. Запустите волну. Башни стреляют сами. '
    'За побеждённых врагов вы получаете монеты. Нажмите на башню, чтобы улучшить или продать её. '
    'Во время боя выберите «Метеорит» и укажите точку перед отрядом. Удар придёт с задержкой.\n\n'
    'Отбейте все волны, сохранив хотя бы одну жизнь замка. Победа откроет следующую карту. '
    'В профиле можно посмотреть свои результаты и состояние сохранения.'
)
card['slogan'] = 'Ни одной волны за ворота!'
card['genre'] = 'Стратегии'
card['platforms'] = ['Web', 'Mobile']
vk_media = {'store-ru.json': json.dumps(card, ensure_ascii=False, indent=2).encode()}
vk_media['store-ru.txt'] = '\n\n'.join(label + '\n' + card[key] for key, label, _, _ in fields
                                       if key in card).encode()
vk_media['store-ru.txt'] += ('\n\nСлоган\n' + card['slogan']).encode()
for filename in vk_images:
    vk_media[('images/' if filename.startswith('snippet') else 'icons/') + filename] = project['promo/' + filename]
for i, shot in enumerate(gallery, 1):
    vk_media[f'screenshots/battle-{i:02}.jpg'] = project['promo/' + shot]
for path in ['icon.png', 'cover.png', 'maskable.png', 'hero.png', 'trailer.mp4', 'vertical.mp4',
             *(f'screenshots/{kind}-{i}.jpg' for kind in ('desktop', 'mobile') for i in range(1, 4)),
             *('products/' + item.name for item in sorted((promo/'products').glob('*.png'))
               if re.fullmatch(r'(no_ads|royal_treasury|reserve_(100|500|1500|4000))\.png', item.name))]:
    vk_media[path] = read_file('promo/' + path)
for name, payload in [('Yandex', kit), ('Project', project), ('VK-Deploy', deploy), ('VK-Media', vk_media)]:
    payload['SHA256SUMS.txt'] = manifest(payload)
    write_zip(release / f'Realm-Guardians-{name}.zip', payload)
(root / 'SHA256SUMS.txt').write_bytes(project['SHA256SUMS.txt'])
