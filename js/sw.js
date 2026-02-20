// Service Worker for PWA Offline Access
// GKSS2026SUMMIT APP - Caches slides and resources on first load
// Enables offline viewing of session presentations

const CACHE_VERSION = 'v1';
const CACHE_NAME = `gkss-2026-pwa-${CACHE_VERSION}`;
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/production.html',
  '/manifest.json',
  '/css/style.css',
  '/js/main.js',
  '/js/pwa-install.js',
  '/js/boards.json',
  'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Playfair+Display:wght@700;800;900&display=swap',
  'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'
];

// ============ INSTALL EVENT ============
// Cache essential resources on first install
self.addEventListener('install', event => {
  console.log('Service Worker installing...');
  
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Caching essential assets...');
        // Try to cache all assets, but don't fail if some are unavailable
        return Promise.allSettled(
          ASSETS_TO_CACHE.map(url => cache.add(url))
        ).then(() => {
          console.log('Cache installation complete');
          return true;
        });
      })
      .catch(err => {
        console.error('Cache installation failed:', err);
        // Continue installation even if caching fails
        return true;
      })
  );
  
  // Force new SW to take control
  self.skipWaiting();
});

// ============ ACTIVATE EVENT ============
// Clean up old cache versions
self.addEventListener('activate', event => {
  console.log('Service Worker activating...');
  
  event.waitUntil(
    caches.keys()
      .then(cacheNames => {
        return Promise.all(
          cacheNames.map(cacheName => {
            // Delete caches that don't match current version
            if (!cacheName.includes(CACHE_VERSION)) {
              console.log('Deleting old cache:', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => {
        console.log('Service Worker activated and ready');
      })
  );
  
  // Claim all clients immediately
  self.clients.claim();
});

// ============ FETCH EVENT ============
// Network-first strategy with intelligent fallback
self.addEventListener('fetch', event => {
  const { request } = event;
  const url = new URL(request.url);

  // Only handle GET requests
  if (request.method !== 'GET') {
    return;
  }

  // Handle document/HTML requests with network-first strategy
  if (request.destination === 'document' || request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response && response.status === 200) {
            const responseClone = response.clone();
            caches.open(CACHE_NAME).then(cache => {
              cache.put(request, responseClone);
            });
          }
          return response;
        })
        .catch(() => {
          // Offline: return cached page
          return caches.match(request)
            .then(cached => cached || caches.match('/index.html'))
            .catch(() => new Response('Offline - Page not available', {
              status: 503,
              statusText: 'Service Unavailable'
            }));
        })
    );
    return;
  }

  // Handle stylesheet/script/font requests with cache-first strategy
  if (
    request.destination === 'style' ||
    request.destination === 'script' ||
    request.destination === 'font' ||
    url.hostname.includes('fonts.googleapis') ||
    url.hostname.includes('cdnjs')
  ) {
    event.respondWith(
      caches.match(request)
        .then(cached => {
          if (cached) {
            return cached;
          }
          return fetch(request)
            .then(response => {
              if (response && response.status === 200) {
                const responseClone = response.clone();
                caches.open(CACHE_NAME).then(cache => {
                  cache.put(request, responseClone);
                });
              }
              return response;
            })
            .catch(() => {
              // Return placeholder if offline
              if (request.destination === 'style') {
                return new Response('/* Offline - Styles cached */', {
                  headers: { 'Content-Type': 'text/css' }
                });
              }
              return new Response('// Offline - Script cached', {
                headers: { 'Content-Type': 'text/javascript' }
              });
            });
        })
    );
    return;
  }

  // Handle JSON and data files with network-first
  if (url.pathname.endsWith('.json')) {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response && response.status === 200) {
            const responseClone = response.clone();
            caches.open(CACHE_NAME).then(cache => {
              cache.put(request, responseClone);
            });
          }
          return response;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  // Default strategy: network-first
  event.respondWith(
    fetch(request)
      .then(response => {
        if (response && response.status === 200) {
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then(cache => {
            cache.put(request, responseClone);
          });
        }
        return response;
      })
      .catch(() => caches.match(request))
  );
});

// ============ BACKGROUND SYNC ============
// Queue actions when offline, sync when back online
self.addEventListener('sync', event => {
  console.log('Background sync event:', event.tag);
  
  if (event.tag === 'sync-slides') {
    event.waitUntil(
      fetch('/api/sync')
        .then(() => {
          console.log('Slides synced');
        })
        .catch(() => {
          console.log('Sync will retry when online');
          throw new Error('Sync failed');
        })
    );
  }
});

// ============ MESSAGE HANDLER ============
// Allow clients to control cache
self.addEventListener('message', event => {
  console.log('Service Worker message:', event.data);
  
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  
  if (event.data && event.data.type === 'CLEAR_CACHE') {
    caches.delete(CACHE_NAME).then(() => {
      event.ports[0].postMessage({ success: true, message: 'Cache cleared' });
    }).catch(err => {
      event.ports[0].postMessage({ success: false, error: err.message });
    });
  }
  
  if (event.data && event.data.type === 'GET_CACHE_SIZE') {
    caches.open(CACHE_NAME).then(cache => {
      cache.keys().then(requests => {
        event.ports[0].postMessage({
          success: true,
          cacheSize: requests.length,
          cacheName: CACHE_NAME
        });
      });
    });
  }
  
  if (event.data && event.data.type === 'CACHE_URLS') {
    // Dynamically cache additional URLs
    const urls = event.data.urls || [];
    caches.open(CACHE_NAME).then(cache => {
      Promise.allSettled(urls.map(url => cache.add(url)))
        .then(() => {
          event.ports[0].postMessage({ success: true, message: 'URLs cached' });
        });
    });
  }
});

// Log SW status
console.log('GKSS2026SUMMIT PWA Service Worker loaded');

