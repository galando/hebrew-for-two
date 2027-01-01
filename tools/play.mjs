// Plays the game in two browser windows, one blue and one orange, with real taps:
//   node tools/play.mjs [folder for screenshots] [part of the name of a game]
//
// All the games run at the same time, and the whole check takes about a minute.
// It needs Playwright on the computer (npm install -g playwright). The site itself needs nothing.
import fs from 'node:fs';
import http from 'node:http';
import { AsyncLocalStorage } from 'node:async_hooks';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { STATIONS, PASSWORDS } from '../site/content.js';
import { LINES, RECORDED } from '../site/lines.js';
import { passwordsFor } from '../site/passwords.js';

const { chromium } = createRequire(import.meta.url)('playwright');
const site = fileURLToPath(new URL('../site', import.meta.url));
const [, , shots, only = ''] = process.argv;
const football = STATIONS.find((s) => s.id === 'football');
const practice = STATIONS.find((s) => s.id === 'practice');
const [story, describe, differences, read, write] = football.rounds;

const problems = [];
const current = new AsyncLocalStorage(); // the game that is played now, so that its lines stay together
const wrong = (text) => problems.push(`${current.getStore()?.name}: ${text}`);
const need = (ok, text) => { if (!ok) wrong(text); current.getStore().lines.push((ok ? '  ok    ' : '  WRONG ') + text); };
const games = [];
const plan = (name, play) => { if (name.includes(only)) games.push({ name, play, lines: [] }); };

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json', '.mp3': 'audio/mpeg' };
let hidden = false;     // the server does not answer a tablet that keeps the game
let newVersion = false; // that tablet finds a new version
const withRecordings = (keys) => fs.readFileSync(path.join(site, 'lines.js'), 'utf8').replace(/RECORDED = \[.*?\]/s, `RECORDED = ${JSON.stringify(keys)}`);
const server = http.createServer((request, response) => {
  const keeps = request.headers.host.startsWith('127.');
  if (keeps && hidden) return request.destroy();
  const name = decodeURIComponent(new URL(request.url, 'http://x').pathname);
  const file = path.join(site, name === '/' ? 'index.html' : name);
  if (!file.startsWith(site) || !fs.existsSync(file)) return response.writeHead(404).end();
  response.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'text/plain' });
  if (keeps && newVersion && name === '/sw.js') return response.end(fs.readFileSync(file, 'utf8').replace(/VERSION = '.*'/, "VERSION = 'next'"));
  // the games listen to the voice of the tablet, so they play as if nothing was recorded
  if (!keeps && name === '/lines.js') return response.end(withRecordings([]));
  response.end(fs.readFileSync(file));
}).listen(0);
const home = `http://localhost:${server.address().port}/`;
const browser = await chromium.launch();

// A Hebrew voice that only writes down what it was asked to say.
const fakeVoice = () => {
  window.said = [];
  const voices = [{ lang: 'en-US', name: 'en' }, { lang: 'he-IL', name: 'he' }];
  Object.defineProperty(window, 'SpeechSynthesisUtterance', { value: class { constructor(text) { this.text = text; } } });
  Object.defineProperty(window, 'speechSynthesis', { value: {
    speaking: false, pending: false, getVoices: () => voices, cancel() {},
    speak(u) { if (u.text) window.said.push(u.text); setTimeout(() => u.onend?.(), 30); }
  } });
};

class Tablet {
  static async open(colour, size, { voice = true, before, saved } = {}) {
    const tablet = new Tablet();
    const context = await browser.newContext({ viewport: size, hasTouch: true });
    Object.assign(tablet, { colour, size, context, page: await context.newPage() });
    await context.addInitScript(() => {
      window.shownAt = 0;
      new MutationObserver(() => { window.shownAt = performance.now(); }).observe(document, { childList: true, subtree: true });
    });
    if (voice) await context.addInitScript(fakeVoice);
    if (saved) await context.addInitScript((all) => {
      if (localStorage.length === 0) for (const [key, value] of Object.entries(all)) localStorage.setItem('hft.' + key, JSON.stringify(value));
    }, saved);
    if (before) await context.addInitScript(before);
    tablet.page.on('request', (r) => { if (!r.url().startsWith(home)) wrong(`a request to ${r.url()}`); });
    tablet.page.on('response', (r) => { if (r.status() >= 400) wrong(`${r.status()} for ${r.url()}`); });
    tablet.page.on('pageerror', (e) => wrong(`${colour}: ${e.message}`));
    tablet.page.on('console', (m) => { if (['error', 'warning'].includes(m.type())) wrong(`${colour}, console: ${m.text()}`); });
    await tablet.page.goto(home);
    return tablet;
  }
  // A real tap, after the short time in which a new screen does not listen.
  async tap(selector) {
    const target = this.page.locator(selector).first();
    await target.waitFor();
    await this.settled();
    await target.tap();
  }
  settled() { return this.page.waitForFunction(() => performance.now() - window.shownAt > 420); }
  picture(name) { return this.tap(`.stage .pic[data-name="${name}"]`); }
  async see(selector) { await this.page.locator(selector).first().waitFor({ timeout: 15000 }); }
  count(selector) { return this.page.locator(selector).count(); }
  async said(key) {
    await this.page.waitForFunction((text) => window.said.at(-1) === text, LINES[key], { timeout: 5000 }).catch(() => {});
    const last = await this.page.evaluate(() => window.said.at(-1));
    need(last === LINES[key], `${this.colour} hears ${key}`);
  }
  async rested() { await this.page.waitForFunction(() => !document.querySelector('.resting'), null, { timeout: 7000 }); }
  game() { return this.page.evaluate(() => JSON.parse(localStorage.getItem('hft.game'))); }
  score() { return this.count('.balls >> nth=0 >> .got'); }

  // Everything is inside the screen, nothing scrolls, every target is large, nothing covers a button.
  async look(name) {
    await this.page.waitForTimeout(450);
    if (shots) await this.page.screenshot({ path: path.join(shots, `${name}-${this.size.width}x${this.size.height}-${this.colour}.png`) });
    const faults = await this.page.evaluate(() => {
      const out = [];
      const { innerWidth: w, innerHeight: h } = window;
      if (document.documentElement.scrollHeight > h || document.documentElement.scrollWidth > w) out.push('the page scrolls');
      const corner = document.querySelector('.corner')?.getBoundingClientRect();
      for (const node of document.querySelectorAll('.button')) {
        const box = node.getBoundingClientRect();
        const style = getComputedStyle(node);
        if (corner && box.width && box.left < corner.right && box.right > corner.left && box.top < corner.bottom && box.bottom > corner.top) out.push('the corner covers a button');
        const light = (colour) => colour.match(/\d+/g).slice(0, 3).reduce((sum, part) => sum + Number(part), 0);
        if (Math.abs(light(style.color) - light(style.backgroundColor)) < 200) out.push('a button cannot be read');
      }
      for (const node of document.querySelectorAll('.screen *')) {
        const style = getComputedStyle(node);
        const box = node.getBoundingClientRect();
        if (!box.width || style.visibility === 'hidden' || node.closest('svg')) continue;
        const what = `${node.tagName}.${node.className} ${node.dataset.name || node.dataset.line || node.textContent.slice(0, 20)}`;
        if (box.left < -1 || box.top < -1 || box.right > w + 1 || box.bottom > h + 1) out.push(`outside: ${what}`);
        if ((node.scrollWidth > node.clientWidth + 1 || node.scrollHeight > node.clientHeight + 1) && style.overflow !== 'visible') out.push(`cut: ${what}`);
        if (!['BUTTON', 'INPUT'].includes(node.tagName) || node.disabled) continue;
        if (box.width < 63.5 || box.height < 63.5) out.push(`small, ${Math.round(box.width)} by ${Math.round(box.height)}: ${what}`);
        if (document.querySelector('dialog') && !node.closest('dialog')) continue;
        const top = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
        if (!node.contains(top) && !(node.classList.contains('place') && node.parentNode.contains(top))) out.push(`covered: ${what}`);
      }
      return out;
    });
    need(faults.length === 0, `${name} fits on ${this.colour}, ${this.size.width} by ${this.size.height}${faults.map((f) => '\n        ' + f).join('')}`);
  }
}

async function open(size, options, station = 'football') {
  const blue = await Tablet.open('blue', size, options);
  const orange = await Tablet.open('orange', size, options);
  for (const tablet of [blue, orange]) {
    await tablet.tap(`.card.${tablet.colour}`);
    if (station.endsWith('-2')) await tablet.tap('.levels .button >> nth=1');
    await tablet.tap(`.card[data-station="${station}"]`);
    await tablet.see('.round');
  }
  return [blue, orange];
}
const close = (...tablets) => Promise.all(tablets.map((t) => t.context.close()));

// The listener has the answer: judge, read the password aloud, go on. Answers what the child says.
async function give(tablet, round, hebrew = true, twoWay = false) {
  if (round.balls > 1) await tablet.tap(hebrew ? '.controls .dark' : '.controls .light');
  await tablet.see('.password');
  const said = { picture: await tablet.page.locator('.password .pic >> nth=1').getAttribute('data-name') };
  if (!twoWay) await tablet.tap('.controls .now');
  return said;
}
// The speaker presses the key and taps what the other child said.
async function take(tablet, round, said, twoWay = false) {
  await tablet.tap(twoWay ? '.controls .now' : '.controls .dark');
  await tablet.picture(said.picture);
  await tablet.see('.goal');
}
const place = (tablet, id, same) => tablet.tap(`.place[data-name="${id}"]`).then(() => tablet.tap(`.choices .button >> nth=${same ? 0 : 1}`));
const answers = {
  story: async (orange) => { for (const name of story.answer) await orange.picture(name); },
  describe: (blue) => blue.picture(describe.answer),
  differences: async (tablet) => { for (const p of differences.places) await place(tablet, p.id, p.same); },
  read: (orange) => orange.picture(read.answer),
  write: async (blue) => { for (const letter of write.answer) await blue.tap(`.tile:text-is("${letter}")`); }
};
// The right answer of any station, by the kind of the round.
const solve = {
  order: async (round, tablet) => { for (const name of round.answer) await tablet.picture(name); },
  choose: (round, tablet) => tablet.picture(round.answer),
  compare: async (round, tablet) => { for (const p of round.places) await place(tablet, p.id, p.same); },
  read: (round, tablet) => tablet.picture(round.answer),
  write: async (round, tablet) => { for (const letter of round.answer) await tablet.tap(`.tile:text-is("${letter}")`); }
};
const signs = async (blue, orange, n) => {
  for (const tablet of [blue, orange]) await tablet.page.waitForFunction((i) => [...document.querySelectorAll('.sign')].findIndex((s) => s.classList.contains('now')) === i, n, { timeout: 20000 });
};

// Every mark of the help button can be reached and shows its word.
const marks = async (tablet, round) => {
  await tablet.tap('.help');
  await tablet.look(`marks-${round.sees?.[tablet.colour] || round.answer}`);
  const lines = await tablet.page.locator('.mark:visible').count();
  need(lines > 0, `${tablet.colour} can open ${lines} words`);
  await tablet.tap('.help');
};

// ---------- the whole station, with one kind of answers for each colour ----------

const game = (name, size, hebrew, expected, options = {}) => plan(`${name}, ${size.width} by ${size.height}`, async () => {
  const { station = football } = options;
  const [story, describe, differences, read, write] = station.rounds;
  const [blue, orange] = await open(size, options, station.id);
  const prefix = station === football ? '' : station.id + '-';
  const look = options.look ? (tablet, title) => tablet.look(prefix + title) : async () => {};
  const oneWay = async (round, n, speaker, listener) => {
    await signs(blue, orange, n);
    await look(speaker, `${n + 1}-speaker`);
    await look(listener, `${n + 1}-listener`);
    if (options.look && round.help) await marks(speaker, round);
    await solve[round.kind](round, listener);
    await listener.see('.goal');
    if (round.balls > 1) await look(listener, `${n + 1}-judge`);
    const said = await give(listener, round, hebrew[speaker.colour]);
    await take(speaker, round, said);
    await look(speaker, `${n + 1}-won`);
  };
  await oneWay(story, 0, blue, orange);
  await oneWay(describe, 1, orange, blue);
  await signs(blue, orange, 2);
  await look(blue, '3-compare'); await look(orange, '3-compare');
  if (options.look) { await marks(blue, differences); await marks(orange, differences); }
  await solve.compare(differences, blue); await solve.compare(differences, orange);
  const fromBlue = await give(blue, differences, hebrew.orange, true);
  const fromOrange = await give(orange, differences, hebrew.blue, true);
  await look(blue, '3-give');
  await take(blue, differences, fromOrange, true);
  await take(orange, differences, fromBlue, true);
  await oneWay(read, 3, blue, orange);
  await oneWay(write, 4, orange, blue);
  for (const tablet of [blue, orange]) {
    await tablet.see('.end');
    await look(tablet, 'end');
    need(await tablet.count('.end > .balls .got') === expected, `${tablet.colour} ends with ${expected} balls`);
    await tablet.tap('.controls .now');
    await tablet.see('.stations');
    need(await tablet.game() === null, `${tablet.colour} is back at the stations`);
  }
  await close(blue, orange);
});

const WIDE = { width: 1280, height: 800 };
const TALL = { width: 800, height: 1280 };
const SMALL = { width: 960, height: 600 }; // many simple tablets
const SMALL_TALL = { width: 600, height: 960 };
const PHONE = { width: 412, height: 820 };
const all = { blue: true, orange: true };

game('A perfect game', WIDE, all, 8, { look: true });
game('A perfect game', TALL, all, 8, { look: true });
game('A perfect game', SMALL, all, 8, { look: true });
game('A perfect game', SMALL_TALL, all, 8, { look: true });
for (const station of STATIONS.filter((s) => s.id !== 'practice' && s.id !== 'football')) for (const size of [WIDE, SMALL_TALL]) {
  game(`The station ${station.id}`, size, all, 8, { look: true, station });
}
game('Orange was not speaking Hebrew', WIDE, { blue: true, orange: false }, 6);
game('Nobody was speaking Hebrew', WIDE, { blue: false, orange: false }, 5);
game('No voice and no recordings', WIDE, all, 8, { voice: false });
game('The storage is blocked', WIDE, all, 8, { before: () => {
  const blocked = () => { throw new Error('blocked'); };
  const real = Storage.prototype.getItem;
  Object.defineProperty(Storage.prototype, 'setItem', { value: blocked });
  Object.defineProperty(Storage.prototype, 'getItem', { value: (key) => key === 'hft.game' ? null : blocked(real) });
} });

// ---------- the practice, and the colour from the screen of the stations ----------

for (const size of [WIDE, TALL, SMALL, SMALL_TALL]) plan(`The practice, ${size.width} by ${size.height}`, async () => {
  const [blue, orange] = await open(size, {}, 'practice');
  for (const [n, round] of practice.rounds.entries()) {
    const [speaker, listener] = round.speaker === 'blue' ? [blue, orange] : [orange, blue];
    await signs(blue, orange, n);
    await speaker.look(`practice-${n}-speaker`);
    await listener.look(`practice-${n}-listener`);
    await listener.picture('book');
    await listener.said('almost-picture-' + listener.colour);
    await listener.rested();
    await listener.picture(round.answer);
    await listener.tap('.controls .dark');
    await listener.see('.password');
    await listener.look(`practice-${n}-give`);
    await take(speaker, round, await give(listener, { balls: 1 }));
  }
  for (const tablet of [blue, orange]) {
    await tablet.see('.end');
    await tablet.look('practice-end');
    need(await tablet.count('.end > .balls .got') === 4, `${tablet.colour} ends the practice with 4 balls`);
    await tablet.tap('.controls .now');
    await tablet.look('stations');
  }
  await blue.tap('.bar .button');
  need(await blue.count('.setup') === 1, 'the colour can be changed from the stations');
  await blue.tap('.card.orange');
  need(await blue.count('.stations.orange') === 1, 'and the tablet returns to the stations');
  await close(blue, orange);
});

// ---------- every wrong answer, the help button, and a reload in the middle of every step ----------
// The station is cut into three parts that run at the same time. A part starts from what the part before leaves.

const reload = async (tablet, where) => {
  const before = [await tablet.game(), await tablet.page.locator('.stage').getAttribute('class'), await tablet.count('.stage .pic')];
  await tablet.page.reload();
  await tablet.see('.round');
  const after = [await tablet.game(), await tablet.page.locator('.stage').getAttribute('class'), await tablet.count('.stage .pic')];
  need(JSON.stringify(before) === JSON.stringify(after), `${tablet.colour} returns to ${where} after a reload`);
};
const help = async (tablet, title) => {
  await tablet.tap('.help');
  await tablet.look(title);
  const lines = await tablet.page.locator('.mark:visible').evaluateAll((all) => all.map((m) => m.dataset.line));
  for (const line of lines) {
    await tablet.page.locator(`.mark[data-line="${line}"]`).tap();
    need(await tablet.page.locator('.help span').textContent() === LINES[line], `${tablet.colour} sees ${line}`);
    await tablet.said(line);
  }
  await tablet.look(title + '-word');
  await tablet.page.waitForFunction(() => !document.querySelector('.help.word'), null, { timeout: 5000 });
  await tablet.tap('.help');
  need(await tablet.count('.mark:visible') === 0, 'a second press hides the marks');
};
const notAPassword = (tablet, round) => {
  const right = passwordsFor(TODAY, football, round.id, tablet.colour === 'blue' ? 'orange' : 'blue');
  return PASSWORDS.find((name) => !right.includes(name));
};
const wrongPassword = async (tablet, round, said, twoWay) => {
  await tablet.tap(twoWay ? '.controls .now' : '.controls .dark');
  await tablet.said('take-' + tablet.colour);
  await reload(tablet, 'the passwords');
  await tablet.picture(notAPassword(tablet, round));
  await tablet.said('wrong-' + tablet.colour);
  await tablet.look('password-rest');
  await tablet.page.locator(`.stage .pic[data-name="${said.picture}"]`).tap({ force: true });
  need((await tablet.game()).step === 'take', 'a tap during the rest does nothing');
  await tablet.rested();
  await tablet.picture(said.picture);
  await tablet.see('.goal');
};

const ALL_WORDS = [...new Set(football.rounds.flatMap((round) => Object.values(round.help || {}).flat().map((spot) => spot.line)))];
const TODAY = new Date().toISOString().slice(0, 10);
const startAt = (size, round, balls) => {
  const game = { day: TODAY, station: football.id, round, step: 'play', mine: 0, balls, last: null };
  const opened = {
    blue: Object.fromEntries(ALL_WORDS.map((key) => [key, { times: 1, day: TODAY }])),
    orange: { 'word-dog': { times: 2, day: TODAY }, 'word-cat': { times: 1, day: '2026-01-01' } }
  };
  return Promise.all(['blue', 'orange'].map((player) => Tablet.open(player, size, { saved: { player, name: '', game, words: opened[player] } })));
};

for (const size of [WIDE, TALL]) {
  const title = (rounds) => `Wrong answers and reloads, ${rounds}, ${size.width} by ${size.height}`;

  plan(title('rounds 1 and 2'), async () => {
    const blue = await Tablet.open('blue', size);
    const orange = await Tablet.open('orange', size);
    await blue.look('setup');
    await blue.page.locator('input').fill('אבגדהוז');
    for (const tablet of [blue, orange]) {
      await tablet.tap(`.card.${tablet.colour}`);
      await tablet.look('stations');
      await tablet.tap('.card[data-station="football"]');
    }
    need(await blue.page.locator('.who b').textContent() === 'אבגדהוז', 'the first name is in the top bar');

    // round 1
    await blue.said('wait-blue');
    await help(blue, 'help-story');
    await reload(blue, 'round 1');
    await blue.tap('.help'); // the first tap after a reload opens the sound
    await blue.said('wait-blue');
    for (const name of ['story-2', 'story-x', 'story-3']) await orange.picture(name);
    await orange.said('almost-extra');
    await orange.page.waitForTimeout(1000);
    need(await orange.count('.number') === 0, 'after the first mistake all numbers disappear');
    await orange.picture('story-2'); await orange.picture('story-2');
    need(await orange.count('.number') === 0, 'a second tap takes the number away');
    for (const name of ['story-1', 'story-3', 'story-2']) await orange.picture(name);
    await orange.look('order-chosen');
    await orange.said('almost-order');
    await orange.page.waitForTimeout(1000);
    need(await orange.count('.number') === 1 && await orange.count('.pic[data-name="story-1"] .number') === 1, 'after the second mistake the right number stays');
    await orange.picture('story-2'); await orange.picture('story-3');
    await orange.see('.goal');
    await orange.said('judge-orange');
    await reload(orange, 'the question about Hebrew');
    await orange.tap('.controls .dark');
    await orange.said('give-orange');
    await orange.look('give');
    await reload(orange, 'the password');
    let said = await give(orange, { balls: 1 });
    await wrongPassword(blue, story, said);
    need(await blue.page.locator('.model').textContent() === LINES['model-story'], 'blue sees the full sentence');
    await blue.said('model-story');
    await reload(blue, 'the full sentence');
    await blue.look('model');
    await signs(blue, orange, 1);

    // round 2
    need(await orange.count('.corner') === 1 && await blue.count('.corner') === 0, 'the last password is in the corner of the listener only');
    await orange.said('wait-orange');
    await help(orange, 'help-describe');
    await reload(blue, 'round 2');
    for (const [name, hint] of Object.entries(describe.almost)) {
      await blue.picture(name);
      await blue.said(hint);
      if (hint === 'ask-hat') await blue.look('choose-rest');
      await blue.page.locator('.stage .pic[data-name="feed"]').tap({ force: true });
      need(await blue.count('.goal') === 0, 'the right picture does not answer during the rest');
      await blue.rested();
    }
    await blue.picture('feed');
    await wrongPassword(orange, describe, await give(blue, describe, false));
    await signs(blue, orange, 2);
    await close(blue, orange);
  });

  plan(title('round 3'), async () => {
    const [blue, orange] = await startAt(size, 2, [2, 1]);
    // round 3
    await help(blue, 'help-compare'); await help(orange, 'help-compare');
    await reload(blue, 'round 3');
    for (const p of differences.places) await place(blue, p.id, !p.same || p.id === 'cloud');
    await blue.said('almost-compare');
    need(await blue.count('.place.pulse') === 0, 'no hint after the first mistake');
    await place(blue, 'goal', false);
    await blue.said('almost-compare');
    need(await blue.count('.place.pulse') === 1, 'one wrong place pulses after the second mistake');
    await blue.look('compare-pulse');
    await blue.tap('.place[data-name="sun"]');
    await blue.said('different');
    await blue.look('compare-open');
    await blue.tap('.choices .button >> nth=0');
    await place(blue, 'bench', false); await place(blue, 'tree', false);
    await answers.differences(orange);
    const fromBlue = await give(blue, differences, true, true);
    const fromOrange = await give(orange, differences, false, true);
    await blue.look('give-two-ways');
    await wrongPassword(blue, differences, fromOrange, true);
    await orange.tap('.controls .now');
    await orange.look('password-two-ways');
    await orange.tap('.controls .light');
    await wrongPassword(orange, differences, fromBlue, true);
    await signs(blue, orange, 3);
    await close(blue, orange);
  });

  plan(title('rounds 4 and 5'), async () => {
    const [blue, orange] = await startAt(size, 3, [2, 1, 1]);
    // round 4
    await blue.tap('.tile >> nth=0');
    await blue.said('sound-da');
    await blue.tap('.tile >> nth=1');
    await blue.page.waitForTimeout(300);
    need(!(await blue.page.evaluate(() => window.said)).includes(LINES['sound-g']), 'the voice does not say the name of a letter');
    await blue.look('read-tapped');
    await reload(blue, 'round 4');
    await orange.look('choose-corner');
    for (const name of read.listenerSees.filter((n) => n !== read.answer)) {
      await orange.picture(name);
      await orange.said('almost-read');
      await orange.rested();
    }
    await orange.picture(read.answer);
    await wrongPassword(blue, read, await give(orange, read));
    await signs(blue, orange, 4);

    // round 5
    await reload(orange, 'round 5');
    await blue.tap('.tile:text-is("ג")'); await blue.said('almost-first');
    await blue.tap('.tile:text-is("י")');
    await blue.tap('.tile:text-is("ג")'); await blue.said('almost-last');
    await blue.look('write-half');
    await reload(blue, 'round 5');
    await answers.write(blue);
    await wrongPassword(orange, write, await give(blue, write));

    for (const tablet of [blue, orange]) {
      await tablet.see('.end');
      await tablet.said('end');
      await tablet.look('end-words');
      need(await tablet.count('.end > .balls .got') === 6, `${tablet.colour} ends with 6 balls`); // 2, 1, 1, 1, 1
    }
    need(await blue.count('.chip') === ALL_WORDS.length + 2 && await orange.count('.chip') === 3, 'the end shows the words that were opened today, and the two words of the reading');
    await blue.page.reload();
    await blue.see('.end');
    need(await blue.count('.end') === 1, 'the end screen survives a reload');
    await blue.tap('.chip');
    need(await blue.count('.chip.tapped') === 1, 'a word answers a tap');
    await close(blue, orange);
  });
}

// ---------- with recordings: every line gets a silent file with a length of its own ----------

const KEYS = Object.keys(LINES);
const wav = (seconds) => {
  const data = Buffer.alloc(44 + Math.round(seconds * 8000) * 2);
  data.write('RIFF', 0); data.writeUInt32LE(data.length - 8, 4); data.write('WAVEfmt ', 8);
  data.writeUInt32LE(16, 16); data.writeUInt16LE(1, 20); data.writeUInt16LE(1, 22); data.writeUInt32LE(8000, 24);
  data.writeUInt32LE(16000, 28); data.writeUInt16LE(2, 32); data.writeUInt16LE(16, 34); data.write('data', 36); data.writeUInt32LE(data.length - 44, 40);
  return data;
};
plan('With recordings', async () => {
  const opened = [];
  for (const colour of ['blue', 'orange']) {
    const tablet = await Tablet.open(colour, WIDE, { before: () => {
      window.played = [];
      const start = AudioBufferSourceNode.prototype.start;
      AudioBufferSourceNode.prototype.start = function (...when) { window.played.push(this.buffer.duration); return start.apply(this, when); };
    } });
    await tablet.context.route('**/lines.js', (route) => route.fulfill({ contentType: 'text/javascript', body: withRecordings(KEYS) }));
    await tablet.context.route('**/audio/*.mp3', (route) => route.fulfill({ contentType: 'audio/mpeg', body: wav(0.1 + 0.01 * KEYS.indexOf(path.basename(route.request().url(), '.mp3'))) }));
    await tablet.page.reload();
    await tablet.tap(`.card.${colour}`);
    await tablet.tap('.card[data-station="football"]');
    opened.push(tablet);
  }
  const [blue, orange] = opened;
  // the crowd of the cheer lasts exactly one second, and every file is shorter
  const played = async (tablet) => (await tablet.page.evaluate(() => window.played)).filter((s) => s < 0.95).map((s) => KEYS[Math.round((s - 0.1) * 100)]);
  const hears = async (tablet, ...keys) => {
    for (let i = 0; i < 40 && (await played(tablet)).slice(-keys.length).join() !== keys.join(); i++) await tablet.page.waitForTimeout(100);
    const last = (await played(tablet)).slice(-keys.length).join(', ');
    need(last === keys.join(', '), `${tablet.colour} hears the recordings ${keys.join(', ')}${last === keys.join(', ') ? '' : ', and not ' + last}`);
  };
  await hears(blue, 'tell-story', 'wait-blue');
  await hears(orange, 'listen-story');
  await blue.tap('.help'); await blue.tap('.mark[data-line="word-peel"]');
  await hears(blue, 'word-peel');
  await blue.tap('.repeat');
  await hears(blue, 'tell-story', 'wait-blue');
  await answers.story(orange);
  await hears(orange, 'goal', 'judge-orange');
  await take(blue, story, await give(orange, story));
  await hears(blue, 'take-blue', 'model-story');
  await signs(blue, orange, 1);
  await hears(blue, 'listen-feed');
  need(!(await played(orange)).includes('model-story'), 'the full sentence plays only on the tablet of the child who spoke');
  need((await blue.page.evaluate(() => window.said)).length === 0, 'the voice of the tablet stays silent when there are recordings');
  await close(blue, orange);
});

// ---------- the words that return, and the levels ----------

const daysFrom = (n) => new Date(Date.parse(TODAY) + n * 86400000).toISOString().slice(0, 10);
for (const size of [WIDE, SMALL_TALL]) plan(`The words that return, ${size.width} by ${size.height}`, async () => {
  const saved = {
    blue: { 'word-hat': { times: 1, day: '2026-01-01' }, 'word-peel': { times: 2, day: daysFrom(-3), step: 1, due: TODAY },
      'word-goal': { times: 1, day: daysFrom(-9), step: 2, due: daysFrom(-1) }, 'word-cup': { times: 1, day: TODAY, step: 1, due: daysFrom(3) }, 'word-gone': { times: 1, day: TODAY } },
    orange: { 'word-dog': { times: 1, day: TODAY, step: 0, due: TODAY } }
  };
  const [blue, orange] = await Promise.all(['blue', 'orange'].map((player) => Tablet.open(player, size, { saved: { player, name: '', game: null, words: saved[player] } })));
  for (const tablet of [blue, orange]) await tablet.tap('.card[data-station="football"]');
  need(await orange.count('.recall') === 0, 'orange listens first, so the word of orange waits');
  const recall = async (tablet, line, knows) => {
    await tablet.see(`.recall .help[data-line="${line}"]`);
    need(await tablet.count('.controls .button:visible') === 1, 'the child says the word before anything else can be pressed');
    await tablet.look('recall');
    await tablet.tap('.help');
    need(await tablet.page.locator('.help span').textContent() === LINES[line], `${tablet.colour} sees ${line}`);
    await tablet.said('recall-check');
    await tablet.look('recall-word');
    await tablet.tap(knows ? '.controls .dark' : '.controls .light');
  };
  await recall(blue, 'word-hat', true);
  await reload(blue, 'the second word');
  await blue.tap('.repeat');
  await recall(blue, 'word-goal', true);
  await recall(blue, 'word-peel', false);
  await blue.see('.pics.three');
  const words = await blue.page.evaluate(() => JSON.parse(localStorage.getItem('hft.words')));
  need(words['word-hat'].due === daysFrom(3), 'a word that blue knows returns after three days');
  need(words['word-goal'].due === null, 'a word that blue knew three times is learned');
  need(words['word-peel'].due === TODAY && words['word-peel'].step === 0, 'a word that is still missing returns in the next game');
  need(words['word-cup'].due === daysFrom(3), 'a word that is not due stays');
  await solve.order(story, orange);
  await take(blue, story, await give(orange, story));
  await recall(orange, 'word-dog', true);
  await orange.see('.pic[data-name="feed"]');
  need(await orange.count('.corner') === 1, 'the last password is still in the corner after the words');
  await close(blue, orange);
});

plan('The levels', async () => {
  const blue = await Tablet.open('blue', WIDE);
  await blue.tap('.card.blue');
  need(await blue.count('.stations .card') === 4, 'level 1 has the practice and three stations');
  await blue.tap('.levels .button >> nth=1');
  need(await blue.count('.stations .card') === 3, 'level 2 has three stations');
  await blue.look('stations-level-2');
  await blue.page.reload();
  await blue.see('.stations');
  need(await blue.count('.card[data-station="home-2"]') === 1, 'the tablet remembers the level');
  await close(blue);
});

// ---------- two tablets that do not agree, and no internet ----------

for (const size of [WIDE, SMALL_TALL, PHONE]) plan(`A password that never fits, ${size.width} by ${size.height}`, async () => {
  const blue = await Tablet.open('blue', size, { saved: { player: 'blue', name: '', words: {}, game: { day: TODAY, station: 'football', round: 0, step: 'play', mine: 0, balls: [], last: null } } });
  await blue.look('key');
  await blue.tap('.controls .dark');
  for (const line of ['wrong-blue', 'wrong-blue', 'lost']) {
    need(await blue.count('.note:visible') === 0, 'the parent is not asked yet');
    await blue.picture(notAPassword(blue, story));
    await blue.said(line);
    if (line !== 'lost') await blue.rested();
  }
  need(await blue.count('.note:visible') === 1, 'after three wrong pictures a parent sees what to do');
  await blue.look('lost');
  await close(blue);
  // two buttons and the password in the corner, side by side
  const orange = await Tablet.open('orange', size, { saved: { player: 'orange', name: '', words: {}, game: { day: TODAY, station: 'football', round: 1, step: 'play', mine: 0, balls: [2], last: { picture: 'cup' } } } });
  await orange.look('key-corner');
  await close(orange);
});

plan('No internet', async () => {
  // a page on localhost does not keep the game, one on 127.0.0.1 does
  const address = home.replace('localhost', '127.0.0.1');
  const context = await browser.newContext({ viewport: WIDE, hasTouch: true });
  const page = await context.newPage();
  page.on('pageerror', (e) => wrong(e.message));
  await page.addInitScript(() => {
    window.played = [];
    const start = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function (...when) { if (this.buffer.duration !== 1) window.played.push(this.buffer.duration); return start.apply(this, when); };
  });
  await page.goto(address);
  await page.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 15000 });
  await page.waitForTimeout(600); // a new screen does not listen at once
  await page.locator('.card.blue').tap();
  await page.locator('.stations').waitFor();
  await context.setOffline(true);
  hidden = true;
  try {
    await page.reload();
    await page.waitForTimeout(600);
    await page.locator('.card[data-station="home"]').tap();
    await page.locator('.round .stage .pic').first().waitFor();
    need(await page.evaluate(() => document.fonts.check('700 20px Rubik')), 'the letters are there without the internet');
    need(true, 'a station opens without the internet');
    const heard = await page.waitForFunction(() => window.played.length > 0, null, { timeout: 5000 }).catch(() => null);
    need(RECORDED.length === 0 || heard, 'the recordings of the parents play without the internet');
  } finally { hidden = false; }
  await context.setOffline(false);
  await page.evaluate(() => { localStorage.setItem('hft.game', 'null'); });
  await page.reload();
  await page.locator('.stations').waitFor();
  await page.evaluate(() => { window.old = true; });
  newVersion = true;
  await page.evaluate(() => navigator.serviceWorker.getRegistration().then((r) => r.update()));
  await page.waitForFunction(() => !window.old, null, { timeout: 15000 });
  need((await page.evaluate(() => caches.keys())).join() === 'game-next', 'a new version takes the place of the old one');
  await context.close();
});

// ---------- the menu for a parent, and children who tap twice ----------

plan('The menu', async () => {
  const [blue, orange] = await open(WIDE);
  const hold = async (tablet, ms) => {
    await tablet.settled();
    const box = await tablet.page.locator('.sign.now').boundingBox();
    const touch = await tablet.context.newCDPSession(tablet.page);
    await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: box.x + 30, y: box.y + 30 }] });
    await tablet.page.waitForTimeout(ms);
    await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await tablet.page.waitForTimeout(200);
  };
  await hold(blue, 1200);
  need(await blue.count('dialog') === 0, 'a short press does not open the menu');
  await hold(blue, 2400);
  need(await blue.count('dialog[open]') === 1, 'holding the sign for two seconds opens the menu');
  await blue.look('menu');
  await blue.page.touchscreen.tap(20, 700);
  await blue.page.waitForTimeout(200);
  need(await blue.count('dialog') === 0, 'a tap beside the menu closes it');
  await hold(blue, 2100); await blue.tap('dialog .button >> nth=0'); await signs(blue, blue, 1);
  await hold(blue, 2100); await blue.tap('dialog .button >> nth=0'); await signs(blue, blue, 0);
  await hold(blue, 2100); await blue.tap('dialog .button >> nth=1');
  need(await blue.count('.setup') === 1, 'change colour leads to the setup');
  await blue.tap('.card.orange');
  need(await blue.count('.round.orange') === 1, 'and back to the round, in the other colour');
  await hold(blue, 2100); await blue.tap('dialog .button >> nth=2');
  need(await blue.count('.stations') === 1, 'start over leads to the stations');

  await answers.story(orange);
  await orange.see('.controls .dark');
  await orange.settled();
  const box = await orange.page.locator('.controls .dark').boundingBox();
  for (let i = 0; i < 2; i++) await orange.page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
  await orange.page.waitForTimeout(500);
  need((await orange.game()).step === 'give', 'a double tap does not jump over the password');
  await close(blue, orange);
});

await Promise.all(games.map((one) => current.run(one, async () => {
  try { await one.play(); } catch (error) { wrong(error.stack); }
  console.log(`\n${one.name}\n${one.lines.join('\n')}`);
})));

await browser.close();
server.close();
console.log(problems.length ? `\n${problems.length} problems:\n${problems.join('\n')}` : '\nAll good.');
process.exit(problems.length ? 1 : 0);
