const CACHE="shop-v1";
const SDK="https://www.gstatic.com/firebasejs/10.12.2/firebase-";
const FILES=["./","./index.html",SDK+"app.js",SDK+"auth.js",SDK+"firestore.js"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener("fetch",e=>{
  const u=e.request.url;
  const own=u.startsWith(self.registration.scope);
  if(e.request.method!=="GET"||!(own||u.startsWith(SDK)||u.startsWith("https://fonts."))) return;
  // newest app file when online, saved copy when offline
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){const copy=r.clone(); caches.open(CACHE).then(c=>c.put(e.request,copy))}
    return r;
  }).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
