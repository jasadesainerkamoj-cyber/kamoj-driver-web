const CACHE = "kamoj-v1";
const FILES = ["/", "/driver.html", "/index.html", "/manifest.json"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(()=> self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (e) => {
  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request).catch(()=> caches.match("/driver.html")))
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
