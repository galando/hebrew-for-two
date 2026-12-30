# Hebrew for two

A game for two siblings on two tablets, for families who speak Hebrew at home in a country where the children speak another language with each other.

One child sees something and tells it in Hebrew. The other one listens and chooses. Neither sees the other screen, and the pictures are almost identical, so one word is never enough.

![Two tablets. The girl on the orange one describes a picture, and the blue one shows four pictures that differ in one detail each](design/2-describe.png)

- **The children do the talking.** The app never listens to them and never scores their speech.
- **No server.** Each tablet checks its own child. At the end of a round one child sees a password as a picture and says it in Hebrew, and that opens the next round on the other tablet.
- **The voices are the parents' own.** A missing word is one tap away, in a voice from home.

**Status:** the first station can be played from start to end. The recordings of the parents are still missing, so the words and the full sentences are only shown.

| Read | For |
| --- | --- |
| [What version 1 does](docs/version-1.md) | how the game works |
| [מה מקליטים](docs/recordings.md) | the parents |
| [What comes later](docs/later.md) | levels and more stations |
| [Why it is built this way](docs/why.md) | the research |

To look at the page on a computer: `python3 -m http.server 8000 -d site`. To check the content: `node tools/check.mjs`. To play whole games in two windows with real taps: `node tools/play.mjs`, which needs Playwright.
