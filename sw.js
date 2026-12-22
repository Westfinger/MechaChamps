// Permite jugar sin conexión una vez abierto el juego (versión web)
const CACHE = 'mechachamps-v84';
const FILES = ['./', './index.html', './lib/three.min.js', './fonts/fonts.css',
  './fonts/russo-one-latin-400-normal.woff2', './fonts/nunito-latin-600-normal.woff2', './fonts/nunito-latin-800-normal.woff2', './fonts/share-tech-mono-latin-400-normal.woff2',
  './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
// primero la red (para recibir actualizaciones), y si no hay conexión, la copia guardada
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // no-cache: pregunta siempre al servidor si hay versión nueva (evita quedarse con la copia vieja del navegador)
  const same = new URL(e.request.url).origin === location.origin;
  e.respondWith((same ? fetch(e.request.url, {cache:'no-cache'}) : fetch(e.request)).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request)));
});
