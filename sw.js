const C="pocket-v77";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","i18n.js","art/sky-day.svg","art/sky-night.svg","art/candy-day.svg","art/candy-night.svg"]).catch(()=>{})))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{const r=e.request;const u=new URL(r.url);
  if(r.method==="POST"&&u.origin===location.origin&&u.pathname.endsWith("/share")){e.respondWith((async()=>{try{const fd=await r.formData();const f=fd.get("image");const t=["title","text","url"].map(k=>fd.get(k)).filter(Boolean).join(" ");const c=await caches.open("pk-share");if(f&&f.size)await c.put("shared-image",new Response(f,{headers:{"content-type":f.type||"image/jpeg"}}));if(t)await c.put("shared-text",new Response(t))}catch(x){}return Response.redirect(new URL("./?a=shared",r.url).href,303)})());return}
  if(r.method!=="GET")return;
  if(u.origin===location.origin){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||caches.match("./"))));return}
  if(u.hostname.endsWith("cdnjs.cloudflare.com")||u.hostname.endsWith("fonts.googleapis.com")||u.hostname.endsWith("fonts.gstatic.com")){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put(r,cp));return res})))}
});
