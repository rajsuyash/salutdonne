// Static build, no dependencies: src/copy.mjs + src/page.mjs + public/ -> dist/
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { en, fr } from './src/copy.mjs'
import { page } from './src/page.mjs'

const read = (f) => readFileSync(new URL(f, import.meta.url), 'utf8')
rmSync('dist', { recursive: true, force: true })
cpSync('public', 'dist', { recursive: true })
for (const t of [en, fr]) {
  mkdirSync(`dist/${t.lang}`, { recursive: true })
  writeFileSync(`dist/${t.lang}/index.html`, page(t, read('src/style.css'), read('src/script.js')))
}
console.log('built dist/en and dist/fr')
