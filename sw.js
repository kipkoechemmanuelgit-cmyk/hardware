const CACHE_NAME = 'hb-hardware-v1';
const ASSETS = [
  '/', '/index.html', '/styles.css', '/app.js', '/manifest.json'
];

self.addEventListener('install', (e)=>{
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE_NAME).then(c=>c.addAll(ASSETS)));
});

self.addEventListener('activate', (e)=>{
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (e)=>{
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(cached=>{
    if (cached) return cached;
    return fetch(e.request).then(resp=>{
      // optional: cache new requests
      return resp;
    }).catch(()=>{
      // fallback for images or offline
      if (e.request.destination === 'image') return caches.match('/fallback-image.png');
      return new Response('Offline', { status: 503, statusText: 'Offline' });
    });
  }));
});