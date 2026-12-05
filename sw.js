// PrzylesieGo! — stary adres (przylesiego.github.io/wieczorynki) po przeprowadzce na przylesiego.pl.
// Ten service worker zastępuje dawny (przylesiego-vNNN): czyści starą pamięć aplikacji,
// przeładowuje otwarte okna na stronę z komunikatem i wyrejestrowuje się.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.map(k => caches.delete(k)));
    await self.registration.unregister();
    const cl = await self.clients.matchAll({ type: "window" });
    cl.forEach(c => { try { c.navigate(c.url); } catch (_) {} });
  })());
});
