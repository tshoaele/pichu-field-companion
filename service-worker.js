const CACHE_NAME = 'pichu-field-companion-v25';
const APP_FILES = [
  './index.html',
  './forest-pichu.html',
  './forest-bg.webp', './forest-bg-mobile.webp',
  './manifest.webmanifest',
  './icons/pichu-192.png',
  './icons/pichu-512.png',
  './icons/pichu-maskable-512.png',
  './icons/pichu-apple-180.png'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(key => key.startsWith('pichu-field-companion-') && key !== CACHE_NAME)
        .map(key => caches.delete(key))
    )).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== self.location.origin) return;
  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request).catch(() => caches.match('./forest-pichu.html')));
    return;
  }
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request)));
});
