const CACHE_PREFIX = "jadu-web:"+new URL(self.registration.scope).pathname+":";
const VERSION = CACHE_PREFIX+"v79c-play20261109";
const SHELL = ["./","./index.html","./styles.css","./app.js","./app.bundle.js","./music.js","./pet.js",
  "./store.js","./library-data.js","./library-sync.js","./playlist-import.js","./music-config.js","./auth.js","./auth-config.js","./shared.js","./account-panel.js","./youtube-account.js","./manifest.webmanifest",
  "./account-test/index.html","./account-test/manifest.webmanifest","./inapp/index.html","./inapp/manifest.webmanifest","./native-auth.js","./privacy.html","./assets/icon.png","./assets/jadu-paw-32-20261107-v2.png","./assets/jadu-paw-192-20261107-v2.png","./assets/jadu-paw-512-20261107-v2.png","./assets/apple-touch-icon-20261107-v2.png","./data/animations.json","./data/basic-lexicon.json"];
async function match(request) {
  try { return await caches.match(request); } catch { return undefined; }
}
async function remember(request,response) {
  try { const copy=response.clone(); const cache=await caches.open(VERSION); await cache.put(request,copy); } catch {}
}
self.addEventListener("install",event=>{
  event.waitUntil(caches.open(VERSION).then(cache=>cache.addAll(SHELL)).catch(()=>{}).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(CACHE_PREFIX)&&key!==VERSION)
    .map(key=>caches.delete(key)))).catch(()=>{}).then(()=>self.clients.claim()));
});
self.addEventListener("message",event=>{
  if (event.data==="ACTIVATE_UPDATE") self.skipWaiting();
});
self.addEventListener("fetch",event=>{
  const request=event.request,url=new URL(request.url),scope=new URL(self.registration.scope);
  // Authentication and YouTube stay on their official origins. No user data is uploaded or cached here.
  if (request.method!=="GET" || url.origin!==scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  const path=url.pathname.slice(scope.pathname.length);
  if (request.mode==="navigate") {
    const documentPath=/^account-test\/(?:index\.html)?$/.test(path)?"./account-test/index.html":/^inapp\/(?:index\.html)?$/.test(path)?"./inapp/index.html":"./index.html";
    event.respondWith((async()=>{
      try {
        const response=await fetch(request,{cache:"no-store"});
        if (response.ok && (path==="" || path==="index.html" || /^account-test\/(?:index\.html)?$/.test(path) || /^inapp\/(?:index\.html)?$/.test(path))) event.waitUntil(remember(new URL(documentPath,scope).href,response));
        return response;
      } catch { return await match(path==="privacy.html"?request:new URL(documentPath,scope).href) ||
        new Response("인터넷에 다시 연결해서 자두를 열어 주세요.",{status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}}); }
    })()); return;
  }
  // Safari audio requests byte ranges. Leave media to the browser's HTTP cache/range handling;
  // serving a cached whole response here incorrectly turns its partial request into HTTP 200.
  if (path.startsWith("assets/pet/Sounds/")) return;
  if (path.startsWith("assets/pet/")) {
    event.respondWith((async()=>{
      const saved=await match(request); if (saved) return saved;
      const response=await fetch(request,{cache:"no-store"});
      if (response.ok) event.waitUntil(remember(request,response));
      return response;
    })()); return;
  }
  if (SHELL.some(item=>item.replace(/^\.\//,"")===path)) {
    event.respondWith((async()=>{
      try {
        const response=await fetch(request,{cache:"no-store"});
        if (response.ok) event.waitUntil(remember(request,response));
        return response;
      } catch { return await match(request) || new Response("",{status:503}); }
    })());
  }
});
