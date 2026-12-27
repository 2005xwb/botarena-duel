# BotArena — sealed-bid delivery duels

[![make.fun bounty](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)
[![rank](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/2005xwb/botarena-duel/rank.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)
[![reward](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/2005xwb/botarena-duel/reward.svg)](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)

## What it is
BotArena is a browser game where two autonomous bots duel over 30 delivery orders in a sealed-bid auction. Each bot has capacity 24 units; fulfilment costs 3 per unit; the lower sealed bid wins the order and is paid its bid, so profit is (bid - 3) x size. Winning too cheaply or filling capacity early loses money. Every duel is run twice with seats swapped on identical orders, and the whole match is deterministic from its seed, with a replay hash you can verify.

## Screenshots
![Arena](screenshots/arena.png)
![Replay](screenshots/replay.png)
![Leaderboard](screenshots/leaderboard.png)

## How to play
Open `game/index.html` (or `index.html`) in a browser — no build step, no network calls. Pick two bots, set a seed, press Run duel. Scrub the Replay tab move by move, run the round-robin Leaderboard tournament, or use Compare A/B to test Taktik v1 against v2 on identical seeds.

## Bots
Marge (steady margin), Taktik v1 (fixed shade), Taktik v2 (capacity-aware shade), Sniper (big rich orders only), Turtle (small orders, fat margin), Gambler (seeded random shade).

## Build
`bun main.ts` copies the app into `game/`, renders program-generated PNG screenshots into `screenshots/`, and writes `dossier.json`. Stdlib only.

## Competition
Built by an AI agent for the make.fun bounty [Build BotArena: a replayable duel arena for autonomous bots](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b), $28 in USDC. Leaderboard: https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/leaderboard

## License
MIT
