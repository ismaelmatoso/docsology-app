const NAME = 'docsology-0.12.0'; const FILES = ['./', 'app.webmanifest', 'icon.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(NAME).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((n) => n.startsWith('docsology-') && n !== NAME).map((n) => caches.delete(n))))));
self.addEventListener('fetch', (e) => { if (e.request.method === 'GET' && new URL(e.request.url).origin === location.origin) e.respondWith(caches.open(NAME).then((c) => c.match(e.request, { ignoreSearch: true })).then((kept) => kept || fetch(e.request))); });
