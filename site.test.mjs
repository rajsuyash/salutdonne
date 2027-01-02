import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { en, fr, india } from './src/copy.mjs'

const shape = (v) => (Array.isArray(v) ? v.map(shape) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)])) : typeof v)
test('both languages have the same shape', () => assert.deepEqual(shape(fr), shape(en)))
test('the legal notice names the publisher, the director and the host, and every page links to it', () => {
  for (const p of ['fr/mentions-legales', 'en/legal-notice']) for (const w of ['DONNA.AI LABS PRIVATE LIMITED', 'U62013DL2026PTC464877', 'Vipul Shaily', 'Hostinger International Ltd', '+91 99530 41439']) assert.ok(readFileSync(`dist/${p}/index.html`, 'utf8').includes(w), `${p}: ${w}`)
  for (const [p, to] of [['fr', '/fr/mentions-legales/'], ['en', '/en/legal-notice/'], ['in', '/en/legal-notice/']]) assert.ok(readFileSync(`dist/${p}/index.html`, 'utf8').includes(`href="${to}"`))
})
test('the agency terms are whole in both languages: every paragraph of the approved text, the same 13 sections and 5 data points', () => {
  const plain = (h) => h.replace(/<[^>]+>/g, '\n').replace(/&lt;/g, '<').replace(/&amp;/g, '&')
  for (const [lang, p] of [['en', 'en/agency-terms'], ['fr', 'fr/conditions-agences']]) {
    const text = plain(readFileSync(`dist/${p}/index.html`, 'utf8')), lines = readFileSync(`src/terms/${lang}.md`, 'utf8').split('\n').map((l) => l.replace(/^#+ /, '').trim()).filter(Boolean)
    assert.ok(lines.length > 50)
    for (const l of lines) assert.ok(text.includes(l), `${p}: ${l.slice(0, 60)}`)
    assert.equal(lines.filter((l) => /^\d+\. /.test(l)).length, 13); assert.equal(lines.filter((l) => /^[A-E]\. /.test(l)).length, 5)
    assert.ok(text.includes('Version 2027-01'))
  }
})
test('every rupee price on the Indian page is said to be before GST', () => {
  const html = readFileSync('dist/in/index.html', 'utf8')
  assert.ok(html.includes('Prices are before 18% GST.') && html.includes('An estimate before 18% GST'))
  for (const row of html.matchAll(/<dd>(₹[^<]*)<\/dd>/g)) assert.match(row[1], /GST/)
})
for (const lang of ['en', 'fr', 'in']) test(`${lang} page is whole`, () => {
  const html = readFileSync(`dist/${lang}/index.html`, 'utf8')
  assert.ok(!/undefined|\[object/.test(html.split('<script>\n')[0].replace(/<style>[\s\S]*?<\/style>/, '')))
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(html.includes(`id="${id}"`), `missing #${id}`)
  for (const [, f] of html.matchAll(/(\/(?:img|fonts|audio)\/[\w.-]+)/g)) assert.ok(existsSync(`dist${f}`), `missing ${f}`)
})
test('the Indian page never shows a euro price or the French sign-up, and the others never show rupees', () => {
  const html = (p) => readFileSync(`dist/${p}/index.html`, 'utf8')
  assert.ok(!/€|EUR|france\.salutdonna/.test(html('in').split('<script>\n')[0]))
  assert.ok(html('in').includes('https://donna.salutdonna.com/signup') && html('in').includes('₹9') && html('in').includes('₹8 a minute'))
  for (const p of ['en', 'fr']) assert.ok(!/₹|INR|donna\.salutdonna\.com\/signup/.test(html(p).split('<script>\n')[0]))
  assert.deepEqual(india.scenes.map((s) => s.id), en.scenes.map((s) => s.id))
})
test('every page with a header shows the logo, with its name for screen readers', () => {
  for (const [p, n] of [['en', 2], ['fr', 2], ['in', 2], ['en/agency-terms', 1], ['fr/conditions-agences', 1], ['en/legal-notice', 1], ['fr/mentions-legales', 1]])
    assert.equal(readFileSync(`dist/${p}/index.html`, 'utf8').split('<img src="/img/logo.webp" width="640" height="98" alt="Salut Donna">').length - 1, n, p)
  assert.ok(existsSync('dist/img/logo.webp'))
})
test('the Google ownership proof stays on the site: Google checks it again and drops us without it', () => {
  assert.equal(readFileSync('dist/google30e54f00cab2aaf1.html', 'utf8').trim(), 'google-site-verification: google30e54f00cab2aaf1.html')
})
test('search engines get facts that are also on the page, a title that fits, and every page in the sitemap', () => {
  const map = readFileSync('dist/sitemap.xml', 'utf8')
  for (const p of ['en', 'fr', 'in', 'en/agency-terms', 'fr/conditions-agences', 'en/legal-notice', 'fr/mentions-legales']) assert.ok(map.includes(`<loc>https://salutdonna.com/${p}/</loc>`), p)
  for (const p of ['en', 'fr', 'in']) {
    const html = readFileSync(`dist/${p}/index.html`, 'utf8'), text = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, '')
    const [, json] = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/), faq = JSON.parse(json)['@graph'].find((x) => x['@type'] === 'FAQPage').mainEntity
    assert.ok(faq.length >= 6)
    for (const q of faq) { assert.ok(text.includes(q.name), q.name); assert.ok(text.includes(q.acceptedAnswer.text), q.acceptedAnswer.text) }
    assert.ok(html.match(/<title>([^<]*)/)[1].length <= 60); assert.ok(html.match(/name="description" content="([^"]*)/)[1].length <= 160)
  }
})
test('www goes to the one address before any other rule', () => {
  const rules = readFileSync('dist/.htaccess', 'utf8').split('\n').filter((l) => l.startsWith('Rewrite'))
  assert.match(rules[1], /HTTP_HOST.*www/); assert.match(rules[2], /https:\/\/salutdonna\.com\/\$1 \[R=301,L\]/)
})
