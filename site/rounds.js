// The five kinds of rounds, as the child sees them until the answer is right.
//
// Each kind is a function that gets the round, the colour of this tablet, what to do
// when the answer is right (solved) and what to do when the key is pressed (toKey).
// It answers with the two parts of the screen: the stage, and the buttons under it.

import { ALPHABET, LABELS } from './content.js';
import { LINES } from './lines.js';
import { countWord } from './state.js';
import { say } from './sound.js';
import { el, icon, pic, button, later } from './screen.js';

const REST = 5000;      // after a wrong choice, so that there is time to ask
const WORD = 4000;      // how long a word stays large

// Picture units, 240 by 130, to a place on the screen. Never mirrored.
const at = (x, y) => `left:${x / 2.4}%;top:${y / 1.3}%`;

const pictures = (count, ...children) => el('div', { class: 'stage' }, el('div', { class: 'pics ' + count }, ...children));
const keyButton = (toKey) => button('dark', 'key', LABELS.key, toKey);

export function rest(group) {
  group.classList.add('resting');
  later(REST, () => group.classList.remove('resting'));
}
export const isResting = (group) => group.classList.contains('resting');

// ---------- the button "איך אומרים?" ----------

// pics: the pictures on the screen by name. toggled hears whether the marks are shown.
function helpButton(round, pics, toggled = () => {}) {
  let shown = false;
  let timer;
  const text = el('span', {}, LABELS.help);
  const node = el('button', { class: 'button help', type: 'button', 'aria-pressed': 'false', onclick: toggle }, icon('speaker'), text);
  const marks = Object.entries(pics).flatMap(([name, picture]) => (round.help[name] || []).map((spot) => {
    const mark = el('button', { class: 'mark', type: 'button', hidden: true, style: at(spot.x, spot.y), 'data-line': spot.line, 'aria-label': LINES[spot.line], onclick: () => open(spot.line, mark) }, el('i', {}, icon('speaker')));
    picture.append(mark);
    return mark;
  }));

  function closeWord() {
    clearTimeout(timer);
    node.classList.remove('word');
    text.textContent = LABELS.help;
    marks.forEach((mark) => mark.classList.remove('opened'));
  }
  function open(line, mark) {
    closeWord();
    countWord(line);
    say([line]);
    node.classList.add('word');
    mark.classList.add('opened');
    text.textContent = LINES[line];
    timer = later(WORD, closeWord);
  }
  function toggle() {
    shown = !shown;
    closeWord();
    marks.forEach((mark) => { mark.hidden = !shown; });
    node.setAttribute('aria-pressed', String(shown));
    toggled(shown);
  }
  return node;
}

// ---------- the child who speaks ----------

function tellPictures(round, toKey) {
  const several = round.speakerSees.length > 1;
  const pics = round.speakerSees.map((name, i) => pic(name, null, several && el('b', { class: 'number' }, String(i + 1))));
  const buttons = [round.help && helpButton(round, Object.fromEntries(round.speakerSees.map((name, i) => [name, pics[i]]))), keyButton(toKey)];
  // Three pictures leave the fourth place of the square for the buttons.
  if (several) return { stage: pictures('three', pics, el('div', { class: 'controls' }, buttons)) };
  return { stage: pictures('one', pics), controls: buttons };
}

// ---------- 1. order: four pictures, three of them in the order of the story ----------

function order(round, me, solved, toKey) {
  if (round.speaker === me) return tellPictures(round, toKey);
  const slots = round.answer.map(() => null);
  let mistakes = 0;
  let checking = false;

  const pics = round.listenerSees.map((name) => pic(name, () => tap(name)));
  function draw() {
    round.listenerSees.forEach((name, i) => {
      const place = slots.indexOf(name);
      pics[i].querySelector('.number')?.remove();
      pics[i].classList.toggle('chosen', place >= 0);
      if (place >= 0) pics[i].append(el('b', { class: 'number' }, String(place + 1)));
    });
  }
  function tap(name) {
    if (checking) return;
    const place = slots.indexOf(name);
    slots[place >= 0 ? place : slots.indexOf(null)] = place >= 0 ? null : name;
    draw();
    if (slots.includes(null)) return;
    checking = true;
    if (slots.every((chosen, i) => chosen === round.answer[i])) return solved();
    mistakes++;
    say([slots.includes(round.doesNotBelong) ? round.almost.extra : round.almost.order]);
    later(900, () => {
      slots.forEach((chosen, i) => { if (mistakes === 1 || chosen !== round.answer[i]) slots[i] = null; });
      checking = false;
      draw();
    });
  }
  return { stage: pictures('four', pics) };
}

// ---------- 2 and 4. choose and read: one of four pictures ----------

function chooseOne(round, solved) {
  let done = false;
  const pics = round.listenerSees.map((name, i) => pic(name, () => {
    if (done || isResting(stage)) return;
    pics.forEach((other, j) => other.classList.toggle('chosen', i === j));
    if (name === round.answer) { done = true; return solved(); }
    say([typeof round.almost === 'string' ? round.almost : round.almost[name]]);
    rest(stage);
    later(REST, () => pics[i].classList.remove('chosen'));
  }));
  const stage = pictures(pics.length > 4 ? 'six' : 'four', pics);
  return { stage };
}

const choose = (round, me, solved, toKey) => round.speaker === me ? tellPictures(round, toKey) : chooseOne(round, solved);

function read(round, me, solved, toKey) {
  if (round.speaker !== me) return chooseOne(round, solved);
  const tiles = round.tiles.map((tile) => el('button', {
    class: 'tile big' + (tile.space ? ' space' : ''), type: 'button', 'data-line': tile.line,
    onclick: (event) => {
      tiles.forEach((other) => other.classList.toggle('tapped', other === event.currentTarget));
      say([tile.line]);
    }
  }, tile.text));
  return { stage: el('div', { class: 'stage letters' }, el('div', { class: 'row' + (tiles.length > 2 ? ' long' : '') }, tiles), alphabet(round)), controls: [keyButton(toKey)] };
}

// ---------- 3. compare: both children, the same park, five places ----------

function compare(round, me, solved) {
  const answers = {};       // id of a place: true for the same, false for different
  let open = null;          // the place that was tapped
  let mistakes = 0;
  let done = false;

  const places = round.places.map((place) => {
    const [x, y, width, height] = place.area;
    return el('button', {
      class: 'place', type: 'button', 'data-name': place.id, 'aria-label': place.name,
      style: `${at(x, y)};width:${width / 2.4}%;height:${height / 1.3}%`,
      onclick: () => {
        if (done) return;
        open = open === place ? null : place;
        draw();
        if (open) say(['same', 'different']);
      }
    }, el('i', { style: `left:${(place.x - x) / width * 100}%;top:${(place.y - y) / height * 100}%` }));
  });
  const park = pic(round.sees[me], null, places);
  const choices = el('div', { class: 'choices' },
    button('light', 'same', LABELS.same, () => answer(true)),
    button('light', 'different', LABELS.different, () => answer(false)));
  const help = helpButton(round, { [round.sees[me]]: park }, (shown) => {
    open = null;
    park.classList.toggle('helping', shown); // the marks of the places make room for the words
    draw();
  });

  const isWrong = (place) => answers[place.id] !== place.same;
  function draw() {
    const hint = mistakes > 1 && !done ? round.places.find(isWrong) : null;
    round.places.forEach((place, i) => {
      const given = answers[place.id];
      places[i].classList.toggle('open', place === open);
      places[i].classList.toggle('pulse', place === hint);
      places[i].firstChild.replaceChildren(given === undefined ? '?' : icon(given ? 'same' : 'different'));
    });
    choices.classList.toggle('ready', open !== null);
  }
  function answer(same) {
    if (!open || done) return;
    answers[open.id] = same;
    open = null;
    const said = [same ? 'same' : 'different'];
    if (Object.keys(answers).length === round.places.length) {
      done = !round.places.some(isWrong);
      if (!done) { mistakes++; said.push(round.almost); }
    }
    draw();
    say(said);
    if (done) solved();
  }
  draw();
  return { stage: pictures('one', park), controls: [help, choices], look: 'compare' };
}

// ---------- 5. write: empty boxes and letters ----------

function write(round, me, solved, toKey) {
  if (round.speaker === me) return tellPictures(round, toKey);
  let place = 0;
  const boxes = round.answer.map(() => el('span', { class: 'box' }));
  const tiles = round.letters.map((letter) => el('button', {
    class: 'tile', type: 'button',
    onclick: (event) => {
      if (place === round.answer.length) return;
      const tile = event.currentTarget;
      tiles.forEach((other) => other.classList.remove('wrong', 'tapped'));
      if (letter !== round.answer[place]) {
        void tile.offsetWidth; // lets the same small shake start again
        tile.classList.add('wrong');
        return say([round.almost[place]]);
      }
      tile.classList.add('tapped');
      boxes[place++].append(letter);
      if (place === round.answer.length) solved();
    }
  }, letter));
  return { stage: el('div', { class: 'stage letters' }, el('div', { class: 'row' }, boxes), el('div', { class: 'row' }, tiles), alphabet(round)) };
}

const alphabet = (round) => el('div', { class: 'alphabet' },
  [...ALPHABET].map((letter) => el('span', { class: round.newLetters.includes(letter) ? 'lit' : '' }, letter)));

export const KINDS = { order, choose, compare, read, write };
