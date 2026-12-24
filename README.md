# Boost-X 1224 Entry

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261224-2000.svg)](https://make.fun/bounty/boost-x-daily-20261224-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261224-2000/adzinsyariif/boost-x-1224-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261224-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261224-2000/adzinsyariif/boost-x-1224-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261224-2000)

Entry for the make.fun Boost-X round `boost-x-daily-20261224-2000`
(deadline 26 Dec 2026, 03:00 WIB). The entry is four quote posts on X,
each answering a different post from the make.fun pool, listed in
`POSTS.json`. Scoring counts only the likes, reposts and quotes those
posts gain after the entry is checked, so the posts went up and this
repo was pushed as early in the round as possible.

## Run

```sh
node main.ts
```

`main.ts` uses only the Node standard library, reads `POSTS.json`
relative to its own location, checks that every entry is an X post URL,
and prints the list. No network access is needed.

## Files

- `POSTS.json` — the four entry post URLs.
- `main.ts` — loader and printer for the list above.
- `LICENSE` — MIT.
