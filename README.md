# Twin Frames — Spot the Difference

![Twin Frames badge](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)
![Twin Frames rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/masaji129980-crypto/best-spot-the-difference-game-20261216-0400-entry/rank.svg)
![Twin Frames reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/masaji129980-crypto/best-spot-the-difference-game-20261216-0400-entry/reward.svg)

[Twin Frames on make.fun](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

Twin Frames is a spot-the-difference game that runs in a desktop browser from
static files, with no network requests. Two near-identical pictures sit side by
side — picture A is the original, picture B is the changed one. Click a
difference on either picture and a gold ring marks it on both; the counter at
the bottom tells you how many are still hiding. A wrong click costs 3 seconds,
and the H key spends one of three hints per level for a pulsing ring around a
difference you have not found yet.

## The three levels

Every scene is drawn in code — flat, warm, hand-built shapes, no borrowed art —
and every level hides 7 differences, each one a small fair change: a colour, a
missing object, a moved part, a changed word.

1. **Café Corner** (Easy, 2:30) — a morning café terrace under a striped
   awning: a stripe that changes colour, a flower pot that vanishes from the
   window, steam that stops rising from a cup, a cat's tail, a bicycle bell, a
   bird that flies away, and a menu board that reads OPEN in one picture and
   SHUT in the other.
2. **Orchard Picnic** (Medium, 2:00) — a picnic under an apple tree: a missing
   apple, a kite tail one bow shorter, a dog's collar in another colour, a
   basket handle folded down, a butterfly with different wings, a cloud that
   drifted away, and a sandwich that disappeared from the blanket.
3. **Bookshop Nook** (Hard, 1:30) — a bookshop window at dusk, where the
   differences are small on purpose: clock hands at 3 or 6, one book spine in
   another colour, a lamp that goes dark, a globe leaning the other way, a
   sleeping cat's folded ear, a poster that reads READ or REED, and a teapot
   that stops steaming.

Find all 7 in a level to clear it; clear all three to win. The score is 100
points a find plus a time bonus, so a fast, careful hunt scores best. Your best
score is kept in the browser.

## How to play

- **Mouse:** click a difference on either picture.
- **H:** spend a hint (3 per level).
- **P or Esc:** pause. **R:** restart the level. **N:** next level after a clear.
- **1 / 2 / 3:** jump to a level. **Space or click:** start, continue, play again.

## How it is built

Plain static files under `game/`, no build step, no library, no network: open
`game/index.html` in desktop Chrome and it plays. The source is split into
files with one clear job each:

- `game/src/scenes.js` — the three pictures, drawn in code, and their 7
  differences each, with coordinates and hint text.
- `game/src/state.js` — the play rules: finds, misses, the timer, hints, score.
- `game/src/render.js` — the header, both panels, gold found-markers, the
  counter, and the title, pause, clear, time-up and win screens.
- `game/src/input.js` — mouse clicks in picture coordinates and keyboard actions.
- `game/src/audio.js` — small WebAudio chimes for a find, a miss, a hint and a
  level clear; no audio files.
- `game/src/shots.js` — the `?shot=cover|play|win` scenes the screenshots were
  taken from, played through the real rules.
- `game/src/main.js` — boot and the one game loop.

`main.ts` at the repository root hands the game in: it copies `game/` and
`screenshots/` to `/output` and writes `/output/dossier.json` with the vendored
make.fun library.

## Screenshots

- `1-cover.jpg` — Café Corner mid-hunt: two differences found and ringed in
  gold on both pictures, five still to find.
- `2-play.jpg` — Orchard Picnic mid-hunt: three found, four remaining.
- `3-win.jpg` — Bookshop Nook finished: all seven found, the win screen over
  the game.

Serve it locally with `node serve.ts` and open http://localhost:8080.
