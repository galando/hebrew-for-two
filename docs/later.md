# After version 1

The direction that the parents agreed to. The numbers are a proposal and not a research finding, so change them when the children show otherwise.

## Built already

**Three stations at two levels.** Football, at home and in the park. Level 2 has a story and a description with a reason and a contrast, a description with six pictures and not four, two words to read together, and words of three letters to write. Level 3 is not written.

**Both children choose the level together,** on the screen of the stations. The plan below was that each child moves up alone, but the tablets are not connected, so one tablet cannot know the level of the other child, and the pictures of a round must fit on both.

**Words that return.** A word that a child opens with the help button is saved on that tablet. At the start of the next game, before the first round in which this child speaks, the tablet shows the picture with a ring around the thing. The child says the word to the other child, then presses to hear it, and then says if it was right.

- Right: the word returns after three days, then after a week, and then it is learned.
- Not yet: the word returns in the next game.
- At most three words in a game, the longest waiting first. None in the practice.
- This gives no balls. The other child is listening then anyway, so nobody waits in front of an empty screen.

## Still ahead

**First, one question.** Did they ask to play again on their own? If after three weeks they do not ask, fix the game before adding content.

## The route: 18 stations

Six topics at three levels: כדורגל, בבית, בפארק, בבית הספר, משפחה וחגים, נסיעה לישראל. All topics come at level 1 first and return at the next level, so the words repeat while the sentences grow.

| Part | What is in it | Size |
| --- | --- | --- |
| Round | one child speaks, the other listens and chooses, and at the end the full sentence plays | 2 to 3 minutes |
| Game | the words that were missing last time, then story, description, differences, reading | about 10 minutes |
| Station | one topic at one level | 2 different games |

## Three levels, speaking and reading apart

| Level | Orange speaks | Blue speaks | Blue reads |
| --- | --- | --- | --- |
| 1 | who, what, which: ״הילדה עם הכובע הצהוב מאכילה את הכלב, והחתול ישן על הכיסא״ | time and result: ״כשהחלוץ בעט, השוער החליק על הקליפה והכדור נכנס לשער״ | three letters, short words: דָּג, גַּג, יָד |
| 2 | reason and contrast: ״היא מאכילה אותו כי הוא רעב, אבל החתול לא התעורר״ | a sentence inside a sentence: ״השוער החליק על קליפה שהוא זרק בעצמו״ | two words together: הַדָּג בַּיָּם |
| 3 | a short story in order: ״קודם הכלב אכל הכול, ואחר כך הוא ברח לה עם הכובע״ | what would have happened: ״אם הוא היה זורק אותה לפח, הוא לא היה מחליק״ | a whole instruction with nikud, and later without |

- A child moves up after three games without help. Each child moves separately, and a round has the level of the child who speaks.
- Reading is its own track in four steps: all 22 letters with one vowel, three new letters in every game; the other vowels and the final letters; sentences with nikud; no nikud, and writing.
- A missing word returns in the next game, after three days and after a week. The child tries to say it before hearing it.
- There are always two players. When one child is not there, a parent takes the second tablet, or a grandparent plays from a phone during a video call.

## Writing a new station

1. Choose sentences that the children can almost say, and draw pictures that only the right sentence tells apart.
2. The four pictures of a description differ in one detail each. A lazy description must fit at least two of them.
3. Each wrong picture has a hint that names the thing to ask about, and not the answer.
4. The differences round has places that are the same and places that differ.
5. Draw in `pictures.js`, put the content in `content.js`, the lines in `lines.js` and in `recordings.md`, and run `node tools/check.mjs`. Look at every new picture at the size of a tablet.

Good pairs to build pictures from:

| Practice | Pictures to tell apart |
| --- | --- |
| Gender and number | הילד קופץ, הילדה קופצת, הילדים קופצים, הילדות קופצות |
| Verb patterns | הילדה שברה את הכוס, הכוס נשברה |
| Verb patterns | הוא לובש מעיל, הוא מתלבש, הוא מלביש את הבובה |
| Prepositions | הכדור על הכיסא, מתחת לכיסא, מאחורי הכיסא |
