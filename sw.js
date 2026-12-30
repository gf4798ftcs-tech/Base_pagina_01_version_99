const CACHE='croche-v99-'+self.registration.scope;
const FILES=["wood96.png","contador-icon.png", "counter-design02-clean.png", "counter-wood-corner.png", "escaneo-icon.png", "history-design02-clean.png", "home-design01.png", "icon-192.png", "icon-512.png", "projects-bottom-decor.png", "projects-design02-clean.png", "puntos-icon-completo.png", "puntos-icon.png", "vueltas-icon.png", "index.html", "manifest.webmanifest"];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const store=await caches.open(CACHE);
 await store.addAll(FILES.map(name=>new Request(new URL(name,self.registration.scope),{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
 const url=new URL(req.url);
 const file=url.pathname.slice(new URL(self.registration.scope).pathname.length)||'index.html';
 if(!FILES.includes(file))return;
 event.respondWith((async()=>{
  const store=await caches.open(CACHE);
  const local=new URL(file,self.registration.scope).href;
  try{
   const response=await fetch(req,{cache:'no-store'});
   if(response.ok){try{await store.put(local,response.clone())}catch{}return response}
   return (await store.match(local))||response;
  }catch{return (await store.match(local))||Response.error()}
 })());
});
