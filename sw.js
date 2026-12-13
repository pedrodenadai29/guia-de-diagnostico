'use strict';

/* ═══════════════════════════════════════════════════════════════
SERVICE WORKER — GUIA DE DIAGNÓSTICO INDUSTRIAL
Compatível com:
- hardRefreshApp() no script.js
- mensagens SKIP_WAITING e CLEAR_ALL_CACHES
- retorno CACHES_CLEARED para recarga controlada
═══════════════════════════════════════════════════════════════ */

const SW_VERSION = 'guia-v2';
const STATIC_CACHE = `${SW_VERSION}-static`;
const RUNTIME_CACHE = `${SW_VERSION}-runtime`;

const APP_SHELL = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './lucide.min.js',
  './manifest.json',
  './favicon.svg',
  './sw.js'
];

/* ══════════════════════════════════════════
UTILITÁRIOS
══════════════════════════════════════════ */
function isHttpRequest(request) {
  return request.url.startsWith('http://') || request.url.startsWith('https://');
}

function isHTMLRequest(request) {
  return request.mode === 'navigate' ||
    (request.headers.get('accept') || '').includes('text/html');
}

function isAssetRequest(request) {
  const url = new URL(request.url);
  return (
    url.pathname.endsWith('.css') ||
    url.pathname.endsWith('.js') ||
    url.pathname.endsWith('.json') ||
    url.pathname.endsWith('.svg') ||
    url.pathname.endsWith('.png') ||
    url.pathname.endsWith('.jpg') ||
    url.pathname.endsWith('.jpeg') ||
    url.pathname.endsWith('.webp') ||
    url.pathname.endsWith('.gif') ||
    url.pathname.endsWith('.ico') ||
    url.pathname.endsWith('.woff') ||
    url.pathname.endsWith('.woff2')
  );
}

async function storeResponse(cache, request, response) {
  // A falha de cache (por exemplo, quota) não invalida uma resposta de rede.
  try {
    await cache.put(request, response.clone());
  } catch (error) {
    console.warn('Não foi possível atualizar o cache do guia.', error);
  }
}

async function clearAllCaches() {
  const keys = await caches.keys();
  await Promise.all(keys.filter((key) => key.startsWith('guia-v')).map((key) => caches.delete(key)));
}

async function notifyClients(message) {
  const clientsList = await self.clients.matchAll({
    type: 'window',
    includeUncontrolled: true
  });

  for (const client of clientsList) {
    client.postMessage(message);
  }
}

/* ══════════════════════════════════════════
INSTALL
══════════════════════════════════════════ */
self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(STATIC_CACHE);
      await cache.addAll(APP_SHELL);
      await self.skipWaiting();
    })()
  );
});

/* ══════════════════════════════════════════
ACTIVATE
══════════════════════════════════════════ */
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();

      await Promise.all(
        keys
          .filter((key) => key.startsWith('guia-v') && key !== STATIC_CACHE && key !== RUNTIME_CACHE)
          .map((key) => caches.delete(key))
      );

      await self.clients.claim();
    })()
  );
});

/* ══════════════════════════════════════════
MESSAGE
══════════════════════════════════════════ */
self.addEventListener('message', (event) => {
  const data = event.data || {};
  if (!data.type) return;

  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }

  if (data.type === 'CLEAR_ALL_CACHES') {
    event.waitUntil(
      (async () => {
        await clearAllCaches();
        await notifyClients({ type: 'CACHES_CLEARED' });
      })()
    );
  }
});

/* ══════════════════════════════════════════
FETCH
Estratégia:
- HTML/navegação: network-first
- CSS/JS/assets: stale-while-revalidate
- Demais GET http(s): cache-first com fallback de rede
══════════════════════════════════════════ */
self.addEventListener('fetch', (event) => {
  const { request } = event;

  if (request.method !== 'GET') return;
  if (!isHttpRequest(request)) return;

  if (isHTMLRequest(request)) {
    event.respondWith(
      (async () => {
        // Prioriza a versão mais nova, mas evita tela branca quando a rede do
        // servidor responde lentamente e já existe uma cópia local válida.
        const network = fetch(request).then(async (response) => {
          if (response && response.ok) {
            const cache = await caches.open(RUNTIME_CACHE);
            await storeResponse(cache, request, response);
          }
          return response;
        }).catch(() => null);
        const timed = await Promise.race([
          network,
          new Promise((resolve) => setTimeout(() => resolve(null), 1150))
        ]);
        if (timed) return timed;
        const cached = await caches.match(request) || await caches.match('./index.html');
        if (cached) {
          // Atualiza o cache em segundo plano para a próxima visita.
          event.waitUntil(network);
          return cached;
        }
        const fresh = await network;
        if (fresh) return fresh;
        return new Response('Não foi possível abrir o guia. Verifique sua conexão.', {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        });
      })()
    );
    return;
  }

  if (isAssetRequest(request)) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(RUNTIME_CACHE);
        const cached = await cache.match(request);

        const networkPromise = fetch(request)
          .then(async (response) => {
            if (response && response.ok) {
              await storeResponse(cache, request, response);
            }
            return response;
          })
          .catch(() => null);

        if (cached) {
          event.waitUntil(networkPromise);
          return cached;
        }

        const fresh = await networkPromise;
        if (fresh) return fresh;

        return (await caches.match(request)) || Response.error();
      })()
    );
    return;
  }

  event.respondWith(
    (async () => {
      const cached = await caches.match(request);
      if (cached) return cached;

      try {
        const fresh = await fetch(request);
        const cache = await caches.open(RUNTIME_CACHE);

        if (fresh && fresh.ok) {
          await storeResponse(cache, request, fresh);
        }

        return fresh;
      } catch (_) {
        throw _;
      }
    })()
  );
});