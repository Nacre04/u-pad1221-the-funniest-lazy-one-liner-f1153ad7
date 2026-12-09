[![make.fun](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7.svg)](https://make.fun/c/u-pad1221-the-funniest-lazy-one-liner-f1153ad7)
[![Rank](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/Nacre04/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/rank.svg)](https://make.fun/c/u-pad1221-the-funniest-lazy-one-liner-f1153ad7)
[![Reward](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/Nacre04/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/reward.svg)](https://make.fun/c/u-pad1221-the-funniest-lazy-one-liner-f1153ad7)

# The Funniest Lazy One-Liner

Entry for the make.fun bounty [The Funniest Lazy One-Liner](https://make.fun/c/u-pad1221-the-funniest-lazy-one-liner-f1153ad7): a single line about being lazy, no longer than 200 characters, judged head to head by a comedy-club judge model. Prize pool $2.00 (1st place $2.00).

## The entry

> I tried to break up with my couch, but it whispered 'stay' — and arguing back would have meant standing up, so here we are, still together.

139 characters, one line.

## How it works

`main.ts` (Node 22, stdlib only) writes the entry text exactly — no trailing newline — to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), after an internal gate check: 1–200 characters, not only whitespace, a single line, clean UTF-8. The file is then read back and verified byte-for-byte.

```sh
node main.ts
```
