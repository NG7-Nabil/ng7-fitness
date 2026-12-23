/* NG7 FITNESS service worker v10.
   Shell = network-first so a published update reaches installed copies on the
   next online open; cache is the offline fallback. Exercise pictures stay
   cache-first. Only successful responses are ever cached. */
const CACHE = "ng7-fitness-v10";
const IMG_CACHE = "ng7-images-v1";
const SHELL = [
  "./", "./index.html", "./styles.css", "./app.js",
  "./manifest.webmanifest", "./icon.svg", "./favicon.png",
  "./icons/icon-192.png", "./icons/icon-512.png",
  "./icons/icon-maskable-512.png", "./icons/apple-touch-icon.png"
];
self.addEventListener("install", (e) => {
  // Per-file precache: one missing asset must never block the whole update.
  e.waitUntil(caches.open(CACHE)
    .then((c) => Promise.allSettled(SHELL.map((u) => c.add(u))))
    .then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE && k !== IMG_CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
async function networkFirst(request) {
  const cache = await caches.open(CACHE);
  try {
    const res = await fetch(request);
    if (res.ok) cache.put(request, res.clone());
    return res;
  } catch (err) {
    const hit = await cache.match(request);
    if (hit) return hit;
    if (request.mode === "navigate") {
      const shell = await cache.match("./index.html");
      if (shell) return shell;
    }
    throw err;
  }
}
async function cacheFirst(request) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(request);
  if (hit) return hit;
  const res = await fetch(request);
  if (res.ok) cache.put(request, res.clone());
  return res;
}
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  // Exercise pictures (wger.de / Wikimedia): cache-first, offline after first view.
  if ((url.origin === "https://wger.de" && url.pathname.startsWith("/media/exercise-images/")) ||
      url.origin === "https://thumb.wikimedia.org") {
    e.respondWith(
      caches.open(IMG_CACHE).then(async (cache) => {
        const hit = await cache.match(e.request);
        if (hit) return hit;
        const res = await fetch(e.request);
        if (res.ok) cache.put(e.request, res.clone());
        return res;
      })
    );
    return;
  }
  if (url.origin !== self.location.origin) return;
  const isShell = e.request.mode === "navigate" ||
    /\/(index\.html|app\.js|styles\.css|manifest\.webmanifest|sw\.js)?$/.test(url.pathname);
  e.respondWith(isShell ? networkFirst(e.request) : cacheFirst(e.request));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
    if (list.length) return list[0].focus();
    return clients.openWindow("./index.html");
  }));
});
