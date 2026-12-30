// Small helpers for building a screen. There is always exactly one screen in the page.

import { pictureSvg } from './pictures.js';
import { PICTURE_NAMES } from './content.js';
import { iconSvg } from './icons.js';

export function el(tag, attributes = {}, ...children) {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(attributes)) {
    if (name.startsWith('on')) node.addEventListener(name.slice(2), value);
    else if (value !== undefined && value !== false) node.setAttribute(name, value === true ? '' : value);
  }
  node.append(...children.flat().filter((child) => child !== undefined && child !== null && child !== false));
  return node;
}

function svg(text) {
  const box = document.createElement('template');
  box.innerHTML = text;
  return box.content.firstChild;
}

export const icon = (name) => svg(iconSvg(name));

// A picture. With onclick it is a button, and otherwise a plain image.
export function pic(name, onclick, ...children) {
  return onclick
    ? el('button', { class: 'pic', type: 'button', 'data-name': name, 'aria-label': PICTURE_NAMES[name], onclick }, svg(pictureSvg(name)), ...children)
    : el('div', { class: 'pic', role: 'group', 'data-name': name, 'aria-label': PICTURE_NAMES[name] }, svg(pictureSvg(name)), ...children);
}

// A button with a drawing and a word.
export const button = (look, drawing, text, onclick) =>
  el('button', { class: 'button ' + look, type: 'button', onclick }, icon(drawing), el('span', {}, text));

export const balls = (count, outOf = count) =>
  el('span', { class: 'balls', role: 'img', 'aria-label': String(count) },
    Array.from({ length: outOf }, (_, i) => el('i', { class: i < count ? 'got' : 'open' }, icon('ball'))));

// Timers belong to the screen that started them, and stop when it goes away.
const timers = new Set();
export function later(ms, action) {
  const timer = setTimeout(() => { timers.delete(timer); action(); }, ms);
  timers.add(timer);
  return timer;
}

// Children tap twice. A tap right after a change of screen was meant for the last one.
let quietUntil = 0;
addEventListener('click', (event) => {
  if (performance.now() >= quietUntil) return;
  event.preventDefault();
  event.stopPropagation();
}, true);

export function show(look, ...children) {
  timers.forEach(clearTimeout);
  timers.clear();
  quietUntil = performance.now() + 400;
  document.body.replaceChildren(el('main', { class: 'screen ' + look }, ...children));
}
