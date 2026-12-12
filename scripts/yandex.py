"""Build the ZIP for the archive field, separately from the listing materials."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
ADS = '--ads-only' in sys.argv
BUILD = ROOT / ('build/yandex-ads' if ADS else 'build/yandex')
RELEASE = ROOT / 'release'
UPLOAD = RELEASE / ('game-ads-only.zip' if ADS else 'game.zip')

def package():
    files = sorted(p for p in BUILD.rglob('*') if p.is_file())
    size = sum(p.stat().st_size for p in files)
    assert 0 < size <= 100_000_000, 'Unexpected uncompressed size'
    html = (BUILD/'index.html').read_text(encoding='utf-8')
    assert html.count('src="/sdk.js"') == 1
    assert html.index('src="/sdk.js"') < html.index('type="module"')
    assert not (BUILD / 'sdk.js').exists()
    assert (BUILD / 'licenses.txt').is_file()
    for asset in re.findall(r'(?:href|src)="([^"]+)"', html):
        if not asset.startswith('data:') and asset != '/sdk.js':
            assert asset.startswith('./') and (BUILD / asset).is_file(), asset
    RELEASE.mkdir(exist_ok=True)
    with ZipFile(UPLOAD,'w',ZIP_DEFLATED,compresslevel=9) as out:
        for path in files:
            name = path.relative_to(BUILD).as_posix()
            assert re.fullmatch(r'[a-zA-Z0-9_./-]+', name), name
            assert path.suffix in {'.css','.html','.woff','.woff2','.png','.js','.txt'}, name
            out.write(path, name)
    with ZipFile(UPLOAD) as archive:
        assert archive.testzip() is None and 'index.html' in archive.namelist()
    print(f'{UPLOAD.name} · {size} bytes extracted, {UPLOAD.stat().st_size} bytes compressed')

if __name__ == '__main__':
    package()
