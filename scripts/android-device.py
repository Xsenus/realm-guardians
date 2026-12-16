"""Exercise a fresh CI emulator only. Never install on a connected phone."""
from pathlib import Path
import os
import subprocess
import argparse
import time
import xml.etree.ElementTree as ET
import re

PACKAGE = 'ru.xsenus.realmguardians'
APK = 'android/app/build/outputs/apk/debug/app-debug.apk'
OUT = Path('test-results/android')


def adb(*args):
    return subprocess.check_output(['adb', '-s', 'emulator-5580', *args], timeout=45)


def shell(*args):
    return adb('shell', *args).decode().strip()


def capture(name):
    png = adb('exec-out', 'screencap', '-p')
    if not png.startswith(b'\x89PNG'):
        raise RuntimeError('Could not capture Android display')
    (OUT / (name + '.png')).write_bytes(png)


def wait_for(label, name, tap=False):
    # Wait for actual text in WebView accessibility nodes. Tap the target
    # bounds as reported by Android, regardless of density or window insets.
    deadline = time.monotonic() + 55
    labels = []
    while time.monotonic() < deadline:
        time.sleep(2)
        result = shell('uiautomator', 'dump', '/sdcard/guardians.xml')
        if 'dumped to' not in result:
            continue
        xml = shell('cat', '/sdcard/guardians.xml')
        if '<hierarchy' not in xml or '</hierarchy>' not in xml:
            continue
        tree = ET.fromstring(xml[xml.index('<hierarchy'):xml.index('</hierarchy>')+12])
        labels = []
        for node in tree.iter('node'):
            if node.get('package') != PACKAGE:
                continue
            text = node.get('text') or node.get('content-desc') or ''
            if text:
                labels.append(text)
            if not text.startswith(label):
                continue
            capture(name)
            if tap:
                x, y, right, bottom = map(int, re.findall(r'\d+', node.get('bounds')))
                shell('input', 'tap', str((x + right)//2), str((y + bottom)//2))
            print('PASS', name, label, flush=True)
            return
    raise RuntimeError(f'Missing {label}. Visible game text: {labels[:20]}')


def run(phase):
    if os.getenv('GITHUB_ACTIONS') != 'true' or adb('emu', 'avd', 'name').splitlines()[0] != b'guardians-ci':
        raise RuntimeError('Use the isolated guardians-ci emulator in Actions')
    for _ in range(90):
        if shell('getprop', 'sys.boot_completed') == '1':
            break
        time.sleep(2)
    else:
        raise RuntimeError('Android did not finish booting')
    shell('wm', 'dismiss-keyguard')
    if phase == 'play':
        shell('wm', 'size', '720x1280')
        shell('wm', 'density', '280')
    shell('settings', 'put', 'secure', 'immersive_mode_confirmations', 'confirmed')
    shell('cmd', 'connectivity', 'airplane-mode', 'enable')
    if shell('settings', 'get', 'global', 'airplane_mode_on') != '1':
        raise RuntimeError('Airplane mode was not enabled')
    component = PACKAGE + '/.MainActivity'
    try:
        if phase == 'restore':
            if not shell('pm', 'path', PACKAGE).startswith('package:'):
                raise RuntimeError('Previous installation not found after cold boot')
            adb('install', '-r', APK)
            shell('am', 'start', '-W', '-n', component)
            wait_for('Продолжить бой', '06-restored')
            return
        adb('install', APK)
        shell('am', 'start', '-W', '-n', component)
        wait_for('Играть', '01-menu', tap=True)
        wait_for('Начать волну', '02-ready', tap=True)
        time.sleep(4)
        capture('03-battle')
        shell('input', 'keyevent', 'KEYCODE_BACK')
        wait_for('Продолжить', '04-pause')
        shell('input', 'keyevent', 'KEYCODE_BACK')
        wait_for('Продолжить бой', '05-home')
        shell('am', 'force-stop', PACKAGE)
        shell('sync')
    except Exception:
        try:
            capture('error')
        except subprocess.SubprocessError:
            pass
        raise


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('phase', choices=('play', 'restore'))
    run(parser.parse_args().phase)
