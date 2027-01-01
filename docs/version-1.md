# Version 1

One station, football, that two children play from start to end on two tablets. The practice, the stations בבית and בפארק, level 2 and the words that return were added later. They use the same rounds, and [later.md](later.md) describes them.

| | Blue | Orange |
| --- | --- | --- |
| Reads | another language, and starts the Hebrew letters from zero | not yet |
| Speaks Hebrew | in full sentences | in full sentences |
| Is addressed as | a boy | a girl |

## Two tablets, no server

Both tablets open the same page and hold the same content. Each one checks only the taps of its own child. They are never connected. The children carry the information between them, in Hebrew.

At the end of a round:

1. The listener gets it right. The listener's tablet shows the goal picture and asks if the other child spoke Hebrew. Yes gives two balls, not yet gives one.
2. It then shows a password, one of six pictures, beside a drawing of one child who tells and one who listens.
3. The child says it aloud: ״שמש״.
4. The speaker presses the key on the other tablet and taps the sun among the six pictures. Every round has one password for one ball and another one for two, so the picture also tells the number of balls.
5. The speaker's tablet plays the full sentence and opens the next round. The listener's tablet has its own button for the next round.

So the speaker cannot move on before the listener has understood, and both tablets show the same score. `site/passwords.js` already works out the passwords from the day and the station, and `tools/check.mjs` tests it.

- After a wrong password the six pictures rest for five seconds, and the tablet says `wrong-blue` or `wrong-orange`. Trying all six is then slower than asking. After three wrong passwords it says `lost`: the children check that both are in the same station and at the same sign, and a parent reads on the screen how to start again. This helps when one tablet still holds a game of another day.
- In the differences round both children speak and both listen. Each tablet shows its own password and asks for the other one. The round is worth the smaller of the two numbers.
- Rounds 4 and 5 are worth one ball each. They have no question about Hebrew.
- The last password stays small in the corner of the listener's tablet during the next round, in case the other child missed it.
- The two children can also be in two countries, during a video call. Nothing changes.

A real connection can be added later without changing the game. Do not add one now.

On the screen and in the spoken lines the password is called ״הציור הסודי״.

## Without the internet

After the game was opened once with the internet, the tablet keeps all of it, also the recordings (`site/sw.js`). A new version is loaded in the background and shows at the next opening, or at once if nobody plays. The Hebrew voice must be installed on the tablet itself. The page for the recordings always needs the internet.

`node tools/offline.mjs` must run after every change in `site/`. It writes the list of the files and the version. Without it the tablets stay on the old game, and `tools/check.mjs` says so.

## Screens

**Setup, once.** Two large figures, blue and orange. A parent taps one, and the tablet remembers it. There is an optional field for a first name. The name stays on this tablet and takes the place of כחול or כתום in the top bar.

**Stations.** Large pictures from `STATIONS`. The first one is a practice of two short rounds, in which each child tells once and listens once. A button in the top bar changes the colour of the tablet. Two buttons above the pictures choose the level. Both children choose the same level and tap the same picture.

**A round.** The top bar has the colour of the player. It shows the name, five signs for the five rounds (circle, triangle, square, star, heart) with the current one lit, the balls so far out of eight, and a button that repeats the instruction. The signs let two children who cannot read see that they are in the same round.

| `kind` | The speaker's tablet | The listener's tablet |
| --- | --- | --- |
| `order` | Three numbered pictures. Help button, key button. | Four pictures. A tap gives a picture the next number, a second tap takes it away. The third number checks the order. |
| `choose` | One large picture. Help button, key button. | Four pictures. One tap checks. |
| `compare` | Both tablets: the park, with a mark beside each of the five places. A tap on a place opens two buttons, same (two equal shapes) and different (two different shapes). The tablet also says them. After the fifth answer it checks all five. Help button. | |
| `read` | The word in large letters. A tap on a tile plays its sound. Under it the alphabet, with the new letters lit. Key button. | Four pictures. One tap checks. |
| `write` | One picture. Key button. | Empty boxes and letter tiles. Each tap is checked at once. Under them the same alphabet. |

**The end.** ״ניצחתם ביחד״, the balls, and the words of today: every word that was opened with the help button on this tablet, and the two words that were read and written. A tap on a word plays it. One button leads back to the stations.

**For a parent.** Holding the current sign for two seconds opens a small menu: previous round, next round, change colour, start over. There are no other settings.

## When the answer is not right

No red cross, no lost balls, no limit on attempts. The tablet of the listener sends the children back to talking.

- `order`: say `almost-extra` if the picture that does not belong was chosen, and `almost-order` in any other case. The first time all numbers disappear, so the story has to be told again. From the second time on, the numbers that stand in the right place stay.
- `choose`: say the hint of the picture that was tapped. Each hint names the thing to ask about, not the answer. The four pictures rest for five seconds, so that there is time to ask.
- `compare`: say `almost-compare`. The answers stay and can be changed. From the second time on, one wrong place pulses.
- `read`: say `almost-read`, and rest like `choose`.
- `write`: say `almost-first` or `almost-last`, by the position of the letter.

## The button ״איך אומרים?״

It is on the tablet of the speaker, and on both tablets in the differences round. A press shows round marks on the pictures, at the points in `help`. A tap on a mark says the word and shows it large, with nikud, for four seconds. The word joins the words of today on this tablet. A second press hides the marks.

A missing word never stops the game, and using the button costs nothing.

## Sound

- A key in `RECORDED` plays `audio/<key>.mp3`. Load the files of a station when it opens.
- An instruction without a recording is read by the Hebrew voice of the tablet, if it has one (`speechSynthesis`, `he-IL`). Check this on a real tablet.
- A word or a full sentence without a recording is read by the same voice, until the parents record it. The children copy what they hear, so the recordings are still worth making. The sound of a single letter stays silent without a recording, because the voice would say the name of the letter.
- The full sentence plays only on the tablet of the child who spoke. Two tablets in one room would echo.
- An instruction plays once, when its round opens. The first time in a game that a child is the speaker, `wait-blue` or `wait-orange` follows it on that tablet.
- After the goal, the tablet of the listener says `goal`, then `judge-blue` or `judge-orange`, then `give-blue` or `give-orange`. After a press on the key, the tablet of the speaker says `take-blue` or `take-orange`, and after three wrong pictures `lost`. The colour in a key is the tablet that says it. The end screen says `end`.
- The goal is a short cheer made with Web Audio, and the line `goal`.
- Browsers allow sound only after a tap. The tap on a station is that tap.

**When recordings arrive.** The parents record on `site/record.html`, one line at a time, and send one zip file in which every file has its key as a name. `node tools/recordings.mjs <file>` cuts the silence, gives all lines the same volume, saves them as mp3 and writes `RECORDED` again. A later file adds to the earlier ones. If a parent sends one long recording instead, cut it at the silences and compare the number of pieces with the number of lines. If they are not equal, ask again. Do not guess.

## What stays on the tablet

Only `localStorage`, and nothing is ever sent: `hft.player`, `hft.name`, `hft.game` (day, station, round, the step inside the round, the balls of each round, the last password, the words that return in this game), so that a reload returns to the same place, `hft.level`, and `hft.words` (key, how many times, last day, and when the word returns). The game must also work when the storage is empty or blocked.

## Look

The pictures in [design](../design) show the demo that the parents approved. Keep its colours, its rounded pictures and its calm white surface. The dark frame around each tablet belongs to the demo only.

| Use | Colour |
| --- | --- |
| Text, frames, dark buttons | `#1B1F3B` |
| Blue player, with white text | `#2459E0` |
| Orange player, with dark text | `#FF8A3D` |
| The one thing to press now | `#E0245E` |
| Background of setup, stations and end | `#FFC93C` |
| Help button | `#E8ECF8` |
| A word that was opened | `#FFF0C2` |
| Letter tile, and the same tile after a tap | `#EEF1FA`, `#FFE08A` |

- Rubik for text, Noto Sans Hebrew at weight 600 for every word with nikud. Serve both from `site/fonts`, not from Google.
- Right to left. The pictures and the order of the shapes inside them are never mirrored.
- Everything fits without scrolling at 1280 by 800 and at 800 by 1280. A touch target is at least 64 pixels.
- A manifest with `display: fullscreen`, so that the page can be added to the home screen and open without the browser around it. A wake lock during a round, so that the tablet does not go dark while a child is talking.
- Motion is small, and off under `prefers-reduced-motion`.

## Where version 1 differs from the demo

1. The demo connected the tablets with three pictures at the start. There is no connection now, only a password at the end of each round.
2. In the demo one tap on a place that differs was enough. Three quick taps would then win without a word. Now there are five places, and the child says for each one if it is the same or different.
3. After a mistake the demo showed both sides next to each other. Each tablet now knows only its own side, so it gives a hint and the children talk again.
4. The help button of the demo gave one fixed word. Now the child taps the thing in the picture.
5. Points are now balls, so that a child who does not read can count them.

## Done means

- [x] Two browser windows, one blue and one orange, play the whole station with real taps and both end with eight balls.
- [x] The same with wrong answers in every round: the extra picture, a wrong order, each of the three wrong pictures with its own hint, a wrong place, a wrong word, both wrong letters, a wrong password.
- [x] A game in which one child was not speaking Hebrew ends with the same score on both tablets.
- [x] A reload in the middle of any round returns to that round.
- [x] Both sizes, wide and tall, with a screenshot of every screen that you have looked at.
- [x] With no recordings at all, nothing is stuck and nothing is an error.
- [x] The network log shows no request to any other address.
- [x] `node tools/check.mjs` passes.
- [ ] Then a real try on the two real tablets: sound, Hebrew voice, full screen, wake lock.

`node tools/play.mjs` repeats everything above that does not need a real tablet.

## Not in version 1

A server, accounts, a connection between the tablets, speech recognition, a score for speech, levels 2 and 3, words that return in the next game, recorded stories, the other stations, a service worker. See [later.md](later.md).

## Putting it online

`wrangler.jsonc` is ready: Cloudflare serves the folder `site` as it is, with no build step. The owner connects it once, in the Cloudflare dashboard: Workers & Pages, Create application, GitHub, only this repository, Save and Deploy. After that, every push to `main` goes online by itself. The name in the dashboard must be the same as the name in `wrangler.jsonc`.

GitHub Pages is not an option here. The owner's account already has a site with its own domain, and a project site would appear under that domain.

The address is open to anyone who has it. Keep `<meta name="robots" content="noindex">` in the page, and never put names, ages or pictures of the children in it.
