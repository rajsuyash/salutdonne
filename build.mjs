// Static build, no dependencies: src/copy.mjs + src/page.mjs + public/ -> dist/
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { en, fr, india } from './src/copy.mjs'
import { page } from './src/page.mjs'

const read = (f) => readFileSync(new URL(f, import.meta.url), 'utf8')
rmSync('dist', { recursive: true, force: true })
cpSync('public', 'dist', { recursive: true })
for (const t of [en, fr, india]) {
  mkdirSync(`dist/${t.path}`, { recursive: true })
  writeFileSync(`dist/${t.path}/index.html`, page(t, read('src/style.css'), read('src/script.js')))
}
console.log('built dist/en, dist/fr and dist/in')
