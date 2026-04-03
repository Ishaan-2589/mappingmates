const CACHE_NAME = "mappingmates-cache-v1";
const urlsToCache = [
    "MappingMates.html",
    "login.html",
    "account.html",
    "consent.html",
    "start-trip.html",
    "purpose.html",
    "style.css",
    "manifest.json",
    "images/icon-192px.png",
    "images/icon-512px.png"
];

// Install service worker
self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(urlsToCache);
        })
    );
});

// Fetch requests
self.addEventListener("fetch", (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => {
            return response || fetch(event.request);
        })
    );
});
