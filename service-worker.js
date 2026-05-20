const CACHE_NAME = 'stunden-zv31-2-cache-v25';
const APP_SHELL = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './xlsx.full.min.js',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', (event) => {
  if (event.data?.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    try {
      const response = await fetch(request);
      if (response && response.ok) cache.put(request, response.clone());
      return response;
    } catch (error) {
      if (cached) return cached;
      if (request.mode === 'navigate') {
        const fallback = await cache.match('./index.html');
        if (fallback) return fallback;
      }
      throw error;
    }
  })());
});

// Notification-Klick: App öffnen oder fokussieren
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const dayKey = event.notification.data?.dayKey;

  event.waitUntil((async () => {
    const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    // App bereits offen → fokussieren
    for (const client of clients) {
      if ('focus' in client) {
        await client.focus();
        if (dayKey) client.postMessage({ type: 'OPEN_DAY', dayKey });
        return;
      }
    }
    // App nicht offen → öffnen
    const newClient = await self.clients.openWindow('./');
    if (newClient && dayKey) {
      // Kurz warten bis App geladen ist, dann Tag öffnen
      setTimeout(() => newClient.postMessage({ type: 'OPEN_DAY', dayKey }), 1500);
    }
  })());
});

// Notification geschlossen ohne Klick
self.addEventListener('notificationclose', () => {
  // nichts zu tun
});
