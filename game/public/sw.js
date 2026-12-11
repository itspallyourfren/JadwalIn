// Service Worker - Cache-First for Assets, Network-First for HTML
const CACHE_NAME = 'jadwalin-cache-v2';

// Static assets to immediately warm up
const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/assets/bg/bg_main_menu.webp',
  '/assets/logo/logo_jadwalin.webp',
  '/assets/logo/logo_1x1.webp',
  '/assets/char/mascot_anna.webp',
  '/assets/bg/tabletop_game.webp',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(PRECACHE_URLS).catch(() => {});
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;

  // Only handle GET requests
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Exclude external API/webhooks (e.g., Google Scripts, training endpoints) and local dev
  if (!url.origin.includes(self.location.origin) || url.hostname === 'localhost' || url.hostname === '127.0.0.1') {
    return;
  }

  // Never intercept crawl/discovery metadata files (robots.txt, sitemap.xml, llms.txt, IndexNow key, manifest)
  if (
    url.pathname === '/robots.txt' ||
    url.pathname === '/sitemap.xml' ||
    url.pathname === '/llms.txt' ||
    url.pathname === '/manifest.webmanifest' ||
    url.pathname.endsWith('.xml') ||
    url.pathname.endsWith('.txt')
  ) {
    return;
  }

  // 1. Navigation (HTML): Network-first with cache fallback
  if (request.mode === 'navigate' || request.destination === 'document') {
    event.respondWith(
      fetch(request)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const clone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return networkResponse;
        })
        .catch(() => caches.match(request).then((res) => res || caches.match('/index.html')))
    );
    return;
  }

  // 2. Static Assets (Images, Audio, Scripts, Styles): Cache-first
  const isStaticAsset =
    url.pathname.startsWith('/assets/') ||
    request.destination === 'image' ||
    request.destination === 'audio' ||
    request.destination === 'script' ||
    request.destination === 'style' ||
    request.destination === 'font';

  if (isStaticAsset) {
    event.respondWith(
      caches.match(request).then((cachedResponse) => {
        if (cachedResponse) {
          return cachedResponse;
        }

        return fetch(request).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const clone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, clone));
          }
          return networkResponse;
        });
      })
    );
  }
});

// 3. Dynamic On-Demand Pre-warming (Triggered during Character Select / Briefing)
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'PREWARM_ASSETS' && Array.isArray(event.data.urls)) {
    caches.open(CACHE_NAME).then((cache) => {
      event.data.urls.forEach((url) => {
        cache.match(url).then((exists) => {
          if (!exists) {
            fetch(url).then((response) => {
              if (response && response.status === 200) {
                cache.put(url, response);
              }
            }).catch(() => {});
          }
        });
      });
    });
  }
});
