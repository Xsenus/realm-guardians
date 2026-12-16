"""Build a secret-free RuStore preparation kit from the exact current build."""
from archives import ROOT as root, manifest, read_file, write_zip
from zipfile import ZipFile
import json
import re
import struct
import subprocess

store = 'promo/rustore/'
payload = {name: read_file(store + name) for name in (
    'START.md', 'review.md', 'listing.json', 'icon.png',
    'screenshots/01-menu.jpg', 'screenshots/02-battle.jpg', 'screenshots/03-campaign.jpg',
)}
payload['BUILD-AND-SIGN.md'] = read_file('docs/RUSTORE.md')
listing = json.loads(payload['listing.json'])
config = json.loads(read_file('capacitor.config.json'))
assert 0 < len(listing['name']) <= 30 and 0 < len(listing['shortDescription']) <= 80
assert 0 < len(listing['description']) <= 4000 and len(listing['keywordsCandidates']) <= 5
assert listing['name'] == config['appName'] and listing['packageName'] == config['appId']
assert listing['versionName'] == json.loads(read_file('package.json'))['version']
assert re.search(rb'\bversionCode\s+' + str(listing['versionCode']).encode() + rb'\b',
                 read_file('android/app/build.gradle'))
icon = payload['icon.png']
assert icon.startswith(b'\x89PNG\r\n\x1a\n') and struct.unpack('>II', icon[16:24]) == (512, 512)
assert len(icon) <= 3_000_000
for name in payload:
    if name.startswith('screenshots/'):
        width, height = map(int, subprocess.check_output([
            'ffprobe', '-v', 'error', '-select_streams', 'v:0',
            '-show_entries', 'stream=width,height', '-of', 'csv=s=x:p=0',
            str(root / store / name)
        ]).decode().strip().split('x'))
        assert 720 <= height <= 2160 and width <= 3840 and width * 9 == height * 16
        assert len(payload[name]) <= 3_000_000

index = read_file('build/android/index.html')
for bundled, source, entry in [
    ('TEST-ONLY-debug.apk', 'android/app/build/outputs/apk/debug/app-debug.apk', 'assets/public/index.html'),
    ('UNSIGNED-release.aab', 'android/app/build/outputs/bundle/release/app-release.aab', 'base/assets/public/index.html'),
]:
    with ZipFile(root / source) as binary:
        assert binary.testzip() is None and binary.read(entry) == index, ('stale Android build', source)
        if bundled.startswith('UNSIGNED'):
            assert not any(re.search(r'META-INF/[^/]+\.(SF|RSA|DSA|EC)$', n, re.I) for n in binary.namelist())
    payload[bundled] = read_file(source)

payload['SHA256SUMS.txt'] = manifest(payload)
write_zip(root / 'release' / f"Realm-Guardians-RuStore-{listing['versionName']}.zip", payload)
