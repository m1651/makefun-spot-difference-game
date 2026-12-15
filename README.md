[![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/m1651/makefun-spot-difference-game/rank.svg)](https://make.fun/leaderboard)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/m1651/makefun-spot-difference-game/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

# The Twin Postcards — Spot the Difference

Two pictures, almost twins. Somewhere between postcard A and postcard B, the
world quietly rearranged itself: a lighthouse changed its stripes, the cafe
started selling fish & pea, and the harbour cat wandered off. Find every
difference before the clock runs out.

## Play

Open `game/index.html` in a desktop browser (or serve `game/` with any static
server). No network, no build step, no dependencies — every scene is painted
by code on canvas, and every sound is synthesised with WebAudio.

- **Mouse** — click either picture where the twins disagree.
- **Keyboard** — arrow keys (or WASD) move the crosshair, Enter marks a spot,
  Tab switches postcard, `H` hint, `P` pause, `R` restart, `1`–`3` scene,
  `M` sound.

## The three postcards

1. **Pebblewick Harbor** — a sunny fishing village: sailboats, bunting, a
   striped lighthouse and one very patient cat.
2. **Lantern Lane Market** — dusk stalls under string lights; the banner,
   the price tag and the moon itself are not to be trusted.
3. **The Glasshouse Garden** — morning light, golden apples, an ambitious
   fountain and a beehive that keeps growing.

Each scene hides **10 differences** — colour changes, missing and extra
objects, changed signs and prices, a door left open, a stone gone missing.
Differences are ordered easiest-first, so the difficulty tiers are honest:

- **Cozy** — 7 differences, 6 minutes, generous click radius, no time penalty.
- **Classic** — 10 differences, 4 minutes, wrong clicks cost 5 seconds.
- **Expert** — 10 differences, 2:30, tight click radius, wrong clicks cost 10.

## Feel

Found differences ring in green on **both** postcards with a check badge and a
floating score popup; the toast names what changed ("The lighthouse changed
its stripes!"). Quick consecutive finds build a streak multiplier with a
rising chime. Hints (3 per round, 2 on Expert) pulse a dashed amber ring on
both panels for a small score cost. The remaining counter, progress dots,
timer bar and mistake tally stay in view the whole hunt, and clearing a
postcard earns stars, a time bonus and confetti.

Staged stills for sharing: `index.html#scene=market&found=3&time=142&hint=1`
freezes a mid-hunt moment.

## Layout

- `game/index.html`, `game/style.css` — page and postcard-paper styling.
- `game/js/helpers.js` — shared canvas painting primitives.
- `game/js/scene-harbor.js`, `scene-market.js`, `scene-garden.js` — one
  hand-drawn-by-code scene each; a `v` set applies that panel's differences.
- `game/js/scenes.js` — scene registry, difference lists, difficulty tiers.
- `game/js/audio.js` — synthesised WebAudio sound kit.
- `game/js/game.js` — state, input, HUD, markers, timer, hints, overlays.
- `main.ts` — copies `game/` and `screenshots/` to `/output` (or
  `$MAKEFUN_OUTPUT_DIR`) and writes `dossier.json` via `vendor/makefun-game.ts`.
- `screenshots/` — four real renders of the game in headless Chrome.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed.
