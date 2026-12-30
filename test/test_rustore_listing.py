import json
from pathlib import Path
import shutil
import unittest

from scripts.rustore_listing import ROOT, prepare


class ListingTests(unittest.TestCase):
    def test_missing_contact_and_offline_screens_are_rejected(self):
        offline = ROOT / 'promo/rustore/screenshots'
        for contact in ('', 'invalid', 'a@example.org\nb@example.org'):
            with self.assertRaisesRegex(ValueError, 'RG_PUBLIC_CONTACT'):
                prepare(contact, offline)
        with self.assertRaisesRegex(ValueError, 'offline'):
            prepare('support@example.org', offline)

    @unittest.skipUnless(shutil.which('ffprobe'), 'ffprobe required for image dimensions')
    def test_gallery_and_public_contact_only_in_generated_copy(self):
        from tempfile import TemporaryDirectory
        with TemporaryDirectory() as tmp:
            folder = Path(tmp)
            for i in range(1, 4):
                shutil.copy(ROOT / f'promo/screenshots/desktop-{i}.jpg', folder)
                if i < 3:
                    with self.assertRaisesRegex(ValueError, 'минимум'):
                        prepare('support@example.org', folder)
            files = prepare('support@example.org', folder)
            self.assertEqual(json.loads(files['listing-commerce.json'])['supportContact'], 'support@example.org')
            self.assertEqual(len([k for k in files if k.startswith('phone/')]), 3)
            self.assertIn('SHA256SUMS.txt', files)
            with self.assertRaisesRegex(ValueError, 'планшета'):
                prepare('support@example.org', folder, folder)
            extra = folder / 'frames.jpg'
            extra.write_bytes((folder / 'desktop-1.jpg').read_bytes() + (folder / 'desktop-2.jpg').read_bytes())
            with self.assertRaisesRegex(ValueError, 'одно статическое'):
                prepare('support@example.org', folder)
            extra.unlink()
            shutil.copy(folder / 'desktop-1.jpg', folder / 'repeat.jpg')
            with self.assertRaisesRegex(ValueError, 'повтор'):
                prepare('support@example.org', folder)
