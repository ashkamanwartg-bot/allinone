/* Lets Sky Islands open without internet after the first visit.
   It asks the network first, so an updated app is picked up at once. */
const CACHE = "sky-islands";
const FILES = ["./", "style.css", "curriculum.js", "questions.js", "q-number.js", "q-world.js", "widgets.js", "widgets-more.js", "store.js", "teacher.js", "app.js", "manifest.webmanifest", "/assets/baloo-2.woff2", "/assets/icon.svg"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
