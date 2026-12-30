// Every picture in the game, drawn in code. There are no image files.
//
//   pictureSvg('feed')   returns an <svg> string, 240 by 130 units
//   PICTURES             the list of names that can be drawn
//
// The pictures of one round differ in a single detail (a hat, a verb, a sleeping
// cat). That detail is the whole game, so check it by eye after every change.

const INK = '#1B1F3B', SKIN = '#F6C79B', WHITE = '#FFFFFF', FUR = '#C98A4B', DARK = '#7A4A22', CAT = '#4A5074';

// ---------- shapes: ellipse, circle, rectangle, path, line, group ----------

const E = (x, y, rx, ry, f, s, w) => ({ d: `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`, f, s, w });
const C = (x, y, r, f, s, w) => E(x, y, r, r, f, s, w);
const R = (x, y, w, h, f) => ({ d: `M${x} ${y}h${w}v${h}h${-w}Z`, f });
const P = (d, f, s, w) => ({ d, f, s, w });
const L = (d, s, w, dash) => ({ d, s, w, dash });
const G = (t, list) => list.map((k) => ({ ...k, t: k.t ? t + ' ' + k.t : t }));

// ---------- people: a 100 by 120 box, feet at 104 ----------

const kid = (o) => [
  L(o.legs || 'M44 80V100M56 80V100', o.pants || INK, 9.5),
  L(o.shoes || 'M37 103H45M55 103H63', INK, 7),
  P(o.dress ? 'M43 47H57L70 84Q50 93 30 84Z' : 'M46 47H54Q65 47 65 58V73Q65 84 53 84H47Q35 84 35 73V58Q35 47 46 47Z', o.shirt),
  ...(o.tails ? [P('M34 22C16 18 14 42 25 48C31 44 34 34 34 22ZM66 22C84 18 86 42 75 48C69 44 66 34 66 22Z', o.hair)] : []),
  C(50, 30, 17.5, SKIN),
  P(o.tails ? 'M32 31C28 7 72 7 68 31C62 19 56 24 50 17C44 24 38 19 32 31Z' : 'M31.500 30C29 8 71 8 68.500 30C63 22 57 20 50 20C43 20 37 22 31.500 30Z', o.hair),
  ...(o.hat ? [
    P('M35 19C35 -4 65 -4 65 19Z', '#FFC21A'),
    P('M24 20Q50 11 76 20Q76 25 70 24Q50 17 30 24Q24 25 24 20Z', '#F2A51E'),
    L('M36 15Q50 10 64 15', '#E0245E', 4)
  ] : []),
  ...(o.oh
    ? [C(43.5, 30, 4, WHITE), C(56.5, 30, 4, WHITE), C(43.5, 30, 2, INK), C(56.5, 30, 2, INK), E(50, 40, 3.2, 4, INK)]
    : [C(44 + (o.look || 0), 31, 2.3, INK), C(56 + (o.look || 0), 31, 2.3, INK), L('M43 37Q50 45 57 37', INK, 2.3)]),
  ...(o.front || []),
  L(o.arms, o.sleeve || SKIN, 8.5),
  ...(o.gloves || []).map(([x, y]) => C(x, y, 7.5, '#FF8A3D', INK, 1.6))
];
const KEEPER = { hair: '#2B211B', shirt: '#D92B3A', sleeve: '#D92B3A', pants: SKIN };
const STRIKER = { hair: '#8A4B1D', shirt: '#2459E0', sleeve: '#2459E0', pants: SKIN };
const GIRL = { hair: '#8A4B1D', shirt: '#7A3FC4', pants: SKIN, dress: true, tails: true };

// ---------- things ----------

const ball = (x, y, k) => G(`translate(${x} ${y}) scale(${k})`, [
  C(0, 0, 20, WHITE, INK, 2.4),
  P('M0 -8L7.600 -2.500L4.700 6.500H-4.700L-7.600 -2.500Z', INK),
  L('M0 -8V-19M7.600 -2.500L18 -6M4.700 6.500L11.500 15.500M-4.700 6.500L-11.500 15.500M-7.600 -2.500L-18 -6', INK, 2.2)
]);
const net = (x, y, w, h, post) => {
  let d = '';
  for (let i = 9; i < w; i += 9) d += `M${x + i} ${y}V${y + h}`;
  for (let j = 9; j < h; j += 9) d += `M${x} ${y + j}H${x + w}`;
  return [{ ...L(d, WHITE, 1.1), o: 0.8 }, L(`M${x} ${y + h}V${y}H${x + w}V${y + h}`, WHITE, post || 5)];
};
const peel = (x, y, k) => G(`translate(${x} ${y}) scale(${k})`, [P('M0 -9Q-5 -4 -17 3Q-7 5 -3 0Q-6 6 -5 11Q1 8 2 1Q8 6 17 3Q6 -4 0 -9Z', '#FFD93B', '#A8740B', 1.8)]);
const field = () => [R(0, 0, 240, 130, '#BFE6FF'), P('M0 82C40 66 78 76 118 72C160 67 200 76 240 66V130H0Z', '#A5D977'), R(0, 96, 240, 34, '#6DBB45')];
const shadow = (x, y, rx) => E(x, y, rx, 4.5, '#4C9330');
const Z = (x, y, k) => G(`translate(${x} ${y}) scale(${k})`, [L('M0 0H7L0 9H7', INK, 2.2), L('M12 -9H17L12 -2.500H17', INK, 2)]);
const seat = () => [
  L('M8 44V84M54 44V84', '#6E3719', 6),
  P('M9 0H53Q58 0 58 5V32H4V5Q4 0 9 0Z', '#8C4B2A'),
  P('M4 40Q4 36 8 36H54Q58 36 58 40V42Q58 46 54 46H8Q4 46 4 42Z', '#6E3719')
];
const bowl = (x, y) => G(`translate(${x} ${y})`, [E(0, -1, 9, 4.500, '#8C4B2A'), P('M-12 0H12Q11 11 0 11Q-11 11 -12 0Z', '#2459E0')]);

// ---------- animals: the dog faces left in a 60 by 44 box ----------

const dog = (asleep) => asleep
  ? [E(30, 30, 25, 13, FUR), E(12, 34, 12, 9.500, FUR), E(5, 37, 6, 4.500, '#F1D3A8'), E(20, 31, 5, 9, DARK), L('M7 32Q9.500 34.500 12 32', INK, 2), C(0, 36, 2.2, INK), L('M52 34Q58 42 40 43', FUR, 5)]
  : [L('M47 19Q58 14 56 4', FUR, 5), L('M20 30V42M27 30V42M39 30V42M46 30V42', '#B5773B', 5), P('M22 16H41Q50 16 50 25Q50 34 41 34H22Q13 34 13 25Q13 16 22 16Z', FUR), C(13, 14, 11, FUR), E(3, 18, 6.500, 5, '#EBC08C'), G('rotate(-14 19 11)', [E(19, 11, 4.500, 9, DARK)])[0], C(-1.500, 15.500, 2.4, INK), C(9, 12, 2, INK), L('M17 24L25 27', '#E0245E', 4)];
const cat = (asleep) => asleep
  ? [E(24, 22, 22, 11.500, CAT), C(8, 22, 9.500, CAT), P('M1 17L1 8L8 13ZM15 17L16 8L8.500 13Z', CAT), L('M3 22Q5 24.500 7 22M10 22Q12 24.500 14 22', WHITE, 1.8), L('M44 24Q46 35 26 34', CAT, 5)]
  : [L('M42 18Q54 12 49 -4', CAT, 5), L('M18 26V37M24 26V37M35 26V37M41 26V37', CAT, 5), P('M18 12H38Q46 12 46 20Q46 28 38 28H18Q10 28 10 20Q10 12 18 12Z', CAT), C(9, 10, 10, CAT), P('M1 5L0 -6L8 1ZM17 5L18 -6L10 1Z', CAT), C(5, 9, 2.6, '#FFD93B'), C(13, 9, 2.6, '#FFD93B'), C(5, 9, 1.2, INK), C(13, 9, 1.2, INK), L('M7 14Q9 16 11 14', WHITE, 1.500)];

// ---------- scenes ----------

// The girl, the dog and the cat. hat, eats and awake are the three details that change.
const feed = (o) => [
  R(0, 0, 240, 130, '#FFE3B8'), R(0, 104, 240, 26, '#E9B877'), R(0, 101, 240, 3, '#FFF6E4'),
  ...G('translate(8 34)', seat()),
  ...(o.awake ? G('translate(14 32) scale(1.05)', cat(false)) : [...G('translate(12 37) scale(1.12)', cat(true)), ...Z(52, 32, 1.05)]),
  E(122, 119, 24, 4, '#CF9A56'), E(196, 119, 26, 4, '#CF9A56'),
  ...G('translate(70 10) scale(1.04)', kid({
    ...GIRL, hat: o.hat, look: o.eats ? 0 : 2,
    front: o.eats ? bowl(38, 66) : [],
    arms: o.eats ? 'M42 56L36 62M60 56L72 50L57 42' : 'M42 56L56 66L72 66M60 56L74 60'
  })),
  ...(o.eats ? [L('M143 56L128 53', '#8A90A8', 3)] : bowl(153, 74)),
  ...G('translate(166 60) scale(1.25)', dog(false)),
  ...(o.eats ? [] : [L('M163 84Q160 90 163 92', '#E0245E', 4)])
];

// The park. The true version and the false version differ on the tree, on the bench and in the goal.
const park = (a) => [
  R(0, 0, 240, 130, '#BFE6FF'), P('M0 74C30 64 60 70 100 66C150 62 200 70 240 62V130H0Z', '#A5D977'), R(0, 82, 240, 48, '#6DBB45'),
  C(26, 20, 11, '#FFC21A'), P('M78 26Q80 16 90 18Q96 8 106 16Q116 15 115 26Z', WHITE),
  P('M190 60H203L206 108H187Z', '#8C4B2A'), C(180, 46, 18, '#3F8F3A'), C(213, 46, 18, '#3F8F3A'), C(196, 36, 22, '#4FA447'),
  ...(a
    ? G('translate(196 12)', [L('M-3 5V11M3 5V11', '#A8740B', 1.8), E(0, 0, 10, 7, '#E0245E'), C(-8, -5, 5.500, '#E0245E'), P('M-13 -5L-19 -3L-13 -2Z', '#FFC21A'), P('M8 -3L19 -8L10 3Z', '#A3123F'), C(-9.500, -6, 1.4, INK)])
    : G('translate(212 86) rotate(82) scale(0.8) translate(-24 -20)', cat(false))),
  L('M92 88V108M150 88V108', '#6E3719', 6), P('M86 66H156V73H86Z', '#8C4B2A'),
  P('M82 84H160V92H82Z', '#A8623A'),
  ...G('translate(86 26) scale(0.7)', kid({
    hair: '#5B3A1E', shirt: '#0C8C8C', pants: '#23305E',
    legs: 'M43 80L41 92V108M57 80L59 92V108', shoes: 'M33 112H41M59 112H67',
    front: a ? [P('M28 44H42L35 62Z', '#E9B877'), C(35, 39, 8.500, '#FF8FB1')] : [P('M27 58L50 64L73 58V80L50 86L27 80Z', WHITE, '#E0245E', 4), L('M50 64V86', '#E0245E', 2.5)],
    arms: a ? 'M38 58L28 64L34 58M62 56L68 72' : 'M37 57L27 70M63 57L73 70'
  })),
  ...net(10, 54, 64, 54, 4.500),
  ...(a ? [...G('translate(17 72) scale(0.86)', dog(true)), ...Z(52, 74, 0.85)] : [...G('translate(28 74) scale(0.84)', dog(false)), ...ball(17, 101, 0.42)])
];

const icon = (ground, list) => [R(0, 0, 240, 130, ground), ...list];
const house = (wall) => [P('M82 56H158V116H82Z', wall), P('M68 60L120 14L172 60Z', '#E0245E'), R(110, 80, 20, 36, '#2459E0'), R(90, 68, 14, 14, '#8FD0F5'), R(136, 68, 14, 14, '#8FD0F5')];

const PLAYERS = {
  blue: { hair: '#5B3A1E', shirt: '#2459E0', sleeve: '#2459E0' },
  orange: { ...GIRL, shirt: '#FF8A3D' }
};
const tell = (speaker, listener) => icon('#FFF0C2', [
  ...G('translate(4 6) scale(1.08)', kid({ ...speaker, look: 2, front: [E(50, 38.5, 10, 5.5, SKIN), E(51, 39, 5, 5.5, INK)], arms: 'M40 56L28 72M60 56L76 50' })),
  L('M98 36Q104 44 98 52M110 28Q120 44 110 60M122 20Q136 44 122 68', '#E0245E', 6),
  ...G('translate(130 6) scale(1.08)', kid({ ...listener, look: -2, arms: 'M40 56L22 46L29 34M60 56L72 72' }))
]);

const DRAW = {
  // round 1, the story
  'story-1': () => [...field(), ...net(8, 34, 66, 70), shadow(126, 112, 26), shadow(212, 112, 18),
    ...G('translate(78 8)', kid({
      ...KEEPER, look: -1, arms: 'M38 55L22 62L30 46M62 55L80 64', gloves: [[30, 44], [82, 65]],
      front: [P('M22 40Q34 50 47 36Q48 32 44 33Q34 40 26 32Q20 34 22 40Z', '#FFD93B', '#A8740B', 1.6)]
    })),
    L('M172 66Q196 62 206 90', INK, 2.2, '1 6'), ...peel(210, 104, 1.25)],
  'story-2': () => [...field(), ...net(4, 48, 42, 56, 4), shadow(176, 113, 26), shadow(84, 112, 12),
    ...G('translate(128 8)', kid({ ...STRIKER, look: -2, legs: 'M56 80L64 100M45 80L22 86', shoes: 'M61 104H70M20 88L14 80', arms: 'M38 55L22 42M62 55L80 48' })),
    ...ball(84, 78, 0.72), L('M104 70H122M106 80H128M104 90H120', WHITE, 3)],
  'story-3': () => [...field(), ...net(8, 22, 84, 84), ...ball(36, 66, 0.72), shadow(156, 116, 44),
    ...peel(214, 106, 1.2), L('M196 92Q204 84 202 74M210 88Q218 80 216 68', WHITE, 3),
    ...G('translate(152 72) rotate(-96) translate(-50 -62)', kid({ ...KEEPER, oh: true, legs: 'M44 80L36 98M56 80L62 98', shoes: 'M34 103L28 98M62 103L70 100', arms: 'M38 55L20 40M62 55L80 40', gloves: [[18, 38], [82, 38]] }))],
  'story-x': () => [...field(), ...net(28, 18, 184, 88), shadow(120, 113, 26),
    ...G('translate(70 8)', kid({ ...KEEPER, front: ball(50, 66, 0.78), arms: 'M37 55L24 66L36 72M63 55L76 66L64 72', gloves: [[37, 73], [63, 73]] }))],

  // round 2, the description
  'feed': () => feed({ hat: true }),
  'feed-nohat': () => feed({}),
  'feed-eats': () => feed({ hat: true, eats: true }),
  'feed-awake': () => feed({ hat: true, awake: true }),

  // round 3, the differences
  'park-a': () => park(true),
  'park-b': () => park(false),

  // round 4, reading
  'fish': () => icon('#8FD0F5', [P('M146 65L190 36V94Z', '#E8622E'), E(112, 65, 54, 32, '#FF8A3D'), P('M104 36Q122 18 136 38Z', '#E8622E'), L('M88 44Q100 65 88 86', '#E8622E', 4), C(76, 58, 6, WHITE), C(75, 58, 3, INK), L('M60 74Q68 80 76 76', INK, 3)]),
  'roof': () => icon('#FFF0C2', [...house('#D9DCE8').map((k, i) => (i > 1 ? { ...k, f: '#BFC4D6' } : k)), L('M222 18Q204 16 180 34M180 34L194 34M180 34L184 21', INK, 6)]),
  'hand': () => icon('#CDE8FF', [L('M96 66V30M112 62V18M128 62V20M143 66V32', SKIN, 14), L('M146 92L172 68', SKIN, 14), P('M89 62H150V90Q150 118 120 118Q89 118 89 90Z', SKIN), L('M104 88Q118 80 134 86', '#D99E6A', 3)]),
  'page': () => icon('#E6DEFF', [P('M84 14H138L158 34V116H84Z', WHITE, INK, 3), P('M138 14V34H158Z', '#C2D3FB', INK, 3), L('M98 50H144M98 66H144M98 82H144M98 98H126', '#8A90A8', 4)]),

  // passwords and stations
  'ball': () => icon('#FFE08A', ball(120, 65, 2.3)),
  'dog': () => icon('#CDE8FF', G('translate(120 66) scale(3.1)', [E(-13, -1, 6, 11, DARK), E(13, -1, 6, 11, DARK), C(0, 0, 14, FUR), E(0, 6, 8, 6, '#F1D3A8'), C(-5.5, -3, 2, INK), C(5.5, -3, 2, INK), E(0, 3, 3, 2.2, INK)])),
  'tree': () => icon('#E3F4C9', [P('M111 74H129V120H111Z', '#8C4B2A'), C(92, 60, 26, '#3F8F3A'), C(148, 60, 26, '#3F8F3A'), C(120, 40, 31, '#4FA447')]),
  'house': () => icon('#FFD9CC', house(WHITE)),
  'sun': () => icon('#BFE6FF', [L('M120 8V24M120 106V122M63 65H79M161 65H177M80 25L91 36M149 94L160 105M80 105L91 94M149 36L160 25', '#FF8A3D', 8), C(120, 65, 31, '#FFC21A')]),
  'cup': () => icon('#E6DEFF', [L('M146 48C178 44 178 88 142 86', '#2459E0', 9), P('M82 34H150L142 108Q141 116 132 116H100Q91 116 90 108Z', '#2459E0'), P('M85 58H147L145 74H87Z', WHITE)]),

  // the practice
  'bird': () => icon('#CDE8FF', G('translate(126 68) scale(3.4)', [L('M-3 5V13M3 5V13', '#A8740B', 1.8), E(0, 0, 10, 7, '#E0245E'), C(-8, -5, 5.5, '#E0245E'), P('M-13 -5L-19 -3L-13 -2Z', '#FFC21A'), P('M8 -3L19 -8L10 3Z', '#A3123F'), C(-9.5, -6, 1.4, INK)])),
  'cat': () => icon('#FFF0C2', G('translate(58 28) scale(2.2)', cat(false))),
  'book': () => icon('#E3F4C9', [P('M46 30L120 44L194 30V98L120 112L46 98Z', WHITE, '#E0245E', 8), L('M120 44V112', '#E0245E', 5), L('M62 50L104 58M62 66L104 74M178 50L136 58M178 66L136 74', '#8A90A8', 4)]),
  'icecream': () => icon('#E6DEFF', [P('M92 58H148L120 122Z', '#E9B877'), C(120, 40, 31, '#FF8FB1')]),

  // one child says the password and the other one listens
  'tell-blue': () => tell(PLAYERS.blue, PLAYERS.orange),
  'tell-orange': () => tell(PLAYERS.orange, PLAYERS.blue),

  // the two players, on the setup screen
  'player-blue': () => icon('#CDE8FF', G('translate(63 4) scale(1.13)', kid({ ...PLAYERS.blue, arms: 'M38 55L24 70M62 55L80 40' }))),
  'player-orange': () => icon('#FFF0C2', G('translate(63 4) scale(1.13)', kid({ ...PLAYERS.orange, arms: 'M42 55L22 40M58 55L74 70' }))),

  // the celebration
  'goal': () => [R(0, 0, 240, 130, '#2F8F4E'), R(0, 104, 240, 26, '#6DBB45'), ...net(40, 22, 160, 84, 7), ...ball(120, 96, 0.95)]
};

const GOAL_WORD = '<text x="120" y="64" direction="rtl" text-anchor="middle" font-family="Rubik, Arial, sans-serif" font-size="44" font-weight="800" fill="#FFC93C">גול!</text>';

export const PICTURES = Object.keys(DRAW);

// The plain list of shapes, for tests.
export function pictureShapes(name) {
  if (!DRAW[name]) throw new Error('No picture is called ' + name);
  return DRAW[name]().map((k) => ({ d: k.d, t: k.t || 'translate(0 0)', f: k.f || 'none', s: k.s || 'none', w: k.w || 0, dash: k.dash || 'none', o: k.o || 1 }));
}

export function pictureSvg(name) {
  const paths = pictureShapes(name).map((s) => `<path d="${s.d}" transform="${s.t}" fill="${s.f}" stroke="${s.s}" stroke-width="${s.w}" stroke-dasharray="${s.dash}" opacity="${s.o}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
  return `<svg viewBox="0 0 240 130" style="width:100%;height:auto;display:block" aria-hidden="true">${paths}${name === 'goal' ? GOAL_WORD : ''}</svg>`;
}
