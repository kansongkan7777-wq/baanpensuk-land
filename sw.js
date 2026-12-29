const V="bps-land-v116";
const FILES=["./","index.html","manifest.webmanifest","manifest.webmanifest?v=2","icons/bps-icon-192-v2.png","icons/bps-icon-512-v2.png","icons/bps-maskable-512-v2.png","icons/bps-apple-touch-icon-v2.png","icons/logo-mark.png","docs/broker-exclusive.pdf","docs/broker-open.pdf","docs/deposit-short.pdf","docs/form-land-transfer.pdf","docs/form-sale.pdf","docs/form-land-sale-nonwai.pdf","docs/form-family.pdf","docs/form-title-handover-legal.pdf","docs/form-balance-receipt.pdf","docs/form-receipt.pdf","docs/form-balance-bank.pdf","lib/pdfjs/pdf.min.js","lib/pdfjs/pdf.worker.min.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  const u=new URL(r.url);if(u.origin!==location.origin)return;
  if(u.pathname.endsWith("version.json"))return;
  if(u.pathname.endsWith("config.json")){e.respondWith(fetch(r,{cache:"no-store"}).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put("config.json",cp))}return res}).catch(()=>caches.match("config.json",{ignoreSearch:true}).then(m=>m||new Response("{}",{status:404}))));return}
  if(u.pathname.includes("/docs/")){e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})));return}
  if(r.mode==="navigate"){
    e.respondWith(fetch(r.url,{cache:"no-cache",credentials:"same-origin"}).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put("index.html",cp));return res}).catch(()=>caches.match("index.html",{ignoreSearch:true})));
    return;
  }
  if(/manifest\.webmanifest$|\/icons\//.test(u.pathname)){e.respondWith(fetch(r,{cache:"no-cache"}).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true})));return}
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})));
});
