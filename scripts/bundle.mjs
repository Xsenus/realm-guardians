import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
const read = (path) => readFileSync(path, 'utf8')
const texts = ['three', '@fontsource/nunito', '@fontsource/russo-one'].map((pkg) =>
  read('node_modules/' + pkg + '/LICENSE'),
)
const dest = 'release'
mkdirSync(dest, { recursive: true })
const html = read('dist/index.html')
  .replace(/<link rel="stylesheet"[^>]*href="(.+?)">/g, (_, path) => {
    const css = read('dist/' + path).replace(/url\(["']?(?:\.\/)?([\w-]+\.woff2?)["']?\)/g, (_, file) => {
      const data = readFileSync('dist/assets/' + file).toString('base64')
      return 'url(data:font/' + file.split('.').pop() + ';base64,' + data + ')'
    })
    return '<style>' + css + '</style>'
  })
  .replace(/<script type="module"[^>]*src="(.+?)"><\/script>/g, (_, path) => {
    const js = read('dist/' + path)
    return '<script type="module">' + js.replace(/<\/script>/gi, '<\\/script>') + '</script>'
  })
  .replace('</html>', () => '<!--\n' + texts.join('\n\n') + '\n-->\n</html>')
if (/src="\.\/assets|url\(\.\/|href="\.\/assets/.test(html)) throw new Error('Unresolved assets')
writeFileSync(dest + '/TowerDefense.html', html)
console.log('Offline game saved to release/TowerDefense.html')
