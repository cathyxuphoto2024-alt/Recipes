const C='recipes-v2',F=['./','index.html','manifest.json','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'}))))));
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.delete('recipes-v1')));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(e.request,{ignoreSearch:e.request.mode==='navigate'});if(hit)return hit;
    const r=await fetch(e.request);if(/fonts\.(googleapis|gstatic)\.com/.test(e.request.url))c.put(e.request,r.clone());return r}))});
