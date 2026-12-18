import { integrateAtlas } from './atlas-ui.mjs'
import { cp, readFile, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { resolve } from 'node:path'

const requireAtlas = createRequire(resolve('atlas/package.json'))
const { build } = requireAtlas('vite')
const styles = await Promise.all(['practice/select.css', 'atlas-ui.css'].map(path=>readFile(path,'utf8')))

await build({
  root: resolve('atlas'),
  build: { outDir: resolve('dist'), emptyOutDir: true },
  plugins: [{
    name: 'academic-navigation',
    enforce: 'pre',
    transformIndexHtml(html) { return html.replaceAll('word-atlas:', 'gre-atlas:').replaceAll('IELTS','GRE').replaceAll('Word Atlas ·','GRE ·') },
    transform(code, id) {
      if (id.startsWith(resolve('atlas/src') + '/') && /\.[tj]sx?$/.test(id)) {
        code = code.replaceAll('word-atlas:', 'gre-atlas:').replaceAll('IELTS', 'GRE')
        if (id !== resolve('atlas/src/App.tsx')) return code
      }
      if (id === resolve('atlas/src/App.tsx')) return integrateAtlas(code)
      if (id === resolve('atlas/src/styles/app.css')) return code + '\n' + styles.join('\n')
    }
  }]
})
await cp('practice', 'dist/practice', { recursive: true })

// Practice has its own HTML entry point and unversioned scripts.
const worker = await readFile('dist/sw.js','utf8')
const guard = 'if (url.origin !== location.origin) return;'
if (!worker.includes(guard)) throw Error('Проверьте обработчик fetch в Word Atlas')
await writeFile('dist/sw.js', worker.replace('"atlas-"','"greAtlas-"').replace(guard, guard +
  '\n  if (url.href.startsWith(new URL("practice/", self.registration.scope).href)) return;'))
