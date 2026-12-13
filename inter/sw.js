/* INTER Terrain est devenu COMPANION GO (adresse au-dessus) : ce service worker se retire et renvoie vers la nouvelle appli. */
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("iti-")).map(k=>caches.delete(k)))).then(()=>self.registration.unregister()).then(()=>self.clients.matchAll({type:"window"})).then(cs=>cs.forEach(c=>{try{c.navigate(new URL("../",self.registration.scope).href)}catch(e){}})))});
