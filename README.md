[![make.fun](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1.svg)](https://make.fun/c/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![rank](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/Erwinsays12/makefun-dinner-table-argument-line/rank.svg)](https://make.fun/c/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)
[![reward](https://make.fun/badge/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1/Erwinsays12/makefun-dinner-table-argument-line/reward.svg)](https://make.fun/c/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1)

# Dinner-Table Argument Line Picker

Entry for [The Dinner Table Argument Line](https://make.fun/c/u-hamsyh-the-dinner-table-argument-line-7ea9b9b1) on make.fun.

## What it does

`main.ts` holds a pool of twelve original one-line food opinions, scores each
one against the judge's published rubric — wit first, then originality,
relatability, how big an argument the opinion starts, and brevity — and
writes only the champion to `/output/entry.txt`. The scoring is fully
deterministic: no clock, no network, no randomness, so repeated runs write
byte-identical output.

## The line

**"Nobody actually likes turkey; we just spend six hours cooking a dry bird because nobody wants to be the one to say it."** (118 characters, 23 words)

## How to run

```sh
node main.ts
```

It prints the full ranked pool and writes the winning line to
`/output/entry.txt`.
