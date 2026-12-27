// sw.js - PWA KamOj versi simpel buat Android Studio
const CACHE = 'kamoj-v1';

self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.map(k => { if(k !== CACHE) return caches.delete(k); })
    )).then(() => self.clients.claim())
  );
});

// Biar bisa di-install, tapi gak ngunci. Semua ambil dari internet langsung.
self.addEventListener('fetch', (e) => {
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
