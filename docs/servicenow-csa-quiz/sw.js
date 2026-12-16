/* Only this application's local, public study resources are cached. */
const PREFIX='csa-study-pwa-', CACHE=PREFIX+'v2';
const BASE=new URL('./',self.location.href);
const files=['index.html','content.js','official-visuals.js','pwa.js','plus.js','plus.css','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable.png'];
const urls=files.map(p=>new URL(p,BASE).href);
const HOME=urls[0];
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})))));
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{for(const name of await caches.keys())if(name.startsWith(PREFIX)&&name!==CACHE)await caches.delete(name);await self.clients.claim()})());
});
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET')return;
 const url=new URL(request.url);
 if(url.origin!==BASE.origin)return;
 const key=url.origin+url.pathname;
 const home=request.mode==='navigate'&&(key===BASE.href||key===HOME);
 if(!home&&!urls.includes(key))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE), target=home?HOME:key;
  try{
   const response=await fetch(request,{cache:'no-cache'});
   if(response.ok&&response.type!=='opaque'){
    try{await cache.put(target,response.clone())}catch{}
    return response;
   }
   return await cache.match(target)||response;
  }catch{
   return await cache.match(target)||new Response('Study materials unavailable. Reconnect and open the app once to prepare offline access.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
  }
 })());
});
