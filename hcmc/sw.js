/* Offline support for the Ho Chi Minh page only (scope: this folder).
   The page is network-first so edits show up when online; photos and icons are cache-first.
   The small photos are saved on install; bigger ones as they are seen. Offline, a missing big photo falls back to its small one.
   The cache name starts with "hcmc-": every site on this domain clears only its own prefix. */
const CACHE = "hcmc-trip-v2";
const CORE = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/apple-touch-icon.png",
  ...["skyline", "citynight", "cityhall", "postoffice", "tandinh", "market", "mekong", "boat", "cuchi", "pho", "banhmi", "egg"].map(k => `./photos/${k}-640.webp`)];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith("hcmc-") && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const scope = new URL(self.registration.scope);
  const mine = url.origin === scope.origin && url.pathname.startsWith(scope.pathname);
  if (!mine) return;

  if (/\.(png|webp|webmanifest)$/.test(url.pathname)) {
    e.respondWith(
      caches.match(req).then(hit => hit || fetch(req).then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
        return res;
      }).catch(() => caches.match(url.href.replace(/-(1080|1920)\.webp$/, "-640.webp")).then(small => small || Response.error())))
    );
    return;
  }

  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || caches.match("./index.html")))
  );
});
