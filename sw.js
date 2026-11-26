const CACHE = "mahmoud-v10";
const ASSETS = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-512-maskable.png", "audio/10x10.mp3", "audio/10x11.mp3", "audio/10x12.mp3", "audio/11x11.mp3", "audio/11x12.mp3", "audio/12x12.mp3", "audio/1x1.mp3", "audio/1x10.mp3", "audio/1x11.mp3", "audio/1x12.mp3", "audio/1x2.mp3", "audio/1x3.mp3", "audio/1x4.mp3", "audio/1x5.mp3", "audio/1x6.mp3", "audio/1x7.mp3", "audio/1x8.mp3", "audio/1x9.mp3", "audio/2x10.mp3", "audio/2x11.mp3", "audio/2x12.mp3", "audio/2x2.mp3", "audio/2x3.mp3", "audio/2x4.mp3", "audio/2x5.mp3", "audio/2x6.mp3", "audio/2x7.mp3", "audio/2x8.mp3", "audio/2x9.mp3", "audio/3x10.mp3", "audio/3x11.mp3", "audio/3x12.mp3", "audio/3x3.mp3", "audio/3x4.mp3", "audio/3x5.mp3", "audio/3x6.mp3", "audio/3x7.mp3", "audio/3x8.mp3", "audio/3x9.mp3", "audio/4x10.mp3", "audio/4x11.mp3", "audio/4x12.mp3", "audio/4x4.mp3", "audio/4x5.mp3", "audio/4x6.mp3", "audio/4x7.mp3", "audio/4x8.mp3", "audio/4x9.mp3", "audio/5x10.mp3", "audio/5x11.mp3", "audio/5x12.mp3", "audio/5x5.mp3", "audio/5x6.mp3", "audio/5x7.mp3", "audio/5x8.mp3", "audio/5x9.mp3", "audio/6x10.mp3", "audio/6x11.mp3", "audio/6x12.mp3", "audio/6x6.mp3", "audio/6x7.mp3", "audio/6x8.mp3", "audio/6x9.mp3", "audio/7x10.mp3", "audio/7x11.mp3", "audio/7x12.mp3", "audio/7x7.mp3", "audio/7x8.mp3", "audio/7x9.mp3", "audio/8x10.mp3", "audio/8x11.mp3", "audio/8x12.mp3", "audio/8x8.mp3", "audio/8x9.mp3", "audio/9x10.mp3", "audio/9x11.mp3", "audio/9x12.mp3", "audio/9x9.mp3", "audio/again.mp3", "audio/bravo.mp3", "audio/right.mp3", ];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match("index.html")))
  );
});
