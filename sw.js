/* COMPANION GO : marche hors ligne. Changer VERSION à chaque mise à jour. */
const VERSION="irt-2.3";const CORE=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","q19-trame.txt"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("irt-")&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
  if(u.origin===location.origin&&u.searchParams.has("v"))return; /* vérification de version : toujours le réseau */
  if(u.origin===location.origin&&u.pathname.startsWith(new URL("inter/",self.registration.scope).pathname))return; /* INTER Terrain a son propre cache */
  /* page : réseau d'abord (pour les mises à jour), cache si pas de réseau */
  if(r.mode==="navigate"){e.respondWith(fetch(r,{cache:"no-cache"}).then(x=>{const c=x.clone();caches.open(VERSION).then(k=>k.put("index.html",c));return x}).catch(()=>caches.match("index.html")));return}
  /* polices Google et fichiers de l'appli : cache d'abord */
  if(u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(x=>{if(x.ok||x.type==="opaque"){const c=x.clone();caches.open(VERSION).then(k=>k.put(r,c))}return x})))}});
