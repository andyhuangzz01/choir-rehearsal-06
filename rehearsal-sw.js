const shell='choir-rehearsal-06-ui-v4';
const root=self.registration.scope;
const assets=['./','icon.png','rehearsal.css?v=2','player.js?v=4','cover.jpg',
  'rehearsal-qr.png','pitch-shift.js','stretch-core.js'].map(n=>new URL(n,root).href);
const index=new URL('index.html',root).href;
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(shell);
  // Install one consistent UI, bypassing any stale HTTP cache from v1.
  await cache.addAll(assets.map(url=>new Request(url,{cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  await Promise.all(['v1','v2','v3'].map(v=>caches.delete('choir-rehearsal-06-ui-'+v)));
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET')return;
  const path=request.url.split('?')[0];
  const key=(path===root||path===index) ? root : request.url;
  if(!assets.includes(key))return;
  event.respondWith((async()=>{
    const hit=await (await caches.open(shell)).match(key);
    return hit || fetch(request);
  })());
});
