/* Giffen PWA: cache only the app's own static files; prefer current network content. */
const CACHE='giffen-static-v5-16-20261210';
const ASSETS=['/','/index.html','/styles.css','/art/street.png','/art/floor.png','/art/floor1.png','/art/floor2.png','/art/floor3.png','/art/strip.png','/art/wall.png','/art/vault.png','/art/frame.png','/art/medals.png','/fonts/pixelify-sans-400.woff2','/question-bank.js','/leaderboard.js','/manifest.webmanifest','/pwa-192.png','/pwa-512.png','/favicon.ico','/favicon-48x48.png','/favicon-96x96.png','/favicon-192x192.png','/apple-touch-icon.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('giffen-static-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==self.location.origin)return;
 if(req.mode==='navigate'&&(url.pathname==='/'||url.pathname==='/index.html')){
  event.respondWith(fetch(req).then(async res=>{if(res.ok){const copy=res.clone();try{await (await caches.open(CACHE)).put('/index.html',copy)}catch{}}return res}).catch(async()=>await caches.match('/index.html')||await caches.match('/')||Response.error()));return;
 }
 if(ASSETS.includes(url.pathname))event.respondWith(fetch(req).then(async res=>{if(res.ok){const copy=res.clone();try{await (await caches.open(CACHE)).put(req,copy)}catch{}}return res}).catch(async()=>await caches.match(req)||await caches.match(url.pathname)||Response.error()));
});
