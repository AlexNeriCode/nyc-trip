// offline cache for the NYC trip app; the version changes on every build so phones pick up the new copy
const V='nyc-739e5ef1e5',PRE=["./", "index.html", "leaflet.css", "leaflet.min.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png", "sat/z11-12.json", "sat/z13-602.json", "sat/z13-603.json", "sat/z13-604.json", "sat/z14-1205.json", "sat/z14-1206.json", "sat/z14-1207.json", "sat/z14-1208.json", "sat/z15-1204.json", "sat/z15-1205.json", "sat/z15-1206.json", "sat/z15-1207.json", "sat/z15-1208.json", "sat/z16-1204.json", "sat/z16-1205.json", "sat/z16-1206.json", "sat/z16-1207.json", "sat/z16-1208.json"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(PRE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!=='nyc-fonts').map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin===location.origin){
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(V).then(k=>k.put('index.html',c));return x}).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r)));return}
 if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
  e.respondWith(caches.open('nyc-fonts').then(c=>c.match(r).then(m=>m||fetch(r).then(x=>{c.put(r,x.clone());return x}))))}
});
