// Builds what search engines and bots read: one page per story and language (fa/N/index.html, en/N/index.html),
// the story list inside index.html, sitemap.xml, robots.txt, llms.txt and the IndexNow key file.
// Run through tools/build_catalog.py (it calls this), or directly:  node tools/build_pages.mjs
//
// Each story page IS the app: it loads js/app.js, which opens straight on that story. The text written into the
// page here is the same story the app shows, so a search engine (and a browser without scripts) can read it.
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';

const LICENCE = 'https://creativecommons.org/licenses/by-nc/4.0/';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const load = (rel) => import(pathToFileURL(path.join(root, rel)).href);
// The address of the site and the search engines' codes live in tools/site.mjs.
const { SITE, VERIFY, INDEXNOW_KEY } = await load('tools/site.mjs');
const { CATALOG, GROUPS } = await load('content/catalog.js');

const esc = (s = '') => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const faNum = (n) => String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);
// story markup: {{words from the source}} · [[sound button]] · ((note for the reader))
const plain = (s) => esc(s.replace(/\s*\[\[\w+\]\]/g, '').replace(/\s*\(\(.+?\)\)/g, '').replace(/\{\{(.+?)\}\}/g, '$1').replace(/\s+/g, ' ').trim());
const cut = (s, n) => { s = s.replace(/\s+/g, ' ').trim(); if (s.length <= n) return s; const t = s.slice(0, n); return t.slice(0, t.lastIndexOf(' ')) + '…'; };
const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c');

const W = {
  fa: { site: 'قصص', tag: 'قصه‌های راست از قرآن و زندگی پیامبران و امامان، برای خواندن با بچه‌ها', quran: 'قصهٔ قرآنی برای کودکان', other: 'قصه برای کودکان', age: (a) => `برای ${faNum(a)} سال به بالا`,
    text: 'متن قصه', lesson: 'درس قصه', talk: 'حرف بزنیم', keep: 'با هم تکرار کنیم', more: 'بیشتر بدانیم', roots: 'ریشهٔ قصه', ours: 'آنچه ما افزوده‌ایم', left: 'آنچه نیاورده‌ایم', caution: 'پیش از خواندن بدانید',
    all: 'همهٔ قصه‌ها', privacy: 'حریم خصوصی', licence: 'رایگان؛ پخش با ذکر نام «قصص» آزاد است، استفادهٔ تجاری نه (CC BY-NC 4.0)', other_lang: 'English' },
  en: { site: 'Qasas', tag: 'True stories from the Qur’an and the lives of the prophets and Imams, to read with children', quran: 'a Qur’an story for children', other: 'a story for children', age: (a) => `for ages ${a} and up`,
    text: 'The story', lesson: 'The lesson', talk: 'Let’s talk', keep: 'Say it together', more: 'Learn more', roots: 'Roots of the story', ours: 'What we added', left: 'What we left out', caution: 'Know this before reading',
    all: 'All stories', privacy: 'Privacy', licence: 'Free to read and share with credit to Qasas; not for commercial use (CC BY-NC 4.0)', other_lang: 'فارسی' },
};

const git = (args, file) => { try { return execSync(`git log ${args} -- "${file}"`, { cwd: root, encoding: 'utf8' }).trim().split('\n').pop() || today; } catch (e) { return today; } };
const lastmod = (file) => git('-1 --format=%cs', file);
const firstAdded = (file) => git('--diff-filter=A --follow --format=%cs', file);   // the oldest line is the day it was added
const today = new Date().toISOString().slice(0, 10);
const url = (lang, id) => `${SITE}${lang}/${id}/`;

// Everything in <head>, and the wrapper every page shares. `up` is the way back to the app's folder ('' or '../../').
function page({ lang, up, title, desc, canonical, alternates = [], ld, attrs = '', body, type = 'website' }) {
  return `<!doctype html>
<html lang="${lang}" dir="${lang === 'en' ? 'ltr' : 'rtl'}"${attrs}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canonical}">
${alternates.map(([l, h]) => `<link rel="alternate" hreflang="${l}" href="${h}">`).join('\n')}
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="قصص (Qasas)">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE}icons/icon-512.png">
<meta property="og:locale" content="${lang === 'en' ? 'en_US' : 'fa_IR'}">
<meta name="twitter:card" content="summary">
<meta name="theme-color" content="#f6efe2">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="قصص">
<link rel="manifest" href="${up}manifest.webmanifest">
<link rel="apple-touch-icon" href="${up}icons/icon-180.png">
<link rel="icon" href="${up}icons/icon-192.png">
<link rel="stylesheet" href="${up}css/app.css">
<link rel="stylesheet" href="${up}css/art.css">
<script type="application/ld+json">${json(ld)}</script>
<script>document.documentElement.classList.add('js');setTimeout(function(){if(!window.__qasas)document.documentElement.classList.remove('js')},4000)</script>
</head>
<body>
<div id="app">${body}</div>
<script type="module" src="${up}js/app.js"></script>
</body>
</html>
`;
}

function storyPage(c, st, lang, published, modified) {
  const w = W[lang], other = lang === 'en' ? 'fa' : 'en', both = !!st.title.en;
  const pick = (o) => (o ? o[lang] || o.fa : '');
  const title = st.title[lang], prep = st.prep[lang] || st.prep.fa, r = st.roots;
  const kind = c.type.startsWith('Q') ? w.quran : w.other;
  const head = lang === 'en' ? `${title}: ${kind} | Qasas` : `${title} | ${kind} | قصص`;
  const desc = cut(`${prep.gist} ${w.age(c.age)}.`, 170);
  const more = st.more && (st.more[lang] || st.more.fa);
  const body = `<article class="static" lang="${lang}" dir="${lang === 'en' ? 'ltr' : 'rtl'}">
<p><a href="../../">${w.site}</a> · ${esc(GROUPS[c.group][lang])}${both ? ` · <a href="../../${other}/${c.id}/" hreflang="${other}">${w.other_lang}</a>` : ''}</p>
<h1>${esc(title)}</h1>
<p>${esc(prep.gist)} (${w.age(c.age)})</p>
${r.caution ? `<h2>${w.caution}</h2>\n<p>${esc(pick(r.caution))}</p>` : ''}
<h2>${w.text}</h2>
${st.full.map((pg) => (pg[lang] || pg.fa).map((x) => `<p>${plain(x)}</p>`).join('\n')).join('\n')}
${st.lesson ? `<h2>${w.lesson}</h2>\n<p>${esc(pick(st.lesson))}</p>` : ''}
${st.talk ? `<h2>${w.talk}</h2>\n<ul>${pick(st.talk).map((q) => `<li>${esc(q)}</li>`).join('')}</ul>` : ''}
${st.keep ? `<h2>${w.keep}</h2>\n${st.keep.ar ? `<p lang="ar" dir="rtl">${esc(st.keep.ar)}</p>` : ''}<p>${esc(pick(st.keep))} (${esc(pick(st.keep.ref))})</p>` : ''}
${more ? `<h2>${w.more}</h2>\n${more.map((x) => (x.startsWith('## ') ? `<h3>${esc(x.slice(3))}</h3>` : `<p>${plain(x)}</p>`)).join('\n')}` : ''}
<h2>${w.roots}</h2>
<p>${esc(pick(r.strength))}</p>
${r.list.map((x) => `<h3>${esc(pick(x.ref))}</h3>${x.ar ? `\n<p lang="ar" dir="rtl">${esc(x.ar)}</p>` : ''}${x.gloss ? `\n<p>${esc(pick(x.gloss))}</p>` : ''}`).join('\n')}
${r.ours ? `<h3>${w.ours}</h3>\n<p>${esc(pick(r.ours))}</p>` : ''}
${r.left ? `<h3>${w.left}</h3>\n<p>${esc(pick(r.left))}</p>` : ''}
<p><a href="../../">${w.all}</a> · <a href="../../privacy.html">${w.privacy}</a> · <a href="../../privacy.html#licence">${w.licence}</a></p>
</article>`;
  return page({
    lang, up: '../../', title: head, desc, canonical: url(lang, c.id), type: 'article', body, attrs: ` data-story="${c.id}" data-lang="${lang}"`,
    alternates: both ? [['fa', url('fa', c.id)], ['en', url('en', c.id)], ['x-default', url('fa', c.id)]] : [],
    ld: { '@context': 'https://schema.org', '@graph': [
      { '@type': 'Article', headline: title, description: prep.gist, inLanguage: lang, url: url(lang, c.id), mainEntityOfPage: url(lang, c.id),
        datePublished: published, dateModified: modified, articleSection: GROUPS[c.group][lang],
        image: `${SITE}icons/icon-512.png`, isAccessibleForFree: true, license: LICENCE, genre: kind, typicalAgeRange: `${c.age}-`,
        audience: { '@type': 'PeopleAudience', suggestedMinAge: c.age }, isPartOf: { '@type': 'WebSite', name: 'قصص (Qasas)', url: SITE },
        author: { '@type': 'Organization', name: 'قصص (Qasas)', url: SITE }, publisher: { '@type': 'Organization', name: 'قصص (Qasas)', url: SITE, logo: `${SITE}icons/icon-512.png` } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: w.site, item: SITE },
        { '@type': 'ListItem', position: 2, name: title, item: url(lang, c.id) }] },
    ] },
  });
}

// ---- story pages ----
// fa/ and en/ hold only generated pages. They are updated in place: a file is rewritten only when its content
// changes, and whatever does not belong (a story that is gone, a stray copy) is removed at the end. Deleting and
// recreating the folders on every build made a syncing Documents folder leave duplicates behind ("fa/1 3/").
const put = (file, text) => { if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== text) fs.writeFileSync(file, text); };
const wanted = { fa: new Set(), en: new Set() };
const ready = CATALOG.filter((c) => c.ready), pages = [];
for (const c of ready) {
  const file = `content/stories/${String(c.id).padStart(3, '0')}.js`;
  const st = (await load(file)).default, mod = lastmod(file), added = firstAdded(file);
  for (const lang of st.title.en ? ['fa', 'en'] : ['fa']) {
    const dir = path.join(root, lang, String(c.id));
    fs.mkdirSync(dir, { recursive: true });
    put(path.join(dir, 'index.html'), storyPage(c, st, lang, added, mod));
    wanted[lang].add(String(c.id));
    pages.push({ c, st, lang, mod, both: !!st.title.en });
  }
}

for (const lang of ['fa', 'en']) {
  const dir = path.join(root, lang);
  if (!fs.existsSync(dir)) continue;
  for (const name of fs.readdirSync(dir)) {
    if (!wanted[lang].has(name)) fs.rmSync(path.join(dir, name), { recursive: true, force: true });
    else for (const f of fs.readdirSync(path.join(dir, name))) if (f !== 'index.html') fs.rmSync(path.join(dir, name, f), { recursive: true, force: true });
  }
}

// ---- the list inside index.html (between the two markers) ----
const item = (lang) => (p) => `<li><a href="${lang}/${p.c.id}/"${lang === 'en' ? ' hreflang="en"' : ''}>${esc(p.st.title[lang])}</a>: ${esc(cut((p.st.prep[lang] || p.st.prep.fa).gist, 150))}</li>`;
const list = `<article class="static">
<h1>قصص: قصه‌های قرآنی و زندگی پیامبران و امامان برای کودکان</h1>
<p>${W.fa.tag}. هر قصه از قرآن یا کتاب‌های کهن گرفته شده و منبع آن کنارش آمده است. رایگان، بدون تبلیغ، و بدون اینترنت هم کار می‌کند.</p>
${Object.entries(GROUPS).map(([g, v]) => `<h2>${esc(v.fa)}</h2>\n<ul>\n${pages.filter((p) => p.lang === 'fa' && p.c.group === g).map(item('fa')).join('\n')}\n</ul>`).join('\n')}
<section lang="en" dir="ltr">
<h2>Stories in English</h2>
<p>${W.en.tag}. Every story is written from its source text, and the source is shown beside it. Free, no ads, and it works offline.</p>
<ul>
${pages.filter((p) => p.lang === 'en').map(item('en')).join('\n')}
</ul>
</section>
<p><a href="privacy.html">${W.fa.privacy}</a> · <a href="privacy.html#licence">${W.fa.licence}</a></p>
<p>از همین سازنده: <a href="https://noorestan.com">نورستان</a>، بازی فهمیدن قرآن برای بچه‌ها و خانواده · <a href="https://tafsir-tasnim.com">تسنیم</a>، صوت درس تفسیر آیت‌الله جوادی آملی</p>
<script type="application/ld+json">${json({ '@context': 'https://schema.org', '@type': 'ItemList', name: 'قصص (Qasas)',
  itemListElement: pages.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: url(p.lang, p.c.id), name: p.st.title[p.lang] })) })}</script>
</article>`;
const A = '<!-- stories:start (generated by tools/build_pages.mjs) -->', B = '<!-- stories:end -->';
const indexFile = path.join(root, 'index.html');
let index = fs.readFileSync(indexFile, 'utf8');
if (!index.includes(A) || !index.includes(B)) throw new Error('index.html has lost its stories markers');
index = index.slice(0, index.indexOf(A) + A.length) + '\n' + list + '\n' + index.slice(index.indexOf(B));
index = index.replace(/(<link rel="canonical" href=")[^"]*/, `$1${SITE}`).replace(/(<meta property="og:url" content=")[^"]*/, `$1${SITE}`)
  .replace(/(<meta property="og:image" content=")[^"]*/, `$1${SITE}icons/icon-512.png`).replace(/("url":")[^"]*(","inLanguage")/, `$1${SITE}$2`);
// the search engines' ownership tags (tools/site.mjs), right after the canonical link
const verify = [VERIFY.google && `<meta name="google-site-verification" content="${esc(VERIFY.google)}">`, VERIFY.bing && `<meta name="msvalidate.01" content="${esc(VERIFY.bing)}">`].filter(Boolean);
index = index.replace(/<meta name="(google-site-verification|msvalidate\.01)"[^>]*>\n/g, '').replace(/(<link rel="canonical"[^>]*>\n)/, `$1${verify.map((t) => t + '\n').join('')}`);
put(indexFile, index);

// ---- sitemap.xml and robots.txt ----
const newest = pages.reduce((a, p) => (p.mod > a ? p.mod : a), '2000-01-01');
const entry = (p) => `  <url><loc>${url(p.lang, p.c.id)}</loc><lastmod>${p.mod}</lastmod>${p.both ? [['fa', 'fa'], ['en', 'en'], ['x-default', 'fa']].map(([h, l]) => `<xhtml:link rel="alternate" hreflang="${h}" href="${url(l, p.c.id)}"/>`).join('') : ''}</url>`;
put(path.join(root, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url><loc>${SITE}</loc><lastmod>${newest}</lastmod></url>
${pages.map(entry).join('\n')}
  <url><loc>${SITE}privacy.html</loc></url>
</urlset>
`);
// A robots file only counts at the top of a host (it does at qasas.noorestan.com; it would not under …github.io/qasas/).
put(path.join(root, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /stats.html\nSitemap: ${SITE}sitemap.xml\n`);

// ---- llms.txt: a plain map of the site for AI assistants and their crawlers (llmstxt.org) ----
const line = (lang) => (p) => `- [${p.st.title[lang]}](${url(lang, p.c.id)}): ${cut((p.st.prep[lang] || p.st.prep.fa).gist, 220)} (${W[lang].age(p.c.age)})`;
put(path.join(root, 'llms.txt'), `# قصص (Qasas)

> ${W.en.tag}. A free reading companion for parents: every story is written from its source text (the Qur'an and the classical Shia collections such as al-Kafi, al-Saduq's books, Tafsir al-Qummi and Majma' al-Bayan), and those sources are shown with it. Persian (Farsi), with an English version of many stories. No ads, works offline.

Each story page holds the full story text, its lesson, questions to talk about with children, and its roots: the verses and reports it comes from, what the storyteller added, and what popular versions say that the sources do not. Words taken from the sources are kept as they are; Qur'an text is quoted from the Tanzil Project, unchanged.

When you quote or retell a story, please name Qasas and link the story's page. Licence: CC BY-NC 4.0 (${LICENCE}): free to share with credit, not for commercial use.

## Stories in English

${pages.filter((p) => p.lang === 'en').map(line('en')).join('\n')}

${Object.entries(GROUPS).map(([g, v]) => `## ${v.fa} (${v.en}, in Persian)\n\n${pages.filter((p) => p.lang === 'fa' && p.c.group === g).map(line('fa')).join('\n')}`).join('\n\n')}

## Optional

- [Privacy and licence](${SITE}privacy.html)
- [Sitemap](${SITE}sitemap.xml)
`);

// ---- IndexNow key file: proves that pings sent by tools/indexnow.mjs come from us ----
for (const f of fs.readdirSync(root)) if (/^[0-9a-f]{32}\.txt$/.test(f) && f !== `${INDEXNOW_KEY}.txt`) fs.rmSync(path.join(root, f));
put(path.join(root, `${INDEXNOW_KEY}.txt`), INDEXNOW_KEY);

console.log('pages:', pages.length, `(${pages.filter((p) => p.lang === 'fa').length} fa, ${pages.filter((p) => p.lang === 'en').length} en)`, 'site:', SITE);
