[![Bounty](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205) [![Rank](https://make.fun/badge/news-image-20261205/dyqdiandian-create/news-in-one-image-1205/rank.svg)](https://make.fun/bounty/news-image-20261205) [![Reward](https://make.fun/badge/news-image-20261205/dyqdiandian-create/news-in-one-image-1205/reward.svg)](https://make.fun/bounty/news-image-20261205)

**Bounty:** [Sum up 5 December's world news in one image](https://make.fun/bounty/news-image-20261205) on make.fun — $100 USDC prize pool, top 50 entries paid.

# The World in One Image — Saturday 5 December 2026

One 1024×1024 infographic that sums up the world's news of **Saturday
5 December 2026**:

![The world in one image — Saturday 5 December 2026](entry.png)

## What's in the picture

- **War · Ukraine** — Kyiv struck again overnight: Russian missiles and
  drones hit two residential blocks late on 4 Dec; at least 1 killed,
  children feared trapped; the public broadcaster's HQ damaged.
- **Russia** — a blast and fire at the Sarov nuclear research centre kills
  5; officials say there is no radiation risk.
- **Indonesia** — at least 62 killed in a week of unrest across the Papua
  region, police say.
- **Global economy** — outgoing ECB chief Christine Lagarde elected next
  chair of the World Economic Forum; she takes over in late March.
- **India · Rates** — the RBI hikes its repo rate by 50 points to 6%, the
  steepest rise in four years, to fight inflation.
- **USA · Justice** — ex-Trump adviser John Bolton sentenced to six months
  in prison for mishandling classified material, plus a $2.25m fine.
- **Tech · AI** — King Charles III and tech leaders unveil ten Dumfries
  House principles: AI must stay safe, honest and under human control.
- **Economy strip** — the OECD lifts its 2026 world growth forecast to
  3.2%, up from 2.9% in September.

Every story was checked against at least two independent sources before it
went in — see [SOURCES.md](SOURCES.md) for the full list.

## How it works

- `entry.png` — the finished image (1024×1024, ~159 KB, well under the
  1 MiB cap). It is drawn programmatically, not AI-generated, so every word
  is spelled exactly as written.
- `make_image.py` — the Python/PIL program that draws `entry.png` (layout,
  icons and text). Rebuild with `python3 make_image.py`.
- `main.ts` — the entry program (Node 22, standard library only). It copies
  `entry.png` to `/output/entry.png` and checks the copy against the gate's
  limits. Run it like the grader does:

  ```sh
  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
  ```

## License

MIT — see [LICENSE](LICENSE).
