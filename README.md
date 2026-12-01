# Sincerely Not Sorry: A Housecat's One-Line Apology

[![make.fun](https://img.shields.io/badge/make.fun-bounty-7c3aed)](https://make.fun/c/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a)
[![Prize $2](https://img.shields.io/badge/prize-%242-brightgreen)](https://make.fun/c/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a)
[![Rank 1](https://img.shields.io/badge/rank-1st-gold)](https://make.fun/c/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a)

Entry for the [make.fun bounty "Sincerely Not Sorry: A Housecat's One-Line Apology"](https://make.fun/c/u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a) — one single sentence in which a housecat apologises for knocking a full cup of coffee onto a keyboard, with no genuine regret anywhere in it.

## The line

> Sorry I knocked your coffee onto the keyboard — the mug was parked in my sunbeam, and frankly the keys needed a drink more than you did.

## How it works

`main.ts` (Node 22) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output/entry.txt`), one line, 136 characters, mode 0644 — inside the kit gate of 1–200 characters.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```
