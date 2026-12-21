/**
 * Sumbangin Family — Service Worker (gas-scale-turbo2 §4.7)
 * - Aset statis: cache-dulu + segarkan di latar (SWR)
 * - API GAS (script.google.com): TIDAK PERNAH di-cache SW
 */
var CACHE_NAME = 'sumbangin-v1.0.2';
var ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.svg',
  './css/style.css?v=1.0.0',
  './js/config.js?v=1.0.0',
  './js/api.js?v=1.0.0',
  './js/charts.js?v=1.0.0',
  './js/demo.js?v=1.0.0',
  './js/app.js?v=1.0.0'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(ASSETS);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (k) { return k !== CACHE_NAME; })
            .map(function (k) { return caches.delete(k); })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  if (req.url.indexOf('script.google.com') > -1 || req.url.indexOf('googleusercontent.com') > -1) return;

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).catch(function () { return caches.match('./index.html'); })
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(function (cached) {
      var net = fetch(req).then(function (res) {
        if (res && res.status === 200 && res.type === 'basic') {
          var copy = res.clone();
          caches.open(CACHE_NAME).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () { return cached; });
      return cached || net;
    })
  );
});
