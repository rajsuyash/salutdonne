import { readFileSync } from 'node:fs'

// The legal notice French law asks of every site (LCEN, article 1-1): who publishes it, who answers for it, who hosts it.
const COMPANY = {
  name: 'DONNA.AI LABS PRIVATE LIMITED', office: '34 Hauz Khas Village, Second Floor, Hauz Khas, New Delhi 110016', cin: 'U62013DL2026PTC464877', gstin: '05AAMCD5719N1Z6',
  phone: '+91 99530 41439', email: 'suyash@voxdonna.com', director: 'Vipul Shaily',
}
const HOST = { name: 'Hostinger International Ltd', address: '61 Lordou Vironos Street, 6023 Larnaca', phone: '+370 645 03378', site: 'https://www.hostinger.com' }

export const notices = [
  { lang: 'fr', path: 'fr/mentions-legales', home: '/fr/', back: 'Retour à l’accueil', title: 'Mentions légales', other: ['/en/legal-notice/', 'English'],
    parts: [
      ['Éditeur du site', [`${COMPANY.name}, société par actions à responsabilité limitée de droit indien (private limited company).`, `Siège social : ${COMPANY.office}, Inde.`, `Immatriculée en Inde sous le numéro (CIN) ${COMPANY.cin}. Numéro fiscal indien (GSTIN) : ${COMPANY.gstin}.`, `Téléphone : ${COMPANY.phone}. E-mail : ${COMPANY.email}.`]],
      ['Directeur de la publication', [`${COMPANY.director}, administrateur (director) de la société.`]],
      ['Hébergeur', [`${HOST.name}, ${HOST.address}, Chypre.`, `Téléphone : ${HOST.phone}. Site : ${HOST.site}.`]],
      ['Images', ['Les photographies ont été créées par IA et ne montrent pas de vrais clients.']],
    ] },
  { lang: 'en', path: 'en/legal-notice', home: '/en/', back: 'Back to the home page', title: 'Legal notice', other: ['/fr/mentions-legales/', 'Français'],
    parts: [
      ['Publisher', [`${COMPANY.name}, a private company limited by shares under Indian law.`, `Registered office: ${COMPANY.office}, India.`, `Registered in India under number (CIN) ${COMPANY.cin}. Indian tax number (GSTIN): ${COMPANY.gstin}.`, `Phone: ${COMPANY.phone}. Email: ${COMPANY.email}.`]],
      ['Publication director', [`${COMPANY.director}, director of the company.`]],
      ['Host', [`${HOST.name}, ${HOST.address}, Cyprus.`, `Phone: ${HOST.phone}. Site: ${HOST.site}.`]],
      ['Images', ['The photographs were made with AI and do not show real customers.']],
    ] },
]

// The terms an agency accepts at sign-up (owner, 2027-01-02). The app stores the version a person accepted: a changed text needs a new version here and in the app's SIGNUP_TERMS_VERSION.
export const TERMS_VERSION = '2027-01'
const esc = (x) => x.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const terms = (lang) => {
  const [title, ...sections] = readFileSync(new URL(`./terms/${lang}.md`, import.meta.url), 'utf8').trim().split(/^#+ /m).filter(Boolean).map((x) => x.trim().split('\n').filter(Boolean).map(esc))
  return { title: title[0], parts: [[`Version ${TERMS_VERSION}`, []], ...sections.map(([h, ...ps]) => [h, ps])] }
}
notices.push(
  { lang: 'en', path: 'en/agency-terms', home: '/en/', back: 'Back to the home page', other: ['/fr/conditions-agences/', 'Français'], ...terms('en') },
  { lang: 'fr', path: 'fr/conditions-agences', home: '/fr/', back: 'Retour à l’accueil', other: ['/en/agency-terms/', 'English'], ...terms('fr') },
)

export const noticePage = (n, css) => `<!doctype html>
<html lang="${n.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${n.title} | Salut Donna</title><link rel="canonical" href="https://salutdonna.com/${n.path}/">${[[n.lang, `/${n.path}/`], [n.other[1] === 'English' ? 'en' : 'fr', n.other[0]]].map(([h, u]) => `<link rel="alternate" hreflang="${h}" href="https://salutdonna.com${u}">`).join('')}<link rel="icon" href="/favicon.svg" type="image/svg+xml"><style>${css}
.top nav.ln-lang a{display:inline}.ln-page{max-width:720px;padding-block:72px 96px}.ln-page h2{font-size:21px;line-height:1.3;margin:40px 0 8px}.ln-page p{margin:0 0 6px;overflow-wrap:anywhere}</style></head><body>
<header class="top w"><strong><a href="${n.home}"><img src="/img/logo.webp" width="640" height="98" alt="Salut Donna"></a></strong><nav class="ln-lang"><a href="${n.other[0]}">${n.other[1]}</a></nav></header>
<main class="w ln-page"><h1>${n.title}</h1>${n.parts.map(([h, ps]) => `<section><h2>${h}</h2>${ps.map((p) => `<p>${p}</p>`).join('')}</section>`).join('')}<p style="margin-top:40px"><a class="l" href="${n.home}">${n.back}</a></p></main></body></html>`
