const CACHE='shop-ledger-darya-v5';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon.png','./icon512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('shop-ledger-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;e.respondWith(caches.open(CACHE).then(async c=>{if(e.request.mode==='navigate'){try{let r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}catch(err){return await c.match(e.request)||await c.match('./index.html')}}return await c.match(e.request)||fetch(e.request)}))});
