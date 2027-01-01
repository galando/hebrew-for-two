// Puts the recordings of the parents into the game:
//   node tools/recordings.mjs <the zip file from record.html, or a folder>
//
// Every file is named by its key in site/lines.js. The silence around the words is cut,
// all lines get the same volume, and RECORDED is written again. Needs ffmpeg and unzip.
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
const TRIM = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08';
const LOUD = -20; // the mean volume of every line, in dB
const problems = [];
let count = 0;
for (const file of fs.readdirSync(folder).sort()) {
  const key = path.parse(file).name;
  if (!Object.hasOwn(LINES, key)) { problems.push(`${file}: no line has this name`); continue; }
  try {
    const wav = path.join(work, key + '.wav');
    run('ffmpeg', '-y', '-i', path.join(folder, file), '-ac', '1', '-ar', '44100', '-af', `highpass=f=70,${TRIM},areverse,${TRIM},areverse`, wav);
    const seconds = (fs.statSync(wav).size - 78) / 88200;
    const report = run('ffmpeg', '-i', wav, '-af', 'volumedetect', '-f', 'null', '-');
    const mean = Number(report.match(/mean_volume: (\S+) dB/)?.[1]);
    if (!(seconds > 0.1) || !(mean > -50)) { problems.push(`${key}: nothing is heard`); continue; }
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
if (problems.length) { console.log(problems.join('\n')); process.exit(1); }
