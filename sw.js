// Service worker mínimo: existe solo para que la app sea instalable.
// No guarda nada en caché: el HTML y las llamadas a Apps Script siempre van a la red.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
