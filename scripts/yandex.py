"""Build the ZIP for the archive field, separately from the listing materials."""
import argparse
import re
from archives import ROOT, build_files, write_zip


def package(ads_only, server=False):
    files = build_files('build/yandex-server' if server else 'build/yandex-ads' if ads_only else 'build/yandex', products=not ads_only)
    assert 0 < sum(map(len, files.values())) <= 100_000_000, 'Unexpected uncompressed size'
    html = files['index.html'].decode()
    assert html.count('src="/sdk.js"') == 1
    assert html.index('src="/sdk.js"') < html.index('type="module"')
    assert 'sdk.js' not in files
    assert sum(p.startswith('products/') for p in files) == (0 if ads_only else 6)
    for asset in re.findall(r'(?:href|src|data-entry)="([^"]+)"', html):
        if not asset.startswith('data:') and asset != '/sdk.js':
            assert asset.startswith('./') and asset[2:] in files, asset
    # Keep the server candidate outside release until the platform contract is confirmed.
    name = 'game-ads-only.zip' if ads_only else 'game.zip'
    target = ROOT / 'build/game-server-review.zip' if server else ROOT / 'release' / name
    write_zip(target, files, level=9)


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    group = parser.add_mutually_exclusive_group()
    group.add_argument('--server', action='store_true')
    group.add_argument('--ads-only', action='store_true')
    args = parser.parse_args()
    package(args.ads_only, args.server)
