var C='aw-v965',F=['./','index.html','rulebook.html','sheet.html','sheet.js','gm.html','gm.js','gm2.js','extra2.js','loot.js','loot-modern.js','enemies.js','data.js','aw-visuals.css','manifest.webmanifest','icon-192.png','icon-512.png','bg-frame.jpg','bg-leather.jpg','aw-ui.js','aw-display.woff'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return Promise.all(F.map(function(u){return fetch(new Request(u,{cache:'reload'})).then(function(r){if(!r.ok)throw 0;return c.put(key(new URL(u,self.location).href),r)})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
/* Fast start: serve the saved copy straight away, refresh it in the background, and tell the page when something changed. */
var told=false;
function key(u){u=new URL(u);return new Request(u.origin+u.pathname)}
function sig(r){return (r.headers.get('etag')||'')+'|'+(r.headers.get('last-modified')||'')+'|'+(r.headers.get('content-length')||'')}
function refresh(req,k,old){return fetch(req,{cache:'no-store'}).then(function(r){if(!r||!r.ok||r.type==='opaque')return r;var c2=r.clone();return caches.open(C).then(function(c){return c.put(k,c2)}).then(function(){if(old&&!told&&sig(old)!=='||'&&sig(old)!==sig(r)){told=true;self.clients.matchAll().then(function(cs){cs.forEach(function(c){c.postMessage({aw:'sw-updated'})})})}return r})})}
self.addEventListener('fetch',function(e){var q=e.request;if(q.method!=='GET')return;var u=new URL(q.url);if(u.origin!==self.location.origin)return;var k=key(q.url);
e.respondWith(caches.match(k).then(function(m){
 if(m){e.waitUntil(refresh(q,k,m).catch(function(){}));return m}
 return refresh(q,k,null).catch(function(){return caches.match('index.html')})}))});
