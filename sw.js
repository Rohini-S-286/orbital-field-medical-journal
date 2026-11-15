// Orbital Field Medical Journal - Offline-First Service Worker
// Versioned cache name
const CACHE_NAME = 'ofmj-v16';

const STATIC_ASSETS = [
  './',
  './index.html',
  './tests.html',
  './slides.html',
  './styles.css',
  './clinical-ranges.js',
  './app.js',
  './src/data/missionState.js',
  './src/lib/readiness.js',
  './src/lib/forecast.js',
  './consistency.test.js',
  './manifest.json',
  './og-image.png',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable.png',
  './icons/favicon-32x32.png',
  './icons/apple-touch-icon.png',
  './fonts/fraunces.woff2',
  './fonts/inter.woff2',
  './data/indicators.json',
  './data/systems.json',
  './data/sources.json'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            console.log('[SW] Deleting obsolete cache:', key);
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Network-first strategy with cache fallback for instant updates and offline support
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
        }
        return networkResponse;
      })
      .catch(() => {
        // Fallback to cache when offline
        return caches.match(event.request, { ignoreSearch: true }).then((cachedResponse) => {
          if (cachedResponse) return cachedResponse;
          if (event.request.mode === 'navigate' || (event.request.headers.get('accept') && event.request.headers.get('accept').includes('text/html'))) {
            return caches.match('./index.html');
          }
        });
      })
  );
});
