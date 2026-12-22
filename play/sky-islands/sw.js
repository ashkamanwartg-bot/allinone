/* Lets Sky Islands open without internet after the first visit.
   It asks the network first, so an updated app is picked up at once. */
const CACHE = "sky-islands-6ddc9b4c";
const FILES = ["./", "style.css?v=8a7efc71", "curriculum.js?v=e119bcda", "questions.js?v=81fa6011", "q-number.js?v=76bce29f", "q-world.js?v=4b525b44", "widgets.js?v=e7c56183", "widgets-more.js?v=232a414b", "store.js?v=6286b2bd", "teacher.js?v=c6210869", "app.js?v=d5c43136", "manifest.webmanifest", "/assets/baloo-2.woff2", "/assets/icon.svg"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
// each release has its own cache, so the one before it is thrown away
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(names => Promise.all(names.filter(n => n.startsWith("sky-islands") && n !== CACHE).map(n => caches.delete(n))))));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(() => caches.open(CACHE).then(c => c.match(e.request).then(hit => hit || c.match(e.request, { ignoreSearch: true })))));
});
