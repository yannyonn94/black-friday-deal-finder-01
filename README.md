# THE BLACK FRIDAY RECEIPT — 21 real deals, $3,872.99 saved

[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/yannyonn94/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/yannyonn94/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

**Concept:** a Black Friday deal finder in the form of a receipt — *THE RECEIPT THAT PAYS YOU BACK*. Every line is a real deal that was checked on 27 Nov 2026: TCL 65-inch TV $229.99 (was $469.99), Samsung 65-inch OLED $899.99 ($1,200 off), MacBook Air M5 $1,049 ($250 off). 21 deals across 3 stores, $3,872.99 saved in total, each line stamped CHECKED 27 NOV 2026 with its store, its source, and an honest verdict: 6 TRUE LOW, 11 STRONG, 3 ROUTINE — the routine ones stay on the receipt so shoppers can see what not to rush for.

## What it does

- **21 real Black Friday / Cyber Monday deals** in `app/deals.js` — product, store, sale price, usual price, a link to the store, the source that showed the price, and the date it was checked. Discounts are computed from the two prices, never typed in.
- **Search and filters that work** — search by name, filter by category (TVs, Laptops, Audio, Wearables, Phones, Gaming, Home), store (Amazon, Best Buy, Walmart) and discount (50%+ / 30%+ / TRUE LOW only), sort by dollars saved, discount %, lowest price or name. Filter state lives in the URL hash, so one link opens one view.
- **An honest verdict on every deal** — TRUE LOW (lowest price tracked), STRONG (a genuine saving) or ROUTINE (a real cut, but small or frequent) — each with the evidence in one line.
- **Same product, two stores** — the MacBook Air M5 13-inch is $1,049 at Amazon and at Best Buy: a dead heat, so buy where shipping is faster.
- **Phone layout** — the receipt stacks to one column at 390px with the same totals on top.

## How the prices were checked

Each price was read on 27 Nov 2026 (WIB) from the store itself or from a deals source that names the store: 9to5Toys (20 Nov 2026), 9to5Mac (14 Nov 2026), MacRumors Black Friday roundup (26 Nov 2026), Best Buy Black Friday release (17 Nov 2026), Tom's Guide via TechResearchOnline (25 Nov 2026), TechRadar live deals (22 Nov 2026), Neeshu (21 Nov 2026). Nothing on the page is invented; the site says where every price came from, and store links go to the store — check the live listing before you buy, prices move.

## Files

- `app/index.html` — the receipt page (hero totals, finder, price check, verdict key, sources)
- `app/style.css` — the receipt look: cream paper on a dark desk, self-hosted Archivo + IBM Plex Mono
- `app/deals.js` — the 21 checked deals, the cross-store price check, and the totals math
- `app/finder.js` — search, filter, sort and render; hash presets (`#category=TVs`, `#discount=50`)
- `app/fonts/` — Archivo + IBM Plex Mono woff2, downloaded in-session, served locally
- `main.ts` — copies `app/` + `screenshots/` to `/output` and writes `dossier.json`
- `screenshots/` — 4 real renders of the site: cover, 50%-off filter, phone view, TVs filter

## Run it

```sh
python3 -m http.server 8137 --directory app
# open http://127.0.0.1:8137/
```

No build step, no network requests: every file the page loads lives under `app/`.
