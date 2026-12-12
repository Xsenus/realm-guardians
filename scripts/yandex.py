"""Build the ZIP for the archive field, separately from the listing materials."""
import argparse
import re
from archives import ROOT, build_files, write_zip


def package(ads_only):
    files = build_files('build/yandex-ads' if ads_only else 'build/yandex', products=not ads_only)
    assert 0 < sum(map(len, files.values())) <= 100_000_000, 'Unexpected uncompressed size'
    html = files['index.html'].decode()
    assert html.count('src="/sdk.js"') == 1
    assert html.index('src="/sdk.js"') < html.index('type="module"')
    assert 'sdk.js' not in files
    assert sum(p.startswith('products/') for p in files) == (0 if ads_only else 6)
    for asset in re.findall(r'(?:href|src)="([^"]+)"', html):
        if not asset.startswith('data:') and asset != '/sdk.js':
            assert asset.startswith('./') and asset[2:] in files, asset
    name = 'game-ads-only.zip' if ads_only else 'game.zip'
    write_zip(ROOT / 'release' / name, files, level=9)


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--ads-only', action='store_true')
    package(parser.parse_args().ads_only)
