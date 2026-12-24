// Bondline service worker: keeps the app working offline.
// Change VERSION whenever you upload new files so phones and laptops pick up the update.
// Fonts, icons and the libraries in /vendor/ live in a separate cache (STATIC) that survives updates,
// so an update only re-downloads the app itself. Bump STATIC only if you replace one of those files.
const VERSION='bondline-v55-1';
const STATIC='bondline-static-1';
const CORE=["./", "./index.html", "./app.js", "./mistakes.js", "./chem-core.js", "./assets/draw.js", "./assets/ink.js", "./assets/inkmol.js", "./assets/inkmol.bin", "./assets/inktext.js", "./assets/inktext.bin", "./assets/draw.css", "./assets/sketch2mol.js", "./sq-mark.js", "./sq.js", "./sq-1.js", "./sq-2.js", "./sq-3.js", "./sq-4.js", "./sq-5.js", "./sq-6.js", "./sq-7.js", "./sq-8.js", "./sq-9.js", "./sq-10.js", "./sq-11.js", "./sq-12.js", "./sq-kw.js", "./loader.js", "./boot.js", "./season.js", "./sheets.js", "./landing.js", "./landing3d.js", "./landing-ink.js", "./manifest.webmanifest", "./firebase-config.js", "./pro-config.js", "./guide-data.js", "./course-x1.js", "./course-x2.js", "./course-x3.js", "./course-x4.js", "./course-x5.js", "./course-x6.js", "./course-x7.js", "./course-x8.js", "./course-x9.js", "./course-x10.js", "./course-x11.js", "./course-x12.js", "./syllabus-data.js", "./course-deep-1.js", "./course-deep-2.js", "./course-deep-3.js", "./course-deep-4.js", "./course-deep-5.js", "./course-deep-6.js", "./course-deep-7.js", "./course-anal.js", "./course-new-1.js", "./course-new-2.js", "./course-new-3.js", "./course-qn-1.js", "./course-qn-2.js", "./course-qn-3.js", "./course-qn-4.js", "./course-qn-5.js", "./course-qn-6.js", "./course-easy-1.js", "./course-easy-2.js", "./course-easy-3.js", "./course-easy-4.js", "./course-easy-5.js", "./course-easy-6.js", "./diagrams.js", "./bondle-core.js", "./bondle-data.js", "./bondle-science.js", "./bondle-more.js", "./bondle/", "./bondle/bondle.js", "./bondle/bondle.css", "./extras.css", "./assets/track.js", "./assets/tksync.js"];
// Needed offline from the start: sign-in/sync, 3D models, and the fonts the notebook uses.
const STATIC_ASSETS=["./vendor/firebase-app-compat.js", "./vendor/firebase-auth-compat.js", "./vendor/firebase-firestore-compat.js", "./vendor/three.min.js", "./icons/icon-32.png", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/maskable-512.png", "./icons/apple-touch-icon.png", "./fonts/bricolage-grotesque-latin-400-normal.woff2", "./fonts/bricolage-grotesque-latin-600-normal.woff2", "./fonts/bricolage-grotesque-latin-700-normal.woff2", "./fonts/source-serif-4-latin-400-normal.woff2", "./fonts/source-serif-4-greek-400-normal.woff2", "./fonts/source-serif-4-latin-600-normal.woff2", "./fonts/source-serif-4-greek-600-normal.woff2", "./fonts/source-serif-4-latin-400-italic.woff2", "./fonts/source-serif-4-greek-400-italic.woff2", "./fonts/caveat-latin-400-normal.woff2", "./fonts/jetbrains-mono-latin-400-normal.woff2", "./fonts/caveat-latin-600-normal.woff2", "./fonts/jetbrains-mono-latin-600-normal.woff2", "./fonts/nunito-latin-400-normal.woff2", "./fonts/nunito-latin-700-normal.woff2", "./fonts/nunito-latin-400-italic.woff2"];
// The maths, PDF and PowerPoint libraries (about 3 MB) are saved the first time they're used.
const isStatic=p=>/^\/(vendor|fonts|icons)\//.test(p);
self.addEventListener('install',e=>{e.waitUntil(Promise.all([
  caches.open(VERSION).then(c=>c.addAll(CORE)),
  caches.open(STATIC).then(c=>Promise.all(STATIC_ASSETS.map(u=>c.match(u).then(hit=>hit||c.add(u)))))
]).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==VERSION&&k!==STATIC&&k!=='bondline-remind').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const url=new URL(req.url);if(url.origin!==location.origin)return;
  const path=url.pathname;
  if(req.mode==='navigate'||/\/(firebase-config|app|guide-data|boot|landing|pro-config|bondle-core|bondle-data|bondle-science|bondle-more|bondle\/bondle)\.js$|\/bondle\/bondle\.css$|\/extras\.css$/.test(path)){
    // Pages and app code: try the network first so updates arrive, fall back to the saved copy offline.
    // Only the app page itself is stored as index.html; other pages (such as /privacy/) keep their own copy.
    const key=req.mode==='navigate'&&(path==='/'||path.endsWith('/index.html')&&path.split('/').length===2)?'./index.html':req;
    e.respondWith(fetch(req).then(r=>{if(r.ok&&r.type==='basic'){const c=r.clone();caches.open(VERSION).then(x=>x.put(key,c))}return r}).catch(()=>caches.match(key).then(r=>r||caches.match('./index.html'))));
    return;
  }
  const store=isStatic(path)?STATIC:VERSION;
  e.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(r=>{if(r.ok&&r.type==='basic'){const c=r.clone();caches.open(store).then(x=>x.put(req,c))}return r})));
});

// v1.50: study reminders. A push carries no message; the app leaves the next one in the cache "bondline-remind".
self.addEventListener('push',e=>{e.waitUntil((async()=>{let m={title:'Today’s Bondle is ready',body:'Six quick questions, new every day.',url:'/bondle/'};
  try{const c=await caches.open('bondline-remind'),r=await c.match('/__remind');if(r)m=Object.assign(m,await r.json());const due=(m.due||[]).filter(t=>t<=Date.now()).length;if(due){m.title=due===1?'1 question to review':due+' questions to review';m.body='You missed '+(due===1?'it':'them')+' before. A few minutes now makes '+(due===1?'it':'them')+' stick.';m.url='/?app&review'}else if(m.streak>1){m.title='Keep your '+m.streak+'-day streak';m.body='One short lesson is enough for today.';m.url='/?app'}}catch(x){}
  await self.registration.showNotification(m.title,{body:m.body,icon:'/icons/icon-192.png',badge:'/icons/icon-192.png',tag:'bondline',data:{url:m.url}})})())});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL((e.notification.data||{}).url||'/?app',location.origin).href;e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{const w=L.find(c=>c.url.startsWith(location.origin));return w?w.navigate(u).then(c=>(c||w).focus()).catch(()=>clients.openWindow(u)):clients.openWindow(u)}))});
