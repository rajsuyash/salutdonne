# salutdonna.com

Static site in English and French. No dependencies.

- Words: `src/copy.mjs` (both languages must keep the same shape)
- Layout: `src/page.mjs`, `src/style.css`, `src/script.js`
- Redirects and headers: `public/.htaccess`
- `npm run build` writes `dist/`; `npm test` builds and checks it

Hostinger builds and publishes every push to `main`.
