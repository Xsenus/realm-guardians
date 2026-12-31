"""Prepare the commercial RuStore listing locally. Never publish or read signing keys."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
if __package__:
    from .archives import ROOT, read_file, manifest, write_zip
else:
    from archives import ROOT, read_file, manifest, write_zip


def gallery(folder, device):
    limit = 3_000_000 if device == 'phone' else 5_000_000
    offline = {p.read_bytes() for p in (ROOT / 'promo/rustore/screenshots').glob('*.jpg')}
    files = {}
    for path in sorted(folder.iterdir()):
        if path.suffix.lower() not in ('.png', '.jpg', '.jpeg'):
            continue
        if path.is_symlink() or not path.is_file() or path.stat().st_size > limit:
            raise ValueError(f'{device}: требуется обычный файл до {limit} байт')
        data = path.read_bytes()
        if data in offline or data in files.values():
            raise ValueError(f'{device}: кадр offline или повтор')
        codec = 'png' if path.suffix.lower() == '.png' else 'jpeg'
        probe = subprocess.run([
            'ffprobe', '-v', 'error', '-f', codec + '_pipe',
            '-count_frames', '-show_entries', 'stream=width,height,nb_read_frames', '-of', 'json', 'pipe:0',
        ], input=data, capture_output=True, timeout=15)
        if probe.returncode or probe.stderr or not json.loads(probe.stdout).get('streams'):
            raise ValueError(f'{device}: некорректное изображение')
        image = json.loads(probe.stdout)['streams'][0]
        if image.get('nb_read_frames') != '1':
            raise ValueError(f'{device}: требуется одно статическое изображение на файл')
        if image['width'] <= image['height'] or not image['height']:
            raise ValueError(f'{device}: требуется горизонтальный кадр игры')
        files[f'{device}/{len(files)+1:02}{path.suffix.lower()}'] = data
    if len(files) < 3:
        raise ValueError(f'{device}: нужно минимум три разных кадра store')
    return files


def prepare(contact, phone, tablet=None):
    if len(contact) > 254 or not re.fullmatch(r'[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+', contact):
        raise ValueError('Укажите публичный адрес поддержки в RG_PUBLIC_CONTACT')
    card = json.loads(read_file('promo/rustore/listing-commerce.json'))
    card['supportContact'] = contact
    files = gallery(phone, 'phone')
    if tablet:
        extra = gallery(tablet, 'tablet')
        if set(files.values()) & set(extra.values()):
            raise ValueError('Для планшета нужны собственные кадры')
        files.update(extra)
    files['listing-commerce.json'] = (json.dumps(card, ensure_ascii=False, indent=2) + '\n').encode()
    files['icon.png'] = read_file('promo/rustore/icon.png')
    files['SHA256SUMS.txt'] = manifest(files)
    return files


if __name__ == '__main__':
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument('--phone', type=Path, required=True)
    args.add_argument('--tablet', type=Path)
    opt = args.parse_args()
    try:
        payload = prepare(os.environ.get('RG_PUBLIC_CONTACT', '').strip(), opt.phone, opt.tablet)
    except (ValueError, OSError, subprocess.TimeoutExpired) as error:
        args.error(str(error))
    output = ROOT / 'build' / 'rustore-listing'
    output.mkdir(parents=True, exist_ok=True)
    digest = hashlib.sha256(payload['SHA256SUMS.txt']).hexdigest()[:12]
    write_zip(output / f'store-{digest}.zip', payload)
