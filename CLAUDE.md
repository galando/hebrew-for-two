# Hebrew for two

A game for two siblings on two tablets. One child sees something and tells it in Hebrew. The other one listens and chooses. Neither sees the other screen, and the pictures are almost identical, so one word is never enough.

Parents are making it for their own children, who hear Hebrew at home and speak another language with each other. It is not a product. Build the simplest thing that works.

## Where things stand

Version 1 is built and online at https://hebrew-for-two.galando.workers.dev/: a short practice, three stations (football, at home, in the park) at two levels, and words that return. [docs/version-1.md](docs/version-1.md) describes the screens, and [docs/later.md](docs/later.md) what was added after it. Every merge to `main` goes online by itself. All the lines are recorded. A new recording of a single line replaces the old one. Still open: a whole game of the children on the two real tablets.

| File | What it is |
| --- | --- |
| `docs/version-1.md` | what version 1 is, screen by screen, and what is still open |
| `site/app.js` | which screen is shown and what comes after it: setup, stations, passwords, end, the menu for a parent |
| `site/rounds.js` | the five kinds of rounds and the help button |
| `site/sound.js` | recordings, the Hebrew voice of the tablet, the cheer |
| `site/state.js`, `site/screen.js`, `site/icons.js`, `site/style.css` | what the tablet remembers, small helpers, small drawings, the look |
| `site/content.js` | the stations: rounds, answers, hints, button texts |
| `site/lines.js` | every line that is said aloud |
| `site/pictures.js` | all the drawings, as code |
| `site/passwords.js` | how the two tablets stay together without a server |
| `site/sw.js`, `tools/offline.mjs` | the game without the internet, and the tool that writes its list of files and its version |
| `tools/check.mjs` | checks the content |
| `tools/play.mjs` | plays whole games on two tablets with real taps, also with mistakes and reloads |
| `design/` | the demo that the parents approved, and all the drawings on one sheet |
| `site/record.html`, `site/record.js` | the page on which the parents record the lines, not part of the game |
| `tools/recordings.mjs` | puts the file from that page into the game |
| `docs/recordings.md` | the list that the parents read aloud, in Hebrew |
| `docs/later.md` | the words that return, levels, more stations, and how to write one |
| `docs/why.md` | the research behind the rules |

## Rules that hold

1. **No server.** No accounts, no database, no connection between the tablets, no analytics, no requests to other addresses. Supabase was considered and dropped, because the password at the end of each round does its work.
2. **Every round needs both children**, and neither can finish it without the other speaking Hebrew.
3. **The app never listens to the children and never scores their speech.** The child who listens is the judge.
4. **Everything is spoken in Hebrew.** The younger child cannot read. The only thing that must be read is the word in the reading round.
5. **A mistake sends the children back to talking.** No red cross, no lost points, no limit on attempts, no clock.
6. **The full sentence plays only on the tablet of the child who spoke.** Two tablets in one room would echo.
7. **The children copy what they hear.** Words and full sentences come from the parents' recordings. The owner decided that until a line is recorded, the Hebrew voice of the tablet reads it. A recording always replaces it.
8. **This repository is public.** No names, ages, photos or voices of the children, and nothing about the family. In the code the players are `blue` and `orange`.

## How to work here

- Plain HTML, CSS and JavaScript modules in `site/`. No framework, no build step, nothing to install.
- See it: `python3 -m http.server 8000 -d site`. Check the content: `node tools/check.mjs`. Play it: `node tools/play.mjs <folder for screenshots>`, about a minute, needs Playwright.
- After every change in `site/` run `node tools/offline.mjs`. Without it the tablets stay on the old version.
- Test with two browser windows, one for each colour, with real taps, in both sizes and with wrong answers too. Look at the screenshots yourself before you say that it works.
- The pictures of one round differ in a single detail. After any change to a drawing, look at it at full size.
- Hebrew text uses ״ for quotation marks and only the short hyphen. Read every nikud mark again before you commit it.
- English text in this repository has no dashes and no contractions.
- The owner writes in Hebrew, often from a phone. Answer in Hebrew, briefly, with the result first.
