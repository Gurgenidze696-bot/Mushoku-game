const F=['./','index.html','style.css','script.js','icon.svg','manifest.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open('mtl1').then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open('mtl1').then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request))));
