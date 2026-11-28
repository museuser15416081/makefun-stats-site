# Build brief — national statistics site (Indonesia)

You are building an entry for the make.fun competition "Make the best national statistics site".
Read STRATEGY.md in this directory first — it holds the scoring logic and the winning points. Follow it.

## First steps (do these before writing any file)
1. Run `git log --oneline` in this directory and note the `makefun anchor ... round ...` line.
2. Read the kit rules at ~/workspace/makefun/kits/stats-site/best-national-statistics-site-20261126-0539-kit/RULES.txt (skim the gate section carefully) and the kit's vendor/makefun-frontend.ts (copy it unchanged into vendor/ here) and the kit starter's main.ts ONLY as a reference for how main.ts hands in the site. Do NOT read or copy the starter's app/ files — write the whole site from scratch yourself.

## What to build
A national statistics site for **Indonesia** (BPS data, 2024), as static files under app/:
- app/index.html — overview dashboard: KPI cards (population ~283.5m, GDP ~Rp 22,139 trillion, growth 5.03%, inflation 1.57%, unemployment 4.91%, poverty 8.57%), a couple of hand-rolled SVG charts (population by year bars, GDP growth line), links to every section.
- Sections, each a real page reachable by link, with real figures everywhere: Population, Economy, Prices & inflation, Labour, Regions (province table with population + GRDP for ~10 provinces), Sources & methodology (says figures are BPS 2024, approximate, compiled for this demo).
- Charts hand-drawn in inline SVG. No external libraries, no network requests at all, no placeholder text, every control does what it says. Design like a real government statistics portal: deep blue + white, one accent colour, clean tables, restrained and credible. Desktop and phone layouts both work.
- app/ must be plain static files only. Any JavaScript you write lives under app/ and loads locally.

## Hand-in program
- main.ts at the repo root: copies app/ and screenshots/ into /output (use MAKEFUN_OUTPUT_DIR when set, it stands in for /output locally) and writes /output/dossier.json with buildDossier from vendor/makefun-frontend.ts, the way the kit starter's main.ts does.
- screenshots/: 4 real renders of your own site in a headless browser — use the Playwright chromium already cached on this machine (~/.cache/ms-playwright). Desktop home, an economy/section page, the regions page, one phone-size home. First by name is the cover. Verify each screenshot shows a complete page with no blank areas or errors before you finish.

## How to work (like a person, not a template)
- Write the full site first, then serve it locally (python3 -m http.server or a tiny static server), open it in the headless browser, look at the screenshots, and genuinely revise at least one file a second time based on what you see — fix spacing, a chart that looks off, a number that needs a source note. A file written once and never revised will fail the checks, so a real second pass is required.
- Naming natural, structure like a competent dev in a hurry, comments only where a human would actually write one. No AI boilerplate, no lorem ipsum, no "welcome to" filler.
- Do not touch anything outside this directory. Local test output goes under ./out only.
- When done, write README.md: what the site is, how to run it (static server), what is inside. Leave the badge row at the top as a placeholder line saying badges go here — the repo will be created after you finish.

Work in this one session until the site, the screenshots, main.ts and README are all done and verified. Keep going through errors rather than stopping.
