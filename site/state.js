// What the tablet remembers. It is read once, when the page opens, and written after
// every change. Nothing leaves the tablet, and a blocked or empty storage is fine:
// the game then lives until the page is closed.

import { STATIONS } from './content.js';

export const state = {
  player: null, // 'blue' or 'orange'
  name: '',     // a first name, only for the top bar
  game: null,   // { day, station, round, step, balls, mine, last }, see app.js
  words: {},    // { 'word-dog': { times: 2, day: '2027-01-01', step: 0, due: '2027-01-01' } }, see dueWords
  level: 1      // the level that the screen of the stations shows
};

for (const key of Object.keys(state)) {
  try {
    const text = localStorage.getItem('hft.' + key);
    if (text !== null) state[key] = JSON.parse(text);
  } catch { /* blocked or damaged: keep the default */ }
}

const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const isGame = (game) => {
  const station = isObject(game) && STATIONS.find((s) => s.id === game.station);
  return Boolean(station) && station.rounds.length > 0 && Array.isArray(game.balls) && typeof game.day === 'string' &&
    Number.isInteger(game.round) && game.round >= 0 && game.round <= station.rounds.length;
};
if (!['blue', 'orange'].includes(state.player)) state.player = null;
if (typeof state.name !== 'string') state.name = '';
if (!isObject(state.words)) state.words = {};
if (![1, 2].includes(state.level)) state.level = 1;
if (!isGame(state.game)) state.game = null;

export function save() {
  for (const [key, value] of Object.entries(state)) {
    try { localStorage.setItem('hft.' + key, JSON.stringify(value)); } catch { /* blocked */ }
  }
}

// A word was opened with the help button.
export function countWord(line) {
  const { day } = state.game;
  state.words[line] = { times: (state.words[line]?.times || 0) + 1, day, step: 0, due: day };
  save();
}

// A word that was missing returns in the next game. A child who then knows it meets it again
// after three days, and once more after a week. A child who does not know it starts again.
const PAUSES = [3, 7];

export function knewWord(line) {
  const word = state.words[line];
  const step = word.step || 0;
  const next = new Date(state.game.day);
  next.setUTCDate(next.getUTCDate() + (PAUSES[step] || 0));
  word.step = step + 1;
  word.due = step < PAUSES.length ? next.toISOString().slice(0, 10) : null; // learned
  save();
}

// The words that wait for this child today, the longest waiting first.
export const dueWords = (day) => Object.entries(state.words)
  .filter(([, word]) => isObject(word) && word.due !== null && (word.due || '') <= day)
  .sort(([, a], [, b]) => (a.due || '').localeCompare(b.due || ''))
  .map(([line]) => line);
