"""Prepare a reusable publishing folder or audit file presence, offline (Python 3.9+)."""
import argparse
import csv
import hashlib
import json
import re
import stat
from fnmatch import fnmatchcase
from pathlib import Path
from zipfile import BadZipFile, ZipFile

DOCS = Path(__file__).resolve().parents[1] / "docs" / "publishing"
CHANNELS = ("yandex", "vk", "ok", "web", "rustore")
PRIVATE_FILE = re.compile(r"(?:^|/)(?:\.env(?:\.[^/]*)?|[^/]+\.(?:p12|pfx|jks|keystore|dpapi|key|pem))$", re.I)


def slots(config):
    platforms = set(config["platforms"])
    languages = config["languages"]
    if not platforms or platforms.difference(CHANNELS):
        raise ValueError("Укажите площадки из списка " + ", ".join(CHANNELS))
    if not languages or not all(re.fullmatch(r"[a-zA-Z]{2,3}(?:-[a-zA-Z0-9]{2,8})*", x) for x in languages):
        raise ValueError("Укажите коды языков через запятую, например ru,en")
    if "ok" in platforms:
        platforms.add("vk")
    devices = set(config.get("devices", ["desktop", "mobile"]))
    if not devices or devices.difference({"desktop", "mobile"}):
        raise ValueError("Выберите desktop, mobile или desktop,mobile")
    with (DOCS / "inventory.tsv").open(encoding="utf-8-sig", newline="") as rows:
        for row in csv.DictReader(rows, delimiter="\t"):
            if row["channel"] in platforms | {"common"}:
                path = row["path"]
                if row["channel"] == "yandex" and path.split("/")[-2] in {"desktop", "mobile"}:
                    if path.split("/")[-2] not in devices:
                        continue
                    row["rule"] = "required"
                for lang in dict.fromkeys(languages) if "{lang}" in path else [""]:
                    yield {**row, "path": path.replace("{lang}", lang)}


def initialize(root, config):
    rows = list(slots(config))
    root.mkdir(parents=True, exist_ok=False)
    for row in rows:
        (root / row["path"]).parent.mkdir(parents=True, exist_ok=True)
    (root / "release.md").write_bytes((DOCS / "template.md").read_bytes())
    (root / "channels.json").write_text(json.dumps(config, indent=2) + "\n", encoding="utf-8")
    with (root / "checklist.tsv").open("w", encoding="utf-8-sig", newline="") as out:
        writer = csv.DictWriter(out, [*rows[0], "owner", "status", "evidence"], delimiter="\t", lineterminator="\n")
        writer.writeheader()
        writer.writerows(rows)
    print("Создан комплект", root)


def digest(path):
    result = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            result.update(chunk)
    return result.digest()


def check_zip(path):
    try:
        with ZipFile(path) as archive:
            names = archive.namelist()
            if names.count("index.html") != 1 or not archive.getinfo("index.html").file_size:
                return "Нужен один непустой index.html в корне ZIP"
            if len(set(n.casefold() for n in names)) != len(names):
                return "Дублируются пути в ZIP"
            for entry in archive.infolist():
                name = entry.filename
                kind = stat.S_IFMT(entry.external_attr >> 16)
                if kind not in (0, stat.S_IFREG, stat.S_IFDIR) or entry.flag_bits & 1:
                    return "Нужны обычные незашифрованные файлы и каталоги"
                if any(part in {'.git', 'node_modules', 'server', 'test-results'} for part in name.lower().split('/')) or name.lower().endswith(('.sql', '.dump', '.log', '.bak')):
                    return "В игровом архиве есть служебные или серверные файлы"
                if PRIVATE_FILE.search(name):
                    return "В ZIP есть файл ключа или настроек. Исключите его и пересоберите архив"
                if (re.search(r"[\sа-яё\\:]", name, re.I) or name.startswith("/")
                        or ".." in name.split("/")):
                    return "Проверьте имена и структуру путей в ZIP"
            if sum(i.file_size for i in archive.infolist()) > 100_000_000:
                return "Проверьте объём до сжатия, превышен запас в 100 000 000 байт"
            if archive.testzip():
                return "Ошибка CRC в ZIP"
    except (BadZipFile, RuntimeError, OSError, EOFError):
        return "ZIP повреждён, зашифрован или недоступен"
    return ""


def matches(root, pattern):
    parent, name = pattern.rsplit("/", 1)
    folder = root / parent
    if not folder.is_dir():
        return []
    folder.resolve().relative_to(root.resolve())
    names = [name]
    if name.endswith("}"):
        prefix, options = name[:-1].split("{")
        names = [prefix + option for option in options.split(",")]

    def accepted(filename):
        for mask in names:
            if mask.startswith("*."):
                if fnmatchcase(filename.lower(), mask.lower()):
                    return True
            elif mask.endswith(".*"):
                if fnmatchcase(filename, mask[:-1] + "?*"):
                    return True
            elif mask == "*" or filename == mask:
                return True
        return False

    return sorted(p for p in folder.iterdir()
                  if not p.name.startswith(".") and not p.is_symlink() and p.is_file()
                  and p.stat().st_size and accepted(p.name))


def report(root):
    config = json.loads((root / "channels.json").read_text(encoding="utf-8-sig"))
    rows = list(slots(config))
    if any(PRIVATE_FILE.search(p.name) and p.is_file() for p in root.rglob("*")):
        print("В комплекте есть файл ключа или настроек. Уберите его из папки и повторите проверку.")
        return 1
    errors = 0
    checksums = {}
    with (root / "report.tsv").open("w", encoding="utf-8-sig", newline="") as out:
        writer = csv.writer(out, delimiter="\t", lineterminator="\n")
        writer.writerow(["Площадка", "Правило", "Путь", "Минимум", "Разных файлов", "Результат", "Ручная проверка"])
        for row in rows:
            pattern = row["path"]
            files = matches(root, pattern)
            hashes = set()
            for path in files:
                checksums[path.relative_to(root).as_posix()] = digest(path).hex()
                hashes.add(checksums[path.relative_to(root).as_posix()])
            missing = len(hashes) < int(row["min"])
            issue = ""
            if missing and (row["rule"] in ("required", "work") or files):
                issue = "Недобор разных файлов"
            elif pattern == "yandex/build/game.zip" and files:
                issue = check_zip(files[0])
            if issue:
                print(issue, pattern)
                errors += 1
            status = issue or ("Уточнить применимость" if missing else "Есть, проверить содержимое")
            writer.writerow([row["channel"], row["rule"], pattern, row["min"], len(hashes), status, row["check"]])
    with (root / "files.sha256").open("w", encoding="utf-8", newline="") as output:
        for name, value in sorted(checksums.items()):
            output.write(f"{value}  {name}\n")
    print(f"Строк {len(rows)}, файлов {len(checksums)}, замечаний {errors}. Проверьте report.tsv вручную.")
    return int(bool(errors))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="action", required=True)
    init = commands.add_parser("init")
    init.add_argument("folder", type=Path)
    init.add_argument("--platforms", default=",".join(CHANNELS))
    init.add_argument("--languages", default="ru")
    init.add_argument("--devices", default="desktop,mobile", help="Yandex screenshots")
    commands.add_parser("check").add_argument("folder", type=Path)
    args = parser.parse_args()
    try:
        if args.action == "init":
            initialize(args.folder, {"platforms": args.platforms.split(","), "languages": args.languages.split(","),
                                     "devices": args.devices.split(",")})
            return 0
        return report(args.folder)
    except (KeyError, ValueError, OSError) as exc:
        parser.error(str(exc))


if __name__ == "__main__":
    raise SystemExit(main())
