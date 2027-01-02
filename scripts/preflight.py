"""Validate the review ledger offline. Optionally check the pinned handbook byte for byte."""
import argparse
from collections import Counter
import csv
from hashlib import sha256
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / 'docs/publishing'
MASTER = 'f1b2708e9102caa71a6b3e0cf1d15f80b0e88701ac18ab163ec35f55536ed038'
GROUPS = dict(ALL=82, YG=41, RU=22, VK=8, VM=7, OK=8, GP=24, AS=26, WB=5, TG=5, MX=4, CG=4, PK=3)
STATES = {'да': {'локально', 'частично', 'нет подтверждения'}, 'нет': {'исключено'}, 'условно': {'условно'}}


def read(name):
    with (DOCS / name).open(encoding='utf-8-sig', newline='') as stream:
        return list(csv.DictReader(stream, delimiter='\t'))


def require(ok, message):
    if not ok:
        raise ValueError(message)


def verify(rows, master=None):
    book = {f'{group}-{n:03}' for group, count in GROUPS.items() for n in range(1, count + 1)}
    source = read('inventory.tsv')
    inventory = {f'INV-{i:03}': (r['path'], r['channel'] + '/' + r['rule']) for i, r in enumerate(source, 1)}
    rules = (ROOT / 'docs/audit-vk-rules.md').read_text(encoding='utf8')
    points = set(re.findall(r'^\| ([\d.]+) \| (?:Код|Сверить|Условие|Н/П) \|', rules, re.M))
    vk = {'VK-R-' + n for n in points if not any(k.startswith(n + '.') for k in points)}
    guide = (DOCS / 'xsenplay.md').read_text(encoding='utf8')
    xsp = {'XSP-0' + n: title.strip() for n, title in re.findall(r'^\| (\d\d) \| [^|]+\| ([^|]+)\|', guide, re.M)}
    sets = [book, set(inventory), vk, set(xsp)]
    require(list(map(len, sets)) == [239, 64, 160, 17], 'Изменились исходные списки')
    expected = set.union(*sets)
    actual = {r['ID'] for r in rows}
    require(len(actual) == len(rows), 'Повтор ID')
    require(actual == expected, f'Расхождение ID {expected ^ actual}')
    linked = dict(inventory)
    linked.update({key: (title, 'XsenPlay') for key, title in xsp.items()})
    refs = {row['ID'] for row in read('sources.tsv')}
    if master:
        data = Path(master).read_bytes()
        require(sha256(data).hexdigest() == MASTER, 'Сверьте ревизию справочника')
        records = json.loads(data)['requirements']
        require({r['id'] for r in records} == book, 'Изменился список справочника')
        citations = {r['id']: ', '.join(r['source_ids']) for r in records}
        linked.update({r['id']: (r['title'], r['priority'] + '/' + r['confidence'] + ' ' + r['stage']) for r in records})
    for row in rows:
        key = row['ID']
        require(len(row) == 10 and all(isinstance(v, str) and v.strip() for v in row.values()), key + ' пустое поле')
        require(row['Результат'] in STATES.get(row['Применимость'], ()), key + ' статус')
        groups = {'локально': {'pass'}, 'частично': {'partial'}, 'условно': {'external'},
                  'нет подтверждения': {'external', 'open'}, 'исключено': {'na'}}
        require(row['Группа'] in groups[row['Результат']], key + ' машинная группа')
        if key in book:
            names = row['Ссылка на основание']
            require(set(names.split(', ')) <= refs, key + ' неизвестный источник')
            require(not master or citations[key] == names, key + ' источник не совпал')
        if key in linked:
            require(linked[key] == (row['Проверка'], row['Основание']), key + ' расхождение с источником')
        path = (ROOT / row['Источник в проекте']).resolve()
        require(path.is_file() and ROOT in path.parents, key + ' нет файла ' + str(path))
        require(len(row['Доказательство или причина']) >= 10 and len(row['Следующее действие']) >= 8, key + ' пояснение')
    return [Counter(r['Результат'] for r in rows if r['ID'] in group) for group in sets]


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('master', nargs='?')
    for group, counts in zip(('Master', 'Inventory', 'VK', 'XsenPlay'), verify(read('preflight.tsv'), parser.parse_args().master)):
        print(group, sum(counts.values()), dict(counts))
