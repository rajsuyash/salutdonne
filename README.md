# salutdonna.com

Static site in English and French, plus an English page for India with rupee prices. No dependencies.

- Words: `src/copy.mjs` (both languages must keep the same shape)
- Layout: `src/page.mjs`, `src/style.css`, `src/script.js`
- Redirects and headers: `public/.htaccess`. A visitor with an Indian IP address goes to `/in/`, unless they chose the euro prices in the footer
- `npm run build` writes `dist/`; `npm test` builds and checks it

Hostinger builds and publishes every push to `main`.
