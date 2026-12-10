/* INTER Terrain : marche hors ligne. Changer VERSION à chaque mise à jour. */
const VERSION="iti-1.5b";const CORE=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>Promise.all(CORE.map(u=>c.add(new Request(u,u.startsWith("http")?{mode:"no-cors"}:{})).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("iti-")&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
  if(/googleapis\.com$|accounts\.google\.com$/.test(u.hostname)&&!/fonts\./.test(u.hostname))return; /* Google Drive : jamais en cache */
  if(r.mode==="navigate"){e.respondWith(fetch(r,{cache:"no-cache"}).then(x=>{const c=x.clone();caches.open(VERSION).then(k=>k.put("index.html",c));return x}).catch(()=>caches.open(VERSION).then(k=>k.match("index.html"))));return}
  if(u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$|cdnjs\.cloudflare\.com$/.test(u.hostname)){e.respondWith(caches.open(VERSION).then(k=>k.match(r).then(h=>h||fetch(r).then(x=>{if(x.ok||x.type==="opaque")k.put(r,x.clone());return x}))))}});
