import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
const read = (path) => readFileSync(path, 'utf8')
const notices = read('dist/licenses.txt')
const dest = 'release'
mkdirSync(dest, { recursive: true })
// Standalone HTML has no remote entry or stylesheet to recover. Inline the game itself.
const html = read('dist/index.html')
  .replace(/<link rel="stylesheet"[^>]*href="(.+?)">/g, (_, path) => {
    const css = read('dist/' + path).replace(/url\(["']?(?:\.\/)?([\w-]+\.(?:woff2?|png))["']?\)/g, (_, file) => {
      const data = readFileSync('dist/assets/' + file).toString('base64')
      const type = file.endsWith('.png') ? 'image/png' : 'font/' + file.split('.').pop()
      return 'url(data:' + type + ';base64,' + data + ')'
    })
    return '<style>' + css + '</style>'
  })
  .replace(/<script type="module"[^>]*data-entry="([^"]+)"[^>]*><\/script>/g, (_, path) => {
    const js = read('dist/' + path)
    return '<script type="module">' + js.replace(/<\/script>/gi, '<\\/script>') + '</script>'
  })
  .replace('</html>', () => '<!--\n' + notices + '\n-->\n</html>')
if (/src="\.\/assets|url\(\.\/|href="\.\/assets/.test(html)) throw new Error('Unresolved assets')
writeFileSync(dest + '/TowerDefense.html', html)
console.log('Offline game saved to release/TowerDefense.html')
