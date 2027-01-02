"""Shared release rules. No dependence on Git, mtimes, user permissions or time zone."""
from hashlib import sha256
from pathlib import Path
from tempfile import NamedTemporaryFile
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo
import re

if not __debug__:
    raise RuntimeError('Packaging requires Python assertions. Unset PYTHONOPTIMIZE.')

ROOT = Path(__file__).resolve().parents[1]


def read_file(name, root=ROOT):
    path = root / name
    if not path.is_relative_to(root) or '..' in path.parts or path.resolve() != path:
        raise ValueError(f'Unsafe release path: {name}')
    return path.read_bytes()


def build_files(folder, products=False, root=ROOT):
    """Fail closed for unexpected files in browser builds."""
    files = {}
    for path in (root / folder).rglob('*'):
        name = path.relative_to(root / folder).as_posix()
        if path.is_symlink():
            raise ValueError(f'Symlink in build: {name}')
        if path.is_dir():
            continue
        if not (name in ('index.html', 'licenses.txt')
                or re.fullmatch(r'assets/[\w-]+\.(?:js|css|woff2?)', name, re.ASCII)
                  or (folder in ('dist', 'build/vk', 'build/android', 'build/yandex', 'build/yandex-ads', 'build/yandex-server') and re.fullmatch(r'assets/cover-[\w-]+\.png', name, re.ASCII)
                      and path.read_bytes() == read_file('promo/cover.png', root))
                or products and re.fullmatch(r'products/[a-z0-9_]+\.png', name)):
            raise ValueError(f'Unexpected build file: {name}')
        files[name] = read_file(path, root)
    assert {'index.html', 'licenses.txt'} <= files.keys()
    return files


def manifest(contents):
    return ''.join(f'{sha256(contents[name]).hexdigest()}  {name}\n'
                   for name in sorted(contents)).encode()


def write_zip(path, contents, level=6):
    path.parent.mkdir(exist_ok=True)
    with NamedTemporaryFile(dir=path.parent, delete=False) as temp:
        tmp = Path(temp.name)
    try:
        with ZipFile(tmp, 'w') as out:
            for name, data in sorted(contents.items()):
                if not re.fullmatch(r'[a-zA-Z0-9_./-]+', name) or '..' in name or name.startswith('/'):
                    raise ValueError(f'Unsafe archive name: {name}')
                entry = ZipInfo(name)  # fixed ZIP epoch 1980-01-01
                entry.create_system = 3
                entry.external_attr = 0o100644 << 16
                out.writestr(entry, data, compress_type=ZIP_DEFLATED, compresslevel=level)
        with ZipFile(tmp) as result:
            assert result.testzip() is None and set(result.namelist()) == set(contents)
        tmp.replace(path)
    finally:
        tmp.unlink(missing_ok=True)
    print(f'{path.name} · {len(contents)} files · {path.stat().st_size:,} bytes')
