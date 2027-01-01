/* Anotador de Truco — service worker
   The page itself is network-first (falling back to the cache when offline or
   slow), so a release always reaches installed clients. Everything else is
   cache-first. Bump CACHE on every release anyway: it refreshes the icons and
   the offline copy. */
var CACHE = 'truco-v10';
var NET_TIMEOUT = 3000;
var ASSETS = [
  '.',
  'index.html',
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/apple-touch-icon.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE)
      .then(function (c) {
        /* reload: never fill the new cache from the browser's HTTP cache */
        return c.addAll(ASSETS.map(function (a) { return new Request(a, { cache: 'reload' }); }));
      })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k !== CACHE) return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

/* Latest page from the network; the cached one if it fails or takes too long */
function freshPage(req) {
  return caches.match('index.html').then(function (cached) {
    /* no-cache: revalidate instead of trusting the browser's HTTP cache */
    var net = fetch(req.url, { cache: 'no-cache' }).then(function (res) {
      if (!res.ok) return cached || res;
      var copy = res.clone();
      return caches.open(CACHE)
        .then(function (c) { return c.put('index.html', copy); })
        .catch(function () {})
        .then(function () { return res; });
    });
    if (!cached) return net;
    var slow = new Promise(function (ok) {
      setTimeout(function () { ok(cached); }, NET_TIMEOUT);
    });
    return Promise.race([net.catch(function () { return cached; }), slow]);
  });
}

self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  if (e.request.mode === 'navigate') { e.respondWith(freshPage(e.request)); return; }
  e.respondWith(
    caches.match(e.request).then(function (hit) { return hit || fetch(e.request); })
  );
});
