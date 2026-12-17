// Toujours le réseau d'abord : les mises à jour arrivent, et l'appli s'ouvre quand même hors ligne.
const C="kiroku-1";
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET"||u.origin!==location.origin) return;
  const key=u.origin+u.pathname;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(key,c))}return r}).catch(()=>caches.match(key)));
});
