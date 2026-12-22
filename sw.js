// Offline support. One version at a time: every file is fetched fresh when this worker installs, and from then on
// the app is served only from that cache, so an old page never runs with a mix of old and new files.
// A new version arrives as a new worker (tools/build_catalog.py changes CACHE whenever any file changes);
// when it takes over, the page reloads itself once (see the end of js/app.js).
const CACHE = 'qasas-c323535d61';
const CORE = ['./', 'index.html', 'privacy.html', 'manifest.webmanifest', 'css/app.css', 'css/art.css', 'fonts/Vazirmatn-wght.woff2',
  'js/app.js', 'js/audio.js', 'js/store.js', 'js/rec.js', 'js/count.js', 'js/native.js', 'js/art/lib.js', 'js/art/scenes.js', 'js/art/scenes2.js',
  'content/catalog.js', 'content/ayat.js', 'content/util.js', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apps/noorestan.png', 'icons/apps/tasnim.png',
  ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115].map((n) => `content/stories/${String(n).padStart(3, '0')}.js`)];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE.map((u) => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const hit = await c.match(req, { ignoreSearch: true });
    if (hit) return hit;
    // A story's own page (fa/4/, en/4/) is not kept offline: without a connection, open that story inside the app instead.
    const res = await fetch(req, { cache: 'no-cache' }).catch(() => null);
    if (!res) {
      const m = req.mode === 'navigate' && new URL(req.url).pathname.match(/\/(?:fa|en)\/(\d+)\/(?:index\.html)?$/);
      return m ? Response.redirect(new URL('./#/s/' + m[1], self.registration.scope).href, 302) : Response.error();
    }
    if (res.ok) c.put(req, res.clone());
    return res;
  }));
});
