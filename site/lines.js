// Every line that is said aloud, in the order in which the parents record them.
// The key is also the file name: audio/<key>.mp3
//
// Blue is addressed as a boy and orange as a girl. "Blue hears" and "orange hears"
// say on whose tablet the line is played.
//
// docs/recordings.md repeats this list for reading aloud. Change both together.

export const LINES = {
  // ---------- 1. words, played by the button "איך אומרים?" ----------
  'word-keeper': 'שׁוֹעֵר',
  'word-banana': 'בָּנָנָה',
  'word-peel': 'קְלִפָּה',
  'word-threw': 'זָרַק',
  'word-striker': 'חָלוּץ',
  'word-ball': 'כַּדּוּר',
  'word-kicked': 'בָּעַט',
  'word-slipped': 'הֶחְלִיק',
  'word-goal': 'שַׁעַר',
  'word-hat': 'כּוֹבַע',
  'word-feeding': 'מַאֲכִילָה',
  'word-dog': 'כֶּלֶב',
  'word-cat': 'חָתוּל',
  'word-sleeping': 'יָשֵׁן',
  'word-chair': 'כִּסֵּא',
  'word-bench': 'סַפְסָל',
  'word-icecream': 'גְּלִידָה',
  'word-book': 'סֵפֶר',
  'word-bird': 'צִפּוֹר',
  'word-climbing': 'מְטַפֵּס',
  'word-tree': 'עֵץ',
  'word-cloud': 'עָנָן',
  'word-sun': 'שֶׁמֶשׁ',

  // the sounds, not the names of the letters
  'sound-da': 'דָה',
  'sound-g': 'ג',

  // the word that was read and the word that was written, for the end screen
  'word-fish': 'דָּג',
  'word-hand': 'יָד',

  // ---------- 2. the full sentences at the end of a round ----------
  'model-story': 'השוער אכל בננה וזרק את הקליפה על הדשא. כשהחלוץ בעט, השוער החליק עליה והכדור נכנס לשער.',
  'model-feed': 'הילדה עם הכובע הצהוב מאכילה את הכלב, והחתול ישן על הכיסא.',

  // ---------- 3. instructions ----------
  // round 1, the story
  'tell-story': 'ספר לה מה קרה בשלוש התמונות, לפי הסדר.',                                            // blue hears
  'listen-story': 'תקשיבי לסיפור שלו, ותלחצי על שלוש תמונות לפי הסדר. תמונה אחת לא שייכת.',        // orange hears
  'almost-order': 'הסדר התבלבל. תבקשי ממנו לספר שוב.',                                               // orange hears
  'almost-extra': 'אחת התמונות לא הייתה בסיפור שלו. תבקשי ממנו לספר שוב.',                          // orange hears

  // round 2, the description
  'tell-feed': 'ספרי לו בדיוק מה את רואה. אצלו יש ארבע תמונות דומות.',                               // orange hears
  'listen-feed': 'היא רואה רק אחת מהתמונות האלה. תקשיב לה, תשאל אותה, ותבחר.',                      // blue hears
  'ask-hat': 'כמעט. תשאל אותה מה יש לילדה על הראש.',                                                 // blue hears
  'ask-eats': 'כמעט. תשאל אותה מי אוכל.',                                                            // blue hears
  'ask-cat': 'כמעט. תשאל אותה מה החתול עושה.',                                                       // blue hears

  // round 3, the differences: both hear
  'compare': 'לשניכם יש כמעט אותו פארק. תשאלו אחד את השנייה מה יש בכל מקום, ותסמנו: אותו דבר, או שונה.',
  'same': 'אותו דבר',
  'different': 'שונה',
  'almost-compare': 'משהו לא מתאים. תשאלו שוב.',

  // rounds 4 and 5, reading and writing
  'read-word': 'תקרא לה את המילה. אם נתקעת, תלחץ על אות ותשמע את הצליל שלה.',                       // blue hears
  'which-word': 'מה הוא קרא? תלחצי על התמונה.',                                                      // orange hears
  'almost-read': 'זה לא זה. תבקשי ממנו לקרוא שוב.',                                                  // orange hears
  'say-picture': 'תגידי לו מה את רואה.',                                                             // orange hears
  'write-word': 'תקשיב לה, ותכתוב את המילה מהאותיות.',                                               // blue hears
  'almost-first': 'לא האות הזאת. מה שומעים בהתחלה?',                                                 // blue hears
  'almost-last': 'לא האות הזאת. מה שומעים בסוף?',                                                    // blue hears

  // the practice
  'say-picture-blue': 'תגיד לה מה אתה רואה.', // blue hears
  'which-picture-orange': 'מה הוא אמר? תלחצי על התמונה.', // orange hears
  'which-picture-blue': 'מה היא אמרה? תלחץ על התמונה.', // blue hears
  'almost-picture-orange': 'זה לא זה. תבקשי ממנו להגיד שוב.', // orange hears
  'almost-picture-blue': 'זה לא זה. תבקש ממנה להגיד שוב.', // blue hears

  // ---------- 4. the password, and the end ----------
  'goal': 'גול!',
  'judge-orange': 'הוא דיבר בעברית?',                                                                // orange hears
  'judge-blue': 'היא דיברה בעברית?',                                                                 // blue hears
  'give-orange': 'תגידי לו את הסיסמה, וכמה כדורים קיבלתם.',                                          // orange hears
  'give-blue': 'תגיד לה את הסיסמה, וכמה כדורים קיבלתם.',                                             // blue hears
  'wait-orange': 'כשהוא יצליח, הוא יגיד לך סיסמה. אז תלחצי על המפתח.',                               // orange hears
  'wait-blue': 'כשהיא תצליח, היא תגיד לך סיסמה. אז תלחץ על המפתח.',                                  // blue hears
  'take-orange': 'מה הסיסמה שהוא אמר?',                                                              // orange hears
  'take-blue': 'מה הסיסמה שהיא אמרה?',                                                               // blue hears
  'balls': 'כמה כדורים?',
  'wrong-orange': 'זו לא הסיסמה. תבקשי ממנו להגיד שוב.',                                             // orange hears
  'wrong-blue': 'זו לא הסיסמה. תבקש ממנה להגיד שוב.',                                                // blue hears
  'end': 'ניצחתם ביחד! אלה המילים של היום.'
};

// Keys that already have a file in site/audio. Empty until the parents record.
export const RECORDED = [];
