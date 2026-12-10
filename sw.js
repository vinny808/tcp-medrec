/* Old /tcp-medrec/ site moved to /tcp/. Unregister this worker, clear its caches,
   and send open pages to the same path under /tcp/. */
self.addEventListener("install", (event) => { self.skipWaiting(); });
self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    try { const keys = await caches.keys(); await Promise.all(keys.map((k) => caches.delete(k))); } catch (e) {}
    try { await self.registration.unregister(); } catch (e) {}
    const clients = await self.clients.matchAll({ type: "window" });
    for (const c of clients) {
      try {
        const u = new URL(c.url);
        const rest = u.pathname.replace(/^\/tcp-medrec\/?/, "");
        await c.navigate("https://vinny808.github.io/tcp/" + rest + u.search + u.hash);
      } catch (e) {}
    }
  })());
});
