/* NG7 FITNESS rebuild service worker — ng7-fitness-v20.
   Shell (HTML/CSS/JS modules/manifest/icons) is network-first so a
   published update reaches installed copies on the next online open;
   cache is the offline fallback. v15 icon files have brand-new
   filenames (ng7-fitness-barbell-*) and are network-first: query
   versioning alone did not refresh every installed copy, and Chrome
   compares manifest icon URLs when deciding to re-mint a WebAPK.
   Exercise pictures (wger.de /
   Wikimedia) are cache-first. Only successful responses are cached. */
const CACHE = "ng7-fitness-v20";
const IMG_CACHE = "ng7-images-v1";
const SHELL = [
  "./", "./index.html", "./css/design.css",
  "./js/app.js", "./js/views.js", "./js/domain.js",
  "./js/store.js", "./js/data.js", "./js/i18n.js",
  "./manifest.webmanifest", "./ng7-fitness-barbell.svg", "./ng7-fitness-barbell-favicon.png",
  "./icons/ng7-fitness-barbell-192.png", "./icons/ng7-fitness-barbell-512.png",
  "./icons/ng7-fitness-barbell-maskable-512.png", "./icons/ng7-fitness-barbell-apple-touch-180.png"
];
self.addEventListener("install", (e) => {
  /* Per-file precache: one missing asset must never block the update. */
  e.waitUntil(caches.open(CACHE)
    .then((c) => Promise.allSettled(SHELL.map((u) => c.add(new Request(u, { cache: "reload" })))))
    .then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE && k !== IMG_CACHE)
          .map((k) => caches.delete(k))))
      .then(() => caches.open(CACHE))
      .then((c) => c.keys().then((reqs) => Promise.all(reqs
        .filter((r) => {
          const path = new URL(r.url).pathname;
          const isIcon = /\/(icons\/[^/]+|[^/]*favicon\.png|[^/]*\.svg)$/.test(path);
          return isIcon && !path.includes("ng7-fitness-barbell");
        })
        .map((r) => c.delete(r)))))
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
async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const hit = await cache.match(request);
  if (hit) return hit;
  const res = await fetch(request);
  if (res.ok) cache.put(request, res.clone());
  return res;
}
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  /* Exercise pictures: cache-first, offline after first view. */
  if ((url.origin === "https://wger.de" &&
       url.pathname.startsWith("/media/exercise-images/")) ||
      url.origin === "https://upload.wikimedia.org" ||
      url.origin === "https://thumb.wikimedia.org") {
    e.respondWith(cacheFirst(e.request, IMG_CACHE));
    return;
  }
  if (url.origin !== self.location.origin) return;
  const isIcon = /\/(icons\/[^/]+|[^/]*favicon\.png|[^/]*\.svg)$/.test(url.pathname);
  const isShell = isIcon || e.request.mode === "navigate" ||
    /\/(index\.html|app\.js|views\.js|domain\.js|store\.js|data\.js|i18n\.js|design\.css|manifest\.webmanifest|sw\.js)?$/
      .test(url.pathname);
  e.respondWith(isShell ? networkFirst(e.request)
                        : cacheFirst(e.request, CACHE));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true })
    .then((list) => {
      if (list.length) return list[0].focus();
      return clients.openWindow("./index.html");
    }));
});
