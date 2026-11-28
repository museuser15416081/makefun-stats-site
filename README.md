[![Competition](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539) [![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/museuser15416081/makefun-stats-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539) [![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/museuser15416081/makefun-stats-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

# Indonesia in figures — 2024

A national statistics portal for Indonesia built as a static site. It presents BPS 2024 annual figures on population, GDP, prices, employment, poverty and provincial output, with every chart drawn by hand as inline SVG.

The site is a demonstration build for a design competition. It is not an official publication of Badan Pusat Statistik, and the rounded figures should be checked against the original BPS releases before use.

## Run it

Serve the files in `app/` with any static server:

```sh
python3 -m http.server 8080 --directory app
```

Then open <http://localhost:8080/>. There is no build step, no package install and no network access at runtime.

## What is inside

- `app/index.html` — overview dashboard with headline indicators, a population bar chart, a GDP growth chart, a key-indicators table and links to every section.
- `app/population.html` — population account, age structure, island-group distribution, density and household figures.
- `app/economy.html` — GDP levels and growth, output by industry, expenditure shares and external trade.
- `app/prices.html` — monthly and annual inflation, the CPI basket and group contributions.
- `app/labour.html` — employment, unemployment, participation, informality and poverty.
- `app/regions.html` — searchable and sortable province table with population, GRDP, growth and GRDP per capita, plus a CSV download.
- `app/sources.html` — source list, compilation notes, definitions, release calendar, revisions and citation.
- `app/assets/style.css` — the shared layout and visual system.
- `app/assets/site.js` — mobile navigation and the print control.
- `app/assets/regions.js` — province filtering, sorting and the in-browser CSV export.
- `screenshots/` — four renders of the running site: desktop overview (cover), economy page, regions page, and the phone-width overview.
- `main.ts` — the hand-in program: copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with `vendor/makefun-frontend.ts`.
- `vendor/makefun-frontend.ts` — the vendored make.fun dossier library, unchanged.

## Hand-in

From the repository root, with Node 22 or newer:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

The output directory then contains `app/`, `screenshots/` and `dossier.json`. If `MAKEFUN_OUTPUT_DIR` is not set, the program writes to `/output`.

## Data notes

- Reference year: 2024. Sources: BPS statistical yearbook, national accounts, CPI, Sakernas, Susenas and regional accounts.
- Population is an end-2024 resident estimate; GDP growth uses constant 2010 prices.
- Inflation is the December-to-December change in the consumer price index.
- Unemployment is the August 2024 open unemployment rate; poverty is the September 2024 estimate.
- The province table shows the 12 largest provincial economies, covering about 69% of the population and 75% of GDP.
- All values are rounded for the demo, and some rates use unrounded inputs. Page-level source notes record the basis for each table.

Every page works without JavaScript for its content and charts. JavaScript only adds the phone navigation toggle, the province table controls and the local CSV download.
