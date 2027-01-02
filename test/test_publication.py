"""Offline checks for the publishing worksheet and the files referenced from it."""
import csv
import io
import re
import unittest
from contextlib import redirect_stdout
from pathlib import Path
from tempfile import TemporaryDirectory
from zipfile import ZipFile

from scripts.publication import CHANNELS, DOCS, initialize, report, slots


class PublishingTests(unittest.TestCase):
    def setUp(self):
        tmp = TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name) / "new-game"
        self.config = {"platforms": ["yandex"], "languages": ["ru", "en"], "devices": ["desktop"]}

    def run_report(self):
        with redirect_stdout(io.StringIO()):
            return report(self.root)

    def test_routes_and_languages(self):
        config = {"platforms": ["ok"], "languages": ["ru"]}
        rows = list(slots(config))
        self.assertEqual({r["channel"] for r in rows}, {"common", "vk", "ok"})
        with self.assertRaises(ValueError):
            initialize(self.root, dict(config, languages=["../bad"]))
        self.assertFalse(self.root.exists())
        initialize(self.root, self.config)
        self.assertTrue((self.root / "yandex/en/desktop").is_dir())
        self.assertFalse((self.root / "yandex/ru/mobile").exists())
        self.assertFalse((self.root / "web").exists())
        with self.assertRaises(FileExistsError):
            initialize(self.root, self.config)
        self.assertEqual(self.run_report(), 1)

    def test_required_files_and_repeated_screenshots(self):
        initialize(self.root, self.config)
        work = self.root / "checklist.tsv"
        work.write_text("editor notes", encoding="utf-8")
        for row in slots(self.config):
            if row["rule"] not in ("required", "work"):
                continue
            path = self.root / row["path"]
            if path.name == "game.zip":
                with ZipFile(path, "w") as archive:
                    archive.writestr("index.html", b"ok")
            elif path.name.startswith("*"):
                for i in range(int(row["min"])):
                    (path.parent / f"{i}.jpg").write_text(str(i), encoding="utf-8")
            else:
                path.write_bytes(b"sample")
        self.assertEqual(self.run_report(), 0)
        self.assertEqual(work.read_text(encoding="utf-8"), "editor notes")
        hashes = (self.root / "files.sha256").read_text(encoding="utf-8")
        self.assertIn("  yandex/en/desktop/0.jpg", hashes)
        (self.root / "yandex/en/desktop/1.jpg").write_bytes(b"0")
        self.assertEqual(self.run_report(), 1)
        with (self.root / "report.tsv").open(encoding="utf-8-sig", newline="") as src:
            failures = [r[2] for r in list(csv.reader(src, delimiter="\t"))[1:] if int(r[3]) > int(r[4])
                        and r[1] in ("required", "work")]
        self.assertEqual(failures, ["yandex/en/desktop/*.{jpg,jpeg,png}"])

    def test_zip_checks(self):
        from scripts.publication import check_zip
        path = self.root.with_suffix(".zip")
        path.write_bytes(b"invalid")
        self.assertTrue(check_zip(path))
        for names in (["folder/index.html"], ["index.html", "INDEX.html"], ["index.html", "assets/bad name"],
                      ["index.html", "../x"], ["index.html", "игра.js"], ["index.html", "/bad"],
                      ["index.html", "server/start.js"], ["index.html", "session.log"],
                      ["index.html", "assets/upload.P12"], ["index.html", ".env.production"]):
            with ZipFile(path, "w") as archive:
                for name in names:
                    archive.writestr(name, b"x")
            self.assertTrue(check_zip(path), names)

    def test_document_and_banner_masks_in_report(self):
        initialize(self.root, dict(self.config, platforms=["rustore", "web"]))
        documents = ["web/legal/terms.html", "web/legal/privacy.md", "rustore/legal/privacy.pdf",
                     "rustore/legal/return.html", "rustore/legal/terms.txt", "rustore/tv/banner.png"]
        for name in [*documents, "web/legal/terms-old.html", "web/legal/privacy"]:
            (self.root / name).write_bytes(b"sample")
        self.run_report()
        entries = (self.root / "files.sha256").read_text(encoding="utf-8").splitlines()
        self.assertEqual(sorted(line.split("  ", 1)[1] for line in entries), sorted(documents))

    def test_private_files_stop_check_even_outside_declared_slots(self):
        initialize(self.root, self.config)
        for name in ["upload.JKS", "app.p12", "password.dpapi", ".env", ".env.local"]:
            path = self.root / "sources" / name
            path.write_bytes(b"sample")
            self.assertEqual(self.run_report(), 1)
            self.assertFalse((self.root / "files.sha256").exists())
            path.unlink()

    def test_all_slots_and_local_links(self):
        rows = list(slots(dict(self.config, platforms=CHANNELS, devices=["mobile", "desktop"])))
        self.assertEqual({r["channel"] for r in rows}, set(CHANNELS) | {"common"})
        self.assertEqual(len(rows), len({row["path"] for row in rows}))
        for row in rows:
            self.assertIn(row["rule"], ["if", "work", "optional", "required"])
            self.assertGreater(int(row["min"]), 0)
            self.assertTrue(row["check"])
        for guide in [DOCS.parents[1] / "PUBLISHING.md", *DOCS.glob("*.md")]:
            for link in re.findall(r"\]\(([^)]+)\)", guide.read_text(encoding="utf-8")):
                if not link.startswith(("https://", "http://", "#")):
                    self.assertTrue((guide.parent / link.split("#")[0]).exists(), (guide, link))
