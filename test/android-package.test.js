import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import test from 'node:test'

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8')
const config = JSON.parse(read('capacitor.config.json'))
const native = read('android/app/src/main/AndroidManifest.xml')
const build = read('android/app/build.gradle')

test('RuStore listing matches the current Android version and app identity', () => {
  const listing = JSON.parse(read('promo/rustore/listing.json'))
  assert.equal(listing.versionName, JSON.parse(read('package.json')).version)
  assert.equal(listing.packageName, config.appId)
  assert.equal(listing.versionCode, Number(build.match(/\bversionCode\s+(\d+)/)[1]))
  const sdk = read('android/variables.gradle')
  assert.equal(listing.minimumAndroidApi, Number(sdk.match(/minSdkVersion\s*=\s*(\d+)/)[1]))
  assert.equal(listing.targetAndroidApi, Number(sdk.match(/targetSdkVersion\s*=\s*(\d+)/)[1]))
})

test('Android ships its own local origin and no remote start URL', () => {
  assert.equal(config.webDir, 'build/android')
  assert.deepEqual(config.server, { hostname: 'localhost', androidScheme: 'https', cleartext: false })
  assert.equal(config.android.allowMixedContent, false)
  assert.equal(config.android.webContentsDebuggingEnabled, false)
  assert.doesNotMatch(native, /<uses-permission/)
  assert.match(native, /android:usesCleartextTraffic="false"/)
  assert.match(native, /android:screenOrientation="sensorLandscape"/)
  assert.match(native, /android:appCategory="game"/)
  assert.match(native, /android:glEsVersion="0x00030000"/)
  assert.match(build, new RegExp('applicationId "' + config.appId.replaceAll('.', '\\.') + '"'))
})

test('store signing must not fall back to the debug key', () => {
  assert.match(build, /if \(releaseKey\) signingConfig signingConfigs\.release/)
  assert.match(build, /if \(store && !releaseKey\)/)
  assert.match(build, /if \(store\)\s*\{\s*androidComponents\s*\{\s*beforeVariants\(selector\(\)\.withBuildType\('debug'\)\)[\s\S]*?variant\.enable = false/)
  assert.doesNotMatch(build, /taskGraph\.allTasks/)
  assert.doesNotMatch(build, /signingConfigs\.debug/)
  assert.match(read('.gitignore'), /^\*\.jks$/m)
  assert.match(read('.gitignore'), /^\*\.keystore$/m)
})

test('the built Android client includes local script and licensing without platform adverts', (t) => {
  const root = new URL('../build/android/', import.meta.url)
  if (!existsSync(root)) {
    assert.notEqual(process.env.REQUIRE_ANDROID_BUILD, '1', 'Build Android web assets first')
    t.skip('Android web build not requested')
    return
  }
  const html = read('build/android/index.html')
  assert.match(html, /Content-Security-Policy[^>]+connect-src 'self'/)
  assert.doesNotMatch(html, /src="(?:https?:\/\/|\/sdk\.js)/i)
  const script = html.match(/<script\b[^>]+src="([^"]+)"/)?.[1]
  assert.ok(script?.startsWith('./assets/'))
  assert.ok(existsSync(new URL(script, root)))
  assert.match(read('build/android/licenses.txt'), /three/)
  assert.ok(!existsSync(new URL('products/', root)))
  for (const asset of readdirSync(new URL('assets/', root)).filter(name => name.endsWith('.js'))) {
    const js = read('build/android/assets/' + asset)
    for (const marker of ['YaGames.init', 'VKWebAppInit']) {
      assert.ok(!js.includes(marker), asset + ' must not load ' + marker)
    }
  }
})
