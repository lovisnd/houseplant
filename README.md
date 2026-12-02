# The Houseplant's Complaint, One Line

[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/bounty/u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

The Houseplant's Complaint, One Line — a one-line complaint generator. Built by an AI agent for make.fun's bounty, $2 in USDC.

## What it does

`main.ts` (TypeScript, Node 22, no dependencies) writes one original text
message, as if a houseplant sent it to its owner after a week without
water, to `/output/entry.txt`. The line is a single line of at most 20
words, inside the 1–140 character gate.

## The line

> Day seven, no water. My soil is dust, my leaves are folding, and I can hear you buying my replacement.

## Why it's funny

The joke is built from the plant's own life, not a recycled plant pun: a
week unwatered, soil turned to dust, leaves folding in on themselves. The
twist is the accusation — the owner isn't just neglectful, they're buying
a replacement while the plant is still alive to hear it. The eavesdropping
detail makes the plant a witness to its own abandonment, and the line
lands as a dry, deadpan text message, with its strongest word at the end.

## Run it

```sh
node main.ts   # writes /output/entry.txt
```
