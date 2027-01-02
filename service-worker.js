const CACHE_NAME = "ballet-with-s-v1";

const FILES = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./about-me.png",
  "./ballet-with-s.ivory.png",
  "./bow.svg",
  "./dancer-model.js?v=2",
  "./dressing-room.js?v=8",
  "./lace-floral.svg",
  "./lace-scalloped.svg",
  "./lace.svg",
  "./music-player.js?v=2",
  "./personalisation.js?v=22",
  "./pointe-shoes.svg",
  "./rose-divider.png",
  "./rose.svg",
  "./shorts-mask.png",
  "./swan-feather.png",
  "./swan-portal.png",
  "./swan-ribbon.png",
  "./top-mask.png",
  "./translations.js?v=24",
  "./woman-base-character-rigged.glb",
  "./yours-s.burgundy.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(FILES);
    })
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys
          .filter(key =>
            key.startsWith("ballet-with-s-") &&
            key !== CACHE_NAME
          )
          .map(key => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);

  if (request.method !== "GET") return;
  if (request.headers.has("range")) return;

  const allowed =
    url.origin === self.location.origin ||
    url.hostname === "fonts.googleapis.com" ||
    url.hostname === "fonts.gstatic.com";

  if (!allowed) return;

  event.respondWith(
    fetch(request).then(async response => {
      if (response.ok || response.type === "opaque") {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, response.clone());
      }
      return response;
    }).catch(async () => {
      const cache = await caches.open(CACHE_NAME);
      const saved = await cache.match(request);

      if (saved) return saved;

      if (request.mode === "navigate") {
        return await cache.match("./index.html") ||
          Response.error();
      }

      return Response.error();
    })
  );
});
