// réseau d'abord, pour que les mises à jour arrivent ; cache seulement hors ligne
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open('plat').then(k=>k.put(e.request,c))}return r}).catch(()=>caches.match(e.request)))});
