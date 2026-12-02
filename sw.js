const CACHE = 'heig-notes-pwa-v2-icon';
const ASSETS = ['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('heig-notes-pwa-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
 const r=e.request; if(r.method !== 'GET' || !r.url.startsWith(self.registration.scope)) return;
 e.respondWith((async()=>{const c=await caches.open(CACHE); try {const response=await fetch(r); if(response.ok) await c.put(r,response.clone()); return response;} catch(err){const cached=await c.match(r); if(cached) return cached; if(r.mode==='navigate') return (await c.match('./index.html')) || Response.error(); return Response.error();}})());
});
