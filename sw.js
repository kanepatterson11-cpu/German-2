const V="dst-v1",F=["./","index.html","flashcards.html","manifest.json","manifest-cards.json","icon-180.png","icon-192.png","icon-512.png","icon-cards-180.png","icon-cards-192.png","icon-cards-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
