// Everything that is heard. A line is a key from lines.js.
//
// A recorded line plays its file. Until the parents record a line, the Hebrew voice of the
// tablet reads it. Only the sound of a single letter stays silent without a recording,
// because the voice would say the name of the letter.

import { LINES, RECORDED } from './lines.js';

const onlyRecorded = (key) => key.startsWith('sound-') && LINES[key].length === 1;
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

let context = null;      // Web Audio, for the recordings and the cheer
let unlocked = false;    // browsers allow sound only after a tap
let turn = 0;            // every call to say() takes the next number and ends the one before
let missed = null;       // what was said before the first tap
let source = null;       // the recording that plays now
let utterance = null;    // kept here, because Chrome loses the end of a forgotten one

const files = new Map();

function audio() {
  const Context = window.AudioContext || window.webkitAudioContext;
  if (!context && Context) context = new Context();
  return context;
}

// Loads the recordings, so that they play at once. A file that fails counts as not recorded.
export function loadRecordings() {
  for (const key of RECORDED) {
    if (files.has(key)) continue;
    files.set(key, fetch(`audio/${key}.mp3`)
      .then((answer) => (answer.ok ? answer.arrayBuffer() : Promise.reject(answer.status)))
      .then((data) => audio().decodeAudioData(data))
      .catch(() => { files.delete(key); return null; }));
  }
}

const hebrewVoice = () => window.speechSynthesis?.getVoices().find((voice) => /^(he|iw)([-_]|$)/i.test(voice.lang));
// Whether a line is heard on this tablet, and not only shown.
export const isHeard = (key) => files.has(key) || (Boolean(hebrewVoice()) && !onlyRecorded(key));
hebrewVoice(); // the first question makes the browser load its list

export function hush() {
  turn++;
  missed = null;
  if (source) { source.onended = null; try { source.stop(); } catch { /* never started */ } source = null; }
  if (window.speechSynthesis && (speechSynthesis.speaking || speechSynthesis.pending)) speechSynthesis.cancel();
}

// Says the lines one after the other. Answers true at the end, and false if something
// else was said in the meantime.
export async function say(keys) {
  hush();
  const mine = turn;
  if (!unlocked) { missed = keys; return true; }
  for (const key of keys) {
    if (key === 'cheer') { cheer(); await wait(1100); }
    else await one(key, mine);
    if (mine !== turn) return false;
  }
  return true;
}

async function one(key, mine) {
  const recording = await files.get(key);
  if (mine !== turn) return;
  if (recording) return play(recording);
  if (!onlyRecorded(key)) return speak(LINES[key]);
}

function play(recording) {
  return new Promise((resolve) => {
    source = context.createBufferSource();
    source.buffer = recording;
    source.connect(context.destination);
    source.onended = resolve;
    source.start();
    setTimeout(resolve, recording.duration * 1000 + 500); // never wait for ever
  });
}

function speak(text) {
  const voice = hebrewVoice();
  if (!voice) return;
  return new Promise((resolve) => {
    utterance = new SpeechSynthesisUtterance(text);
    utterance.voice = voice;
    utterance.lang = 'he-IL';
    utterance.rate = 0.9;
    utterance.onend = utterance.onerror = resolve;
    speechSynthesis.speak(utterance);
    setTimeout(resolve, 2500 + text.length * 150); // some tablets never report the end
  });
}

// The goal: four rising notes over a short breath of a crowd.
function cheer() {
  if (context?.state !== 'running') return;
  const now = context.currentTime;
  const volume = (from, peak, length) => {
    const gain = context.createGain();
    gain.gain.setValueAtTime(0.0001, from);
    gain.gain.exponentialRampToValueAtTime(peak, from + length * 0.25);
    gain.gain.exponentialRampToValueAtTime(0.0001, from + length);
    gain.connect(context.destination);
    return gain;
  };
  [523, 659, 784, 1047].forEach((frequency, i) => {
    const note = context.createOscillator();
    note.type = 'triangle';
    note.frequency.value = frequency;
    note.connect(volume(now + i * 0.11, 0.25, i === 3 ? 0.6 : 0.2));
    note.start(now + i * 0.11);
    note.stop(now + i * 0.11 + 0.7);
  });
  const noise = context.createBuffer(1, context.sampleRate, context.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const crowd = context.createBufferSource();
  const filter = context.createBiquadFilter();
  crowd.buffer = noise;
  filter.type = 'bandpass';
  filter.frequency.value = 1100;
  filter.Q.value = 0.6;
  crowd.connect(filter).connect(volume(now, 0.12, 1));
  crowd.start(now);
}

// The first tap opens the sound. After a reload it also says what could not be said before.
addEventListener('click', () => {
  if (audio() && context.state !== 'running') context.resume().catch(() => {});
  if (unlocked) return;
  unlocked = true;
  if (navigator.audioSession) navigator.audioSession.type = 'playback'; // iPad: not silenced by the mute switch
  if (hebrewVoice()) speechSynthesis.speak(new SpeechSynthesisUtterance('')); // iPad: speech needs a tap once
  const keys = missed;
  setTimeout(() => { if (keys && missed === keys) say(keys); });
}, true);
