import { productIds } from './src/products.js'
import { readFileSync } from 'node:fs'

const allowedHosts = process.env.GAME_HOST ? [process.env.GAME_HOST] : []
function yandexOrigin() {
  const value = process.env.RG_YANDEX_API_ORIGIN
  if (!value || new URL(value).origin !== value || !value.startsWith('https://'))
    throw Error('Set RG_YANDEX_API_ORIGIN to the approved HTTPS origin')
  return value
}
const androidStore = process.env.RG_ANDROID_SHOP === '1'

export default ({ mode }) => ({
  base: './',
  define: {
    'import.meta.env.RG_YANDEX_API_ORIGIN': JSON.stringify(mode === 'yandex-server' ? yandexOrigin() : ''),
    'import.meta.env.RG_ANDROID_SHOP': JSON.stringify(mode === 'android' && androidStore) },
  logLevel: 'warn',
  publicDir: false,
  server: { allowedHosts },
  preview: { allowedHosts },
  build: {
    outDir: mode.startsWith('yandex') || ['vk', 'android'].includes(mode) ? 'build/' + mode : 'dist',
    // The self-contained offline build inlines the single JS entry with Three.js.
    chunkSizeWarningLimit: 750,
  },
  plugins: [
    {
      name: 'distribution',
      apply: 'build',
      transformIndexHtml(html) {
        if (mode === 'android') {
          const policy = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; media-src 'self' data: blob:; connect-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'"
          return html.replace('<head>', '<head>\n    <meta http-equiv="Content-Security-Policy" content="' + policy + '">')
        }
        if (mode === 'vk') return html.replace('<head>', '<head>\n    <meta name="referrer" content="no-referrer">')
        if (!mode.startsWith('yandex')) return html
        return html
          .replace('<html lang="ru">', '<html>')
          .replace('<title>Стражи рубежа</title>', '<title>…</title>')
          .replace('<head>', '<head>\n    <script async id="yandex-sdk" src="/sdk.js"></script>')
      },
      generateBundle() {
        if (mode === 'yandex' || mode === 'yandex-server' || mode === 'vk' || (mode === 'android' && androidStore)) {
          for (const id of productIds) {
            const fileName = 'products/' + id + '.png'
            this.emitFile({ type: 'asset', fileName, source: readFileSync('promo/' + fileName) })
          }
        }
        const dependencies = ['three', '@fontsource/nunito', '@fontsource/russo-one']
        if (mode === 'vk') dependencies.push('@vkontakte/vk-bridge', '@swc/helpers')
        const notices = dependencies.map(
          (name) => name + '\n' + readFileSync('node_modules/' + name + '/LICENSE', 'utf8'),
        )
        this.emitFile({ type: 'asset', fileName: 'licenses.txt', source: notices.join('\n\n') })
      },
    },
  ],
})
