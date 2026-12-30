const name06='choir-rehearsal-06-ui-v1';
const root=self.registration.scope;
const files=['./','index.html','icon.png','rehearsal.css','player.js','cover.jpg','rehearsal-qr.png'].map(n=>new URL(n,root).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const c=await caches.open(name06);
  await c.addAll(files.filter(f=>f!==new URL('index.html',root).href));
  await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  const key=url.href.split('?')[0];
  if(e.request.method!=='GET'||!files.includes(key))return;
  e.respondWith((async()=>{
    const c=await caches.open(name06);
    const path=key===new URL('index.html',root).href?root:key;
    const hit=await c.match(path);
    const updated=fetch(e.request).then(async r=>{
      if(r.ok&&r.type==='basic')await c.put(path,r.clone()).catch(()=>{});
      return r
    }).catch(()=>null);
    if(hit)return hit;
    return (await updated)||Response.error()
  })())
});
