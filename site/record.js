// The page on which the parents record the lines, one at a time. It is not part of the game.
// Everything stays on this phone until the parent saves one file and sends it.
// tools/recordings.mjs puts that file into the game.

import { LINES } from './lines.js';
import { el } from './screen.js';

// Each part begins at a line and ends before the next one, as in docs/recordings.md.
const STARTS = [
  ['word-keeper', 'חלק 1: מילים לכדורגל'], ['model-story', 'חלק 2: משפטים לכדורגל'], ['tell-story', 'חלק 3: הוראות'],
  ['goal', 'חלק 4: הציור הסודי והסוף'], ['word-girl', 'חלק 5: בבית'], ['word-holding', 'חלק 6: בפארק'],
  ['word-entered', 'חלק 7: שלב 2'], ['compare-picture', 'חלק 8: עוד הוראות']
];
const KEYS = Object.keys(LINES);
const PARTS = STARTS.map(([key, name], i) => ({ name, keys: KEYS.slice(KEYS.indexOf(key), i + 1 < STARTS.length ? KEYS.indexOf(STARTS[i + 1][0]) : undefined) }));

// ---------- what was recorded, kept on this phone ----------

const takes = new Map(); // key: { data, type }
let store = null;
const asked = (request) => new Promise((resolve, reject) => { request.onsuccess = () => resolve(request.result); request.onerror = () => reject(request.error); });
async function openStore() {
  const request = indexedDB.open('hft-recordings', 1);
  request.onupgradeneeded = () => request.result.createObjectStore('takes');
  store = await asked(request);
  const box = store.transaction('takes').objectStore('takes');
  const [keys, values] = await Promise.all([asked(box.getAllKeys()), asked(box.getAll())]);
  keys.forEach((key, i) => { if (LINES[key]) takes.set(key, values[i]); });
}
async function keep(key, take) {
  takes.set(key, take);
  if (!store) throw new Error('no store');
  await asked(store.transaction('takes', 'readwrite').objectStore('takes').put(take, key));
}

// ---------- the microphone ----------

let stream = null;
let recorder = null;
let starting = false;
const player = new Audio();

async function start() {
  if (starting) return;
  starting = true;
  problem = '';
  player.pause();
  const key = current();
  try {
    if (!stream?.active) stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: true, autoGainControl: true } });
    const pieces = [];
    const mine = recorder = new MediaRecorder(stream, { audioBitsPerSecond: 96000 });
    mine.ondataavailable = (event) => pieces.push(event.data);
    mine.onstop = async () => {
      const blob = new Blob(pieces, { type: mine.mimeType });
      if (recorder === mine) recorder = null;
      try {
        const data = await blob.arrayBuffer();
        if (data.byteLength === 0) problem = 'ההקלטה יצאה ריקה. נסו שוב.';
        else await keep(key, { data, type: blob.type });
      } catch { problem = 'הטלפון לא שומר את ההקלטות. אל תסגרו את הדף לפני שתשמרו את הקובץ.'; }
      draw();
    };
    mine.start();
  } catch (error) {
    recorder = null;
    problem = await why(error);
  }
  starting = false;
  draw();
}
// A page cannot open the question of the browser again after a no, so it says what to press.
async function why(error) {
  const code = ` (${error.name})`;
  if (!navigator.mediaDevices || !window.MediaRecorder) return 'הדפדפן הזה לא יודע להקליט. פתחו את הדף ב Chrome או ב Safari.' + code;
  if (error.name === 'NotFoundError') return 'לא נמצא מיקרופון במכשיר הזה.' + code;
  if (error.name !== 'NotAllowedError') return 'המיקרופון לא נפתח. סגרו אפליקציות אחרות שמשתמשות בו, למשל שיחה, ונסו שוב.' + code;
  const site = await navigator.permissions?.query({ name: 'microphone' }).catch(() => null);
  if (site?.state === 'granted') return 'האתר מאושר, אבל לדפדפן עצמו אין גישה למיקרופון. בהגדרות הטלפון: אפליקציות, Chrome, הרשאות, מיקרופון, לאשר. אחר כך נסו שוב.' + code;
  if (site?.state === 'prompt') return 'המיקרופון עוד לא אושר. לחצו שוב על ״להקליט״ ואשרו. אם לא מופיעה שאלה: בהגדרות הטלפון, אפליקציות, Chrome, הרשאות, מיקרופון, לאשר.' + code;
  return 'המיקרופון חסום באתר הזה. לחצו על הסמל שמשמאל לכתובת למעלה, אחר כך על ״הרשאות״, ואשרו את המיקרופון. אחר כך טענו את הדף מחדש.' + code;
}
const stop = () => { if (recorder?.state === 'recording') recorder.stop(); };
function listen() {
  const { data, type } = takes.get(current());
  URL.revokeObjectURL(player.src);
  player.src = URL.createObjectURL(new Blob([data], { type }));
  player.play().catch(() => {});
}
// The phone does not keep listening behind another app.
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'hidden') return;
  stop();
  stream?.getTracks().forEach((track) => track.stop());
  stream = null;
});

// ---------- one file with everything: a zip without compression ----------

const TABLE = Array.from({ length: 256 }, (_, n) => { for (let i = 0; i < 8; i++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
const checksum = (bytes) => { let sum = 0xFFFFFFFF; for (const byte of bytes) sum = TABLE[(sum ^ byte) & 255] ^ (sum >>> 8); return (sum ^ 0xFFFFFFFF) >>> 0; };
function zip(files) {
  const body = [];
  const index = [];
  let at = 0;
  const numbers = (...pairs) => { // pairs of size and value, little endian
    const out = [];
    for (let i = 0; i < pairs.length; i += 2) for (let b = 0; b < pairs[i]; b++) out.push((pairs[i + 1] >>> (8 * b)) & 255);
    return new Uint8Array(out);
  };
  for (const [name, bytes] of files) {
    const title = new TextEncoder().encode(name);
    const common = [2, 20, 2, 0, 2, 0, 2, 0, 2, 0x21, 4, checksum(bytes), 4, bytes.length, 4, bytes.length, 2, title.length, 2, 0];
    body.push(numbers(4, 0x04034B50, ...common), title, bytes);
    index.push(numbers(4, 0x02014B50, 2, 20, ...common, 2, 0, 2, 0, 2, 0, 4, 0, 4, at), title);
    at += 30 + title.length + bytes.length;
  }
  const size = index.reduce((sum, part) => sum + part.length, 0);
  return new Blob([...body, ...index, numbers(4, 0x06054B50, 2, 0, 2, 0, 2, files.length, 2, files.length, 4, size, 4, at, 2, 0)], { type: 'application/zip' });
}
const ending = (type) => /mp4|aac/.test(type) ? 'm4a' : /ogg/.test(type) ? 'ogg' : 'webm';
function saveFile() {
  const files = KEYS.filter((key) => takes.has(key)).map((key) => [`${key}.${ending(takes.get(key).type)}`, new Uint8Array(takes.get(key).data)]);
  const link = el('a', { href: URL.createObjectURL(zip(files)), download: `hebrew-recordings-${files.length}.zip` });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 60000);
}

// ---------- the screen ----------

let part = 0;
let place = 0;
let problem = '';
const current = () => PARTS[part].keys[place];
const firstMissing = (n) => Math.max(0, PARTS[n].keys.findIndex((key) => !takes.has(key)));

function move(by) {
  player.pause();
  place += by;
  if (place >= PARTS[part].keys.length) { part++; place = firstMissing(part); }
  else if (place < 0) { part--; place = PARTS[part].keys.length - 1; }
  draw();
}
const hint = (key) => key.startsWith('sound-') ? 'צליל קצר, לא השם של האות' : '';

function draw() {
  const key = current();
  const busy = Boolean(recorder);
  const has = takes.has(key);
  const text = (look, words, onclick, off) => el('button', { class: 'button ' + look, type: 'button', disabled: Boolean(off), onclick }, words);
  const choose = el('select', { 'aria-label': 'חלק', disabled: busy, onchange: () => { player.pause(); part = Number(choose.value); place = firstMissing(part); draw(); } },
    PARTS.map(({ name, keys }, i) => el('option', { value: i, selected: i === part }, `${name} (${keys.filter((k) => takes.has(k)).length} מתוך ${keys.length})`)));
  document.querySelector('main').replaceChildren(
    choose,
    el('p', { class: 'count' }, `שורה ${place + 1} מתוך ${PARTS[part].keys.length}`),
    el('div', { class: `line ${LINES[key].length < 16 ? 'short' : ''} ${has ? 'done' : ''} ${busy ? 'busy' : ''}`, 'data-line': key }, LINES[key],
      hint(key) && el('small', {}, hint(key)), has && !busy && el('small', {}, 'הוקלט')),
    problem ? el('p', { class: 'error', role: 'alert' }, problem) : '',
    busy ? text('take now', 'לעצור', stop) : text('take ' + (has ? 'light' : 'now'), has ? 'להקליט שוב' : 'להקליט', start),
    el('div', { class: 'two' },
      text('light', 'לשמוע', listen, busy || !has),
      text(has ? 'dark' : 'light', 'לשורה הבאה', () => move(1), busy || (part === PARTS.length - 1 && place === PARTS[part].keys.length - 1))),
    el('div', { class: 'two' },
      text('light', 'לשורה הקודמת', () => move(-1), busy || (part === 0 && place === 0)),
      text('light save', `לשמור קובץ (${takes.size})`, saveFile, busy || takes.size === 0)));
}

try { await openStore(); } catch { problem = 'הטלפון לא שומר את ההקלטות. אל תסגרו את הדף לפני שתשמרו את הקובץ.'; }
part = Math.max(0, PARTS.findIndex(({ keys }) => keys.some((key) => !takes.has(key))));
place = firstMissing(part);
draw();
