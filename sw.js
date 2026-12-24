const C='lucida-v2';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','icon.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// Primero la red (para recibir mejoras); sin conexión, la copia guardada
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r})
 .catch(()=>caches.match(e.request,{ignoreSearch:true})))});
