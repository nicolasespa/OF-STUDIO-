const CACHE='ofstudio-shell-v16';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon.svg'];
const ROOT=new URL('./',self.location.href);
const INDEX=new URL('index.html',ROOT).href;
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('ofstudio-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(e.request.method!=='GET'||url.origin!==ROOT.origin)return;
  // Experimental editors must never replace the offline production shell.
  if(url.pathname.startsWith(new URL('craft-preview/',ROOT).pathname))return;
  if(e.request.mode==='navigate'){
    if(url.pathname!==ROOT.pathname&&url.pathname!==new URL('index.html',ROOT).pathname)return;
    e.respondWith(fetch(e.request).then(r=>{
      if(r.ok){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(INDEX,copy)));}
      return r;
    }).catch(()=>caches.match(INDEX)));
    return;
  }
  e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));
});
