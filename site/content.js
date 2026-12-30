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

export const STATIONS = [
  { id: 'practice', name: 'אימון', picture: 'tell-blue', rounds: PRACTICE },
  { id: 'football', name: 'כדורגל', picture: 'ball', rounds: FOOTBALL },
  { id: 'home', name: 'בבית', picture: 'house', rounds: [] },     // content not written yet
  { id: 'park', name: 'בפארק', picture: 'tree', rounds: [] }      // content not written yet
];

// The words that are written on the screen. The children do not need to read any of them:
// every button also has a drawing, and every instruction is spoken.
export const LABELS = {
  blue: 'כחול', orange: 'כתום',
  whoPlays: 'מי משחק בטאבלט הזה?', firstName: 'שם פרטי, לא חובה',
  help: 'איך אומרים?', repeat: 'עוד פעם', key: 'קיבלתי סיסמה', back: 'חזרה',
  hebrewYes: 'היה בעברית', hebrewNo: 'עוד לא',
  same: 'אותו דבר', different: 'שונה',
  next: 'לסיבוב הבא', finish: 'לסיום',
  won: 'ניצחתם ביחד', words: 'המילים של היום', stations: 'לתחנות',
  previousRound: 'לסיבוב הקודם', changeColour: 'להחליף צבע', startOver: 'להתחיל מההתחלה'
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
  'goal': 'גול', 'player-blue': 'ילד בחולצה כחולה', 'player-orange': 'ילדה בשמלה כתומה'
};
