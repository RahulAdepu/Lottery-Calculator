// Keeps the calculator usable without internet.
// Online: always fetches the latest version. Offline: serves the saved copy.
const CACHE = 'lotto-v2';
const FILES = ['./', './lib/preact.umd.js', './lib/preact-hooks.umd.js', './lib/htm.umd.js',
  './terms.html', './favicon.ico', './icons/favicon.svg', './icons/apple-touch-icon.png', './manifest.webmanifest'];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('lotto-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(request);
      if (response.ok) event.waitUntil(cache.put(request, response.clone()));
      return response;
    } catch (error) {
      const saved = await cache.match(request, { ignoreSearch: true })
        || (request.mode === 'navigate' && await cache.match('./'));
      if (saved) return saved;
      throw error;
    }
  })());
});
