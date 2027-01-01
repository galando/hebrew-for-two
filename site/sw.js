// Keeps the whole game on the tablet, so that it also opens without the internet.
//
// All the files of one version are kept together, so old and new files never mix. A new version
// is loaded in the background when the game opens, and the next opening shows it.
// tools/offline.mjs writes the next two lines.

const VERSION = '85b406adcda3';
const FILES = ['app.js', 'audio/almost-compare.mp3', 'audio/almost-extra.mp3', 'audio/almost-first.mp3', 'audio/almost-last.mp3', 'audio/almost-middle.mp3', 'audio/almost-order.mp3', 'audio/almost-picture-blue.mp3', 'audio/almost-picture-orange.mp3', 'audio/almost-read.mp3', 'audio/ask-boy-does.mp3', 'audio/ask-boy-holds.mp3', 'audio/ask-cat.mp3', 'audio/ask-eats.mp3', 'audio/ask-girl-holds.mp3', 'audio/ask-hat.mp3', 'audio/ask-where-boy.mp3', 'audio/ask-where-cat.mp3', 'audio/ask-where-dog.mp3', 'audio/compare-picture.mp3', 'audio/compare.mp3', 'audio/different.mp3', 'audio/end.mp3', 'audio/give-blue.mp3', 'audio/give-orange.mp3', 'audio/goal.mp3', 'audio/judge-blue.mp3', 'audio/judge-orange.mp3', 'audio/listen-feed.mp3', 'audio/listen-many.mp3', 'audio/listen-story.mp3', 'audio/lost.mp3', 'audio/model-balloon.mp3', 'audio/model-bench-reads-tree-ball.mp3', 'audio/model-bench.mp3', 'audio/model-cake.mp3', 'audio/model-feed-nohat-eats-awake.mp3', 'audio/model-feed.mp3', 'audio/model-hide-beside-onbox-ball.mp3', 'audio/model-hide.mp3', 'audio/model-picnic.mp3', 'audio/model-story.mp3', 'audio/model-thief.mp3', 'audio/model-tower.mp3', 'audio/read-word.mp3', 'audio/read-words.mp3', 'audio/recall-blue.mp3', 'audio/recall-check.mp3', 'audio/recall-orange.mp3', 'audio/same.mp3', 'audio/say-picture-blue.mp3', 'audio/say-picture.mp3', 'audio/sound-ba.mp3', 'audio/sound-da.mp3', 'audio/sound-g.mp3', 'audio/sound-ha.mp3', 'audio/sound-l.mp3', 'audio/sound-r.mp3', 'audio/sound-sa.mp3', 'audio/take-blue.mp3', 'audio/take-orange.mp3', 'audio/tell-feed.mp3', 'audio/tell-many.mp3', 'audio/tell-story.mp3', 'audio/wait-blue.mp3', 'audio/wait-orange.mp3', 'audio/which-picture-blue.mp3', 'audio/which-picture-orange.mp3', 'audio/which-word.mp3', 'audio/word-apples.mp3', 'audio/word-ate.mp3', 'audio/word-ball.mp3', 'audio/word-balloon.mp3', 'audio/word-banana.mp3', 'audio/word-basket.mp3', 'audio/word-bench.mp3', 'audio/word-beside.mp3', 'audio/word-bird.mp3', 'audio/word-blanket.mp3', 'audio/word-blocks.mp3', 'audio/word-boat.mp3', 'audio/word-book.mp3', 'audio/word-box.mp3', 'audio/word-boy.mp3', 'audio/word-built.mp3', 'audio/word-cake.mp3', 'audio/word-cat.mp3', 'audio/word-chair.mp3', 'audio/word-climbing.mp3', 'audio/word-cloud.mp3', 'audio/word-cup.mp3', 'audio/word-dog.mp3', 'audio/word-duck.mp3', 'audio/word-eating.mp3', 'audio/word-empty.mp3', 'audio/word-entered.mp3', 'audio/word-feeding.mp3', 'audio/word-fell.mp3', 'audio/word-fish-basket.mp3', 'audio/word-fish-roof.mp3', 'audio/word-fish.mp3', 'audio/word-flag.mp3', 'audio/word-flew.mp3', 'audio/word-food.mp3', 'audio/word-girl.mp3', 'audio/word-goal.mp3', 'audio/word-hand-heart.mp3', 'audio/word-hand.mp3', 'audio/word-hat.mp3', 'audio/word-heart.mp3', 'audio/word-holding.mp3', 'audio/word-icecream.mp3', 'audio/word-inside.mp3', 'audio/word-jumped.mp3', 'audio/word-keeper.mp3', 'audio/word-kicked.mp3', 'audio/word-kite.mp3', 'audio/word-lake.mp3', 'audio/word-lamp.mp3', 'audio/word-moon.mp3', 'audio/word-mountain.mp3', 'audio/word-mouth.mp3', 'audio/word-on.mp3', 'audio/word-peel.mp3', 'audio/word-plate.mp3', 'audio/word-pot.mp3', 'audio/word-put.mp3', 'audio/word-rain.mp3', 'audio/word-ran.mp3', 'audio/word-roof.mp3', 'audio/word-sad.mp3', 'audio/word-sleeping.mp3', 'audio/word-slide.mp3', 'audio/word-slipped.mp3', 'audio/word-sofa.mp3', 'audio/word-stole.mp3', 'audio/word-striker.mp3', 'audio/word-stuck.mp3', 'audio/word-sun.mp3', 'audio/word-table.mp3', 'audio/word-threw.mp3', 'audio/word-tower.mp3', 'audio/word-tree.mp3', 'audio/word-under.mp3', 'audio/word-wind.mp3', 'audio/write-word.mp3', 'audio/wrong-blue.mp3', 'audio/wrong-orange.mp3', 'content.js', 'fonts/OFL-noto-sans-hebrew.txt', 'fonts/OFL-rubik.txt', 'fonts/noto-sans-hebrew-600.woff2', 'fonts/rubik-hebrew.woff2', 'fonts/rubik-latin.woff2', 'icons.js', 'icons/icon-192.png', 'icons/icon-512.png', './', 'lines.js', 'manifest.webmanifest', 'passwords.js', 'pictures.js', 'rounds.js', 'screen.js', 'sound.js', 'state.js', 'style.css'];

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
