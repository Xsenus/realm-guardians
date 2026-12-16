import { productIds } from './src/products.js'
import { readFileSync } from 'node:fs'

const allowedHosts = process.env.GAME_HOST ? [process.env.GAME_HOST] : []

export default ({ mode }) => ({
  base: './',
  logLevel: 'warn',
  publicDir: false,
  server: { allowedHosts },
  preview: { allowedHosts },
  build: {
    outDir: mode.startsWith('yandex') || mode === 'vk' ? 'build/' + mode : 'dist',
    // The self-contained offline build inlines the single JS entry with Three.js.
    chunkSizeWarningLimit: 750,
  },
  plugins: [
    {
      name: 'distribution',
      apply: 'build',
      transformIndexHtml(html) {
        if (mode === 'vk') return html.replace('<head>', '<head>\n    <meta name="referrer" content="no-referrer">')
        if (!mode.startsWith('yandex')) return html
        return html
          .replace('<html lang="ru">', '<html>')
          .replace('<title>Стражи рубежа</title>', '<title>…</title>')
          .replace('<head>', '<head>\n    <script src="/sdk.js"></script>')
      },
      generateBundle() {
        if (mode === 'yandex' || mode === 'vk') {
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
