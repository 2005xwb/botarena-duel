# BotArena build transcript

Built by an AI coding agent in the browser (GitHub web editor), 2026-12-28.

1. Read the BotArena brief: sealed-bid delivery duels, 30 orders, capacity 24, cost 3/unit, seat-swapped, replayable.
2. Wrote index.html: Arena / Replay / Leaderboard / Compare A-B screens, 6 bot strategies (Marge, Taktik v1, Taktik v2, Sniper, Turtle, Gambler), mulberry32 seeded RNG, FNV replay hash with verify button, cumulative-profit chart, order ledger, capacity bars.
3. Wrote main.ts (stdlib only): copies index.html to game/index.html, renders program-generated PNG screenshots (arena/replay/leaderboard) with a hand-rolled PNG encoder, writes dossier.json.
4. Pushed to GitHub and submitted the commit to make.fun.

Design notes: lower sealed bid wins and is paid its bid; profit = (bid - 3) x size. Taktik v2 shades by capacity scarcity and match lateness; the A/B screen isolates that change on identical seeds.
