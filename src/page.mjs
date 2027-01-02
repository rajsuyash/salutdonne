import { calls } from './copy.mjs'
const SITE = 'https://salutdonna.com'
const FOCUS = { factory: '55% 0%', installer: '78% 0%', 'in-training': '80% 0%' }
const LEGAL = ['terms', 'privacy', 'refunds', 'help', 'contact']
// French punctuation never starts a line: no-break spaces before ? ! ; : and the euro sign.
const tie = (s) => s.replace(/ ([?!;])/g, '\u202f$1').replace(/ ([:€])/g, '\u00a0$1')
const arrow = (d) => `<svg width="10" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`
const signup = (t, spot) => `${t.app}/signup?utm_source=salutdonna.com&amp;utm_medium=site&amp;utm_campaign=home-${t.path}-${spot}`
const lines = (pair) => pair.join('<br>')

const player = (t) => (l, i) => `<div class="up" style="--d:${i}"><h3 id="h-${l}">${t.hearIn[i]}</h3><audio controls preload="metadata" src="/audio/donna-${l}.mp3" aria-labelledby="h-${l}"></audio><details><summary>${t.read}</summary><div lang="${l}">${calls[l].map((x, j) => `<p><b>${j % 2 ? t.caller : t.donna}</b> ${x}</p>`).join('')}</div></details></div>`

const scene = (t) => (s, i) => `<article class="sc" id="${s.id}" data-t="${s.time}"><figure><img src="/img/${t.img}${s.id}.webp" srcset="/img/${t.img}${s.id}-900.webp 900w, /img/${t.img}${s.id}.webp 1536w" sizes="(min-width:900px) 75vw, 92vw" alt="" style="object-position:${FOCUS[t.img + s.id] ?? '50% 0%'}" loading="lazy" width="1536" height="1024"></figure>
<div class="tx"><p class="co"><time>${s.time}</time>${s.company}</p><h3>${s.title}</h3><div class="call">${s.call.map((x, j) => `<p class="ln ${j % 2 ? 'd' : 'c'}"><span class="vh">${j % 2 ? t.donna : t.caller}: </span>${x}</p>`).join('')}</div><dl class="note"><dt>${s.note[0]}</dt><dd>${s.note[1]}</dd><dd class="act">${s.note[2]}</dd></dl></div></article>`

// What search engines read. Built from the words on the page, so it can never say something the page does not.
const plain = (s) => tie(s).replace(/<[^>]+>/g, '')
const facts = (t) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': [
  { '@type': 'Organization', '@id': `${SITE}/#org`, name: 'Salut Donna', legalName: 'DONNA.AI LABS PRIVATE LIMITED', url: `${SITE}/`, logo: `${SITE}/img/icon-512.png` },
  { '@type': 'WebSite', '@id': `${SITE}/#site`, name: 'Salut Donna', url: `${SITE}/`, publisher: { '@id': `${SITE}/#org` } },
  { '@type': 'FAQPage', url: `${SITE}/${t.path}/`, inLanguage: t.hreflang, mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: plain(q), acceptedAnswer: { '@type': 'Answer', text: plain(a) } })) },
] }).replace(/</g, '\\u003c')}</script>`

export const page = (t, css, js) => tie(`<!doctype html>
<html lang="${t.path === 'in' ? t.hreflang : t.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${t.title}</title><meta name="description" content="${t.description}">
<link rel="canonical" href="${SITE}/${t.path}/"><link rel="alternate" hreflang="en" href="${SITE}/en/"><link rel="alternate" hreflang="fr" href="${SITE}/fr/"><link rel="alternate" hreflang="en-IN" href="${SITE}/in/"><link rel="alternate" hreflang="x-default" href="${SITE}/en/">
<meta property="og:type" content="website"><meta property="og:site_name" content="Salut Donna"><meta property="og:locale" content="${t.locale}"><meta property="og:title" content="${t.title}"><meta property="og:description" content="${t.description}"><meta property="og:url" content="${SITE}/${t.path}/"><meta property="og:image" content="${SITE}/img/share.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/img/icon-180.png">`) + facts(t) + `<style>${css}</style></head>` + tie(`<body><script>document.documentElement.classList.add('js')</script>
<header class="top w"><strong><img src="/img/logo.webp" width="640" height="98" alt="Salut Donna"></strong><nav aria-label="${t.navLabel}"><a href="#who">${t.nav[0]}</a><a href="#price">${t.nav[1]}</a><a href="${t.app}/signin">${t.nav[2]}</a>${t.other ? `<a href="/${t.other}/" hreflang="${t.other}" lang="${t.other}">${t.otherName}</a>` : ''}</nav></header>
<div class="bar"><strong><a href="#main"><img src="/img/logo.webp" width="640" height="98" alt="Salut Donna"></a></strong><a class="btn" href="${signup(t, 'bar')}">${t.cta}</a></div>
<main id="main">
<section class="hero"><img src="/img/${t.img}hero.webp" srcset="/img/${t.img}hero-900.webp 900w, /img/${t.img}hero.webp 1536w" sizes="(max-width:899px) 150vh, 100vw" alt="${t.heroAlt}" width="1536" height="1024" fetchpriority="high"><div class="hc w"><div><p>${t.heroSub}</p><h1>${lines(t.hero)}</h1><p class="more">${t.heroMore}</p></div><div class="buy"><a class="l" href="#try">${t.price}</a><a class="btn" href="${signup(t, 'hero')}">${t.cta}</a></div></div></section>
<section class="say w"><p id="say">${t.say}</p></section>
${t.hear ? `<section class="hear w" id="hear"><h2 class="up">${lines(t.hear)}</h2><p class="lead up" style="--d:1">${t.hearLead}</p><div class="two">${[t.lang, t.other].map(player(t)).join('')}</div><p class="fine">${t.hearNote}</p></section>` : ''}
<section id="who"><div class="dayh w c"><h2 class="up">${lines(t.day)}</h2><p class="lead up" style="--d:1">${t.dayLead}</p></div>
<div class="day" id="day"><div class="stick"><div class="clock" id="clock" aria-hidden="true">${t.scenes[0].time}</div>${t.scenes.map(scene(t)).join('\n')}<nav class="tabs" aria-label="${t.choose}">${t.scenes.map((s) => `<a href="#${s.id}">${s.tab}</a>`).join('')}</nav></div></div></section>
<section class="log w"><h2 class="up">${lines(t.log)}</h2><ol>${t.scenes.map((s) => `<li class="up"><time>${s.time}</time><b>${s.company}</b><span>${s.note[0]}. ${s.note[1]}.</span><em>${s.note[2]}</em></li>`).join('')}</ol><p class="fine">${t.example}</p></section>
<section class="try w" id="try"><div class="pg"><div><h2 class="up">${lines(t.try)}</h2><p class="lead up" style="--d:1">${t.tryLead}</p><a class="btn up" style="--d:2" href="${signup(t, 'try')}">${t.cta}</a><p class="note up" style="--d:3">${t.tryNote}</p></div><dl class="bill">${t.bill.map(([a, b], i) => `<div class="up" style="--d:${i}"><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div></section>
<section class="set w"><h2 class="up">${lines(t.set)}</h2><ol>${t.steps.map(([a, b], i) => `<li class="up" style="--d:${i}"><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol></section>
<section class="pri w" id="price"><div class="pg"><div><h2 class="up">${t.bigPrice}<small>${t.bigPriceSub}</small></h2><p class="lead up" style="--d:1;margin-top:24px">${t.priceLead} <a href="${t.app}/pricing">${t.allPrices}</a></p></div><form class="calc up" style="--d:1" data-m='${JSON.stringify(t.money)}' onsubmit="return false"><label for="n">${t.calls} <output id="no">120</output></label><input id="n" type="range" min="10" max="600" step="10" value="120"><label for="m">${t.minutes} <output id="mo">2</output></label><input id="m" type="range" min="1" max="6" step=".5" value="2"><div class="sum"><span>${t.total}</span><output id="t" for="n m">${t.totalStart}</output></div><p class="fine">${t.estimate}</p></form></div></section>
<section class="gal"><div class="hd w"><h2 class="up">${t.every}</h2><div class="ar"><button id="pv" aria-label="${t.prev}">${arrow('M8 2 2 8l6 6')}</button><button id="nx" aria-label="${t.next}">${arrow('m2 2 6 6-6 6')}</button></div></div>
<ul class="rail" id="rail" tabindex="0" aria-label="${t.railLabel}">${t.cards.map(([a, b]) => `<li><strong>${a}</strong><p>${b}</p></li>`).join('')}</ul></section>
<section class="faq w"><h2>${t.faqTitle}</h2>${t.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>
<section class="par w c"><h2 class="up">${lines(t.paris)}</h2><p class="lead up" style="--d:1">${t.parisLead}</p></section>
<section class="res up"><div><h3>${t.resell}</h3><p class="lead">${t.resellLead}</p></div><a class="l" href="https://admin.salutdonna.com/signup">${t.resellCta}</a></section>
<section class="end w c"><h2 class="up">${lines(t.end)}</h2><p class="lead up" style="--d:1">${t.endLead}</p><a class="btn up" style="--d:2" href="${signup(t, 'end')}">${t.cta}</a></section></main>
<footer class="w"><div><nav aria-label="${t.legalLabel}">${t.legal.map((x, i) => `<a href="${t.app}/${LEGAL[i]}">${x}</a>`).join('')}<a href="${t.notice[1]}">${t.notice[0]}</a></nav><p><a href="${t.region[1]}">${t.region[0]}</a></p><p>${t.imprint}</p></div></footer>
`) + `<script>${js}</script></body></html>`
