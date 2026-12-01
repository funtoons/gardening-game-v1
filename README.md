# Emberleaf Garden 🌱

[![Make the best gardening game](https://make.fun/badge/best-gardening-game-20261201-2200.svg)](https://make.fun/c/best-gardening-game-20261201-2200)
[![Rank](https://make.fun/badge/best-gardening-game-20261201-2200/funtoons/gardening-game-v1/rank.svg)](https://make.fun/c/best-gardening-game-20261201-2200)
[![Reward](https://make.fun/badge/best-gardening-game-20261201-2200/funtoons/gardening-game-v1/reward.svg)](https://make.fun/c/best-gardening-game-20261201-2200)

A complete, original gardening game that runs offline in a desktop browser from its own static files. Plant seeds, water them daily, harvest ripe crops, sell them in the market, and finish all 12 campaign jobs across four seasons.

## Play

Open `game/index.html` in desktop Chrome (or serve `game/` with any static server). No build step, no network requests.

- **Plant** — pick a seed from the seed shelf, click an empty plot. 12 original crops, each with its own schedule (2–6 days), season affinity and price.
- **Water** — the watering can keeps soil damp between days. Two dry days wilt a crop.
- **Harvest & sell** — ripe crops go to the basket; SELL ALL pays their sell price.
- **Seasons** — Spring, Summer, Autumn, Winter, 30 days each, with a calendar strip and a 5-day forecast. In-season crops grow twice as fast; rain waters everything for free.
- **Campaign** — 12 jobs with coin rewards and stars, from "First Sprout" to "Garden Legend".
- **Pests & weeds** — aphids halve growth, weeds choke empty plots; clear both with the trowel.
- **Save** — three save slots in the browser.

Keys: `1–6` tools · `Space` ends the day · `Esc` closes panels · `H` help.

## Layout

- `main.ts` — the entrypoint: copies `game/` and `screenshots/` to `/output` and writes `dossier.json` (Node 22, stdlib only).
- `game/` — the playable game: `index.html` + `styles.css` + `src/*.js` (one clear job per file: crops, seasons, weather, soil, growth, pests, jobs, shop, economy, tools, sim, save, stats, input, actions, audio, particles, decor, layout, names, render-*).
- `game/src/shots.js` — the four deterministic screenshot scenes (`?shot=1..4`).
- `screenshots/` — four real renders of the game's own code: cover, seed shop, end-of-day report, campaign board.
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged.

## Screenshots

| Cover | Seed shop |
| --- | --- |
| ![Cover](screenshots/1-cover.png) | ![Shop](screenshots/2-shop.png) |

| Day report | Campaign |
| --- | --- |
| ![Report](screenshots/3-report.png) | ![Jobs](screenshots/4-jobs.png) |

## License

MIT — see [LICENSE](LICENSE).
