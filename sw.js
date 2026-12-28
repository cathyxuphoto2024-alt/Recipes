const C='recipes-v5',F=['./','index.html','manifest.json','icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('recipes-')&&n!==C).map(n=>caches.delete(n))))));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
  const own=new URL(q.url).origin===location.origin,font=/fonts\.(googleapis|gstatic)\.com/.test(q.url);
  e.respondWith(caches.open(C).then(async c=>{
    const hit=await c.match(q,{ignoreSearch:q.mode==='navigate'});
    if(!own&&hit)return hit;
    try{const r=await fetch(q,own?{cache:'no-cache'}:undefined);if((own&&r.ok)||font)c.put(q,r.clone());return own&&!r.ok&&hit?hit:r}
    catch(x){if(hit)return hit;throw x}
  }))});
