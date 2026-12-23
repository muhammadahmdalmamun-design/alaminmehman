// নেটওয়ার্ক আগে: সবসময় নতুন ফাইল, ইন্টারনেট না থাকলে জমানো কপি
const C='mehman-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(res=>{
    if(res.ok){const cp=res.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,cp)));}
    return res;
  }).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||Response.error())));
});
