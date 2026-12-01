// Działanie bez internetu: pliki aplikacji zapisane na tablecie
const WERSJA = 'hk-202612012302';
const PLIKI = ['./', 'index.html', 'app.js?v=202612012302', 'app.css?v=202612012302', 'pdf.js?v=202612012302', 'manifest.webmanifest',
  'ikony/ikona-192.png', 'ikony/ikona-512.png',
  'fonts/poppins-latin-400-normal.woff2', 'fonts/poppins-latin-ext-400-normal.woff2',
  'fonts/poppins-latin-500-normal.woff2', 'fonts/poppins-latin-ext-500-normal.woff2',
  'fonts/poppins-latin-600-normal.woff2', 'fonts/poppins-latin-ext-600-normal.woff2',
  'fonts/poppins-latin-700-normal.woff2', 'fonts/poppins-latin-ext-700-normal.woff2'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(WERSJA).then((c) => c.addAll(PLIKI)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== WERSJA).map((x) => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  // Strona główna: najpierw sieć (żeby dostać nową wersję), bez sieci – z tabletu
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request, { cache: 'no-store' }).then((r) => { const k = r.clone(); caches.open(WERSJA).then((c) => c.put('index.html', k)); return r; }).catch(() => caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
});
