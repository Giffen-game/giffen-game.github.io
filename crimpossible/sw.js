// Works offline: fresh files when there's a connection, saved ones when there isn't.
const PREFIX = 'crimpossible-', CACHE = PREFIX + '1.0.0';
const ASSETS = ['./', 'index.html', 'styles.css', 'bank.js', 'engine.js', 'glossary.js', 'art.js', 'gym.js', 'config.js', 'game.js', 'how-to-play.html', 'privacy.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'fonts/bagel-fat-one-latin-400-normal.woff2', 'fonts/figtree-latin-wght-normal.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS.map(a => new Request(a, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith(PREFIX) && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope) || /stats\.html|bank\.json/.test(u.pathname)) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE), key = u.origin + u.pathname, saved = await c.match(key), net = fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) c.put(key, r.clone()); return r; });
    if (!saved) return net; let t; // on a very slow connection, play from the saved copy after 3 seconds
    try { return await Promise.race([net, new Promise(r => { t = setTimeout(() => r(saved), 3000); })]); } catch (x) { return saved; } finally { clearTimeout(t); }
  })());
});
