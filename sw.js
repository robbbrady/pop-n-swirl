/* Pop & Swirl service worker: always try the network first so updates
   show up on refresh; fall back to cache when offline (game plays offline!). */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request, { cache: "no-store" })
      .then(res => {
        const copy = res.clone();
        caches.open("popnswirl-v1").then(c => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
