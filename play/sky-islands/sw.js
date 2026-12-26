/* Lets Sky Islands open without internet after the first visit.
   It asks the network first, so an updated app is picked up at once. */
const CACHE = "sky-islands";
const FILES = ["./", "style.css", "curriculum.js", "questions.js", "q-number.js", "q-world.js", "widgets.js", "widgets-more.js", "store.js", "teacher.js", "app.js", "manifest.webmanifest", "/assets/baloo-2.woff2", "/assets/icon.svg"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
// each release has its own cache, so the one before it is thrown away
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(names => Promise.all(names.filter(n => n.startsWith("sky-islands") && n !== CACHE).map(n => caches.delete(n))))));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin || e.request.url.endsWith(".mp4")) return; // films are too big to keep
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.open(CACHE).then(c => c.match(e.request).then(hit => hit || c.match(e.request, { ignoreSearch: true })))));
});
