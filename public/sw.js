self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// Network only: never cache SO, credentials, API responses or business data.
self.addEventListener('fetch',e=>{if(e.request.method==='GET' && e.request.mode==='navigate' && new URL(e.request.url).origin===self.location.origin){e.respondWith(fetch(e.request).catch(()=>new Response('<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><h2>F.Duyệt Giảm Giá</h2><p>Không có kết nối Internet. Vui lòng kết nối lại và tải lại trang.</p>',{headers:{'Content-Type':'text/html; charset=utf-8'},status:503})));}});
