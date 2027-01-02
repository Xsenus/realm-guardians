"""Read-only preflight of an already signed RuStore APK. No keys or devices."""
import argparse
from hashlib import sha256
import json
from pathlib import Path
import re
import subprocess
from zipfile import ZipFile, BadZipFile
if __package__:
    from .archives import build_files, read_file
else:
    from archives import build_files, read_file


def require(condition, message):
    if not condition:
        raise ValueError(message)


def fingerprint(value):
    value = value.strip().replace(':', '').lower()
    require(re.fullmatch('[0-9a-f]{64}', value), 'Нужен SHA-256 публичного сертификата издателя')
    return value


def check_metadata(card, last_code, expected, signature, badging):
    signers = re.findall(r'^Signer #\d+ certificate SHA-256 digest: (\S+)', signature, re.M)
    require(len(signers) == 1 and fingerprint(signers[0]) == fingerprint(expected),
            'Сертификат APK не совпадает с сертификатом предыдущего выпуска')
    require('android debug' not in signature.lower(), 'Тестовый сертификат')
    package = re.findall(r'^package: (.*)$', badging, re.M)
    require(len(package) == 1, 'Невозможно определить пакет')
    fields = dict(re.findall(r"(\w+)='([^']*)'", package[0]))
    for field, key in [('name', 'packageName'), ('versionCode', 'versionCode'), ('versionName', 'versionName')]:
        require(fields.get(field) == str(card[key]), f'Карточка и APK расходятся по {field}')
    require(card['versionCode'] > last_code >= 20501, 'Проверьте последний загруженный versionCode')
    for field, key in [('sdkVersion', 'minimumAndroidApi'), ('targetSdkVersion', 'targetAndroidApi')]:
        require(re.findall(rf"^{field}:\s*'([0-9]+)'", badging, re.M) == [str(card[key])],
                f'Проверьте {field}')
    require('application-debuggable' not in badging and 'application-testOnly' not in badging,
            'Сборка допускает отладку или предназначена для тестирования')
    permissions = set(re.findall(r"^uses-permission[^:]*:\s*name='([^']+)'", badging, re.M))
    require({'android.permission.INTERNET', 'android.permission.ACCESS_NETWORK_STATE'} <= permissions,
            'Нет разрешений сети для магазина')
    require('com.google.android.gms.permission.AD_ID' not in permissions, 'Обнаружено разрешение AD_ID')
    return sorted(permissions)


def check_assets(apk, files):
    icons = {'products/' + key + '.png' for key in
             ('no_ads', 'royal_treasury', 'reserve_100', 'reserve_500', 'reserve_1500', 'reserve_4000')}
    require(icons <= files.keys() and b'Content-Security-Policy' in files['index.html'],
            'Сначала соберите веб-клиент Android с магазином')
    prefix = 'assets/public/'
    with ZipFile(apk) as archive:
        names = archive.namelist()
        require(len(names) == len(set(names)), 'Повторяющиеся пути в APK')
        for path, content in files.items():
            entry = prefix + path
            require(entry in names and archive.getinfo(entry).file_size == len(content)
                    and archive.read(entry) == content, f'В APK отсутствует или устарел {path}')
        allowed = {'cordova.js', 'cordova_plugins.js'}
        extras = {name[len(prefix):] for name in names if name.startswith(prefix) and not name.endswith('/')}
        require(not extras.difference(files, allowed), 'В APK есть посторонние файлы веб-клиента')
        # Capacitor creates two empty shims in this project without Cordova plugins.
        require(all(archive.getinfo(prefix + name).file_size == 0 for name in extras & allowed),
                'Изменились заглушки Cordova. Сверьте нативные плагины и клиент')


def inspect(apk, last_code, expected):
    card = json.loads(read_file('promo/rustore/listing-commerce.json'))
    require(apk.is_file() and apk.suffix.lower() == '.apk', 'Укажите файл APK')
    digest = sha256(apk.read_bytes()).hexdigest()
    def output(*args):
        return subprocess.check_output([*args, str(apk.resolve())], encoding='utf-8', timeout=120)
    signature = output('apksigner', 'verify', '--verbose', '--print-certs')
    badging = output('aapt2', 'dump', 'badging')
    permissions = check_metadata(card, last_code, expected, signature, badging)
    check_assets(apk, build_files('build/android', products=True))
    require(sha256(apk.read_bytes()).hexdigest() == digest, 'APK изменился во время проверки')
    return dict(package=card['packageName'], versionCode=card['versionCode'], sha256=digest,
                certificate=fingerprint(expected), permissions=permissions)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('apk', type=Path)
    parser.add_argument('--last-code', required=True, type=int)
    parser.add_argument('--certificate', required=True, help='Previous public signing certificate SHA-256')
    args = parser.parse_args()
    try:
        print(json.dumps(inspect(args.apk, args.last_code, args.certificate), indent=2))
    except (ValueError, OSError, subprocess.SubprocessError, BadZipFile) as exc:
        parser.error(str(exc))
