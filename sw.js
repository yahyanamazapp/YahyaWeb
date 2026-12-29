var CACHE_NAME = 'yahya-web-v125';
var PRECACHE = [
  './',
  './index.html',
  './social.html',
  './privacy.html',
  './consent.html',
  './announcement-card.html',
  './announce.html',
  './announce.css',
  './announce.js',
  './reel.html',
  './reel.js',
  './styles.css',
  './social.css',
  './analytics.js',
  './app.js',
  './social.js',
  './data/social-config.js',
  './data/analytics-config.js',
  './vendor/mp4-muxer.js',
  './vendor/supabase.js',
  './vendor/qrcode.js',
  './manifest.webmanifest',
  './assets/logo.png',
  './assets/badr-logo.svg',
  './assets/icon-1024.png',
  './assets/ayah-2-183.mp3',
  './assets/audio/dua_knowledge_reel.mp3',
  './assets/hadiths/last_words.mp3',
  './data/hadiths.json',
  './data/hadith_extras.json',
  './data/duas.json',
  './data/names.json',
  './data/sponsors.json',
  './data/azkar.json'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(PRECACHE);
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.filter(function (key) { return key !== CACHE_NAME && key.indexOf('yahya-quran-audio') !== 0; })
          .map(function (key) { return caches.delete(key); })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (event) {
  var request = event.request;
  if (request.method !== 'GET') return;
  var url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.indexOf('/assets/video/') !== -1) return;

  if (request.mode === 'navigate') {
    var isSocial = url.pathname.indexOf('social') !== -1;
    var fallback = isSocial ? './social.html' : './index.html';
    if (!isSocial && url.pathname.indexOf('announce.html') !== -1) fallback = './announce.html';
    if (!isSocial && url.pathname.indexOf('privacy') !== -1) fallback = './privacy.html';
    if (!isSocial && url.pathname.indexOf('consent') !== -1) fallback = './consent.html';
    event.respondWith(
      fetch(request, { cache: 'no-store' }).then(function (response) {
        var copy = response.clone();
        caches.open(CACHE_NAME).then(function (cache) {
          cache.put(fallback, copy);
        });
        return response;
      }).catch(function () {
        return caches.match(fallback).then(function (cached) {
          return cached || caches.match('./');
        });
      })
    );
    return;
  }

  event.respondWith(
    fetch(request, { cache: 'no-store' }).then(function (response) {
      if (response && response.ok) {
        var copy = response.clone();
        caches.open(CACHE_NAME).then(function (cache) {
          cache.put(request, copy);
        });
      }
      return response;
    }).catch(function () {
      return caches.match(request);
    })
  );
});
