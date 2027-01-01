// Puts the recordings of the parents into the game:
//   node tools/recordings.mjs <the zip file from record.html, or a folder>
//
// Every file is named by its key in site/lines.js. The silence around the words and the taps
// of the finger on the screen are cut, all lines get the same volume, and RECORDED is written again. Needs ffmpeg and unzip.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { LINES } from '../site/lines.js';

const from = process.argv[2];
if (!from) { console.log('Give the zip file or the folder.'); process.exit(1); }
const run = (program, ...rest) => {
  const done = spawnSync(program, rest, { encoding: 'utf8' });
  if (done.status !== 0) throw new Error(`${program}: ${done.stderr || done.error}`);
  return done.stderr;
};
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'recordings-'));
let folder = from;
if (fs.statSync(from).isFile()) { folder = path.join(work, 'zip'); run('unzip', '-q', '-j', from, '-d', folder); }

const audio = fileURLToPath(new URL('../site/audio/', import.meta.url));
fs.mkdirSync(audio, { recursive: true });
const RATE = 44100;
// How loud every ten milliseconds are, in dB.
function levels(wav) {
  const bytes = fs.readFileSync(wav);
  const sound = new Int16Array(bytes.buffer.slice(bytes.byteOffset + 78, bytes.byteOffset + 78 + Math.floor((bytes.length - 78) / 2) * 2));
  const size = RATE / 100;
  return Array.from({ length: Math.floor(sound.length / size) }, (_, i) => 20 * Math.log10(sound.subarray(i * size, (i + 1) * size).reduce((top, n) => Math.max(top, Math.abs(n)), 1) / 32768));
}
// Where the words begin and end, in seconds. The recording begins and ends with a tap on the
// screen, which is not silence. So this starts from the loud part and goes out in both directions
// until it is quiet for a while. A short pause inside a word, as before a p or a t, does not count.
function words(wav, high) {
  const level = levels(wav);
  const quietest = (from, to) => { let at = from; for (let i = from; i < to; i++) if (level[i] < level[at]) at = i; return at; };
  // The tap that stops the recording is in the last tenth of a second, and it is a low sound.
  // If there is also a high sound for a while, a word ends there with a letter like t, f or s, which must stay.
  const tap = Math.max(1, quietest(Math.max(0, level.length - 15), level.length));
  const hiss = levels(high);
  const noisy = Math.max(...hiss.slice(0, tap)) - 24;
  // the click of a tap is shorter, and a letter like l or m is much louder below
  const consonant = hiss.slice(-15).filter((n, i) => n > noisy && level.at(i - 15) - n < 12).length >= 6;
  const stop = consonant ? level.length - 1 : tap;
  const sorted = level.slice(0, stop).sort((a, b) => a - b);
  const top = sorted.at(-1);
  const quiet = Math.max(top - 48, sorted[Math.floor(sorted.length / 10)] + 6);
  const loud = (n, i) => n > top - 18 && level[i + 1] > top - 18 && level[i + 2] > top - 18;
  const first = level.findIndex(loud);
  const last = level.slice(0, stop).findLastIndex(loud) + 2;
  const LONG = 12;
  let from = null;
  for (let i = first, run = 0; i >= 0; i--) { run = level[i] < quiet ? run + 1 : 0; if (run === LONG) { from = i + LONG; break; } }
  from ??= quietest(0, Math.max(1, first));
  let to = stop;
  for (let i = last, run = 0; i < stop; i++) { run = level[i] < quiet ? run + 1 : 0; if (run === LONG) { to = i - LONG + 1; break; } }
  const end = Math.min(stop, to + 6);
  return [Math.max(0, from - 4) / 100, end / 100, consonant && end > tap];
}
const LOUD = -20; // the mean volume of every line, in dB
const problems = [];
const kept = []; // words that end with a consonant under the last tap
let count = 0;
for (const file of fs.readdirSync(folder).sort()) {
  const key = path.parse(file).name;
  if (!Object.hasOwn(LINES, key)) { problems.push(`${file}: no line has this name`); continue; }
  try {
    const whole = path.join(work, key + '-whole.wav');
    const wav = path.join(work, key + '.wav');
    run('ffmpeg', '-y', '-i', path.join(folder, file), '-ac', '1', '-ar', String(RATE), '-c:a', 'pcm_s16le', '-af', 'highpass=f=70', whole);
    const high = path.join(work, key + '-high.wav');
    run('ffmpeg', '-y', '-i', whole, '-c:a', 'pcm_s16le', '-af', 'highpass=f=2000,highpass=f=2000', high);
    const [begin, end, consonant] = words(whole, high);
    if (consonant) kept.push(key);
    const noTap = consonant ? `highpass=f=700:enable='gte(t,${end - 0.12})',highpass=f=700:enable='gte(t,${end - 0.12})',` : '';
    const seconds = end - begin;
    if (!(seconds > 0.1)) { problems.push(`${key}: nothing is heard`); continue; }
    run('ffmpeg', '-y', '-i', whole, '-af', `${noTap}atrim=${begin}:${end},asetpts=PTS-STARTPTS,afade=t=in:d=0.02,afade=t=out:st=${seconds - 0.04}:d=0.04`, wav);
    const report = run('ffmpeg', '-i', wav, '-af', 'volumedetect', '-f', 'null', '-');
    const mean = Number(report.match(/mean_volume: (\S+) dB/)?.[1]);
    if (!(mean > -50)) { problems.push(`${key}: nothing is heard`); continue; }
    if (seconds > 2 + LINES[key].length * 0.2) problems.push(`${key}: ${seconds.toFixed(1)} seconds is long, listen to it`);
    run('ffmpeg', '-y', '-i', wav, '-af', `volume=${LOUD - mean}dB,alimiter=limit=0.9:level=false`, '-b:a', '96k', '-map_metadata', '-1', path.join(audio, key + '.mp3'));
    count++;
  } catch (error) { problems.push(`${key}: ${error.message.trim().split('\n').at(-1)}`); }
}
fs.rmSync(work, { recursive: true });

const ready = Object.keys(LINES).filter((key) => fs.existsSync(audio + key + '.mp3'));
const lines = fileURLToPath(new URL('../site/lines.js', import.meta.url));
fs.writeFileSync(lines, fs.readFileSync(lines, 'utf8').replace(/RECORDED = \[[^\]]*\]/, `RECORDED = [${ready.map((key) => `\n  '${key}'`).join()}${ready.length ? '\n' : ''}]`));
run('node', fileURLToPath(new URL('offline.mjs', import.meta.url)));
console.log(`${count} lines added. ${ready.length} of ${Object.keys(LINES).length} are recorded.`);
if (kept.length) console.log(`A consonant under the last tap was kept: ${kept.join(', ')}`);
if (problems.length) { console.log(problems.join('\n')); process.exit(1); }
