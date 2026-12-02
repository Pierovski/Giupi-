// sw.js - El motor PWA de Giupi
const CACHE_NAME = 'giupi-v8';

const assets = [
  '/',
  '/index.html',
  '/style.css',
  '/muro.html',
  '/categoria.html',
  '/registro.html',
  '/galeria.html',
  '/sorpresa.html',
  '/firebase-config.js',
  '/giupi.mp3',
  '/giupi.png',
  '/giupi-viajero.png',
  '/giupi-chef.png',
  '/giupi-elegante.png',
  '/manifest.json',
  '/giupi-explorador.png',
  '/navidad.js',
  '/giupi-icon.png'
];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(assets))
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.map(key => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;

  // Ignorar llamadas a APIs externas (Firebase, ImgBB) y streaming de video/audio parcial
  const url = e.request.url;
  if (url.includes('firestore.googleapis.com') || url.includes('api.imgbb.com') || e.request.headers.get('range')) {
    return;
  }

  e.respondWith(
    fetch(e.request)
      .then(res => {
        // Solo cachear respuestas completas y válidas (status 200)
        if (res && res.status === 200 && res.type === 'basic') {
          const resClone = res.clone();
          caches.open(CACHE_NAME).then(cache => {
            cache.put(e.request, resClone);
          });
        }
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
