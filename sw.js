const C='registros-1', V='https://www.gstatic.com/firebasejs/13.5.1/';
self.addEventListener('install',e=>{
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(c=>c.addAll(['./',V+'firebase-app.js',V+'firebase-auth.js',V+'firebase-firestore.js'])));
});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=e.request.url;
  if(e.request.method!=='GET')return;
  if(u.startsWith(V))e.respondWith(caches.match(u).then(r=>r||fetch(e.request)));
  else if(e.request.mode==='navigate'&&u.startsWith(self.registration.scope))
    e.respondWith(fetch(e.request).then(r=>{
      if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put('./',k)))}
      return r;
    }).catch(()=>caches.match('./')));
});