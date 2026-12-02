
const cacheName='small-steps-shell-v1';
self.addEventListener('fetch',event=>{
 if(event.request.mode!=='navigate'||event.request.url.split('?')[0]!==self.registration.scope)return;
 event.respondWith((async()=>{
  try{
   const response=await fetch(event.request);
   if(response.ok&&!response.redirected&&(await response.clone().text()).includes('id="focus-clock"')){
    const cache=await caches.open(cacheName);
    await cache.put(self.registration.scope,response.clone());
   }
   return response;
  }catch(error){
   const saved=await caches.match(self.registration.scope,{cacheName});
   if(saved)return saved;
   throw error;
  }
 })());
});
