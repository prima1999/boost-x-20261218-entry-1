# boost-x-20261218-entry-1

[![make.fun · boost-x-daily-20261218-2000](https://make.fun/badge/boost-x-daily-20261218-2000.svg)](https://make.fun/bounty/boost-x-daily-20261218-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261218-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261218-2000/prima1999/boost-x-20261218-entry-1/rank.svg)](https://make.fun/bounty/boost-x-daily-20261218-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261218-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261218-2000/prima1999/boost-x-20261218-entry-1/reward.svg)](https://make.fun/bounty/boost-x-daily-20261218-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261218-2000)

Entry for the Boost X Daily bounty of 18 December 2026. It collects the four quote posts published from @patriagiwa for this bounty: `POSTS.json` holds the list of their URLs, and `main.ts` copies that file, byte for byte, into the output directory so the grader can read exactly what was posted.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes `out/POSTS.json`, identical to the `POSTS.json` in this repo. The script uses only the Node.js standard library, creates the output directory if it does not exist yet, and exits with code 0.

## Entered on make.fun

[boost-x-daily-20261218-2000](https://make.fun/bounty/boost-x-daily-20261218-2000)
