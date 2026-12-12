// Tells the IndexNow search engines (Bing, Yandex, Naver, Seznam and those built on them) which pages are new or
// changed, so they come and read them now instead of whenever their crawler next passes.
//
// Run it AFTER pushing, once the site shows the new pages (a minute or two), never before: they fetch the pages
// straight away.
//   node tools/indexnow.mjs           pages whose lastmod in sitemap.xml is on or after the last ping
//   node tools/indexnow.mjs --all     every page in sitemap.xml (after a move to a new address)
//   node tools/indexnow.mjs --dry     list what would be sent, send nothing
//
// The date of the last successful ping is kept in tools/indexnow-last.txt; commit it with the next change.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const { SITE, INDEXNOW_KEY } = await import(pathToFileURL(path.join(root, 'tools/site.mjs')).href);
const args = new Set(process.argv.slice(2));
const lastFile = path.join(root, 'tools/indexnow-last.txt');
const since = args.has('--all') || !fs.existsSync(lastFile) ? '' : fs.readFileSync(lastFile, 'utf8').trim();

const xml = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
const urls = [...xml.matchAll(/<url><loc>([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?/g)]
  .filter(([, , mod]) => !since || (mod && mod >= since))
  .map(([, loc]) => loc);

console.log(`${urls.length} page(s)${since ? ` changed since ${since}` : ''}`);
if (!urls.length) process.exit(0);
if (args.has('--dry')) { console.log(urls.join('\n')); process.exit(0); }

// The key file must be live first, or the ping is refused.
const keyLocation = `${SITE}${INDEXNOW_KEY}.txt`;
const live = await fetch(keyLocation).then((r) => (r.ok ? r.text() : '')).catch(() => '');
if (live.trim() !== INDEXNOW_KEY) { console.error(`The key file is not live yet at ${keyLocation}. Push, wait for the site to update, then run this again.`); process.exit(1); }

const r = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE).host, key: INDEXNOW_KEY, keyLocation, urlList: urls }),
});
// 200 = received; 202 = received, key check still pending. Anything else is a refusal.
console.log('IndexNow answered', r.status, r.statusText);
if (r.status !== 200 && r.status !== 202) { console.error(await r.text()); process.exit(1); }
fs.writeFileSync(lastFile, new Date().toISOString().slice(0, 10) + '\n');
