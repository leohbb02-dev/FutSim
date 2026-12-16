const CACHE = 'futsim-pwa-1.0.25-1';
const ROOT = new URL('./', self.location.href).href;
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE))));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const key of await caches.keys()) if (key.startsWith('futsim-pwa-') && key !== CACHE) await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin || !url.href.startsWith(ROOT)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(req);
      if (response.ok && response.type === 'basic') {
        await cache.put(req, response.clone());
        if (req.mode === 'navigate') await cache.put(new URL('./index.html', ROOT).href, response.clone());
      }
      return response;
    } catch (err) {
      const cached = await cache.match(req);
      if (cached) return cached;
      if (req.mode === 'navigate') return (await cache.match(new URL('./index.html', ROOT).href)) || Response.error();
      return Response.error();
    }
  })());
});
