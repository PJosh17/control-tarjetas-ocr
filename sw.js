const CACHE='control-tarjetas-v461-shell';
const SHELL=['./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('control-tarjetas-')&&k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin||r.mode!=='navigate')return;
 e.respondWith((async()=>{const key=new URL('./index.html',self.registration.scope).href;try{const response=await fetch(r,{cache:'no-cache'});if(response.ok){const cache=await caches.open(CACHE);await cache.put(key,response.clone());}return response;}catch(err){const cached=await caches.match(key);if(cached)return cached;throw err;}})());
});
