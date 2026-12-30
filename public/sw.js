/* Service Worker – Monumento Al Pipila (monumentoalpipila.com)
 * 策略：
 *  - 页面导航：网络优先，失败时回退到缓存页面，实现离线可用。
 *  - 同源静态资源（图片/图标/CSS/JS）：缓存优先 + 后台更新（stale-while-revalidate）。
 */
const CACHE_NAME = 'monumentoalpipila-v1';

const PRECACHE_URLS = [
  '/',
  '/manifest.webmanifest',
  '/icons/icon-192.png',
  '/icons/icon-512.png',
  '/images/hero.jpg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;

  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Do not serve cached forecasts to older pages.
  if (url.pathname === '/api/weather') {
    event.respondWith(new Response(null, { status: 410, headers: { 'Cache-Control': 'no-store' } }));
    return;
  }

  // Keep map and legal pages out of the generic cache and home fallback.
  const fresh = /^\/(zh|en|es)\/(?:guanajuato-travel-map|privacy-policy|terms-of-service)(?:\/|\.html|\/index\.html)?$/.exec(url.pathname);
  if (fresh) {
    const lang = fresh[1];
    event.respondWith(
      fetch(request, { cache: 'no-store' }).catch(() => {
        const offline = {
          zh: '暂时无法加载此页面，请检查网络连接后重试。',
          en: 'This page is unavailable. Check your connection and try again.',
          es: 'Esta página no está disponible. Comprueba tu conexión y vuelve a intentarlo.',
        };
        return new Response(offline[lang], {
          status: 503,
          headers: {
            'Cache-Control': 'no-store',
            'Content-Type': 'text/plain; charset=utf-8',
            'Content-Language': lang,
          },
        });
      })
    );
    return;
  }

  // 页面导航：网络优先，离线时回退到缓存
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          return response;
        })
        .catch(() =>
          caches.match(request).then(
            (cached) =>
              cached ||
              caches.match('/').then((home) => home || new Response('Offline', { status: 503, statusText: 'Offline' }))
          )
        )
    );
    return;
  }

  // 静态资源：缓存优先 + 后台更新
  event.respondWith(
    caches.match(request).then((cached) => {
      const networkFetch = fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);

      return cached || networkFetch;
    })
  );
});
