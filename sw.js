const prefix='personal-feed:'+self.registration.scope+':';
const cacheName=prefix+"2026-12-04T22-34-59-186Z-c893a9";
const shell=["./","./assets/index-DamB3CVk.css","./assets/index-Dt7VRe95.js","./feed.json","./icon-180.png","./icon-192.png","./icon-512.png","./index.html","./manifest.webmanifest","./THIRD-PARTY-NOTICES.txt"].map(url=>new URL(url,self.registration.scope).href);
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(shell)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(prefix)&&key!==cacheName).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET'||!shell.includes(event.request.url))return;
event.respondWith(fetch(event.request,{cache:'no-cache'}).then(async response=>{if(response.ok){const cache=await caches.open(cacheName);await cache.put(event.request,response.clone())}return response}).catch(async()=>await caches.match(event.request)||Response.error()))});