const C="pocket-v223";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","i18n.js","art/sky-day.svg","art/classic-coins.svg","art/sky-night.svg","art/candy-day.svg","art/candy-night.svg","art/cream-day.svg","art/cream-night.svg"].map(u=>fetch(u,{cache:"reload"}).then(r=>r.ok&&c.put(u,r)))).catch(()=>{})))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k!=="pk-share"&&k.startsWith("pocket-")).map(k=>caches.delete(k)))).catch(()=>{}).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;const u=new URL(r.url);
  if(r.method==="POST"&&u.origin===location.origin&&u.pathname.endsWith("/share")){e.respondWith((async()=>{try{const fd=await r.formData();const f=fd.get("image");const t=["title","text","url"].map(k=>fd.get(k)).filter(Boolean).join(" ");const c=await caches.open("pk-share");if(f&&f.size)await c.put("shared-image",new Response(f,{headers:{"content-type":f.type||"image/jpeg"}}));if(t)await c.put("shared-text",new Response(t))}catch(x){}return Response.redirect(new URL("./?a=shared",r.url).href,303)})());return}
  if(r.method!=="GET")return;
  if(u.origin===location.origin){e.respondWith((async()=>{
    const net=fetch(u.href,{cache:"no-cache"}).then(res=>{if(res.redirected&&r.mode==="navigate")return Response.redirect(res.url,302);const cp=res.clone();if(res.ok)caches.open(C).then(c=>c.put(r,cp));return res});
    const cached=await caches.match(r,{ignoreSearch:r.mode==="navigate"})||(r.mode==="navigate"?await caches.match("./"):null);
    if(!cached)return net.catch(()=>caches.match("./"));
    // slow or no signal: show the saved copy after a short wait, the fresh one is saved for next time
    e.waitUntil(net.catch(()=>{}));
    return Promise.race([net.catch(()=>cached),new Promise(res=>setTimeout(()=>res(cached),r.mode==="navigate"?1200:600))]);
  })());return}
  if(u.hostname.endsWith("cdnjs.cloudflare.com")||u.hostname.endsWith("fonts.googleapis.com")||u.hostname.endsWith("fonts.gstatic.com")){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res})))}
});
