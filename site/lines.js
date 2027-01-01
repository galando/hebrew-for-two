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
  'give-orange': 'תגידי לו מה הציור הסודי.',                                          // orange hears
  'give-blue': 'תגיד לה מה הציור הסודי.',                                             // blue hears
  'wait-orange': 'כשהוא יצליח, הוא יגיד לך ציור סודי. אז תלחצי על המפתח.',                               // orange hears
  'wait-blue': 'כשהיא תצליח, היא תגיד לך ציור סודי. אז תלחץ על המפתח.',                                  // blue hears
  'take-orange': 'איזה ציור סודי הוא אמר?',                                                              // orange hears
  'take-blue': 'איזה ציור סודי היא אמרה?',                                                               // blue hears
  'lost': 'תבדקו ששניכם באותה תחנה ובאותו סימן. אם כן, תקראו להורה.',
  'wrong-orange': 'זה לא הציור הסודי. תבקשי ממנו להגיד שוב.',                                             // orange hears
  'wrong-blue': 'זה לא הציור הסודי. תבקש ממנה להגיד שוב.',                                                // blue hears
  'end': 'ניצחתם ביחד! אלה המילים של היום.',

  // ---------- 5. at home: words and full sentences ----------
  'word-girl': 'יַלְדָּה',
  'word-put': 'שָׂמָה',
  'word-cake': 'עוּגָה',
  'word-table': 'שֻׁלְחָן',
  'word-jumped': 'קָפַץ',
  'word-ate': 'אָכַל',
  'word-plate': 'צַלַּחַת',
  'word-empty': 'רֵיקָה',
  'word-boy': 'יֶלֶד',
  'word-under': 'מִתַּחַת',
  'word-inside': 'בְּתוֹךְ',
  'word-box': 'קֻפְסָה',
  'word-moon': 'יָרֵחַ',
  'word-boat': 'סִירָה',
  'word-sofa': 'סַפָּה',
  'word-lamp': 'מְנוֹרָה',
  'word-cup': 'כּוֹס',
  'sound-sa': 'סָה',
  'sound-l': 'ל',
  'word-basket': 'סַל',
  'word-heart': 'לֵב',
  'model-cake': 'הילדה שמה עוגה על השולחן. כשהיא יצאה מהחדר, הכלב קפץ על השולחן ואכל הכול, וכשהיא חזרה נשארה רק צלחת ריקה.',
  'model-hide': 'הילד יושב מתחת לשולחן וקורא ספר, והחתול יושב בתוך הקופסה.',

  // ---------- 6. in the park: words and full sentences ----------
  'word-holding': 'מַחְזִיקָה',
  'word-balloon': 'בָּלוֹן',
  'word-wind': 'רוּחַ',
  'word-flew': 'עָף',
  'word-stuck': 'נִתְקַע',
  'word-sad': 'עֲצוּבָה',
  'word-kite': 'עֲפִיפוֹן',
  'word-slide': 'מַגְלֵשָׁה',
  'word-apples': 'תַּפּוּחִים',
  'word-duck': 'בַּרְוָז',
  'word-lake': 'אֲגַם',
  'sound-ha': 'הָה',
  'sound-r': 'ר',
  'word-mountain': 'הַר',
  'word-mouth': 'פֶּה',
  'model-balloon': 'הילדה החזיקה בלון אדום. כשהרוח נשבה, הבלון ברח לה מהיד ונתקע על העץ.',
  'model-bench': 'הילד שיושב על הספסל אוכל גלידה, הכלב ישן מתחת לספסל, והילדה מחזיקה בלון.',

  // ---------- 7. level 2: words and full sentences ----------
  'word-entered': 'נִכְנַס',
  'word-stole': 'חָטַף',
  'word-ran': 'רָץ',
  'word-eating': 'אוֹכֶלֶת',
  'word-rain': 'גֶּשֶׁם',
  'word-built': 'בָּנָה',
  'word-tower': 'מִגְדָּל',
  'word-blocks': 'קֻבִּיּוֹת',
  'word-fell': 'נָפַל',
  'word-on': 'עַל',
  'word-beside': 'לְיַד',
  'word-blanket': 'שְׂמִיכָה',
  'word-food': 'אֹכֶל',
  'sound-ba': 'בָּה',
  'word-roof': 'גַּג',
  'word-fish-basket': 'הַדָּג בַּסַּל',
  'word-fish-roof': 'דָּג עַל הַגַּג',
  'word-hand-heart': 'יָד עַל הַלֵּב',
  'word-flag': 'דֶּגֶל',
  'word-pot': 'סִיר',
  'model-thief': 'הכלב שנכנס למגרש חטף לחלוץ את הכדור. החלוץ רץ אחריו, אבל הכלב הגיע עם הכדור עד השער, והשוער לא הצליח לעצור אותו.',
  'model-feed-nohat-eats-awake': 'הילדה בלי הכובע אוכלת בעצמה ולא נותנת לכלב, למרות שהוא רעב, והחתול כבר לא ישן.',
  'model-tower': 'הילד בנה מגדל גבוה, אבל החתול שקפץ עליו הפיל הכול. הילד לא כעס, כי החתול רק רצה לשחק, והוא בנה לו מגדל חדש.',
  'model-hide-beside-onbox-ball': 'הילד לא יושב מתחת לשולחן אלא לידו, ומחזיק כדור, והחתול עומד על הקופסה כי היא סגורה.',
  'model-picnic': 'הילדים ישבו לאכול בפארק, אבל כשהתחיל לרדת גשם הם רצו אל מתחת לעץ. הכלב, שנשאר ליד השמיכה, אכל להם את כל האוכל.',
  'model-bench-reads-tree-ball': 'לילדה יש כדור, אבל אין לה עם מי לשחק, כי הילד קורא ספר והכלב ישן ליד העץ.',

  // ---------- 8. more instructions ----------
  'compare-picture': 'לשניכם יש כמעט אותה תמונה. תשאלו אחד את השנייה מה יש בכל מקום, ותסמנו: אותו דבר, או שונה.',
  'ask-where-boy': 'כמעט. תשאל אותה איפה הילד יושב.',
  'ask-where-cat': 'כמעט. תשאל אותה איפה החתול.',
  'ask-boy-holds': 'כמעט. תשאל אותה מה הילד מחזיק.',
  'ask-boy-does': 'כמעט. תשאל אותה מה הילד עושה.',
  'ask-where-dog': 'כמעט. תשאל אותה איפה הכלב ישן.',
  'ask-girl-holds': 'כמעט. תשאל אותה מה הילדה מחזיקה.',
  'tell-many': 'ספרי לו בדיוק מה את רואה. אצלו יש שש תמונות דומות.',
  'listen-many': 'היא רואה רק אחת מהתמונות האלה. תקשיב לה, תשאל אותה, ותבחר.',
  'read-words': 'תקרא לה את המילים. אם נתקעת, תלחץ עליהן ותשמע.',
  'almost-middle': 'לא האות הזאת. מה שומעים באמצע?',
  'recall-blue': 'איך אומרים את זה? תגיד לה, ואחר כך תלחץ ותשמע את המילה.',
  'recall-orange': 'איך אומרים את זה? תגידי לו, ואחר כך תלחצי ותשמעי את המילה.',
  'recall-check': 'זאת המילה שאמרתם?'
};

// Keys that already have a file in site/audio. Empty until the parents record.
export const RECORDED = [
  'word-keeper',
  'word-banana',
  'word-peel',
  'word-threw',
  'word-striker',
  'word-ball',
  'word-kicked',
  'word-slipped',
  'word-goal',
  'word-hat',
  'word-feeding',
  'word-dog',
  'word-cat',
  'word-sleeping',
  'word-chair',
  'word-bench',
  'word-icecream',
  'word-book',
  'word-bird',
  'word-climbing',
  'word-tree',
  'word-cloud',
  'word-sun',
  'sound-da',
  'sound-g',
  'word-fish',
  'word-hand',
  'model-story',
  'model-feed',
  'tell-story',
  'listen-story',
  'almost-order',
  'almost-extra',
  'tell-feed',
  'listen-feed',
  'ask-hat',
  'ask-eats',
  'ask-cat',
  'compare',
  'same',
  'different',
  'almost-compare',
  'read-word',
  'which-word',
  'almost-read',
  'say-picture',
  'write-word',
  'almost-first',
  'almost-last',
  'say-picture-blue',
  'which-picture-orange',
  'which-picture-blue',
  'almost-picture-orange',
  'almost-picture-blue',
  'goal',
  'judge-orange',
  'judge-blue',
  'give-orange',
  'give-blue',
  'wait-orange',
  'wait-blue',
  'take-orange',
  'take-blue',
  'lost',
  'wrong-orange',
  'wrong-blue',
  'end',
  'word-girl',
  'word-put',
  'word-cake',
  'word-table',
  'word-jumped',
  'word-ate',
  'word-plate',
  'word-empty',
  'word-boy',
  'word-under',
  'word-inside',
  'word-box',
  'word-moon',
  'word-boat',
  'word-sofa',
  'word-lamp',
  'word-cup',
  'sound-sa',
  'sound-l',
  'word-basket',
  'word-heart',
  'model-cake',
  'model-hide',
  'word-holding',
  'word-balloon',
  'word-wind',
  'word-flew',
  'word-stuck',
  'word-sad',
  'word-kite',
  'word-slide',
  'word-apples',
  'word-duck',
  'word-lake',
  'sound-ha',
  'sound-r',
  'word-mountain',
  'word-mouth',
  'model-balloon',
  'model-bench',
  'word-entered',
  'word-stole',
  'word-ran',
  'word-eating',
  'word-rain',
  'word-built',
  'word-tower',
  'word-blocks',
  'word-fell',
  'word-on',
  'word-beside',
  'word-blanket',
  'word-food',
  'sound-ba',
  'word-roof',
  'word-fish-basket',
  'word-fish-roof',
  'word-hand-heart',
  'word-flag',
  'word-pot',
  'model-thief',
  'model-feed-nohat-eats-awake',
  'model-tower',
  'model-hide-beside-onbox-ball',
  'model-picnic',
  'model-bench-reads-tree-ball',
  'compare-picture',
  'ask-where-boy',
  'ask-where-cat',
  'ask-boy-holds',
  'ask-boy-does',
  'ask-where-dog',
  'ask-girl-holds',
  'tell-many',
  'listen-many',
  'read-words',
  'almost-middle',
  'recall-blue',
  'recall-orange',
  'recall-check'
];
