const C='dm-v1',A=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='dm-cfg').map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow('./'))});
self.addEventListener('periodicsync',e=>{if(e.tag==='echeances')e.waitUntil(chk())});
async function chk(){
 const m=await (await caches.open('dm-cfg')).match('rem'),rem=m?+await m.text():7;
 const db=await new Promise((ok,ko)=>{const r=indexedDB.open('depenses',1);r.onsuccess=()=>ok(r.result);r.onerror=ko});
 const all=await new Promise((ok,ko)=>{const r=db.transaction('e').objectStore('e').getAll();r.onsuccess=()=>ok(r.result);r.onerror=ko});
 const d=new Date();d.setDate(d.getDate()+rem);
 const lim=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
 const l=all.filter(e=>e.paid===false&&e.due&&e.due<=lim);
 if(l.length)await self.registration.showNotification('Factures à régler',{body:l.slice(0,3).map(e=>e.ttl).join(', ')+(l.length>3?'…':''),icon:'icon-192.png',tag:'echeances'});
}
