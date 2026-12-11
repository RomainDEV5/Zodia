/* L'Atelier Zodia — service worker minimal : le site passe toujours par le réseau d'abord
   (vous voyez vos modifications tout de suite) et retombe sur la copie en mémoire sans connexion. */
const V = 'zodia-v1';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== V; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(r).then(function (res) {
    if (res.status === 200) { var c = res.clone(); caches.open(V).then(function (x) { x.put(r, c); }); }
    return res;
  }).catch(function () { return caches.match(r).then(function (m) { return m || caches.match('/404.html'); }); }));
});
