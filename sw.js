'use strict';
// Increase this release identifier whenever any application file changes.
const VERSION = '1.3.1';
const PREFIX = 'frontline-mobile:' + self.registration.scope + ':';
const CACHE = PREFIX + VERSION + '-specialized-air-defense';
const files = ['index.html','terrain.js','sectors.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
const urls = files.map(f => new URL(f,self.registration.scope).href);
const entry = urls[0];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // Fail installation rather than offering an incomplete offline build.
    await cache.addAll(urls.map(url => new Request(url, {cache:'reload'})));
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener('message', event => {
  if(event.data?.type==='ACTIVATE_UPDATE') event.waitUntil(self.skipWaiting());
  if(event.data?.type==='OFFLINE_STATUS') event.waitUntil((async()=>{
    const cache=await caches.open(CACHE);
    const complete=(await Promise.all(urls.map(u=>cache.match(u)))).every(Boolean);
    event.ports[0]?.postMessage({complete,version:VERSION});
  })());
});
self.addEventListener('fetch', event => {
  const req=event.request;
  if(req.method!=='GET')return;
  const u=new URL(req.url), root=new URL(self.registration.scope);
  if(u.origin!==root.origin)return;
  if(req.mode==='navigate' && (u.pathname===root.pathname || u.pathname===new URL(entry).pathname)){
    event.respondWith((async()=>{
      const cache=await caches.open(CACHE), hit=await cache.match(entry);
      if(hit)return hit;
      try{const response=await fetch(entry);if(response.ok)await cache.put(entry,response.clone());return response;}
      catch{return new Response('Frontline ist noch nicht offline gespeichert. Bitte einmal mit Internetverbindung öffnen.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});}
    })());return;
  }
  if(urls.includes(u.href))event.respondWith((async()=>{
    const cache=await caches.open(CACHE);return (await cache.match(req))||fetch(req);
  })());
});
