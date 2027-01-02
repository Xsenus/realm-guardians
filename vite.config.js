import { productIds } from './src/products.js'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'

const launch = readFileSync('src/launch.js')
const launchFile = 'assets/launch-' + createHash('sha256').update(launch).digest('hex').slice(0, 12) + '.js'

const allowedHosts = process.env.GAME_HOST ? [process.env.GAME_HOST] : []
function yandexOrigin() {
  const value = process.env.RG_YANDEX_API_ORIGIN
  if (!value || new URL(value).origin !== value || !value.startsWith('https://'))
    throw Error('Set RG_YANDEX_API_ORIGIN to the approved HTTPS origin')
  return value
}
const androidStore = process.env.RG_ANDROID_SHOP === '1'

// 'vk' remains the existing combined host. Dedicated outputs must never
// fall back to another channel when opened outside their intended wrapper.
export default ({ mode }) => {
  const channel = ['vk-game','ok-game','web'].includes(mode) ? mode : ''
  return distribution(channel ? 'vk' : mode, channel)
}

const distribution = (mode, channel) => ({
  base: './',
  define: {
    'import.meta.env.MODE': JSON.stringify(mode),
    'import.meta.env.RG_CHANNEL': JSON.stringify(channel),
    'import.meta.env.RG_YANDEX_API_ORIGIN': JSON.stringify(mode === 'yandex-server' ? yandexOrigin() : ''),
    'import.meta.env.RG_ANDROID_SHOP': JSON.stringify(mode === 'android' && androidStore) },
  logLevel: 'warn',
  publicDir: false,
  server: { allowedHosts },
  preview: { allowedHosts },
  build: {
    outDir: channel ? 'build/' + channel : mode.startsWith('yandex') || ['vk', 'android'].includes(mode) ? 'build/' + mode : 'dist',
    // The self-contained offline build inlines the single JS entry with Three.js.
    chunkSizeWarningLimit: 750,
  },
  plugins: [
    {
      name: 'distribution',
      apply: 'build',
      transformIndexHtml(html) {
        // Keep one fetch per attempt. Preloading the entry can mask a failed request.
        const entry = /<script type="module" crossorigin src="(\.\/assets\/[^"]+\.js)"><\/script>/
        if (!entry.test(html)) throw Error('Missing game entry')
        html = html.replace(entry, `<script type="module" crossorigin data-entry="$1" src="./${launchFile}"></script>`)
        if (mode === 'android') {
          const policy = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; media-src 'self' data: blob:; connect-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'"
          return html.replace('<head>', '<head>\n    <meta http-equiv="Content-Security-Policy" content="' + policy + '">')
        }
        if (mode === 'vk') return html.replace('<head>', '<head>\n    <meta name="referrer" content="no-referrer">')
        if (!mode.startsWith('yandex')) return html
        return html
          .replace('<html lang="ru">', '<html>')
          .replace('Загрузка игры…</span>', 'Загрузка игры… / Loading game…</span>')
          .replace('Повторить загрузку</a>', 'Повторить загрузку / Retry</a>')
          .replace('<title>Стражи рубежа</title>', '<title>…</title>')
          .replace('<head>', '<head>\n    <script async id="yandex-sdk" src="/sdk.js"></script>')
      },
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: launchFile, source: launch })
        if (mode === 'yandex' || mode === 'yandex-server' || (mode === 'vk' && channel !== 'web') || (mode === 'android' && androidStore)) {
          for (const id of productIds) {
            const fileName = 'products/' + id + '.png'
            this.emitFile({ type: 'asset', fileName, source: readFileSync('promo/' + fileName) })
          }
        }
        const dependencies = ['three', '@fontsource/nunito', '@fontsource/russo-one']
        if (mode === 'android') dependencies.push('@capacitor/core', '@capacitor/app', '@capacitor/android')
        if (mode === 'vk' && channel !== 'web') dependencies.push('@vkontakte/vk-bridge', '@swc/helpers')
        const notices = dependencies.map(
          (name) => name + '\n' + readFileSync('node_modules/' + name + '/LICENSE', 'utf8'),
        )
        this.emitFile({ type: 'asset', fileName: 'licenses.txt', source: notices.join('\n\n') })
      },
    },
  ],
})
