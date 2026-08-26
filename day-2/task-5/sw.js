const cacheName = 'v1.0.0';

const cacheAssets = [
  "index.html",
  "style.css",
  "main.js",
];


self.addEventListener("install",(e) => {
    console.log("Service worker installed")

    e.waitUntil(
        caches
          .open(cacheName)
          .then((cache) => {
            console.log("Service Worker: Caching files");
            cache.addAll(cacheAssets);
          })
          .then(self.skipWaiting())
    );
})


self.addEventListener('fetch',(e)=>{
    console.info("Fetching...",e.request)
    if(e.request.url.includes('https')){
        console.log("url",e.request.url)
        e.respondWith(
            fetch(e.request).catch(()=>{
                caches.match(e.request)
            })
        )
    }else if(isStaticAsset(e.request.url)){
        console.log("static asset",e.target.url)
        e.respondWith(
            caches.match(e.request).then(cached => {
                if(cached) return cached;
                return fetch(e.request).then(response => {
                    const clone = response.clone()
                    caches.open(cacheName).then(cache => {
                        cache.put(e.request,clone)
                    });
                    return response;
                })
            })
        )
    }
})

self.addEventListener("activate",(e) => {
    console.log("Service worker activated")
    e.waitUntil(
        caches.keys().then(names => {
            return Promise.all(
                names.map((cName) => {
                    if(cName !== cacheName){
                        console.log(`Deleting stale cache:`,cName)
                        return caches.delete(cName)
                    }
                })
            )
        })
    )
})

function isStaticAsset(url){
    return /\.(css|js|woff2?|png|jpg|webp|svg|avif)(\?|$)/.test(url)
}