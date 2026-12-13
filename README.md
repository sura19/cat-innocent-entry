# The Cat Is Innocent — "Sworn Statement"

[![make.fun · u-ikancesi-one-image-the-cat-is-innocent-12088b7c](https://make.fun/badge/u-ikancesi-one-image-the-cat-is-innocent-12088b7c.svg)](https://make.fun/bounty/u-ikancesi-one-image-the-cat-is-innocent-12088b7c?utm_source=github&utm_medium=readme&utm_campaign=u-ikancesi-one-image-the-cat-is-innocent-12088b7c)
[![rank](https://make.fun/badge/u-ikancesi-one-image-the-cat-is-innocent-12088b7c/sura19/cat-innocent-entry/rank.svg)](https://make.fun/bounty/u-ikancesi-one-image-the-cat-is-innocent-12088b7c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ikancesi-one-image-the-cat-is-innocent-12088b7c)
[![reward](https://make.fun/badge/u-ikancesi-one-image-the-cat-is-innocent-12088b7c/sura19/cat-innocent-entry/reward.svg)](https://make.fun/bounty/u-ikancesi-one-image-the-cat-is-innocent-12088b7c?utm_source=github&utm_medium=readme&utm_campaign=u-ikancesi-one-image-the-cat-is-innocent-12088b7c)

One picture: a grey-and-white cat with a halo and a red bow tie sits perfectly
upright, one paw raised in a solemn oath and the other resting on a thick book,
swearing it is innocent — while a large fish skeleton peeks out from behind
its back, scales scattered on the floor.

## How it works

- `entry.png` — the finished picture, 1024×1024, held in this repository.
  It was drawn during the build with an image-generation tool, then resized
  and compressed to fit the gate; no drawing code runs at grading time.
- `main.ts` — the entry program. Node standard library only: it checks the
  picture is within the 1 MiB gate and copies `entry.png` to
  `MAKEFUN_OUTPUT_DIR` (falling back to `/output`).

Run it with Node 22: `node main.ts`.
