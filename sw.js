// Makes the calculator work like an installed app.
// It always opens at once from the copy saved on this device, even with no internet,
// then checks online for a newer version in the background. When one is found it is
// saved for next time and the open page is told, so it can offer "Reload".
const CACHE = 'lotto-v3';
const FILES = [
  './', './terms.html', './manifest.webmanifest', './favicon.ico',
  './lib/preact.umd.js', './lib/preact-hooks.umd.js', './lib/htm.umd.js',
  './lib/fonts/outfit-latin.woff2', './lib/fonts/dm-mono-400-latin.woff2', './lib/fonts/dm-mono-500-latin.woff2',
  './icons/favicon.svg', './icons/apple-touch-icon.png', './icons/icon-192.png',
];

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

// The app page is saved under './', whatever address it was opened with
const cacheKey = request => (request.mode === 'navigate' ? new URL('./', self.registration.scope).href : request);

// Set when a newer page was saved than the one on screen. A page that has just opened
// asks for it, because a message sent while it is still loading would be missed.
let updateReady = false;
self.addEventListener('message', event => {
  if (event.data === 'lotto-check' && updateReady) event.source.postMessage('lotto-updated');
});

async function tellPagesUpdated() {
  updateReady = true;
  const pages = await self.clients.matchAll({ type: 'window' });
  pages.forEach(page => page.postMessage('lotto-updated'));
}

self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  // The terms page and other pages are kept under their own names
  const isApp = request.mode === 'navigate' && (url.pathname.endsWith('/') || url.pathname.endsWith('/index.html'));

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const key = isApp ? cacheKey(request) : request;
    const saved = await cache.match(key, { ignoreSearch: true });
    // Copied now: once the saved page is handed to the browser it can no longer be read here
    const savedText = saved && isApp ? saved.clone().text() : null;

    // A page request cannot be re-sent with options, so the page is fetched by its address
    const update = fetch(isApp ? url.href : request, { cache: 'no-cache' }).then(async response => {
      if (!response.ok || response.type !== 'basic') return response;
      if (saved && isApp) {
        const [before, after] = await Promise.all([savedText, response.clone().text()]);
        await cache.put(key, response.clone());
        if (before !== after) await tellPagesUpdated();
      } else {
        await cache.put(key, response.clone());
      }
      return response;
    });

    if (saved) {
      if (isApp) updateReady = false;
      event.waitUntil(update.catch(() => {}));
      return saved;
    }
    try {
      return await update;
    } catch (error) {
      const fallback = request.mode === 'navigate' && await cache.match(cacheKey(request));
      if (fallback) return fallback;
      throw error;
    }
  })());
});
