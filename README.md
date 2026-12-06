# The World Today — 5 December 2026

[![make.fun · news-image-20261205](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/Andy74453533/makefun-news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/Andy74453533/makefun-news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261205)

Entry for the [make.fun bounty "Sum up 5 December's world news in one image"](https://make.fun/bounty/news-image-20261205) — a $100 prize pool shared by the top 50 entries.

## The image

One editorial front-page poster that sums up Saturday 5 December 2026 in six
real, reported stories, with the date named in the image:

- **China samples asteroid** — China's Tianwen-2 spacecraft samples
  near-Earth asteroid Kamo'oalewa (2016 HO3), the smallest body ever sampled;
  the samples are due back in 2027.
- **Fort Hood shooter executed** — former US Army major Nidal Hasan is
  executed by firing squad at Fort Hood, Texas — the US military's first
  execution since 1961 and its first by firing squad since 1945.
- **Tunnel fire kills 26 in China** — a truck fire in a highway tunnel in
  Fujian province kills at least 26 people.
- **F-16 down near Hormuz** — a US F-16 fighter crashes near the Strait of
  Hormuz; the pilot is rescued as Gulf tensions rise, with a tanker also
  attacked near Fujairah.
- **Gambia votes for president** — Gambians vote for their next president,
  dropping marbles into metal drums at the polls.
- **HIV shot reaches Zambia** — generic lenacapavir, a twice-yearly
  injectable HIV prevention drug that is nearly 100% effective, arrives in
  Zambia at roughly $40 per person per year.

## How it runs

`main.ts` (Node 22, standard library only) validates `entry.png` (a whole
PNG or JPEG within the limits: ≤ 1 MiB, ≤ 1024×1024) and copies it to the
output directory:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Output: `out/entry.png` — 1024×1024 JPEG (named entry.png, as the rules
allow), 223,771 bytes (≤ 1,048,576 bytes).

## License

MIT — see [LICENSE](LICENSE).
