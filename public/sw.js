const CACHE_NAME = 'spotsafe-shell-v1'
const APP_SHELL = '/index.html'
const PRECACHE_URLS = [
  APP_SHELL,
  '/manifest.webmanifest',
  '/spotsafe-icon-192.png',
  '/spotsafe-icon-512.png',
  '/spotsafe-icon-180.png',
]

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.startsWith('spotsafe-shell-') && key !== CACHE_NAME)
          .map((key) => caches.delete(key)),
      ))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const request = event.request
  const url = new URL(request.url)

  if (request.method !== 'GET' || url.origin !== self.location.origin) return

  if (request.mode === 'navigate') {
    if (url.pathname !== '/' && url.pathname !== APP_SHELL) return

    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response.ok) {
            const responseCopy = response.clone()
            void caches.open(CACHE_NAME).then((cache) => cache.put(request, responseCopy))
          }
          return response
        })
        .catch(async () => (await caches.match(request)) || (await caches.match(APP_SHELL))),
    )
    return
  }

  if (url.pathname === '/manifest.webmanifest' || url.pathname.startsWith('/spotsafe-icon-')) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached
        return fetch(request).then((response) => {
          if (response.ok) {
            const responseCopy = response.clone()
            void caches.open(CACHE_NAME).then((cache) => cache.put(request, responseCopy))
          }
          return response
        })
      }),
    )
  }
})
