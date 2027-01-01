// Checks the content of the game. Run it after every change:  node tools/check.mjs
import fs from 'node:fs';
import { STATIONS, PASSWORDS, PICTURE_NAMES, ALPHABET } from '../site/content.js';
import { LINES, RECORDED } from '../site/lines.js';
import { PICTURES, pictureSvg } from '../site/pictures.js';
import { offlineIsReady } from './offline.mjs';
import { givers, passwordsFor } from '../site/passwords.js';

const root = new URL('..', import.meta.url);
const problems = [];
const need = (ok, text) => { if (!ok) problems.push(text); };

const picture = (name, where) => {
  need(PICTURES.includes(name), `${where}: no picture is called ${name}`);
  need(PICTURE_NAMES[name], `${where}: ${name} has no name in PICTURE_NAMES`);
};
// lines that the app itself uses, in every station
const used = new Set(['same', 'different', 'goal', 'lost', 'end', 'judge-blue', 'judge-orange', 'give-blue', 'give-orange', 'wait-blue', 'wait-orange', 'take-blue', 'take-orange', 'wrong-blue', 'wrong-orange', 'recall-blue', 'recall-orange', 'recall-check']);
const line = (key, where) => { used.add(key); need(LINES[key], `${where}: no line is called ${key}`); };

for (const name of PASSWORDS) picture(name, 'PASSWORDS');
for (const name of PICTURES) need(pictureSvg(name).startsWith('<svg'), `${name} does not draw`);

for (const station of STATIONS) {
  picture(station.picture, station.id);
  for (const round of station.rounds) {
    const where = `${station.id} / ${round.id}`;
    const sees = [...(round.speakerSees || []), ...(round.listenerSees || []), ...Object.values(round.sees || {})];
    sees.forEach((name) => picture(name, where));
    Object.values(round.say).forEach((key) => line(key, where));
    if (round.model) line(round.model, where);
    if (round.line) line(round.line, where);
    if (round.kind === 'write') need(round.almost.length === round.answer.length, `${where}: every letter needs a hint`);
    const almost = round.almost;
    (typeof almost === 'string' ? [almost] : Object.values(almost)).forEach((key) => line(key, where));

    for (const [name, spots] of Object.entries(round.help || {})) {
      need(sees.includes(name), `${where}: help for ${name}, which nobody sees`);
      spots.forEach((a, i) => {
        line(a.line, where);
        need(a.x >= 10 && a.x <= 230 && a.y >= 10 && a.y <= 120, `${where}: ${a.line} is outside ${name}`);
        spots.slice(i + 1).forEach((b) => need(Math.hypot(a.x - b.x, a.y - b.y) >= 22, `${where}: ${a.line} and ${b.line} are too close in ${name}`));
      });
    }
    if (round.kind === 'order') {
      need(round.answer.every((name) => round.listenerSees.includes(name)), `${where}: the answer is not on the listener's tablet`);
      need(!round.answer.includes(round.doesNotBelong) && round.listenerSees.includes(round.doesNotBelong), `${where}: the extra picture is wrong`);
      need(round.answer.join() !== round.listenerSees.filter((name) => name !== round.doesNotBelong).join(), `${where}: the pictures already stand in the right order`);
    }
    if (round.kind === 'choose') {
      need(round.listenerSees.includes(round.answer) && round.answer === round.speakerSees[0], `${where}: the answer is not the picture that the speaker sees`);
      for (const name of round.listenerSees) need(name === round.answer || typeof round.almost === 'string' || round.almost[name], `${where}: no hint for ${name}`);
    }
    if (round.kind === 'compare') need(round.places.some((p) => p.same) && round.places.some((p) => !p.same), `${where}: needs places that are the same and places that are not`);
    if (round.kind === 'read') { need(round.listenerSees.includes(round.answer), `${where}: the answer is not on the listener's tablet`); need(LINES[round.line] === round.word, `${where}: the word and its line differ`); round.tiles.forEach((t) => line(t.line, where)); }
    if (round.kind === 'write') {
      need(round.answer.every((letter) => round.letters.includes(letter)), `${where}: a letter of the answer is missing`);
      need((LINES[round.line] || '').replace(/[\u05B0-\u05C7]/g, '') === round.answer.join(''), `${where}: the word and its line differ`);
    }
    (round.newLetters || []).forEach((letter) => need(ALPHABET.includes(letter), `${where}: ${letter} is not a letter`));
  }
  need(station.rounds.reduce((sum, round) => sum + round.balls, 0) === (station.id === 'practice' ? 4 : 8), `${station.id}: a station gives eight balls, and the practice four`);

  // every number of balls has its own password, and two rounds that follow each other share none
  for (let d = 0; d < 400; d++) {
    const day = new Date(Date.UTC(2027, 0, 1 + d)).toISOString().slice(0, 10);
    const words = station.rounds.map((round) => givers(round).flatMap((from) => passwordsFor(day, station, round.id, from)));
    need(words.flat().every((w) => PASSWORDS.includes(w)), `${station.id}: a password is missing on ${day}`);
    words.forEach((own, i) => {
      need(own.length === station.rounds[i].balls * givers(station.rounds[i]).length, `${station.id}: round ${i + 1} needs a password for every number of balls`);
      const near = [...own, ...(words[i + 1] || [])];
      need(new Set(near).size === near.length, `${station.id}: a password comes twice near round ${i + 1} on ${day}`);
    });
  }
}

for (const key of Object.keys(LINES)) need(used.has(key), `the line ${key} is not used anywhere`);

// the list that the parents read aloud must be the same as lines.js, in the same order
const doc = fs.readFileSync(new URL('docs/recordings.md', root), 'utf8');
const listed = [...doc.matchAll(/^\d+\. (.+)$/gm)].map((m) => m[1].trim());
const spoken = Object.values(LINES);
need(listed.length === spoken.length, `docs/recordings.md has ${listed.length} lines and lines.js has ${spoken.length}`);
spoken.forEach((text, i) => need(!listed[i] || listed[i] === text, `line ${i + 1} differs: "${listed[i]}" and "${text}"`));

// recordings
const files = fs.existsSync(new URL('site/audio', root)) ? fs.readdirSync(new URL('site/audio', root)).filter((f) => f.endsWith('.mp3')).map((f) => f.slice(0, -4)) : [];
for (const key of RECORDED) need(files.includes(key), `${key} is in RECORDED but has no file`);
for (const key of files) need(RECORDED.includes(key), `${key}.mp3 is not in RECORDED`);

need(offlineIsReady(), 'site/sw.js is old. Run node tools/offline.mjs, or the tablets stay on the old game');

if (problems.length) { console.log(problems.join('\n')); process.exit(1); }
console.log(`All good: ${PICTURES.length} pictures, ${spoken.length} lines, ${RECORDED.length} recorded, ${STATIONS.length} stations.`);
