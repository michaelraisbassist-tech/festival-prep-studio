const cacheName='festival-shell-v3-1';
const paths=['/','/index.html','/studio.webmanifest','/studio-192.png','/studio-512.png'];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(cacheName);
 await cache.addAll(paths);
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const r=event.request,u=new URL(r.url);
 const shell=u.origin===location.origin&&paths.includes(u.pathname)&&!u.search;
 const pdf=u.origin==='https://cdn.jsdelivr.net'&&/^\/npm\/pdfjs-dist@4\.10\.38\/build\/pdf(\.worker)?\.min\.mjs$/.test(u.pathname);
 if(r.method!=='GET'||(!shell&&!pdf))return;
 event.respondWith((async()=>{
 const cache=await caches.open(cacheName);
 try{const res=await fetch(r);if(res.ok&&!res.redirected)await cache.put(r,res.clone());return res}
 catch{return await cache.match(r)||Response.error()}
 })());
});
