from io import BytesIO
import json
import unittest
from zipfile import ZipFile
from scripts.rustore_apk import check_metadata, check_assets, read_file

CARD = json.loads(read_file('promo/rustore/listing-commerce.json'))
CERT = 'ab' * 32
SIGNATURE = 'Signer #1 certificate SHA-256 digest: ' + CERT
BADGING = """package: name='ru.xsenus.realmguardians' versionCode='20502' versionName='2.5.0'
sdkVersion:'24'
targetSdkVersion:'36'
uses-permission: name='android.permission.INTERNET'
uses-permission: name='android.permission.ACCESS_NETWORK_STATE'
"""


class ApkTests(unittest.TestCase):
    def test_metadata(self):
        permissions = check_metadata(CARD, 20501, 'AB:' * 31 + 'AB', SIGNATURE, BADGING)
        self.assertIn('android.permission.INTERNET', permissions)

    def test_reject_wrong_signer_and_stale_code(self):
        for signature, last in [(SIGNATURE, 20502), (SIGNATURE, 0), ('', 20501),
                                (SIGNATURE.replace(CERT, '12'*32), 20501),
                                (SIGNATURE + '\nSigner #1 certificate DN: CN=Android Debug', 20501),
                                (SIGNATURE + '\n' + SIGNATURE, 20501)]:
            with self.subTest(last=last, signature=signature), self.assertRaises(ValueError):
                check_metadata(CARD, last, CERT, signature, BADGING)

    def test_reject_mismatched_metadata(self):
        for value in ['realmguardians', '20502', '2.5.0', '24', '36', 'INTERNET', 'ACCESS_NETWORK_STATE']:
            with self.subTest(value=value), self.assertRaises(ValueError):
                check_metadata(CARD, 20501, CERT, SIGNATURE, BADGING.replace(value, value + 'x'))
        for flag in ['application-debuggable', 'application-testOnly',
                     "uses-permission: name='com.google.android.gms.permission.AD_ID'"]:
            with self.subTest(flag=flag), self.assertRaises(ValueError):
                check_metadata(CARD, 20501, CERT, SIGNATURE, BADGING + flag)

    def test_all_web_assets_are_compared(self):
        files = {'index.html': b'Content-Security-Policy', 'assets/game.js': b'new'}
        for name in ['no_ads', 'royal_treasury', 'reserve_100', 'reserve_500', 'reserve_1500', 'reserve_4000']:
            files['products/' + name + '.png'] = b'icon'
        def archive(contents):
            stream = BytesIO()
            with ZipFile(stream, 'w') as bundle:
                for path, data in contents.items():
                    bundle.writestr('assets/public/' + path, data)
            return stream
        check_assets(archive(files), files)
        check_assets(archive({**files, 'cordova.js': b'', 'cordova_plugins.js': b''}), files)
        with self.assertRaises(ValueError):
            check_assets(archive({**files, 'cordova_plugins.js': b'unexpected'}), files)
        with self.assertRaises(ValueError):
            check_assets(archive(dict(files, extra=b'unknown')), files)
        with self.assertRaises(ValueError):
            check_assets(archive({**files, 'assets/game.js': b'old'}), files)
        del files['products/no_ads.png']
        with self.assertRaises(ValueError):
            check_assets(archive(files), files)
