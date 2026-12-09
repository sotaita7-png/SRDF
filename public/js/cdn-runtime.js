(function () {
  const scriptUrl = document.currentScript?.src || location.href;
  const onJsDelivr = location.hostname === "cdn.jsdelivr.net";
  const assetBase = onJsDelivr ? new URL("../", scriptUrl) : new URL("/", location.href);
  const backend = onJsDelivr ? "https://srdf.onrender.com" : location.origin;

  window.ORBIT_ASSET_BASE = assetBase.href;
  window.ORBIT_BACKEND_URL = backend;
  if (onJsDelivr) {
    window.ORBIT_SW_URL = new URL("../orbit-cdn-sw.js", assetBase).href;
    window.ORBIT_SW_SCOPE = new URL("../", assetBase).pathname;
  }

  const originalFetch = window.fetch.bind(window);
  window.fetch = function (input, init) {
    const inputUrl = input instanceof Request ? input.url : String(input);
    if (inputUrl.startsWith("/api/")) return originalFetch(new URL(inputUrl, backend).href, init);
    if (inputUrl === "/gn-games.json") return originalFetch(new URL("gn-games.json", assetBase).href, init);
    return originalFetch(input, init);
  };
})();
