/* CapHub service worker. The page itself is fetched fresh when online (so a new
   version shows up at once) and from the cache when offline; the 3D library,
   font and icons are cached once per version. A new worker waits until the
   page asks it to take over (the update card), so nothing is lost mid-sum. */
const VERSION = '3.5.0';
const SHELL = 'caphub3-shell-' + VERSION;
const STATIC = 'caphub3-static-' + VERSION;
const STATIC_FILES = ['./vendor/three-lite.js', './fonts/archivo.woff2', './icons/icon-192.png', './icons/icon-512.png', './icons/calgas-logo.png', './icons/calgas-logo-white.png', './manifest.json'];

self.addEventListener('install', (e) => {
  e.waitUntil(Promise.all([
    caches.open(SHELL).then((c) => c.add(new Request('./index.html', { cache: 'reload' })).catch(() => {})),
    caches.open(STATIC).then((c) => Promise.all(STATIC_FILES.map((u) => c.add(new Request(u, { cache: 'reload' })).catch(() => {}))))
  ]));
});
self.addEventListener('message', (e) => { if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => (k.startsWith('caphub') && k !== SHELL && k !== STATIC)).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;  // the Apps Script server is never cached
  if (req.mode === 'navigate' || url.pathname.endsWith('/index.html')) {
    if (url.searchParams.has('v')) return;      // version checks go to the network only
    e.respondWith(fetch(req).then((r) => { if (r.ok) { const c = r.clone(); caches.open(SHELL).then((x) => x.put('./index.html', c)); } return r; })
      .catch(() => caches.match('./index.html', { cacheName: SHELL }).then((r) => r || caches.match('./index.html'))));
    return;
  }
  e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((r) => {
    if (r.ok && /\/(vendor|fonts|icons)\//.test(url.pathname)) { const c = r.clone(); caches.open(STATIC).then((x) => x.put(req, c)); }
    return r;
  })));
});
