import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { en, fr } from './src/copy.mjs'

const shape = (v) => (Array.isArray(v) ? v.map(shape) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)])) : typeof v)
test('both languages have the same shape', () => assert.deepEqual(shape(fr), shape(en)))
for (const lang of ['en', 'fr']) test(`${lang} page is whole`, () => {
  const html = readFileSync(`dist/${lang}/index.html`, 'utf8')
  assert.ok(!/undefined|\[object/.test(html.split('<script>\n')[0].replace(/<style>[\s\S]*?<\/style>/, '')))
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(html.includes(`id="${id}"`), `missing #${id}`)
  for (const [, f] of html.matchAll(/(\/(?:img|fonts|audio)\/[\w.-]+)/g)) assert.ok(existsSync(`dist${f}`), `missing ${f}`)
})
