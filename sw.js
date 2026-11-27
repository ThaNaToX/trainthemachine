/*
 * Offline-Betrieb und Updates.
 *
 * - Seite, Skripte und Gestaltung: zuerst frisch vom Server, bei schlechtem oder
 *   fehlendem Netz aus dem Speicher. So ist ein Update beim nächsten Öffnen da.
 * - Schriften und Symbole: aus dem Speicher, weil sie sich nicht ändern.
 *
 * WICHTIG: Bei jeder Änderung an der App die Nummer in CACHE um eins erhöhen.
 * Nur so merkt eine geöffnete App, dass es eine neue Fassung gibt.
 */
var CACHE = "trainthemachine-v4";
var NETWORK_WAIT_MS = 2000;
var SHELL = [
  "./",
  "index.html",
  "styles.css",
  "plan.js",
  "app.js",
  "manifest.webmanifest",
  "icons/tm-192.png",
  "icons/tm-512.png",
  "icons/tm-180.png",
  "fonts/barlow-latin-400-normal.woff2",
  "fonts/barlow-latin-500-normal.woff2",
  "fonts/barlow-latin-600-normal.woff2",
  "fonts/barlow-condensed-latin-700-normal.woff2",
  "fonts/barlow-condensed-latin-800-normal.woff2"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      /* "reload" umgeht den Zwischenspeicher des Browsers, damit sicher die neuen Dateien gespeichert werden. */
      return cache.addAll(SHELL.map(function (url) { return new Request(url, { cache: "reload" }); }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

function isAppFile(req, url) {
  return req.mode === "navigate" || /\/$/.test(url.pathname) || /\.(?:html|js|css|webmanifest)$/.test(url.pathname);
}

function networkFirst(event, req) {
  return caches.open(CACHE).then(function (cache) {
    var network = fetch(req.url, { cache: "no-cache" }).then(function (res) {
      if (!res || !res.ok || res.redirected) return res;
      return cache.put(req, res.clone()).then(function () { return res; });
    });
    /* Hält den Abruf am Leben, auch wenn die Antwort schon aus dem Speicher kam. */
    event.waitUntil(network.catch(function () {}));

    return cache.match(req, { ignoreSearch: true }).then(function (cached) {
      if (!cached) return network;
      var timeout = new Promise(function (resolve) { setTimeout(resolve, NETWORK_WAIT_MS, null); });
      return Promise.race([network.catch(function () { return null; }), timeout]).then(function (res) {
        return res && res.ok && !res.redirected ? res : cached;
      });
    });
  });
}

function cacheFirst(event, req) {
  return caches.open(CACHE).then(function (cache) {
    return cache.match(req, { ignoreSearch: true }).then(function (cached) {
      if (cached) return cached;
      var network = fetch(req).then(function (res) {
        if (!res || !res.ok) return res;
        return cache.put(req, res.clone()).then(function () { return res; });
      });
      event.waitUntil(network.catch(function () {}));
      return network;
    });
  });
}

self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(isAppFile(req, url) ? networkFirst(event, req) : cacheFirst(event, req));
});
