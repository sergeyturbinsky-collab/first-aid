// Service worker: מאפשר התקנה כאפליקציה ופתיחה מהירה. לא שומר נתוני תלמידים.
const CACHE = "fa-lomda-20261205160346";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icon-192-v2.png", "./icon-512-v2.png", "./apple-touch-icon-v2.png", "./logo.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== self.location.origin) return; // השרת והגופנים: תמיד מהרשת
  // קודם מהרשת, כדי שעדכונים יגיעו מיד; בלי רשת, מהעותק השמור
  // דף האפליקציה וקובץ הגרסה: תמיד בודקים מול השרת (בלי מטמון הדפדפן)
  const fresh = req.mode === "navigate" || url.pathname.endsWith("/version.json") || url.pathname.endsWith("/index.html");
  e.respondWith((fresh ? fetch(req.url, { cache: "no-cache", credentials: "same-origin" }) : fetch(req)).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req).then(r => r || caches.match("./index.html"))));
});
