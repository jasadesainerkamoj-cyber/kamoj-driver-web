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

self.addEventListener('push',(e)=>{let d={};try{d=e.data?e.data.json():{};}catch(x){d={body:e.data?e.data.text():''};}e.waitUntil(self.registration.showNotification(d.title||'🛵 Order baru KamOj!',{body:d.body||'Ada order masuk, buka KamOj Driver.',icon:'icon-192.png',badge:'icon-192.png',vibrate:[300,100,300],requireInteraction:true,data:{url:d.url||'driver.html'}}));});self.addEventListener('notificationclick',(e)=>{e.notification.close();var url=(e.notification.data&&e.notification.data.url)||'driver.html';e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(function(list){for(var i=0;i<list.length;i++){if(list[i].url.indexOf('kamoj')>=0&&'focus' in list[i])return list[i].focus();}if(clients.openWindow)return clients.openWindow(url);}));});
