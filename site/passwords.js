// How two tablets stay together without a server.
//
// Both tablets work out the same passwords from two things that they both know:
// the day and the station. The tablet of the listener shows one, the child says it
// in Hebrew, and the speaker taps it. See docs/version-1.md, "Two tablets, no server".

import { PASSWORDS } from './content.js';

// The UTC day, so that a tablet in another country gets the same one.
// Read it once, when a station opens, and keep it until the station ends.
export const today = () => new Date().toISOString().slice(0, 10);

// A repeatable shuffle: the same text always gives the same order.
function shuffled(list, text) {
  let seed = 2166136261;
  for (const c of text) seed = Math.imul(seed ^ c.codePointAt(0), 16777619) >>> 0;
  const next = () => {
    seed = (seed + 0x6D2B79F5) >>> 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// Which tablet shows a password at the end of a round. In the differences round both do.
export const givers = (round) => round.kind === 'compare' ? ['blue', 'orange'] : [round.listener];

// The passwords of tablet `from` ('blue' or 'orange') at the end of a round: the first one is
// worth one ball, the second one two. So a single picture also carries the number of balls.
// They are taken from the shuffled pictures one after the other, so no picture comes twice in
// one round or in two rounds that follow each other.
export function passwordsFor(day, station, roundId, from) {
  const order = shuffled(PASSWORDS, day + ' ' + station.id);
  let at = 0;
  for (const round of station.rounds) for (const colour of givers(round)) {
    if (round.id === roundId && colour === from) return Array.from({ length: round.balls }, (_, i) => order[(at + i) % order.length]);
    at += round.balls;
  }
  throw new Error('The ' + from + ' tablet shows no password in round ' + roundId);
}
