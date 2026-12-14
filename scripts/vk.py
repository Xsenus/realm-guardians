"""Create a strictly static browser archive. Never include the server in this file."""
from archives import ROOT, build_files, write_zip

files = build_files('build/vk', products=True)
scripts = b'\n'.join(data for name, data in files.items() if name.endswith('.js'))
assert b'/sdk.js' not in files['index.html']
assert all(method in scripts for method in (b'VKWebAppInit', b'VKWebAppShowOrderBox', b'VKWebAppShowNativeAds'))
assert not any(token in scripts for token in (b'VK_APP_SECRET', b'PGPASSWORD', b'VK_TESTERS'))
assert len([name for name in files if name.startswith('products/')]) == 6
write_zip(ROOT / 'release' / 'vk-game.zip', files, level=9)
