const cacheName = "munch-v4";
const files = [
  "./",
  "index.html",
  "app.js",
  "icons.js",
  "style.css",
  "manifest.webmanifest",
  "a/logo.svg",
  "a/v.woff2",
  "a/hero.webp",
  "a/lathe.webp",
  "a/180.png",
  "a/192.png",
  "a/512.png",
  ...Array.from({ length: 9 }, (_, i) => "a/" + i + ".webp"),
];
self.addEventListener("install", (e) =>
  e.waitUntil(
    caches
      .open(cacheName)
      .then((c) =>
        c
          .addAll(files.map((f) => new Request(f, { cache: "reload" })))
          .then(() => self.skipWaiting()),
      ),
  ),
);
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  if (e.request.url.startsWith(self.registration.scope))
    e.respondWith(
      caches
        .open(cacheName)
        .then((c) => c.match(e.request, { ignoreSearch: true }))
        .then((r) => r || fetch(e.request)),
    );
});
