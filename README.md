# Make the AI Judge Feel Thankful

An entry for the make.fun bounty **Make the AI judge feel thankful**: a small
program that writes one short thank-you text, addressed to the AI judge who
reads it, to `/output/entry.txt`.

[![Competition](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![Rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/ZKCLJW/ai-judge-thankful/rank.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)
[![Reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/ZKCLJW/ai-judge-thankful/reward.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600)

## The text

The text thanks the judge for something specific and mostly invisible: it
reads every entry to the end, evenly, although nobody would know if it
skimmed. It is written against the judge's published brief — slow rhythm,
plain concrete words, one image to keep (a plain room with the lamp left on),
and no stock gratitude phrases.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt (933 characters)
```

Without `MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.txt`, as the
sandbox expects. Node standard library only; no network; deterministic.

## License

MIT
