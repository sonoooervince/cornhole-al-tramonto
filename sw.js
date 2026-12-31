const V='cornhole-a85e45eb20',B='/v/a85e45eb20/';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* i file del gioco non cambiano mai nome per nome: si tengono. La pagina si chiede sempre alla rete, e senza rete si usa l'ultima */
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;const fisso=u.pathname.startsWith(B);if(!fisso&&e.request.mode!=='navigate')return;
 e.respondWith(caches.open(V).then(async c=>{const h=await c.match(e.request,{ignoreSearch:true});if(fisso&&h)return h;try{const r=await fetch(e.request);if(r.status===200)c.put(e.request,r.clone()).catch(()=>{});return r}catch(x){if(h)return h;throw x}}))});
