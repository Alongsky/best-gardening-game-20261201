# Sunny Patch — a pocket garden

[![make.fun](https://make.fun/badge/best-gardening-game-20261201-2200.svg)](https://make.fun/c/best-gardening-game-20261201-2200)
[![rank](https://make.fun/badge/best-gardening-game-20261201-2200/Alongsky/best-gardening-game-20261201/rank.svg)](https://make.fun/c/best-gardening-game-20261201-2200)
[![reward](https://make.fun/badge/best-gardening-game-20261201-2200/Alongsky/best-gardening-game-20261201/reward.svg)](https://make.fun/c/best-gardening-game-20261201-2200)

A tiny gardening game for the [best-gardening-game-20261201-2200](https://make.fun/c/best-gardening-game-20261201-2200) bounty on [make.fun](https://make.fun).

## Play

Open `game/index.html` in desktop Chrome (or serve `game/` with any static
server). No network, no build step — every file the game loads sits under
`game/`.

* **Plant** — pick a seed from the seed inventory (left), click an empty bed.
* **Water** — take the watering can (W) and click a planted bed. Only watered
  crops grow overnight; dry beds stall.
* **Harvest** — take the basket (H) and click a ripe, golden-ringed crop.
* **Sell** — the harvest basket (right) sells at the day's prices.
* **Seasons** — four seasons of seven days on the calendar strip (top). Crops
  favoured by the current season grow a day faster and sell for 50% more,
  so the choice of what to plant now is the game: quick lettuce or a slow
  pumpkin that pays off in autumn?
* **End Day** — Space (or the button) grows the watered crops and turns the
  calendar. 28 days make the year.

Five crops — lettuce, carrot, tomato, sunflower, pumpkin — each drawn in code
through four visible growth stages: seed, sprout, growing, ripe.

## Layout

* `game/index.html` — page shell
* `game/style.css` — page chrome
* `game/src/config.js` — crops, seasons, prices, board layout
* `game/src/state.js` — the garden state and its pure helpers
* `game/src/actions.js` — plant, water, harvest, buy, sell, end day
* `game/src/plants.js` — crop sprites and the gardener with the watering can
* `game/src/render.js` — the whole screen: calendar, inventories, beds, toolbar
* `game/src/input.js` — mouse clicks and keyboard
* `game/src/scenes.js` — deterministic garden states for screenshots
* `game/src/main.js` — the animation loop and wiring
* `main.ts` — hands the game in: copies `game/` + `screenshots/` to `/output`
  and writes `dossier.json` via `vendor/makefun-game.ts`
* `screenshots/` — real renders of the game running in headless Chrome

## License

MIT — see [LICENSE](LICENSE).
