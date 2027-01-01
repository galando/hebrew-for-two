// Keeps the whole game on the tablet, so that it also opens without the internet.
//
// All the files of one version are kept together, so old and new files never mix. A new version
// is loaded in the background when the game opens, and the next opening shows it.
// tools/offline.mjs writes the next two lines.

const VERSION = '0fc9824bbdbd';
const FILES = ['app.js', 'content.js', 'fonts/OFL-noto-sans-hebrew.txt', 'fonts/OFL-rubik.txt', 'fonts/noto-sans-hebrew-600.woff2', 'fonts/rubik-hebrew.woff2', 'fonts/rubik-latin.woff2', 'icons.js', 'icons/icon-192.png', 'icons/icon-512.png', './', 'lines.js', 'manifest.webmanifest', 'passwords.js', 'pictures.js', 'rounds.js', 'screen.js', 'sound.js', 'state.js', 'style.css'];

const PREFIX = 'game-';
const address = (name) => new URL(name, registration.scope).href;

self.addEventListener('install', (event) => event.waitUntil((async () => {
  const box = await caches.open(PREFIX + VERSION);
  await box.addAll(FILES.map((name) => new Request(address(name), { cache: 'reload' })));
  await skipWaiting();
})()));

self.addEventListener('activate', (event) => event.waitUntil((async () => {
  for (const name of await caches.keys()) if (name.startsWith(PREFIX) && name !== PREFIX + VERSION) await caches.delete(name);
  await clients.claim();
})()));

self.addEventListener('fetch', (event) => {
  const { request, clientId } = event;
  if (request.method !== 'GET' || !request.url.startsWith(registration.scope)) return;
  event.respondWith((async () => {
    // The page for the recordings always comes from the internet, with everything that it uses.
    const page = request.mode === 'navigate' ? request.url : (await clients.get(clientId))?.url;
    if (page && /\/record(\.html)?([?#]|$)/.test(page)) return fetch(request);
    const box = await caches.open(PREFIX + VERSION);
    return await box.match(request, { ignoreSearch: true, ignoreVary: true }) || fetch(request);
  })());
});
