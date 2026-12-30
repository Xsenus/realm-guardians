"""Exercise a fresh CI emulator only. Never install on a connected phone."""
from pathlib import Path
import os
import subprocess
import argparse
import struct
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
    if name in ('01-menu', '05-home', '06-restored'):
        check_menu(png)


def check_menu(png):
    # A broken renderer can duplicate a whole stripe of the artwork even
    # while the accessibility tree and tap targets remain correct.
    width, height = struct.unpack('>II', png[16:24])
    pixels = subprocess.check_output([
        'ffmpeg', '-v', 'error', '-i', 'pipe:0', '-pix_fmt', 'rgb24',
        '-f', 'rawvideo', '-'
    ], input=png, timeout=20)
    if width <= height or len(pixels) != width * height * 3:
        raise RuntimeError('Expected a landscape Android screenshot')
    rows = [pixels[(y * width + width * 6 // 10) * 3:(y * width + width * 9 // 10) * 3]
            for y in range(height // 10, height * 9 // 10)]
    if len(rows) - len(set(rows)) > height // 10:
        raise RuntimeError('Repeated rows in Android menu artwork')


def wait_for(label, name, tap=False, package=PACKAGE):
    # Wait for actual text in WebView accessibility nodes. Tap the target
    # bounds as reported by Android, regardless of density or window insets.
    deadline = time.monotonic() + 55
    labels = []
    dump_retries = 2
    delay = 0.5
    while time.monotonic() < deadline:
        # Check promptly after a tap, but back off while Android is busy.
        time.sleep(delay)
        delay = 2
        # Android can kill the short-lived UI dumper while the app is loading.
        # Only retry the read. Never replay a tap or reuse the preceding XML.
        try:
            result = shell('uiautomator', 'dump', '/sdcard/guardians.xml')
        except subprocess.CalledProcessError as error:
            if error.returncode != 137 or not dump_retries or time.monotonic() >= deadline:
                raise
            dump_retries -= 1
            print('Android UI dump interrupted, reading again:', name, flush=True)
            continue
        if 'dumped to' not in result:
            continue
        xml = shell('cat', '/sdcard/guardians.xml')
        if '<hierarchy' not in xml or '</hierarchy>' not in xml:
            continue
        tree = ET.fromstring(xml[xml.index('<hierarchy'):xml.index('</hierarchy>')+12])
        labels = []
        for node in tree.iter('node'):
            if node.get('package') != package:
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
    started = time.monotonic()
    while time.monotonic() - started < 180:
        if shell('getprop', 'sys.boot_completed') == '1':
            break
        time.sleep(0.5)
    else:
        raise RuntimeError('Android did not finish booting')
    print('Android boot complete after adb', phase, round(time.monotonic() - started, 2), flush=True)
    shell('wm', 'dismiss-keyguard')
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
            shell('am', 'force-stop', PACKAGE)
            demo = PACKAGE + '.demo'
            adb('install', '-r', os.path.join(os.environ['RUNNER_TEMP'], 'Guardians-demo.apk'))
            shell('am', 'start', '-W', '-n', demo + '/' + PACKAGE + '.MainActivity')
            # The HUD also has a Shop button underneath the startup overlay.
            wait_for('Играть', '07-demo', package=demo)
            wait_for('Магазин', '07-menu', True, demo)
            wait_for('Тестовый магазин', '08-shop', package=demo)
            wait_for('Купить · Все главы', '09-price', True, demo)
            wait_for('Получить без списания', '10-confirm', True, demo)
            wait_for('Все 100 карт открыты', '11-unlocked', package=demo)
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
