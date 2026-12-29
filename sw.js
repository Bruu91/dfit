// Apre subito la copia salvata (anche senza rete) e intanto scarica quella nuova.
const C = 'dfit-v12';
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => Promise.all(['./', 'guide.js', 'davide.webp', 'alice.webp', 'corsa.webp', 'manifest.json', 'icon-192.png', 'icon-512.png'].map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || e.request.cache === 'no-store') return;
  const u = new URL(e.request.url);
  if (u.origin !== location.origin && !/^fonts\./.test(u.hostname)) return;
  e.respondWith(caches.open(C).then(async c => {
    const old = await c.match(e.request, { ignoreSearch: u.origin === location.origin });
    const fresh = fetch(e.request, u.origin === location.origin ? { cache: 'no-cache' } : {}).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    if (old) { e.waitUntil(fresh.catch(() => {})); return old; }
    return fresh;
  }));
});
