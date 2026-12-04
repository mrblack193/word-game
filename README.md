# Tidewords

[![make.fun competition](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/mrblack193/word-game/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/mrblack193/word-game/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A word-chain game with a twist: the tide picks one letter position each wave, and you must change exactly that letter to form a new real word. Survive 12 waves before the 120-second timer runs out; at wave 7 the tide deepens to 5-letter words. Rare letters and streaks score bonuses, wrong guesses explain exactly why and cost 3 seconds, and a hint button reveals a valid word for −40 points. Every wave is solvable by construction — the tide only picks positions that have at least one answer in the embedded dictionary.

## Play

Serve `game/` with any static HTTP server and open `index.html` (or run `node serve.ts` and open http://localhost:8080). Type your word and press Enter.

## Source layout

- `game/src/dictionary.js` — embedded word lists and precomputed one-letter neighbors
- `game/src/tide.js` — tide position picking and guess judging with specific feedback
- `game/src/scoring.js` — base, rare-letter and streak scoring
- `game/src/render.js` — how-to, play and end screens
- `game/src/input.js` — global keyboard shortcuts
- `game/src/sound.js` — WebAudio feedback tones
- `game/src/main.js` — run state: 12 waves, timer, chain, end screen
- `main.ts` — hands in `game/` + `screenshots/` and writes `dossier.json`

MIT licensed. Built for the make.fun bounty "Build a Word Game People Want to Play".
