const CACHE = "suket-teki-v8";

const urlsToCache = [
"./",
"./spido.html",
"./manifest.json",
"./logo.png",
"./icon-192.png",
"./icon-512.png"
];

self.addEventListener("install", event=>{
event.waitUntil(
caches.open(CACHE).then(cache=>cache.addAll(urlsToCache))
);
});

self.addEventListener("fetch", event=>{
event.respondWith(
caches.match(event.request).then(response=>{
return response || fetch(event.request).catch(()=>{
return caches.match("./spido.html");
});
})
);
});
