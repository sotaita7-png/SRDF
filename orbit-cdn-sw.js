const assetBase = new URL("public/", self.registration.scope);
importScripts(new URL("public/vendor/controller/controller.sw.js", self.registration.scope).href);

self.addEventListener("install", (event) => event.waitUntil(self.skipWaiting()));
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (event) => {
  if ($scramjetController.shouldRoute(event)) {
    event.respondWith($scramjetController.route(event));
    return;
  }
  const requestUrl = new URL(event.request.url);
  const scopePath = new URL(self.registration.scope).pathname;
  if (event.request.mode !== "navigate" || requestUrl.origin !== self.location.origin || requestUrl.pathname !== scopePath) return;

  const shell = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#0a0b10"><title>Orbit</title><script>window.ORBIT_ASSET_BASE=${JSON.stringify(assetBase.href)};window.ORBIT_BACKEND_URL="https://srdf.onrender.com";</script><script src="${new URL("js/cdn-runtime.js", assetBase).href}"></script><script src="${new URL("js/pages/index.js", assetBase).href}"></script></head><body></body></html>`;
  event.respondWith(Promise.resolve(new Response(shell, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "Cross-Origin-Opener-Policy": "same-origin",
      "Cross-Origin-Embedder-Policy": "credentialless"
    }
  })));
});
