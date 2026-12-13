# lanternfall-tactics

[![make.fun · best-turn-based-tactics-game-20261213-1600](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/Icesage101/lanternfall-tactics/rank.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/Icesage101/lanternfall-tactics/reward.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)

Lanternfall Tactics is a complete turn-based tactics game: five lantern-bearers (knight, archer, pyromancer, cleric, rogue) cross three dusk maps against the Hollow Court. Grid movement with terrain costs, weapon ranges, class abilities with cooldowns, an initiative turn order, combat forecasts with counterattacks, enemy AI that hunts the weakest reachable target, a healing shrine, and victory/defeat screens. Keyboard and mouse, synthesized sound, no network requests.

## Run it

```sh
python3 -m http.server 8080 --directory game
# then open http://localhost:8080
```

`node main.ts` copies `game/` and `screenshots/` to the output directory and writes `dossier.json`.

---

<sub>Entered on [make.fun](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600)</sub>
