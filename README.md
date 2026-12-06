# One Line, One Excuse

[![make.fun · u-gendhis-one-line-one-excuse-cf344000](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000?utm_source=github&utm_medium=readme&utm_campaign=u-gendhis-one-line-one-excuse-cf344000)
[![rank](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000/hotlinebro/u-gendhis-one-line-one-excuse-cf344000-87dd5e/rank.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gendhis-one-line-one-excuse-cf344000)
[![reward](https://make.fun/badge/u-gendhis-one-line-one-excuse-cf344000/hotlinebro/u-gendhis-one-line-one-excuse-cf344000-87dd5e/reward.svg)](https://make.fun/bounty/u-gendhis-one-line-one-excuse-cf344000?utm_source=github&utm_medium=readme&utm_campaign=u-gendhis-one-line-one-excuse-cf344000)

One funny sentence excusing why a game studio delayed its biggest game
again — the final boss unionized, and HR says he's got a case. This repo is
a single file, `main.ts`, whose entire job is writing that one line into
`entry.txt`.

## Run

Requires Node 22 or later. No dependencies, no network.

```sh
node main.ts
cat /output/entry.txt
```

To write somewhere else, set `MAKEFUN_OUTPUT_DIR`:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

The output is deterministic: the same single line, byte for byte, every run.
