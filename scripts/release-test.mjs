// Verify the shipped archives and preview their local documentation in Chromium.
import { launchBrowser, serveBuild } from './browser.mjs'
import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { execFileSync } from 'node:child_process'

const root = mkdtempSync(join(tmpdir(), 'guardians-package-'))
const errors = []
const browser = await launchBrowser()
try {
  execFileSync(
    'python3',
    [
      '-c',
      String.raw`
import hashlib, io, json, re, sys, zipfile
if not __debug__: raise RuntimeError('Release checks require assertions')
from pathlib import Path
def check(name):
    z=zipfile.ZipFile('release/Realm-Guardians-'+name+'.zip')
    assert z.testzip() is None
    hashes=z.read('SHA256SUMS.txt').decode().splitlines()
    assert sorted(z.namelist())==sorted(['SHA256SUMS.txt']+[s[66:] for s in hashes])
    for row in hashes:
        assert hashlib.sha256(z.read(row[66:])).hexdigest()==row[:64]
    print('PASS',name,len(hashes),'file digests')
    return z
project=check('Project')
kit=check('Yandex')
deploy=check('VK-Deploy')
assert 'server/yandex.js' in deploy.namelist()
assert {'src/launch.js', 'scripts/launch-test.mjs'} <= set(project.namelist())
assert {'server/yandex.js','src/yandex-account.js','scripts/yandex-server-test.mjs','test/yandex-account.test.js','test/yandex-signature.test.js'} <= set(project.namelist())
for archive in (kit, project):
    assert not any(Path(name).name in {'game-server.zip', 'game-server-review.zip'} for name in archive.namelist())
for name in ('game-server.zip', 'game-server-review.zip'):
    assert not Path('release', name).exists(), 'Move server candidates outside release before packaging'
assets=check('VK-Media')
assert {'server/auth.js','server/rustore.js','server/rustore-docs.js','server/schema.sql','server/start.js','src/products.js','build/vk/index.html'} <= set(deploy.namelist())
assert 'scripts/test-vk-local.ps1' not in deploy.namelist()
assert {'server/vk-privacy.js','server/nginx-limits.conf','server/grants.sql'} <= set(deploy.namelist())
assert deploy.read('README.md') == project.read('docs/VK.md')
assert deploy.read('ROBOKASSA.md') == project.read('docs/ROBOKASSA.md')
assert {'cover.png','trailer.mp4','vertical.mp4','store-ru.txt','icon.png'} <= set(assets.namelist())
for path in ('icons/universal-576.png','icons/catalog-278.png','icons/small-150.png','icons/favicon-32.png','images/snippet-1120.png'):
    assert assets.read(path) == project.read('promo/' + path.split('/')[-1])
assert json.loads(kit.read('promo/store-en.json'))['title']=='Wardens of the Frontier'
assert kit.read('promo/hero-mobile.png')==project.read('promo/hero-mobile.png')
for i, level in enumerate((1,13,21,59,100),1):
    assert assets.read(f'screenshots/battle-{i:02}.jpg')==project.read(f'promo/vk/map-{level}.jpg')
card=json.loads(assets.read('store-ru.json'))
listing=assets.read('store-ru.txt').decode()
assert card['slogan'] in listing
assert 'обучение' in card['howToPlay'] and '«Как играть»' in card['howToPlay']
assert all(card[k] in listing for k in ('title','shortDescription','about','howToPlay','keywords'))
assert not re.search(r'https?://|Яндекс|RuStore|Robokassa|ЮKassa',listing,re.I)
vk=zipfile.ZipFile(io.BytesIO(project.read('release/vk-game.zip')))
assert {name[9:] for name in deploy.namelist() if name.startswith('build/vk/')} == set(vk.namelist())
for name in vk.namelist():
    assert vk.read(name)==deploy.read('build/vk/'+name)
for name in project.namelist():
    assert project.read(name)==Path(name).read_bytes(), name
for required in ('AGENTS.md', 'scripts/archives.py', '.github/workflows/check.yml',
           '.github/workflows/xsenplay.yml', '.github/workflows/xsenplay-health.yml', '.github/xsenplay/release.json', '.github/xsenplay/stage.py', 'scripts/browser.mjs'):
    assert required in project.namelist()
for audit in ('audit', 'audit-vk-rules', 'audit-vk', 'audit-yandex', 'audit-rustore'):
    assert 'docs/' + audit + '.md' in project.namelist()
guide = project.read('PUBLISHING.md').decode()
chapters = set(re.findall(r'\]\((docs/publishing/[\w-]+\.md)\)', guide))
assert 'docs/publishing/template.md' in chapters
assert 'docs/publishing/accounts.md' in chapters
assert 'docs/publishing/xsenplay.md' in chapters and chapters <= set(project.namelist())
assert {'docs/publishing/kit.md', 'docs/publishing/rustore.md'} <= chapters
assert {'docs/publishing/' + file for file in ('inventory.tsv', 'preflight.tsv', 'preflight.md',
        'rights.md', 'legal-review.md', 'rustore-faq.md', 'products.tsv', 'sources.tsv')} <= set(project.namelist())
assert {'scripts/preflight.py','scripts/publication.py','scripts/review_kit.py','scripts/return-test.mjs','scripts/ledger-browser-test.mjs'} <= set(project.namelist())
for required in ('docs/RUSTORE.md', 'promo/rustore/listing.json', 'scripts/android-device.py', 'scripts/rustore_listing.py', 'scripts/rustore_apk.py', 'test/test_rustore_apk.py',
                 'docs/RUSTORE-MONETIZATION.md', 'promo/rustore/listing-commerce.json',
                 'android/app/src/store/java/ru/xsenus/realmguardians/StoreBridge.java',
                 'android/app/src/offline/java/ru/xsenus/realmguardians/StoreBridge.java',
                 'android/app/build.gradle', 'android/gradle/wrapper/gradle-wrapper.jar'):
    assert required in project.namelist(), required
assert chapters <= set(project.namelist()), chapters - set(project.namelist())
for z in [kit, project, deploy, assets]:
    for f in z.infolist():
        assert f.date_time == (1980,1,1,0,0,0)
        assert not f.filename.endswith(('.env','.key','.pem','.p12','.pyc','.log'))
        assert not set(Path(f.filename).parts) & {'.git','node_modules','test-results','__pycache__'}
assert project.read('release/TowerDefense.html')==Path('release/TowerDefense.html').read_bytes()
assert b'/sdk.js' not in project.read('release/TowerDefense.html')
assert json.loads(project.read('package.json'))['version']==json.loads(kit.read('promo/store-ru.json'))['version']
assert project.read('docs/strategies.html')==kit.read('strategies.html')
for name in kit.namelist():
    if name.startswith('promo/'): assert project.read(name)==kit.read(name)
for file,icons in [('game.zip',6),('game-ads-only.zip',0)]:
    body=kit.read(file)
    assert body==project.read('release/'+file)==Path('release',file).read_bytes()
    game=zipfile.ZipFile(io.BytesIO(body))
    assert game.testzip() is None
    assert all(f.date_time==(1980,1,1,0,0,0) for f in game.infolist())
    scripts=b''.join(game.read(f) for f in game.namelist() if f.endswith('.js'))
    assert not any(t in scripts for t in (b'/api/web/',b'web-2026-12-13',b'realm-web-key',b'yookassa.ru',b'RG_YK_TEST_KEY'))
    assert b'/sdk.js' in game.read('index.html') and 'sdk.js' not in game.namelist()
    assert len([f for f in game.namelist() if f.startswith('products/')])==icons
    assert not any(f.endswith(('.mjs','.map','.py','.csv','.md')) for f in game.namelist())
    print('PASS',file,'root index, SDK and',icons,'product icons')
kit.extractall(sys.argv[1])
`,
      root,
    ],
    { stdio: 'inherit' },
  )
  mkdirSync('test-results', { recursive: true })
  const p = await browser.newPage()
  p.on('pageerror', (e) => errors.push(e.message))
  await serveBuild(p, 'https://kit.test', root, errors)
  const checkWidth = async () =>
    assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  await p.goto('https://kit.test/START.html')
  for (const width of [1280, 360]) {
    await p.setViewportSize({ width, height: 800 })
    for (const mode of ['ads', 'full']) {
      await p.locator('input[value=' + mode + ']').check()
      assert.equal(await p.locator('.entry:visible').count(), 7)
      assert.equal(await p.locator('.products img:visible').count(), mode === 'ads' ? 0 : 6)
      const chosen = mode === 'ads' ? 'game-ads-only.zip' : 'game.zip'
      assert.equal(await p.locator('.download a[download]:visible').getAttribute('href'), chosen)
      assert.ok((await p.locator('.entry:visible h3').last().textContent()).endsWith(chosen))
      assert.ok(await p.evaluate(() => [...document.images].every((img) => img.naturalWidth > 0)))
      await checkWidth()
    }
  }
  await p.goto('https://kit.test/strategies.html')
  assert.equal(await p.locator('#map option').count(), 100)
  assert.equal(await p.locator('#board g').count(), 8)
  await p.selectOption('#map', '99')
  assert.equal(await p.locator('#wave option').count(), 19)
  await p.selectOption('#wave', '18')
  assert.equal(await p.locator('#board g').count(), 18)
  assert.equal(await p.isDisabled('#forward'), true)
  assert.ok((await p.locator('#meteor .row').count()) > 0)
  await p.locator('#board g').first().click()
  assert.ok((await p.textContent('#tip')).includes('№ 1'))
  await p.click('#turn')
  await checkWidth()
  await p.screenshot({ path: 'test-results/guide-mobile.png', fullPage: true })
  await p.click('#turn')
  await p.setViewportSize({ width: 1280, height: 800 })
  await p.click('#back')
  assert.equal(await p.inputValue('#wave'), '17')
  await p.click('#forward')
  await checkWidth()
  await p.screenshot({ path: 'test-results/guide.png', fullPage: true })
  assert.deepEqual(errors, [])
  console.log('PASS · both START.html modes, desktop and mobile, strategy guide through level 100')
} finally {
  await browser.close()
  rmSync(root, { recursive: true, force: true })
}
