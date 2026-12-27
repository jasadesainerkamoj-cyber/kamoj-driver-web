const CACHE = "kamoj-v2";

self.addEventListener("install", (e) => {
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.map(k => {
      if (k !== CACHE) return caches.delete(k);
    })).then(() => self.clients.claim())
  );
});

// Utamain INTERNET dulu, kalau offline baru ambil cache
// Biar gak ERR_FAILED lagi
self.addEventListener("fetch", (e) => {
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});

// Notif Push - biar bunyi walau ditutup
self.addEventListener("push", (e) => {
  const data = e.data ? e.data.json() : { title: "KamOj - Ada Order Baru!", body: "Ada order baru masuk, buka driver!" };
  e.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: "/icon-192.png",
      vibrate: [500, 200, 500],
      tag: "kamoj-order"
    })
  );
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(clients.openWindow("/driver.html"));
});
