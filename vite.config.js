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
    outDir: mode.startsWith('yandex') ? 'build/' + mode : 'dist',
    // The self-contained offline build inlines the single JS entry with Three.js.
    chunkSizeWarningLimit: 750,
  },
  plugins: [
    {
      name: 'distribution',
      apply: 'build',
      transformIndexHtml(html) {
        if (!mode.startsWith('yandex')) return html
        return html.replace('<head>', '<head>\n    <script src="/sdk.js"></script>')
      },
      generateBundle() {
        if (mode === 'yandex') {
          for (const id of productIds) {
            const fileName = 'products/' + id + '.png'
            this.emitFile({ type: 'asset', fileName, source: readFileSync('promo/' + fileName) })
          }
        }
        const notices = ['three', '@fontsource/nunito', '@fontsource/russo-one'].map(
          (name) => name + '\n' + readFileSync('node_modules/' + name + '/LICENSE', 'utf8'),
        )
        this.emitFile({ type: 'asset', fileName: 'licenses.txt', source: notices.join('\n\n') })
      },
    },
  ],
})
