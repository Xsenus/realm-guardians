"""Package two independent archives after the web, offline and Yandex builds."""
from hashlib import sha256
from html import escape
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile
import csv
import json
import re
import struct
import subprocess

root = Path(__file__).resolve().parents[1]
release = root / 'release'
promo = root / 'promo'
meta = json.loads((promo/'store-ru.json').read_text(encoding='utf-8'))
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
    assert low <= len(value) <= high and value in listing, key
    variant = f' data-build="{comment_build[key]}"' if key in comment_build else ''
    sections.append(f'<div class="entry"{variant}><div><h3>{label}</h3>'
                    f'<button aria-live="polite">Копировать</button></div>'
                    f'<pre>{escape(value)}</pre><span class="count">{len(value)} / {high}</span></div>')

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
    width, height = dimensions(path)
    assert width * (9 if horizontal else 16) == height * (16 if horizontal else 9)
    assert height >= 400 and path.stat().st_size <= 100_000_000
    assert info['streams'][0]['codec_name'] == 'h264'
    assert 0 < float(info['format']['duration']) <= 28

def product_cards():
    columns = ['id', 'price', 'title_en', 'description_en', 'title_ru', 'description_ru']
    with (promo/'products/catalog.csv').open(encoding='utf-8-sig', newline='') as handle:
        reader = csv.DictReader(handle, strict=True)
        assert reader.fieldnames == columns, 'Unexpected product CSV headers'
        rows = list(reader)
    ids = {'no_ads', 'royal_treasury', 'reserve_500','reserve_100','reserve_1500','reserve_4000'}
    assert len(rows) == len(ids) and {row['id'] for row in rows} == ids, 'Unexpected product IDs'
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
values = {
    'TAGS': escape(', '.join(meta['suggestedTags'])),
    'AGE': ''.join('<li>'+escape(s)+'</li>' for s in meta['ageReview']),
    'FIELDS': ''.join(sections),
    'PRODUCTS': product_cards(),
    'ART': image('icon.png',512,512)+image('cover.png',800,470)+image('maskable.png',512,512),
    'WINTER': image('new-year.png',928,540),
    'HERO': image('hero.png',1560,520),
    'DESKTOP': ''.join(image(f'screenshots/desktop-{i}.jpg',1920,1080) for i in range(1,4)),
    'MOBILE': ''.join(image(f'screenshots/mobile-{i}.jpg',1080,1920) for i in range(1,4)),
}
for key, value in values.items():
    web = web.replace('%%'+key+'%%', value)
assert '%%' not in web

def files(folder):
    return {p.relative_to(root).as_posix(): p.read_bytes()
            for p in (root/folder).rglob('*')
            if p.is_file() and not p.is_symlink() and not p.name.startswith('.')
            and '__pycache__' not in p.parts}

def archive(name, contents):
    checksums = ''.join(f'{sha256(contents[file]).hexdigest()}  {file}\n' for file in sorted(contents))
    contents['SHA256SUMS.txt'] = checksums.encode()
    path = release/name
    with ZipFile(path, 'w', ZIP_DEFLATED, compresslevel=6) as out:
        for entry, data in sorted(contents.items()):
            out.writestr(entry, data)
    with ZipFile(path) as out:
        assert out.testzip() is None
    print(f'{name} · {len(contents)} files · {path.stat().st_size:,} bytes')

kit = files('promo')
for name in ['store-desktop.png', 'store-mobile.png', 'bonus-only.png']:
    kit['previews/'+name] = (root/'docs/previews'/name).read_bytes()
for filename in ['START.txt', 'CHECKLIST.md', 'store-ru.md', 'MONETIZATION.md', 'strategies.html', 'balance.csv', 'tolerance.csv', 'VERIFICATION.md', 'NEW-YEAR.md']:
    kit[filename] = (root/'docs'/filename).read_bytes()
kit['NEW-YEAR.md'] = kit['NEW-YEAR.md'].replace(b'](../promo/', b'](promo/').replace(' В исходном проекте папка promo находится на уровень выше папки docs.'.encode(), b'')
kit['START.html'] = web.encode()
for filename in ['game.zip', 'game-ads-only.zip']:
    kit[filename] = (release/filename).read_bytes()
for link in re.findall(r'(?:src|href)="([^"]+)"',web):
    assert link.startswith(('https://','#')) or link in kit, link
archive('Realm-Guardians-Yandex.zip',kit)

project = {name:(root/name).read_bytes() for name in (
    '.gitignore', 'README.md','index.html','package.json','package-lock.json','vite.config.js',
    'release/TowerDefense.html','release/game.zip','release/game-ads-only.zip')}
for folder in ('src','docs','scripts','test','dist','promo'):
    project.update(files(folder))
archive('Realm-Guardians-Project.zip',project)
