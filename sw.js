// Cache per far funzionare il gioco anche offline
const CACHE = 'rats-revenge-v2';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon.svg', './icon.png', './lib/three.module.min.js'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k.startsWith('rats-revenge-') && k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});

// Rete prima, cache come riserva
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
