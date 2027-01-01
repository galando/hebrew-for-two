// The content of the game. A new station is new data here, not new code.
//
// Pictures are names from pictures.js. Spoken lines are keys from lines.js.
// x and y are in picture units: every picture is 240 wide and 130 high.

// The six pictures that can be a password. They never appear as an answer.
export const PASSWORDS = ['ball', 'dog', 'tree', 'house', 'sun', 'cup'];

export const ALPHABET = 'אבגדהוזחטיכלמנסעפצקרשת';

// The practice: two short rounds, so that each child tells once and listens once,
// and both meet the password before the first real game.
const EASY = ['bird', 'cat', 'book', 'icecream'];
const PRACTICE = [
  {
    id: 'practice-blue', kind: 'choose', name: 'אימון ראשון', balls: 2,
    speaker: 'blue', listener: 'orange', role: { blue: 'מספר', orange: 'בוחרת' },
    speakerSees: ['cat'], listenerSees: EASY, answer: 'cat',
    say: { blue: 'say-picture-blue', orange: 'which-picture-orange' },
    almost: 'almost-picture-orange',
    help: { 'cat': [{ line: 'word-cat', x: 120, y: 82 }] }
  },
  {
    id: 'practice-orange', kind: 'choose', name: 'אימון שני', balls: 2,
    speaker: 'orange', listener: 'blue', role: { blue: 'בוחר', orange: 'מספרת' },
    speakerSees: ['icecream'], listenerSees: EASY, answer: 'icecream',
    say: { orange: 'say-picture', blue: 'which-picture-blue' },
    almost: 'almost-picture-blue',
    help: { 'icecream': [{ line: 'word-icecream', x: 120, y: 44 }] }
  }
];

const FOOTBALL = [
  // Round 1. Blue tells a story in three pictures. Orange puts three out of four in order.
  {
    id: 'story', kind: 'order', name: 'סיפור', balls: 2,
    speaker: 'blue', listener: 'orange', role: { blue: 'מספר', orange: 'מסדרת' },
    speakerSees: ['story-1', 'story-2', 'story-3'],
    listenerSees: ['story-2', 'story-x', 'story-3', 'story-1'],
    answer: ['story-1', 'story-2', 'story-3'],
    doesNotBelong: 'story-x',
    say: { blue: 'tell-story', orange: 'listen-story' },
    almost: { order: 'almost-order', extra: 'almost-extra' },
    model: 'model-story',
    help: {
      'story-1': [
        { line: 'word-keeper', x: 128, y: 78 },
        { line: 'word-banana', x: 110, y: 48 },
        { line: 'word-threw', x: 186, y: 66 },
        { line: 'word-peel', x: 210, y: 104 }
      ],
      'story-2': [
        { line: 'word-striker', x: 177, y: 76 },
        { line: 'word-ball', x: 84, y: 78 },
        { line: 'word-kicked', x: 146, y: 96 }
      ],
      'story-3': [
        { line: 'word-slipped', x: 204, y: 78 },
        { line: 'word-goal', x: 72, y: 40 }
      ]
    }
  },

  // Round 2. Orange describes one picture. Blue has four that differ in one detail each.
  // "The girl feeds the dog" fits three of the four, so blue has to ask.
  {
    id: 'describe', kind: 'choose', name: 'תיאור', balls: 2,
    speaker: 'orange', listener: 'blue', role: { blue: 'בוחר', orange: 'מתארת' },
    speakerSees: ['feed'],
    listenerSees: ['feed-awake', 'feed', 'feed-eats', 'feed-nohat'],
    answer: 'feed',
    say: { orange: 'tell-feed', blue: 'listen-feed' },
    almost: { 'feed-nohat': 'ask-hat', 'feed-eats': 'ask-eats', 'feed-awake': 'ask-cat' },
    model: 'model-feed',
    help: {
      'feed': [
        { line: 'word-hat', x: 122, y: 15 },
        { line: 'word-feeding', x: 153, y: 76 },
        { line: 'word-dog', x: 200, y: 86 },
        { line: 'word-cat', x: 34, y: 62 },
        { line: 'word-sleeping', x: 62, y: 32 },
        { line: 'word-chair', x: 17, y: 100 }
      ]
    }
  },

  // Round 3. Both see almost the same park. They ask each other about five places.
  // The questions a child might ask: "אצלי הילד שיושב על הספסל אוכל גלידה. גם אצלך?"
  // "אצלי חתול מטפס על העץ. ומה אצלך?"  "הכלב שלי ישן בתוך השער. ומה שלך עושה?"
  {
    id: 'differences', kind: 'compare', name: 'הבדלים', balls: 2,
    sees: { blue: 'park-a', orange: 'park-b' }, role: { blue: 'מחפש', orange: 'מחפשת' },
    // x and y: where the round mark stands, beside the thing and not on it.
    // area: the part of the picture that answers a tap, as x, y, width, height.
    places: [
      { id: 'sun', name: 'השמש', x: 50, y: 20, area: [6, 2, 62, 40], same: true },
      { id: 'cloud', name: 'הענן', x: 128, y: 20, area: [72, 2, 72, 32], same: true },
      { id: 'goal', name: 'השער', x: 42, y: 117, area: [4, 48, 76, 82], same: false },
      { id: 'bench', name: 'הספסל', x: 121, y: 117, area: [82, 36, 82, 94], same: false },
      { id: 'tree', name: 'העץ', x: 196, y: 117, area: [168, 2, 70, 128], same: false }
    ],
    say: { blue: 'compare', orange: 'compare' },
    almost: 'almost-compare',
    help: {
      'park-a': [
        { line: 'word-sun', x: 26, y: 20 },
        { line: 'word-cloud', x: 98, y: 20 },
        { line: 'word-bird', x: 196, y: 14 },
        { line: 'word-tree', x: 196, y: 90 },
        { line: 'word-icecream', x: 111, y: 54 },
        { line: 'word-bench', x: 152, y: 88 },
        { line: 'word-goal', x: 22, y: 58 },
        { line: 'word-sleeping', x: 58, y: 74 },
        { line: 'word-dog', x: 40, y: 98 }
      ],
      'park-b': [
        { line: 'word-sun', x: 26, y: 20 },
        { line: 'word-cloud', x: 98, y: 20 },
        { line: 'word-tree', x: 196, y: 36 },
        { line: 'word-cat', x: 214, y: 82 },
        { line: 'word-climbing', x: 194, y: 106 },
        { line: 'word-book', x: 121, y: 76 },
        { line: 'word-bench', x: 152, y: 88 },
        { line: 'word-goal', x: 22, y: 58 },
        { line: 'word-dog', x: 52, y: 90 },
        { line: 'word-ball', x: 17, y: 101 }
      ]
    }
  },

  // Round 4. Blue reads a word aloud. Orange finds the picture.
  {
    id: 'read', kind: 'read', name: 'קריאה', balls: 1,
    speaker: 'blue', listener: 'orange', role: { blue: 'קורא', orange: 'בוחרת' },
    word: 'דָּג',
    tiles: [{ text: 'דָּ', line: 'sound-da' }, { text: 'ג', line: 'sound-g' }],
    listenerSees: ['roof', 'fish', 'page', 'hand'],
    answer: 'fish',
    line: 'word-fish',
    newLetters: ['ד', 'ג', 'י'],
    say: { blue: 'read-word', orange: 'which-word' },
    almost: 'almost-read'
  },

  // Round 5. The other way round: orange says what she sees, and blue writes it.
  {
    id: 'write', kind: 'write', name: 'כתיבה', balls: 1,
    speaker: 'orange', listener: 'blue', role: { blue: 'כותב', orange: 'אומרת' },
    speakerSees: ['hand'],
    letters: ['ד', 'ג', 'י'],
    answer: ['י', 'ד'],
    line: 'word-hand',
    newLetters: ['ד', 'ג', 'י'],
    say: { orange: 'say-picture', blue: 'write-word' },
    almost: ['almost-first', 'almost-last']
  }
];

// ---------- the other stations ----------
// The five rounds have the same form everywhere, so a station gives only what is its own.

const story = ({ pictures, extra, ...rest }) => ({
  id: 'story', kind: 'order', name: 'סיפור', balls: 2,
  speaker: 'blue', listener: 'orange', role: { blue: 'מספר', orange: 'מסדרת' },
  speakerSees: pictures, answer: pictures, doesNotBelong: extra,
  say: { blue: 'tell-story', orange: 'listen-story' },
  almost: { order: 'almost-order', extra: 'almost-extra' }, ...rest
});
const describe = ({ answer, listenerSees, ...rest }) => ({
  id: 'describe', kind: 'choose', name: 'תיאור', balls: 2,
  speaker: 'orange', listener: 'blue', role: { blue: 'בוחר', orange: 'מתארת' },
  speakerSees: [answer], listenerSees, answer,
  say: listenerSees.length > 4 ? { orange: 'tell-many', blue: 'listen-many' } : { orange: 'tell-feed', blue: 'listen-feed' }, ...rest
});
const differences = (rest) => ({
  id: 'differences', kind: 'compare', name: 'הבדלים', balls: 2, role: { blue: 'מחפש', orange: 'מחפשת' },
  say: { blue: 'compare-picture', orange: 'compare-picture' }, almost: 'almost-compare', ...rest
});
const read = (rest) => ({
  id: 'read', kind: 'read', name: 'קריאה', balls: 1,
  speaker: 'blue', listener: 'orange', role: { blue: 'קורא', orange: 'בוחרת' },
  say: { blue: 'read-word', orange: 'which-word' }, almost: 'almost-read', ...rest
});
const write = ({ picture, ...rest }) => ({
  id: 'write', kind: 'write', name: 'כתיבה', balls: 1,
  speaker: 'orange', listener: 'blue', role: { blue: 'כותב', orange: 'אומרת' },
  speakerSees: [picture], say: { orange: 'say-picture', blue: 'write-word' },
  almost: rest.answer.length > 2 ? ['almost-first', 'almost-middle', 'almost-last'] : ['almost-first', 'almost-last'], ...rest
});

const HOME = [
  story({
    pictures: ['cake-1', 'cake-2', 'cake-3'], extra: 'cake-x', listenerSees: ['cake-3', 'cake-1', 'cake-x', 'cake-2'], model: 'model-cake',
    help: {
      'cake-1': [{ line: 'word-girl', x: 88, y: 34 }, { line: 'word-put', x: 118, y: 64 }, { line: 'word-cake', x: 150, y: 56 }, { line: 'word-table', x: 190, y: 83 }],
      'cake-2': [{ line: 'word-dog', x: 176, y: 54 }, { line: 'word-jumped', x: 206, y: 70 }, { line: 'word-ate', x: 138, y: 52 }, { line: 'word-cake', x: 114, y: 62 }, { line: 'word-table', x: 160, y: 84 }],
      'cake-3': [{ line: 'word-plate', x: 150, y: 70 }, { line: 'word-empty', x: 176, y: 62 }, { line: 'word-dog', x: 164, y: 110 }, { line: 'word-table', x: 206, y: 75 }]
    }
  }),
  describe({
    answer: 'hide', listenerSees: ['hide-ball', 'hide', 'hide-onbox', 'hide-beside'], model: 'model-hide',
    almost: { 'hide-beside': 'ask-where-boy', 'hide-onbox': 'ask-where-cat', 'hide-ball': 'ask-boy-holds' },
    help: {
      'hide': [{ line: 'word-table', x: 100, y: 43 }, { line: 'word-under', x: 160, y: 80 }, { line: 'word-boy', x: 131, y: 70 }, { line: 'word-book', x: 131, y: 98 }, { line: 'word-cat', x: 26, y: 60 }, { line: 'word-inside', x: 58, y: 80 }, { line: 'word-box', x: 36, y: 104 }]
    }
  }),
  differences({
    sees: { blue: 'living-a', orange: 'living-b' },
    places: [
      { id: 'window', name: 'החלון', x: 74, y: 16, area: [8, 4, 74, 52], same: false },
      { id: 'frame', name: 'התמונה', x: 154, y: 24, area: [88, 4, 78, 46], same: true },
      { id: 'lamp', name: 'המנורה', x: 216, y: 121, area: [194, 16, 44, 112], same: true },
      { id: 'sofa', name: 'הספה', x: 136, y: 118, area: [80, 54, 112, 74], same: false },
      { id: 'table', name: 'השולחן', x: 40, y: 120, area: [6, 60, 70, 68], same: false }
    ],
    help: {
      'living-a': [{ line: 'word-sun', x: 39, y: 30 }, { line: 'word-boat', x: 122, y: 30 }, { line: 'word-cat', x: 118, y: 76 }, { line: 'word-sleeping', x: 160, y: 54 }, { line: 'word-sofa', x: 90, y: 100 }, { line: 'word-lamp', x: 214, y: 32 }, { line: 'word-cake', x: 40, y: 72 }, { line: 'word-table', x: 22, y: 100 }],
      'living-b': [{ line: 'word-moon', x: 39, y: 30 }, { line: 'word-boat', x: 122, y: 30 }, { line: 'word-dog', x: 118, y: 76 }, { line: 'word-sleeping', x: 160, y: 50 }, { line: 'word-sofa', x: 90, y: 100 }, { line: 'word-lamp', x: 214, y: 32 }, { line: 'word-cup', x: 40, y: 72 }, { line: 'word-table', x: 22, y: 100 }]
    }
  }),
  read({ word: 'סַל', line: 'word-basket', answer: 'basket', listenerSees: ['wave', 'roof', 'basket', 'hand'], newLetters: ['ס', 'ל', 'ב'],
    tiles: [{ text: 'סַ', line: 'sound-sa' }, { text: 'ל', line: 'sound-l' }] }),
  write({ picture: 'heart', line: 'word-heart', letters: ['ס', 'ב', 'ל'], answer: ['ל', 'ב'], newLetters: ['ס', 'ל', 'ב'] })
];

const PARK = [
  story({
    pictures: ['balloon-1', 'balloon-2', 'balloon-3'], extra: 'balloon-x', listenerSees: ['balloon-2', 'balloon-3', 'balloon-1', 'balloon-x'], model: 'model-balloon',
    help: {
      'balloon-1': [{ line: 'word-girl', x: 98, y: 40 }, { line: 'word-holding', x: 118, y: 68 }, { line: 'word-balloon', x: 134, y: 26 }],
      'balloon-2': [{ line: 'word-wind', x: 40, y: 40 }, { line: 'word-flew', x: 164, y: 34 }, { line: 'word-balloon', x: 142, y: 18 }, { line: 'word-girl', x: 98, y: 40 }],
      'balloon-3': [{ line: 'word-stuck', x: 224, y: 46 }, { line: 'word-balloon', x: 200, y: 24 }, { line: 'word-tree', x: 200, y: 90 }, { line: 'word-sad', x: 142, y: 46 }]
    }
  }),
  describe({
    answer: 'bench', listenerSees: ['bench-tree', 'bench-reads', 'bench-ball', 'bench'], model: 'model-bench',
    almost: { 'bench-reads': 'ask-boy-does', 'bench-tree': 'ask-where-dog', 'bench-ball': 'ask-girl-holds' },
    help: {
      'bench': [{ line: 'word-boy', x: 115, y: 38 }, { line: 'word-icecream', x: 97, y: 54 }, { line: 'word-bench', x: 80, y: 88 }, { line: 'word-under', x: 150, y: 106 }, { line: 'word-dog', x: 104, y: 112 }, { line: 'word-sleeping', x: 126, y: 112 }, { line: 'word-girl', x: 193, y: 50 }, { line: 'word-balloon', x: 226, y: 28 }, { line: 'word-holding', x: 210, y: 72 }]
    }
  }),
  differences({
    sees: { blue: 'playground-a', orange: 'playground-b' },
    places: [
      { id: 'sun', name: 'השמיים', x: 62, y: 14, area: [54, 2, 46, 46], same: true },
      { id: 'sky', name: 'באוויר', x: 152, y: 18, area: [104, 2, 62, 66], same: false },
      { id: 'tree', name: 'העץ', x: 206, y: 120, area: [172, 2, 66, 126], same: true },
      { id: 'slide', name: 'המגלשה', x: 62, y: 120, area: [2, 2, 50, 126], same: false },
      { id: 'pond', name: 'האגם', x: 136, y: 122, area: [96, 72, 72, 56], same: false }
    ],
    help: {
      'playground-a': [{ line: 'word-sun', x: 80, y: 20 }, { line: 'word-kite', x: 124, y: 22 }, { line: 'word-girl', x: 30, y: 32 }, { line: 'word-slide', x: 66, y: 88 }, { line: 'word-apples', x: 204, y: 40 }, { line: 'word-tree', x: 204, y: 92 }, { line: 'word-duck', x: 138, y: 92 }, { line: 'word-lake', x: 114, y: 112 }],
      'playground-b': [{ line: 'word-sun', x: 80, y: 20 }, { line: 'word-cloud', x: 122, y: 22 }, { line: 'word-cat', x: 38, y: 46 }, { line: 'word-slide', x: 66, y: 88 }, { line: 'word-apples', x: 204, y: 40 }, { line: 'word-tree', x: 204, y: 92 }, { line: 'word-boat', x: 138, y: 92 }, { line: 'word-lake', x: 114, y: 112 }]
    }
  }),
  read({ word: 'הַר', line: 'word-mountain', answer: 'mountain', listenerSees: ['hand', 'mountain', 'fish', 'basket'], newLetters: ['ה', 'ר', 'פ'],
    tiles: [{ text: 'הַ', line: 'sound-ha' }, { text: 'ר', line: 'sound-r' }] }),
  write({ picture: 'mouth', line: 'word-mouth', letters: ['ר', 'פ', 'ה'], answer: ['פ', 'ה'], newLetters: ['ה', 'ר', 'פ'] })
];

// Level 2: a reason and a contrast, a description with six pictures, two words together, words of three letters.
const FOOTBALL_2 = [
  story({
    pictures: ['thief-1', 'thief-2', 'thief-3'], extra: 'thief-x', listenerSees: ['thief-x', 'thief-2', 'thief-1', 'thief-3'], model: 'model-thief',
    help: {
      'thief-1': [{ line: 'word-striker', x: 82, y: 60 }, { line: 'word-ball', x: 118, y: 100 }, { line: 'word-entered', x: 206, y: 66 }, { line: 'word-dog', x: 188, y: 96 }],
      'thief-2': [{ line: 'word-stole', x: 32, y: 92 }, { line: 'word-dog', x: 74, y: 96 }, { line: 'word-ran', x: 176, y: 96 }, { line: 'word-striker', x: 178, y: 60 }],
      'thief-3': [{ line: 'word-goal', x: 56, y: 40 }, { line: 'word-dog', x: 84, y: 96 }, { line: 'word-ball', x: 24, y: 100 }, { line: 'word-keeper', x: 176, y: 72 }]
    }
  }),
  describe({
    answer: 'feed-nohat-eats-awake', listenerSees: ['feed-eats-awake', 'feed-nohat', 'feed-nohat-eats-awake', 'feed-nohat-eats', 'feed-awake', 'feed-nohat-awake'], model: 'model-feed-nohat-eats-awake',
    almost: { 'feed-eats-awake': 'ask-hat', 'feed-awake': 'ask-hat', 'feed-nohat': 'ask-eats', 'feed-nohat-awake': 'ask-eats', 'feed-nohat-eats': 'ask-cat' },
    help: {
      'feed-nohat-eats-awake': [{ line: 'word-girl', x: 122, y: 34 }, { line: 'word-eating', x: 142, y: 56 }, { line: 'word-dog', x: 200, y: 86 }, { line: 'word-cat', x: 34, y: 56 }, { line: 'word-chair', x: 17, y: 100 }]
    }
  }),
  differences({
    sees: { blue: 'park-c', orange: 'park-d' },
    places: [
      { id: 'sun', name: 'השמש', x: 50, y: 20, area: [6, 2, 62, 40], same: false },
      { id: 'cloud', name: 'העננים', x: 152, y: 24, area: [72, 2, 92, 32], same: false },
      { id: 'goal', name: 'השער', x: 42, y: 117, area: [4, 48, 76, 82], same: true },
      { id: 'bench', name: 'הספסל', x: 121, y: 117, area: [82, 36, 82, 94], same: false },
      { id: 'tree', name: 'העץ', x: 196, y: 117, area: [168, 2, 70, 128], same: true }
    ],
    help: {
      'park-c': [{ line: 'word-sun', x: 26, y: 20 }, { line: 'word-cloud', x: 98, y: 20 }, { line: 'word-bird', x: 196, y: 14 }, { line: 'word-tree', x: 196, y: 90 }, { line: 'word-boy', x: 121, y: 46 }, { line: 'word-book', x: 121, y: 76 }, { line: 'word-bench', x: 152, y: 88 }, { line: 'word-goal', x: 22, y: 58 }, { line: 'word-dog', x: 52, y: 90 }, { line: 'word-ball', x: 17, y: 101 }],
      'park-d': [{ line: 'word-rain', x: 26, y: 30 }, { line: 'word-cloud', x: 98, y: 20 }, { line: 'word-bird', x: 196, y: 14 }, { line: 'word-tree', x: 196, y: 90 }, { line: 'word-girl', x: 121, y: 46 }, { line: 'word-book', x: 121, y: 76 }, { line: 'word-bench', x: 152, y: 88 }, { line: 'word-goal', x: 22, y: 58 }, { line: 'word-dog', x: 52, y: 90 }, { line: 'word-ball', x: 17, y: 101 }]
    }
  }),
  read({ word: 'הַדָּג בַּסַּל', line: 'word-fish-basket', answer: 'fish-basket', listenerSees: ['fish-roof', 'fish-basket', 'basket-mountain', 'hand-heart'], newLetters: ['ה', 'ב', 'ס'],
    tiles: [{ text: 'הַ', line: 'sound-ha' }, { text: 'דָּג', line: 'word-fish', space: true }, { text: 'בַּ', line: 'sound-ba' }, { text: 'סַּל', line: 'word-basket' }],
    say: { blue: 'read-words', orange: 'which-word' } }),
  write({ picture: 'flag', line: 'word-flag', letters: ['ל', 'ד', 'ג'], answer: ['ד', 'ג', 'ל'], newLetters: ['ד', 'ג', 'ל'] })
];

const HOME_2 = [
  story({
    pictures: ['tower-1', 'tower-2', 'tower-3'], extra: 'tower-x', listenerSees: ['tower-3', 'tower-x', 'tower-1', 'tower-2'], model: 'model-tower',
    help: {
      'tower-1': [{ line: 'word-boy', x: 116, y: 66 }, { line: 'word-built', x: 150, y: 60 }, { line: 'word-tower', x: 176, y: 40 }, { line: 'word-blocks', x: 176, y: 96 }],
      'tower-2': [{ line: 'word-cat', x: 156, y: 50 }, { line: 'word-jumped', x: 182, y: 56 }, { line: 'word-fell', x: 196, y: 84 }, { line: 'word-blocks', x: 160, y: 106 }],
      'tower-3': [{ line: 'word-cat', x: 176, y: 42 }, { line: 'word-on', x: 196, y: 62 }, { line: 'word-tower', x: 176, y: 88 }, { line: 'word-boy', x: 116, y: 66 }]
    }
  }),
  describe({
    answer: 'hide-beside-onbox-ball', listenerSees: ['hide-beside-onbox', 'hide-beside-onbox-ball', 'hide-onbox-ball', 'hide-ball', 'hide-beside-ball', 'hide-onbox'], model: 'model-hide-beside-onbox-ball',
    almost: { 'hide-onbox-ball': 'ask-where-boy', 'hide-onbox': 'ask-where-boy', 'hide-ball': 'ask-where-boy', 'hide-beside-ball': 'ask-where-cat', 'hide-beside-onbox': 'ask-boy-holds' },
    help: {
      'hide-beside-onbox-ball': [{ line: 'word-table', x: 131, y: 43 }, { line: 'word-beside', x: 178, y: 96 }, { line: 'word-boy', x: 206, y: 70 }, { line: 'word-ball', x: 206, y: 98 }, { line: 'word-cat', x: 26, y: 54 }, { line: 'word-on', x: 58, y: 80 }, { line: 'word-box', x: 36, y: 104 }]
    }
  }),
  differences({
    sees: { blue: 'living-c', orange: 'living-d' },
    places: [
      { id: 'window', name: 'החלון', x: 74, y: 16, area: [8, 4, 74, 52], same: true },
      { id: 'frame', name: 'התמונה', x: 154, y: 24, area: [88, 4, 78, 46], same: false },
      { id: 'lamp', name: 'המנורה', x: 216, y: 121, area: [194, 16, 44, 112], same: false },
      { id: 'sofa', name: 'הספה', x: 136, y: 118, area: [80, 54, 112, 74], same: false },
      { id: 'table', name: 'השולחן', x: 40, y: 120, area: [6, 60, 70, 68], same: true }
    ],
    help: {
      'living-c': [{ line: 'word-moon', x: 39, y: 30 }, { line: 'word-boat', x: 122, y: 30 }, { line: 'word-girl', x: 102, y: 76 }, { line: 'word-sleeping', x: 160, y: 46 }, { line: 'word-sofa', x: 90, y: 100 }, { line: 'word-lamp', x: 214, y: 32 }, { line: 'word-cake', x: 40, y: 72 }, { line: 'word-table', x: 22, y: 100 }],
      'living-d': [{ line: 'word-moon', x: 39, y: 30 }, { line: 'word-fish', x: 122, y: 30 }, { line: 'word-dog', x: 118, y: 76 }, { line: 'word-sleeping', x: 160, y: 50 }, { line: 'word-sofa', x: 90, y: 100 }, { line: 'word-lamp', x: 214, y: 32 }, { line: 'word-cake', x: 40, y: 72 }, { line: 'word-table', x: 22, y: 100 }]
    }
  }),
  read({ word: 'דָּג עַל הַגַּג', line: 'word-fish-roof', answer: 'fish-roof', listenerSees: ['basket-mountain', 'fish-roof', 'hand-heart', 'fish-basket'], newLetters: ['ע', 'ל', 'ג'],
    tiles: [{ text: 'דָּג', line: 'word-fish', space: true }, { text: 'עַל', line: 'word-on', space: true }, { text: 'הַ', line: 'sound-ha' }, { text: 'גַּג', line: 'word-roof' }],
    say: { blue: 'read-words', orange: 'which-word' } }),
  write({ picture: 'pot', line: 'word-pot', letters: ['ר', 'ס', 'ה', 'י'], answer: ['ס', 'י', 'ר'], newLetters: ['ס', 'י', 'ר'] })
];

const PARK_2 = [
  story({
    pictures: ['picnic-1', 'picnic-2', 'picnic-3'], extra: 'picnic-x', listenerSees: ['picnic-2', 'picnic-1', 'picnic-3', 'picnic-x'], model: 'model-picnic',
    help: {
      'picnic-1': [{ line: 'word-blanket', x: 30, y: 114 }, { line: 'word-food', x: 70, y: 100 }, { line: 'word-girl', x: 122, y: 66 }, { line: 'word-tree', x: 204, y: 60 }],
      'picnic-2': [{ line: 'word-rain', x: 78, y: 40 }, { line: 'word-under', x: 176, y: 40 }, { line: 'word-food', x: 70, y: 100 }, { line: 'word-dog', x: 130, y: 96 }, { line: 'word-tree', x: 216, y: 44 }],
      'picnic-3': [{ line: 'word-dog', x: 88, y: 106 }, { line: 'word-sleeping', x: 118, y: 72 }, { line: 'word-blanket', x: 30, y: 114 }, { line: 'word-plate', x: 50, y: 96 }, { line: 'word-sun', x: 26, y: 20 }]
    }
  }),
  describe({
    answer: 'bench-reads-tree-ball', listenerSees: ['bench-tree-ball', 'bench-reads-tree', 'bench-ball', 'bench-reads-ball', 'bench-reads-tree-ball', 'bench-reads'], model: 'model-bench-reads-tree-ball',
    almost: { 'bench-tree-ball': 'ask-boy-does', 'bench-ball': 'ask-boy-does', 'bench-reads-ball': 'ask-where-dog', 'bench-reads': 'ask-where-dog', 'bench-reads-tree': 'ask-girl-holds' },
    help: {
      'bench-reads-tree-ball': [{ line: 'word-boy', x: 115, y: 38 }, { line: 'word-book', x: 115, y: 72 }, { line: 'word-bench', x: 148, y: 90 }, { line: 'word-tree', x: 32, y: 60 }, { line: 'word-beside', x: 50, y: 92 }, { line: 'word-dog', x: 16, y: 112 }, { line: 'word-sleeping', x: 38, y: 114 }, { line: 'word-girl', x: 193, y: 50 }, { line: 'word-ball', x: 193, y: 88 }]
    }
  }),
  differences({
    sees: { blue: 'playground-c', orange: 'playground-d' },
    places: [
      { id: 'sun', name: 'השמיים', x: 62, y: 14, area: [54, 2, 46, 46], same: false },
      { id: 'sky', name: 'באוויר', x: 152, y: 18, area: [104, 2, 62, 66], same: true },
      { id: 'tree', name: 'העץ', x: 206, y: 120, area: [172, 2, 66, 126], same: false },
      { id: 'slide', name: 'המגלשה', x: 62, y: 120, area: [2, 2, 50, 126], same: true },
      { id: 'pond', name: 'האגם', x: 136, y: 122, area: [96, 72, 72, 56], same: false }
    ],
    help: {
      'playground-c': [{ line: 'word-sun', x: 80, y: 20 }, { line: 'word-kite', x: 124, y: 22 }, { line: 'word-cat', x: 38, y: 46 }, { line: 'word-slide', x: 66, y: 88 }, { line: 'word-apples', x: 204, y: 40 }, { line: 'word-tree', x: 204, y: 92 }, { line: 'word-duck', x: 138, y: 92 }, { line: 'word-lake', x: 114, y: 112 }],
      'playground-d': [{ line: 'word-rain', x: 82, y: 34 }, { line: 'word-kite', x: 124, y: 22 }, { line: 'word-cat', x: 38, y: 46 }, { line: 'word-slide', x: 66, y: 88 }, { line: 'word-bird', x: 204, y: 14 }, { line: 'word-tree', x: 204, y: 92 }, { line: 'word-boat', x: 138, y: 92 }, { line: 'word-lake', x: 114, y: 112 }]
    }
  }),
  read({ word: 'יָד עַל הַלֵּב', line: 'word-hand-heart', answer: 'hand-heart', listenerSees: ['fish-basket', 'hand-heart', 'fish-roof', 'basket-mountain'], newLetters: ['י', 'ע', 'ב'],
    tiles: [{ text: 'יָד', line: 'word-hand', space: true }, { text: 'עַל', line: 'word-on', space: true }, { text: 'הַ', line: 'sound-ha' }, { text: 'לֵּב', line: 'word-heart' }],
    say: { blue: 'read-words', orange: 'which-word' } }),
  write({ picture: 'book', line: 'word-book', letters: ['פ', 'ר', 'ב', 'ס'], answer: ['ס', 'פ', 'ר'], newLetters: ['ס', 'פ', 'ר'] })
];

// Every station has a place on the screen of one level. Both children choose the same level,
// because the tablets cannot tell each other how a child is doing.
export const STATIONS = [
  { id: 'practice', level: 1, name: 'אימון', picture: 'tell-blue', rounds: PRACTICE },
  { id: 'football', level: 1, name: 'כדורגל', picture: 'ball', rounds: FOOTBALL },
  { id: 'home', level: 1, name: 'בבית', picture: 'house', rounds: HOME },
  { id: 'park', level: 1, name: 'בפארק', picture: 'tree', rounds: PARK },
  { id: 'football-2', level: 2, name: 'כדורגל', picture: 'ball', rounds: FOOTBALL_2 },
  { id: 'home-2', level: 2, name: 'בבית', picture: 'house', rounds: HOME_2 },
  { id: 'park-2', level: 2, name: 'בפארק', picture: 'tree', rounds: PARK_2 }
];

// The words that are written on the screen. The children do not need to read any of them:
// every button also has a drawing, and every instruction is spoken.
export const LABELS = {
  blue: 'כחול', orange: 'כתום',
  whoPlays: 'מי משחק בטאבלט הזה?', firstName: 'שם פרטי, לא חובה',
  help: 'איך אומרים?', repeat: 'עוד פעם', key: 'שמעתי את הציור הסודי', back: 'חזרה',
  hebrewYes: 'היה בעברית', hebrewNo: 'עוד לא',
  same: 'אותו דבר', different: 'שונה',
  next: 'לסיבוב הבא', finish: 'לסיום',
  won: 'ניצחתם ביחד', words: 'המילים של היום', stations: 'לתחנות',
  levels: ['שלב 1', 'שלב 2'], hear: 'לשמוע את המילה', knew: 'ידעתי', notYet: 'עוד לא',
  previousRound: 'לסיבוב הקודם', changeColour: 'להחליף צבע', startOver: 'להתחיל מההתחלה',
  lost: 'להורה: הציור נכון ולא מתקבל? מתחילים מההתחלה בשני הטאבלטים. מחזיקים שתי שניות את הסימן המודגש למעלה.'
};

// What each picture shows, for aria-label and for tests. Never shown on the screen.
export const PICTURE_NAMES = {
  'story-1': 'השוער אוכל בננה וזורק את הקליפה',
  'story-2': 'החלוץ בועט',
  'story-3': 'השוער מחליק והכדור בשער',
  'story-x': 'השוער תופס את הכדור',
  'feed': 'ילדה עם כובע מאכילה את הכלב, החתול ישן',
  'feed-nohat': 'ילדה בלי כובע מאכילה את הכלב, החתול ישן',
  'feed-eats': 'ילדה עם כובע אוכלת, החתול ישן',
  'feed-awake': 'ילדה עם כובע מאכילה את הכלב, החתול ער',
  'park-a': 'פארק: ציפור על העץ, ילד אוכל גלידה, כלב ישן בשער',
  'park-b': 'פארק: חתול מטפס על העץ, ילד קורא ספר, כלב משחק בכדור',
  'fish': 'דג', 'roof': 'גג', 'hand': 'יד', 'page': 'דף',
  'ball': 'כדור', 'dog': 'כלב', 'tree': 'עץ', 'house': 'בית', 'sun': 'שמש', 'cup': 'כוס',
  'bird': 'ציפור', 'cat': 'חתול', 'book': 'ספר', 'icecream': 'גלידה',
  'tell-blue': 'ילד אומר משהו וילדה מקשיבה', 'tell-orange': 'ילדה אומרת משהו וילד מקשיב',
  'cake-1': 'ילדה שמה עוגה על השולחן',
  'cake-2': 'הכלב על השולחן אוכל את העוגה',
  'cake-3': 'הילדה רואה צלחת ריקה והכלב ישן מתחת לשולחן',
  'cake-x': 'הילדה אוכלת מהעוגה בעצמה',
  'living-a': 'סלון: שמש בחלון, חתול ישן על הספה, עוגה על השולחן',
  'living-b': 'סלון: ירח בחלון, כלב ישן על הספה, כוס על השולחן',
  'living-c': 'סלון: ילדה ישנה על הספה, סירה בתמונה, המנורה דולקת',
  'living-d': 'סלון: כלב ישן על הספה, דג בתמונה, המנורה כבויה',
  'tower-1': 'ילד בנה מגדל',
  'tower-2': 'החתול קפץ והמגדל נפל',
  'tower-3': 'הילד בנה מגדל והחתול עומד עליו',
  'tower-x': 'הילד בועט במגדל',
  'balloon-1': 'ילדה מחזיקה בלון',
  'balloon-2': 'הרוח לוקחת את הבלון',
  'balloon-3': 'הבלון תקוע על העץ',
  'balloon-x': 'הילדה נותנת את הבלון לילד',
  'playground-a': 'גן שעשועים: ילדה על המגלשה, ברווז באגם, עפיפון',
  'playground-b': 'גן שעשועים: חתול על המגלשה, סירה באגם, ענן',
  'playground-c': 'גן שעשועים: שמש, ברווז באגם, תפוחים על העץ',
  'playground-d': 'גן שעשועים: גשם, סירה באגם, ציפור על העץ',
  'picnic-1': 'ילד וילדה יושבים על שמיכה עם אוכל',
  'picnic-2': 'גשם, הילדים מתחת לעץ והכלב ליד האוכל',
  'picnic-3': 'הכלב ישן על השמיכה והצלחת ריקה',
  'picnic-x': 'הילדים יושבים בגשם מתחת למטרייה',
  'thief-1': 'כלב נכנס למגרש',
  'thief-2': 'הכלב רץ עם הכדור והחלוץ אחריו',
  'thief-3': 'הכלב והכדור בשער',
  'thief-x': 'השוער מחזיק את הכדור והכלב ישן',
  'park-c': 'פארק: ילד קורא ספר, שמש, ענן אחד',
  'park-d': 'פארק: ילדה קוראת ספר, גשם, שני עננים',
  'basket': 'סל',
  'wave': 'גל',
  'heart': 'לב',
  'mountain': 'הר',
  'mouth': 'פה',
  'flag': 'דגל',
  'pot': 'סיר',
  'fish-basket': 'דג בסל',
  'fish-roof': 'דג על הגג',
  'hand-heart': 'יד על הלב',
  'basket-mountain': 'סל על הר',
  'hide': 'ילד מתחת לשולחן עם ספר, חתול בתוך הקופסה',
  'bench': 'ילד אוכל גלידה, הכלב מתחת לספסל, ילדה עם בלון',
  'hide-ball': 'ילד מתחת לשולחן עם כדור, חתול בתוך הקופסה',
  'bench-ball': 'ילד אוכל גלידה, הכלב מתחת לספסל, ילדה עם כדור',
  'hide-onbox': 'ילד מתחת לשולחן עם ספר, חתול על הקופסה',
  'bench-tree': 'ילד אוכל גלידה, הכלב ליד העץ, ילדה עם בלון',
  'hide-onbox-ball': 'ילד מתחת לשולחן עם כדור, חתול על הקופסה',
  'bench-tree-ball': 'ילד אוכל גלידה, הכלב ליד העץ, ילדה עם כדור',
  'hide-beside': 'ילד ליד השולחן עם ספר, חתול בתוך הקופסה',
  'bench-reads': 'ילד קורא ספר, הכלב מתחת לספסל, ילדה עם בלון',
  'hide-beside-ball': 'ילד ליד השולחן עם כדור, חתול בתוך הקופסה',
  'bench-reads-ball': 'ילד קורא ספר, הכלב מתחת לספסל, ילדה עם כדור',
  'hide-beside-onbox': 'ילד ליד השולחן עם ספר, חתול על הקופסה',
  'bench-reads-tree': 'ילד קורא ספר, הכלב ליד העץ, ילדה עם בלון',
  'hide-beside-onbox-ball': 'ילד ליד השולחן עם כדור, חתול על הקופסה',
  'bench-reads-tree-ball': 'ילד קורא ספר, הכלב ליד העץ, ילדה עם כדור',
  'feed-nohat-eats': 'ילדה בלי כובע אוכלת, החתול ישן',
  'feed-nohat-awake': 'ילדה בלי כובע מאכילה את הכלב, החתול ער',
  'feed-eats-awake': 'ילדה עם כובע אוכלת, החתול ער',
  'feed-nohat-eats-awake': 'ילדה בלי כובע אוכלת, החתול ער',
  'goal': 'גול', 'player-blue': 'ילד בחולצה כחולה', 'player-orange': 'ילדה בשמלה כתומה'
};
