// Wizard Idle v2 - offline mode.
//
// Stores the game on the device so it plays without a connection and can be installed
// like an app. Replaces v1's worker, which served every file from its cache forever and
// would have kept players on old versions.
//
// - Game code (HTML, JS, JSON): network first, so online players always get the latest
//   version; the stored copy is only used offline.
// - Art and sound: stored copy first (they never change), fetched once otherwise.
// - Each deploy gets its own cache; the old one is deleted once the new version takes over.
// - The legacy copy under /legacy/ is left alone (it has its own worker).
//
// The deploy workflow (.github/scripts/precache.py) writes precache.json with every file
// of the site and replaces VERSION below with the commit, so nothing here is kept by hand.
// Without precache.json (e.g. running locally) nothing is stored upfront, and each file is
// still stored the first time the game uses it.

const VERSION = 'dev';
const CACHE = `wizardidle2-${VERSION}`;
const STATUS_KEY = new URL('__offline_status__', self.registration.scope).href;
const MANIFEST_KEY = new URL('__offline_manifest__', self.registration.scope).href;

async function notifyClients(message) {
    const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    clients.forEach((client) => client.postMessage(message));
}

async function saveStatus(cache, status) {
    await cache.put(STATUS_KEY, new Response(JSON.stringify(status)));
}

async function cacheFiles(cache, files, total, cached) {
    let completed = 0;
    const results = await Promise.allSettled(files.map(async (url) => {
        await cache.add(url);
        cached++;
        completed++;
        if (completed % 10 === 0 || completed === files.length) {
            const status = { cached, total, failed: 0 };
            await saveStatus(cache, status);
            await notifyClients({ type: 'OFFLINE_PROGRESS', ...status });
        }
    }));
    const failed = results.filter((result) => result.status === 'rejected').length;
    const status = { cached, total, failed };
    await saveStatus(cache, status);
    await notifyClients({ type: 'OFFLINE_PROGRESS', ...status });
}

self.addEventListener('install', (event) => {
    event.waitUntil((async () => {
        const cache = await caches.open(CACHE);
        try {
            const response = await fetch('precache.json', { cache: 'no-store' });
            if (response.ok) {
                const { files } = await response.json();
                const total = files.length;
                await cache.put(MANIFEST_KEY, new Response(JSON.stringify(files)));
                await saveStatus(cache, { cached: 0, total, failed: 0 });
                await notifyClients({ type: 'OFFLINE_PROGRESS', cached: 0, total });
                await cacheFiles(cache, files, total, 0);
            } else {
                await notifyClients({ type: 'OFFLINE_ERROR' });
            }
        } catch (e) {
            await notifyClients({ type: 'OFFLINE_ERROR' });
        }
        await self.skipWaiting();
    })());
});

self.addEventListener('message', (event) => {
    if (event.data?.type === 'OFFLINE_CHECK') {
        event.waitUntil((async () => {
            const cache = await caches.open(CACHE);
            const response = await cache.match(STATUS_KEY);
            if (response) {
                event.source?.postMessage({ type: 'OFFLINE_PROGRESS', ...await response.json() });
            }
        })());
    } else if (event.data?.type === 'OFFLINE_RETRY') {
        event.waitUntil((async () => {
            const cache = await caches.open(CACHE);
            let manifest = await cache.match(MANIFEST_KEY);
            if (!manifest) {
                const response = await fetch('precache.json', { cache: 'no-store' });
                if (!response.ok) throw new Error(`precache.json returned ${response.status}`);
                const { files } = await response.json();
                await cache.put(MANIFEST_KEY, new Response(JSON.stringify(files)));
                manifest = await cache.match(MANIFEST_KEY);
            }
            const files = await manifest.json();
            const present = await Promise.all(files.map((file) => cache.match(new URL(file, self.registration.scope))));
            const missing = files.filter((file, index) => !present[index]);
            await cacheFiles(cache, missing, files.length, files.length - missing.length);
        })().catch(async (error) => {
            console.warn('[offline] retry failed:', error);
            await notifyClients({ type: 'OFFLINE_ERROR' });
        }));
    }
});

self.addEventListener('activate', (event) => {
    event.waitUntil((async () => {
        const keys = await caches.keys();
        await Promise.all(keys.filter((key) => key.startsWith('wizardidle2-') && key !== CACHE).map((key) => caches.delete(key)));
        await self.clients.claim();
    })());
});

const isCode = (url, request) => request.mode === 'navigate' || /\.(html|js|json)$/.test(url.pathname) || url.pathname.endsWith('/');

self.addEventListener('fetch', (event) => {
    const { request } = event;
    const url = new URL(request.url);
    if (request.method !== 'GET' || url.origin !== location.origin || url.pathname.includes('/legacy/')) return;

    if (isCode(url, request)) {
        event.respondWith((async () => {
            const cache = await caches.open(CACHE);
            try {
                // 'no-cache': always ask the server whether the file changed (a quick check when
                // it didn't), so the browser's own cache never hands out an old copy of the code
                const response = await fetch(request.url, { cache: 'no-cache', credentials: 'same-origin' });
                if (response.ok) {
                    event.waitUntil(cache.put(request, response.clone()).catch((error) => console.warn('[offline] cache write failed:', error)));
                }
                return response;
            } catch (e) {
                return (await cache.match(request, { ignoreSearch: true })) || Response.error();
            }
        })());
    } else {
        event.respondWith((async () => {
            const cache = await caches.open(CACHE);
            const stored = await cache.match(request);
            if (stored) return stored;
            const response = await fetch(request);
            if (response.ok) {
                event.waitUntil(cache.put(request, response.clone()).catch((error) => console.warn('[offline] cache write failed:', error)));
            }
            return response;
        })());
    }
});
