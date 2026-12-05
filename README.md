# One Letter Lies — 12 Sentences · 1 Impostor Word Each · 3 Lives

[![make.fun bounty](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=entry)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/muhammadaldy198/one-letter-lies-1500/rank.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/muhammadaldy198/one-letter-lies-1500/reward.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Every sentence hides one impostor word, sabotaged by a single changed
letter: the cat drinks **silk**, the ship sails across the **tea**, the
chef tastes the **soap**. Click the impostor, then pick the one true
letter that repairs it.

- 12 hand-written cases, shuffled every run
- Two-step play: accuse the word, then repair its lying letter
- 3 lives, streak bonuses (+25 per streak step), final grade and recap
- How-to-play strip on screen, readable feedback after every click
- Static files under `game/`, no install, no network, keyboard and mouse

Serve `game/` with any static HTTP server and open `index.html`, or run
`node main.ts` to hand the entry in (writes `game/`, `screenshots/` and
`dossier.json` to `/output`, or `MAKEFUN_OUTPUT_DIR` when set).
