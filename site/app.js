// The game on one tablet: which screen is shown, and what comes after it.
//
// state.game keeps everything that a reload needs:
//   day      the day of the passwords, read once when the station opens
//   station  the id of the station
//   round    the number of the round, and after the last one the end screen
//   step     where this tablet stands inside the round, a key of STEPS
//   balls    the balls of each round, so that a round that is played again counts once
//   mine     the number of balls that the password of this child stands for
//   last     the password of the round before, for the corner
//   recall   the words from earlier games that this child still says in this game

import { STATIONS, PASSWORDS, LABELS, PICTURE_NAMES } from './content.js';
import { LINES } from './lines.js';
import { today, givers, passwordsFor } from './passwords.js';
import { state, save, countWord, dueWords, knewWord } from './state.js';
import { say, hush, loadRecordings, isHeard } from './sound.js';
import { el, icon, pic, button, balls, later, show } from './screen.js';
import { SIGNS } from './icons.js';
import { KINDS, rest, isResting } from './rounds.js';

const station = () => STATIONS.find((s) => s.id === state.game.station);
const currentRound = () => station().rounds[state.game.round];
const sum = (list) => list.reduce((total, n) => total + (n || 0), 0);

function render() {
  const { player, game } = state;
  const inRound = Boolean(player && game && game.round < station().rounds.length);
  keepAwake(inRound);
  if (!player) return setupScreen();
  if (!game) return stationsScreen();
  if (!inRound) return endScreen();
  roundScreen();
}

function go(changes) {
  Object.assign(state.game, changes);
  save();
  render();
}
// The words from earlier games come before the first round in which this child speaks,
// because the other child is listening then anyway.
const enterRound = (round, last = null) => go({
  round, mine: 0, last,
  step: state.game.recall?.length && station().rounds[round]?.speaker === state.player ? 'recall' : 'play'
});
const withBalls = (count) => Object.assign([...state.game.balls], { [state.game.round]: count });

function nextRound() {
  enterRound(state.game.round + 1, givers(currentRound()).includes(state.player) ? myPassword() : null);
}
const myPassword = () => ({
  picture: passwordsFor(state.game.day, station(), currentRound().id, state.player)[state.game.mine - 1]
});

// ---------- setup, stations, end ----------

function setupScreen() {
  hush();
  const name = el('input', { type: 'text', value: state.name, placeholder: LABELS.firstName, 'aria-label': LABELS.firstName, maxlength: 14, autocomplete: 'off', spellcheck: 'false' });
  const figure = (player) => el('button', {
    class: 'card ' + player, type: 'button',
    onclick: () => {
      state.player = player;
      state.name = name.value.trim();
      if (state.game) Object.assign(state.game, { step: 'play', mine: 0, last: null, recall: [] });
      save();
      render();
    }
  }, pic('player-' + player), el('span', {}, LABELS[player]));
  show('setup', el('h1', {}, LABELS.whoPlays), name, el('div', { class: 'cards' }, figure('blue'), figure('orange')));
}

function stationsScreen() {
  hush();
  loadRecordings(); // already here, so that the first instruction does not wait
  show('stations ' + state.player, el('header', { class: 'bar' }, who(), button('light', 'swap', LABELS.changeColour, changeColour)), el('div', { class: 'levels' }, LABELS.levels.map((name, i) =>
    el('button', { class: 'button light', type: 'button', 'aria-pressed': String(state.level === i + 1), onclick: () => { state.level = i + 1; save(); render(); } }, Array.from({ length: i + 1 }, () => icon('star')), el('span', {}, name)))),
  el('div', { class: 'cards' }, STATIONS.filter((s) => s.level === state.level).map((s) =>
    el('button', { class: 'card', type: 'button', 'data-station': s.id, onclick: () => openStation(s) }, pic(s.picture), el('span', {}, s.name)))));
}

function changeColour() {
  state.player = null;
  save();
  render();
}

function openStation(s) {
  loadRecordings();
  state.game = { day: today(), station: s.id, balls: [] };
  // The practice stays short. Every other game begins with up to three words that were missing.
  if (s.id !== 'practice') state.game.recall = dueWords(state.game.day).filter(whereIs).slice(0, 3);
  enterRound(0);
}

// The picture in which a word was opened, and its point there. First a picture that this child
// sees anyway, so that the word does not give away what the other child has.
function whereIs(line) {
  const found = STATIONS.flatMap((s) => s.rounds).flatMap((round) => Object.entries(round.help || {}).flatMap(([name, spots]) =>
    spots.filter((spot) => spot.line === line).map((spot) => ({ name, spot, own: round.speaker === state.player || round.sees?.[state.player] === name }))));
  return found.find((place) => place.own) || found[0];
}

function endScreen() {
  const { game, words } = state;
  const { rounds } = station();
  const today = [
    ...Object.keys(words).filter((line) => words[line].day === game.day && LINES[line]),
    ...rounds.filter((round) => round.line).map((round) => round.line)
  ];
  show('end ' + state.player,
    el('header', { class: 'bar' }, who()),
    el('h1', {}, LABELS.won),
    balls(sum(game.balls), sum(rounds.map((round) => round.balls))),
    today.length > 0 && el('h2', {}, LABELS.words),
    el('div', { class: 'words' }, today.map((line) => el('button', {
      class: 'chip', type: 'button', 'data-line': line,
      onclick: (event) => {
        document.querySelectorAll('.chip').forEach((chip) => chip.classList.toggle('tapped', chip === event.currentTarget));
        say([line]);
      }
    }, LINES[line]))),
    el('div', { class: 'controls' }, button('now', 'stations', LABELS.stations, startOver)),
    corner(game.last));
  say([today.length > 0 ? 'end' : 'goal']);
}

function startOver() {
  state.game = null;
  save();
  render();
}

// ---------- a round ----------

const who = (role) => el('div', { class: 'who' }, el('b', {}, state.name || LABELS[state.player]), role && el('span', {}, role));

function bar(repeat) {
  const { rounds } = station();
  const { round, balls: earned } = state.game;
  const signs = rounds.map((r, i) => i === round
    ? holdable(el('button', { class: 'sign now', type: 'button', 'aria-label': r.name }, icon(SIGNS[i])), menu)
    : el('span', { class: 'sign' }, icon(SIGNS[i])));
  return el('header', { class: 'bar' },
    who(rounds[round].role[state.player]),
    el('div', { class: 'signs' }, signs),
    balls(sum(earned), sum(rounds.map((r) => r.balls))),
    el('button', { class: 'repeat', type: 'button', 'aria-label': LABELS.repeat, onclick: repeat }, icon('repeat')));
}

// The last password, small, for a child who missed it.
const corner = (password) => password && el('div', { class: 'corner', role: 'img', 'aria-label': PICTURE_NAMES[password.picture] }, pic(password.picture));

function roundScreen() {
  const round = currentRound();
  const step = STEPS[state.game.step] || STEPS.play;
  const view = step(round, state.player);
  // The instruction, and after it what the screen does by itself. A second press starts both again.
  const prompt = () => say(view.lines).then((finished) => { if (finished) view.then?.(); });
  // The password of this tablet stays in the corner until the other child surely has it:
  // during the next round, and in the differences round while the other password is asked for.
  const inCorner = step === STEPS.play || step === STEPS.recall ? state.game.last
    : round.kind === 'compare' && step === STEPS.take ? myPassword() : null;
  show(`round ${state.player} ${view.look || ''} ${inCorner && !view.controls ? 'has-corner' : ''}`,
    bar(prompt),
    view.stage,
    view.controls && el('div', { class: 'controls' }, view.controls),
    corner(inCorner));
  prompt();
}

const goalPicture = (...children) => el('div', { class: 'stage' }, el('div', { class: 'pics one goal' }, pic('goal'), ...children));
const onwards = () => button('now', 'next', state.game.round + 1 < station().rounds.length ? LABELS.next : LABELS.finish, nextRound);

const STEPS = {
  // A word that was missing in an earlier game. The child says it before hearing it.
  recall(round, me) {
    const [line, ...others] = state.game.recall;
    const { name, spot } = whereIs(line);
    const next = () => go({ recall: others, step: others.length ? 'recall' : 'play' });
    const word = el('span', {}, LABELS.hear);
    const answers = [
      button('dark', 'thumb', LABELS.knew, () => { knewWord(line); next(); }),
      button('light', 'notYet', LABELS.notYet, () => { countWord(line); next(); })
    ];
    answers.forEach((node) => { node.hidden = true; });
    const hear = el('button', { class: 'button help', type: 'button', 'data-line': line, onclick: () => {
      hear.classList.add('word');
      word.textContent = LINES[line];
      answers.forEach((node) => { node.hidden = false; });
      say([line, 'recall-check']);
    } }, icon('speaker'), word);
    return {
      stage: el('div', { class: 'stage' }, el('div', { class: 'pics one' }, pic(name, null,
        el('i', { class: 'asked', style: `left:${spot.x / 2.4}%;top:${spot.y / 1.3}%` })))),
      controls: [hear, ...answers], look: 'recall', lines: ['recall-' + me]
    };
  },

  // Until the answer is right.
  play(round, me) {
    const solved = () => later(600, () => round.balls > 1 ? go({ step: 'judge' }) : go({ step: 'goal', mine: 1, balls: withBalls(1) }));
    const lines = [round.say[me]];
    if (round.speaker === me && station().rounds.find((r) => r.speaker === me) === round) lines.push('wait-' + me);
    return { ...KINDS[round.kind](round, me, solved, () => go({ step: 'take' })), lines };
  },

  // The listener, in a round without the question about Hebrew.
  goal: () => ({
    stage: goalPicture(), lines: ['cheer', 'goal'],
    then: () => later(500, () => go({ step: 'give' }))
  }),

  // The listener says if the other child spoke Hebrew.
  judge(round, me) {
    const judged = (count) => () => go({ step: 'give', mine: count, balls: round.kind === 'compare' ? state.game.balls : withBalls(count) });
    return {
      stage: goalPicture(), lines: ['cheer', 'goal', 'judge-' + me],
      controls: [button('dark', 'thumb', LABELS.hebrewYes, judged(2)), button('light', 'notYet', LABELS.hebrewNo, judged(1))]
    };
  },

  // The listener sees the password and says it aloud.
  give(round, me) {
    const password = myPassword();
    return {
      stage: el('div', { class: 'stage' }, el('div', { class: 'password' }, pic('tell-' + me), pic(password.picture))),
      controls: [round.kind === 'compare' ? button('now', 'key', LABELS.key, () => go({ step: 'take' })) : onwards()],
      lines: ['give-' + me]
    };
  },

  // The speaker taps the password that the other child said. The picture tells the tablet how many
  // balls there are. After the differences the smaller number counts.
  take(round, me) {
    const right = passwordsFor(state.game.day, station(), round.id, me === 'blue' ? 'orange' : 'blue');
    let done = false;
    let tries = 0;
    // Two tablets in different stations, or with games of two days, never agree.
    const note = el('p', { class: 'note', hidden: true }, LABELS.lost);
    const pics = PASSWORDS.map((name, i) => pic(name, () => {
      if (done || isResting(stage)) return;
      const count = right.indexOf(name) + 1;
      if (!count) {
        note.hidden = ++tries < 3;
        say([tries < 3 ? 'wrong-' + me : 'lost']);
        return rest(stage);
      }
      done = true;
      pics[i].classList.add('chosen');
      later(500, () => go({ step: 'won', balls: withBalls(round.kind === 'compare' ? Math.min(count, state.game.mine) : count) }));
    }));
    const stage = el('div', { class: 'stage' }, el('div', { class: 'pics six' }, pics));
    return {
      stage, lines: ['take-' + me],
      controls: [button('light', 'back', LABELS.back, () => go({ step: round.kind === 'compare' ? 'give' : 'play' })), note]
    };
  },

  // The speaker hears the full sentence, and the next round opens.
  won(round) {
    const text = round.model && LINES[round.model];
    const pause = text && !isHeard(round.model) ? 90 * text.length : 1200;
    return {
      stage: goalPicture(text && el('p', { class: 'model' }, text)), look: text ? 'told' : '',
      controls: [onwards()],
      lines: text ? ['cheer', round.model] : ['cheer'],
      then: () => later(pause, nextRound)
    };
  }
};

// ---------- for a parent ----------

function holdable(node, action) {
  let timer;
  node.addEventListener('pointerdown', () => { clearTimeout(timer); timer = later(2000, action); });
  for (const end of ['pointerup', 'pointerleave', 'pointercancel']) node.addEventListener(end, () => clearTimeout(timer));
  return node;
}

function menu() {
  const { round } = state.game;
  const last = round + 1 === station().rounds.length;
  let outside = false; // the finger that opened the menu must not close it
  const dialog = el('dialog', {
    class: 'menu', onclose: () => dialog.remove(),
    onpointerdown: (event) => { outside = event.target === dialog; },
    onclick: (event) => { if (outside && event.target === dialog) dialog.close(); }
  }, el('div', {},
    round > 0 && button('light', 'back', LABELS.previousRound, () => enterRound(round - 1)),
    button('light', 'next', last ? LABELS.finish : LABELS.next, () => enterRound(round + 1)),
    button('light', 'swap', LABELS.changeColour, changeColour),
    button('light', 'repeat', LABELS.startOver, startOver)));
  document.querySelector('.screen').append(dialog);
  dialog.showModal();
}

// The tablet stays lit during a round, also while the children only talk.
let lamp = null;
let lampWanted = false;
function keepAwake(wanted) {
  lampWanted = wanted;
  if (wanted && !lamp) {
    const asked = navigator.wakeLock?.request('screen').then((lock) => {
      lock.addEventListener('release', () => { if (lamp === asked) lamp = null; }); // the browser lets go when the page is hidden
      return lock;
    }).catch(() => { if (lamp === asked) lamp = null; });
    lamp = asked;
  } else if (!wanted && lamp) {
    lamp.then((lock) => lock?.release());
    lamp = null;
  }
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') keepAwake(lampWanted); });

// A long press opens the menu of the browser, except in the field for the name.
addEventListener('contextmenu', (event) => { if (event.target.tagName !== 'INPUT') event.preventDefault(); });

if (state.game) loadRecordings();
render();

// The tablet keeps the whole game, see sw.js. Not on localhost, where the files change all the time.
// A new version shows at once if nobody plays, and otherwise at the next opening.
if ('serviceWorker' in navigator && location.hostname !== 'localhost') {
  const isUpdate = Boolean(navigator.serviceWorker.controller);
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (isUpdate && state.player && !state.game) location.reload();
  }, { once: true });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {});
  navigator.storage?.persist?.().catch(() => {});
}
