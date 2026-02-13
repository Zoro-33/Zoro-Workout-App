self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open("zoro-workout-v1").then((cache) => {
      return cache.addAll([
        "/Zoro-Workout-App/",
        "/Zoro-Workout-App/index.html"
      ]);
    })
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
