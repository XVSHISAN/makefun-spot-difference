# Double Take — Spot the Difference

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/XVSHISAN/makefun-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/XVSHISAN/makefun-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

A complete, original spot-the-difference game that plays offline in a desktop
browser from its own static files. Four hand-drawn canvas scenes — a corner
bookshop, a harbour morning, a night market and a cabin in the pines — each
shown twice side by side with 8–9 differences to find. Click either picture
where the twins disagree: found differences get a pulsing ring and a tick on
both pictures, the counter tracks how many remain, wrong clicks add five
seconds, and three hints per level pulse one unfound spot. Timer, score with
streak bonuses, mistakes, star rating, best times, keyboard controls
(1–4 level, H hint, R restart, M mute) and synthesised WebAudio sounds.
No libraries, no network requests, no build step.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Screenshots are staged with `?shot=1` … `?shot=4`, which starts that level
and plays real clicks on the first few differences, so each frame shows
markers, the counter and several differences still unfound.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22) copies `game/` and `screenshots/` to the output directory
and writes `dossier.json` with the vendored make.fun library.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
