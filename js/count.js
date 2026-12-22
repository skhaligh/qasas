// Anonymous usage counting for the owner's stats page (stats.html). See privacy.html for what a parent is told.
// What is sent: a random id made on this device, the kind of event, a story number, and a few plain facts
// (language, short/full, a star count, the site that linked here). Never names, ages, notes or audio.
// The counter is a separate service, so it does not depend on the address this site is served from.
import { Store } from './store.js';
import { NATIVE } from './native.js';

const API = 'https://api.noorestan.com/qasas/v1/track';
const LOCAL = !NATIVE && ['localhost', '127.0.0.1'].includes(location.hostname);   // the Android app serves itself from localhost too
const VID = 'qasas.vid', QUEUE = 'qasas.q', DEV = 'qasas.api';   // DEV: set to a local counter's address to test
const ls = { get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* blocked */ } } };

let memId = null;
function visitor() {
  let id = ls.get(VID);
  if (!id) { id = (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 12)); ls.set(VID, id); }
  return ls.get(VID) || (memId = memId || id);   // storage blocked: this page load counts as its own visitor
}
const endpoint = () => ls.get(DEV) || (LOCAL ? null : API);
const enabled = () => Store.d.set.count !== false && !navigator.webdriver && !!endpoint();
const platform = () => (NATIVE ? 'android' : matchMedia('(display-mode: standalone)').matches || navigator.standalone === true ? 'pwa' : 'web');

// Events that could not be sent (offline at bedtime is normal here) wait on the device and go out next time.
const waiting = () => { try { return JSON.parse(ls.get(QUEUE)) || []; } catch (e) { return []; } };
const keep = (body) => ls.set(QUEUE, JSON.stringify([...waiting(), body].slice(-40)));
const post = (body) => fetch(endpoint(), { method: 'POST', body, keepalive: true, headers: { 'content-type': 'text/plain' } });   // text/plain: no preflight
async function flush() {
  if (!enabled() || navigator.onLine === false) return;
  const q = waiting(); if (!q.length) return;
  ls.set(QUEUE, '[]');
  for (let i = 0; i < q.length; i++) { try { await post(q[i]); } catch (e) { q.slice(i).forEach(keep); return; } }
}
const once = new Set();

export const Count = {
  get on() { return Store.d.set.count !== false; },
  // props: s story number · l language · ver short/full · st stars · ref referring site · key = count at most once per page load
  ev(type, props = {}, key) {
    try {
      if (!enabled()) return;
      if (key) { if (once.has(key)) return; once.add(key); }
      const body = JSON.stringify({ v: visitor(), t: type, p: platform(), ...props });
      if (navigator.onLine === false) keep(body); else post(body).catch(() => keep(body));
    } catch (e) { /* counting must never break the app */ }
  },
  // One visit per half hour per tab, so a reload is not a new visit. `s` is set when a visitor lands on a story's own page.
  visit(landing) {
    try {
      const last = +sessionStorage.getItem('qasas.visit');
      if (last && Date.now() - last < 18e5) return flush();
      sessionStorage.setItem('qasas.visit', String(Date.now()));
    } catch (e) { /* storage blocked: count it anyway */ }
    let ref;
    try { const h = document.referrer ? new URL(document.referrer).hostname : ''; if (h && h !== location.hostname) ref = h.replace(/^www\./, ''); } catch (e) { /* odd referrer */ }
    this.ev('visit', { ...(landing ? { s: landing.id, l: landing.lang } : {}), ref });
    flush();
  },
};
addEventListener('online', flush);
