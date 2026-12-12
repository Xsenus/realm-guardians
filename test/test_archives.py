"""Local, network-independent checks for release tooling."""
from pathlib import Path
from tempfile import TemporaryDirectory
import os
import unittest
import zipfile

from scripts.archives import read_file, write_zip, manifest, build_files


class ReleaseTests(unittest.TestCase):
    def setUp(self):
        self.tmp = TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name).resolve()

    def test_stable_archive_and_file_hashes(self):
        first, second = self.root / 'a.zip', self.root / 'b.zip'
        data = {'b': b'B', 'a': b'A'}
        reverse = dict(reversed(list(data.items())))
        self.assertEqual(manifest(data), manifest(reverse))
        write_zip(first, data)
        write_zip(second, reverse)
        self.assertEqual(first.read_bytes(), second.read_bytes())
        with zipfile.ZipFile(first) as z:
            self.assertEqual(z.namelist(), ['a', 'b'])
            self.assertEqual(z.read('a'), b'A')
            self.assertEqual(z.getinfo('a').date_time, (1980, 1, 1, 0, 0, 0))

    def test_invalid_path_does_not_replace_previous_archive(self):
        target = self.root / 'game.zip'
        target.write_bytes(b'previous')
        with self.assertRaises(ValueError):
            write_zip(target, {'../secret': b'placeholder'})
        self.assertEqual(target.read_bytes(), b'previous')

    def test_build_rejects_local_files_and_wrong_variant(self):
        for name in ('index.html', 'licenses.txt'):
            (self.root / name).write_text('ok')
        self.assertEqual(len(build_files('.', root=self.root)), 2)
        for name in ('notes.txt', '.env', 'sdk.js', 'assets/game.js.map', 'products/no_ads.png'):
            path = self.root / name
            path.parent.mkdir(exist_ok=True)
            path.write_text('fixture')
            with self.subTest(name=name), self.assertRaises(ValueError):
                build_files('.', root=self.root)
            path.unlink()

    @unittest.skipIf(os.name == 'nt', 'Creating Windows symlinks can require extra privileges')
    def test_local_links_cannot_escape_export(self):
        (self.root / 'notes').write_bytes(b'fixture')
        (self.root / 'icon.png').symlink_to('notes')
        for name in ('icon.png', '../outside', '/outside'):
            with self.subTest(name=name), self.assertRaises(ValueError):
                read_file(name, self.root)
