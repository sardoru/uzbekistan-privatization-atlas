# Uzbekistan Privatization Atlas

An interactive, self-contained map and searchable deal directory tracking Uzbekistan's state asset privatization program — focused exclusively on privatized corporate stakes, thermal power plants, capital-market IPOs, real estate complexes, Free Economic Zones, and regional land allocations across all 14 administrative regions.

- **Live Atlas:** https://uzbekistan-privatization-atlas.vercel.app
- **Repository:** https://github.com/sardoru/uzbekistan-privatization-atlas
- **Architecture:** Zero-dependency single-file HTML (`index.html`, ~507 KB) compiled from modular JavaScript data files and embedded SVG vector geography (Natural Earth + geoBoundaries ADM1). Runs directly from disk or static hosting with no runtime API calls.

![Uzbekistan Privatization Atlas — Open Graph Preview](og.png)

---

## Visual Overview

| Dark Dispatch Theme (Default) | Light Archival Theme |
|---|---|
| ![Dark theme](docs/screenshot-dark.png) | ![Light theme](docs/screenshot-light.png) |

---

## Executive Summary: Uzbekistan's 2026 Privatization Wave

On **28 August 2026** (effective 8 September 2026), President Shavkat Mirziyoyev signed **Presidential Decree No. PF-177** (*"On Additional Measures to Reduce State Participation in the Economy and Accelerate Privatization Processes"*, published in full on [Lex.uz doc 8458324](https://www.lex.uz/uz/docs/8458324)), putting roughly **100 trillion UZS (~€7.6 billion / ~$8.3B)** of state assets onto the market and targeting at least **14 trillion UZS (~€1.06 billion)** in budget receipts before year-end 2026.

PF-177 operates alongside three parallel privatization tracks mapped together in this atlas:

1. **PF-177 Active Disposal Program (28 Aug 2026):** State stakes in **84 companies** (62 in Annex 2 + 22 accelerated in Annex 4), **1,242 real estate properties** (580.83 ha of attached land and 1,273,128 m² of buildings), **~8,000 hectares of non-agricultural land plots** across all 14 regions, **750 ready-made utility-connected lots** (Annex 8), **84 stalled legacy assets relisted from 1 million UZS** (~$80, Annex 9), and **85 structurally inefficient SOEs** scheduled for liquidation/reorganization.
2. **PQ-145 / PF-70 Strategic International Tenders, 10 TPPs & MIIT Investor Pitch Books:** Large-cap open international auctions mandated by [Presidential Resolution No. PQ-145 (21 Apr 2025)](https://lex.uz/uz/docs/7488164) and showcased via [Invest Uzbekistan](https://invest.gov.uz/en/guide/project/category/7) and the [American-Uzbek Business & Investment Council](https://us-uz.gov.uz/en/window/7) — including **UzAuto Motors (99.7%, $4.1B rev)** & **UzAuto Motors Powertrain (100%, 304k engines/yr, $78.1M net profit)** (Alvarez & Marsal), **Uzbekistan GTL (100%, $3.4B plant, 235.7 ha)**, **Uzmetkombinat (91%, $607M inc, $983M assets)**, **Uzagroleasing (97.5%, $315M assets)**, **Uzbek Leasing International (45.5%)**, **Technopark LLC (100%, 110.7 ha, 380k m²)**, **Navoiyazot (75%)**, **Dehkanabad Potash (100%)**, **Sherabad Cement (100%)**, **Shargunko'mir (99.93%) & Boysunko'mir**, **Asakabank / Aloqabank / SQB Insurance**, **O'zagrosug'urta (99.35%)**, **Tashkent Tractor Plant**, **3 Fergana Valley auto suppliers (UzSungwoo, UzChasys, Avto Climate Control)**, **infrastructure & gas EPC contractors (Uzsuvqurilish, Yo'lqurilish, O'zbekgidroenergoqurilish, Transgazmaxsusqurilish, Maxsusenergogaz)**, **Tashkent City's 3 state bank skyscrapers (229,123 m²)**, **5 flagship state hotels (Hotel Uzbekistan, Zomin 3 Wyndham/Tryp/Ramada hotels, Khiva Farovon)**, and **all 10 thermal power plants** (combined **1,420.8 ha** land bank & **1,062,570 m²** buildings). Every flagship deal links directly to its downloadable **official MIIT Investor Pitch Deck PDF**.
3. **UzNIF Dual IPO (May 2026) & 12 Flagship Direct IPOs:** On **18 May 2026**, the Franklin Templeton-managed **National Investment Fund of Uzbekistan (UzNIF)** completed Uzbekistan's first-ever international public equity offering — dual-listing GDRs on the **London Stock Exchange ($25.00/GDR)** and ordinary shares on the **Tashkent Stock Exchange** at a **$1.95 billion market cap**, raising **~$600–604 million** (35% float, anchored by BlackRock, Franklin Resources, Redwheel, and Allan & Gill Gray Foundation) across **13 strategic SOEs** (25–40% stakes). Separately, 12 national flagships — including **NMMC (Muruntau gold)**, **AMMC (Almalyk copper)**, **Navoiyuran**, **Uzbekistan Airways**, **Uzbekistan Airports**, **Uzbektelecom**, and power/gas grids — sit in the 2025–2028 direct IPO/SPO pipeline.
4. **Historic Land Reform (2026–2029):** Alongside PF-177's 8,000 ha of non-agricultural land and mega urban/resort developments (**New Tashkent 19,700 ha**, **Sea Breeze Charvak 577 ha**), President Mirziyoyev announced in **December 2026** Uzbekistan's first-ever **Agricultural Land Privatization Pilot** covering **365,000 hectares across Syrdarya Region** starting in 2027 (3-year pilot unlocking an estimated $20–25B national farmland collateral base).

---

## What Is Mapped

Every feature on the map opens a full ledger dossier with decree citations, stake meters, associated land footprints, financial/advisor details, governance & risk notes, and direct links to primary sources.

| Layer | Default | Mapped Count | Scope & Visual Encoding |
|---|:-:|---:|---|
| **PF-177 Stakes (Aug 2026)** | On | 31 geographic pins (**all 84 official companies** searchable in PF-177 tab) | Proportional gold circles (`●`); dashed outer ring marks 90–100% controlling stakes. Covers Turonbank (98.9%), Uzexpocentre (91.83%), IBC (79.27%), Humo Air (100%), Xalq Sug'urta (100%), Tashkent Railcar Plant (90%), Andijan Mechanical Plant (100%), Ko'prikqurilish (100%), Inno Texnopark (100%), V-Gen Biopharma (50%), KO-UNG Cylinder (54.76%), 15 Tashkent municipal bazaars, road-maintenance units & regional markets. |
| **PQ-145 / PF-70 & 10 TPPs** | On | 31 | Cobalt circles & diamonds (`◆` for power stations) with direct **Pitch Deck PDF** links on 29 deals. Covers UzAuto Motors & UMPT, Uzbekistan GTL, Uzmetkombinat (91%), Uzagroleasing, Uzbek Leasing, Technopark (110.7 ha), Navoiyazot, Dehkanabad Potash, Sherabad Cement, Shargun & Boysun coal, Asakabank, Aloqabank, SQB Insurance, O'zagrosug'urta, TTZ, 3 Fergana auto suppliers, infrastructure & gas EPC contractors, Maxam JVs, and all 10 TPPs (1,420.8 ha combined land bank). |
| **UzNIF & IPO Pipeline** | On | 12 | Regal violet hexagons (`⬡`). Covers the LSE-listed UzNIF fund + 13 holdings (SQB, Uzbekistan Airways, Uzbektelecom, Uzbekhydroenergo, Power Grids, Hududgazta'minot, Uzsuvtaminot, Temiryo'linfratuzilma, UZEX, Uzbekinvest) and direct IPO flagships (NMMC, AMMC, Navoiyuran, Uzbekistan Airports). |
| **Land & Real Estate** | On | 22 | Emerald squares (`■`) with dashed proportional cadastral area halos scaled logarithmically by hectares. Covers Syrdarya 365k ha pilot, New Tashkent (19,700 ha), Sea Breeze Charvak (577 ha), Chimgan–Beldersoy, **Tashkent City 3 state bank skyscrapers (229,123 m²)**, **Hotel Uzbekistan (80.1%)**, **Zomin 3 Wyndham/Tryp/Ramada hotels (99.99% each)**, **Khiva Farovon Hotel (100%)**, top PF-177 complexes (Bukhara 15 ha, Yangiyer 14 ha, Samarkand Mironqul 29.1 ha, Termez 20.1 ha + 180 ha, Karshi 12.6 ha, Parkent/Qibray, Toshloq 10 ha, Tashkent 62 Annex-4 lots), and 6 FEZ industrial corridors. |
| **Regions & Land Map** | On | 14 regions | Clickable ADM1 oblast polygons shaded by exact PF-177 non-agricultural land hectares (208–1,246 ha), with Syrdarya hatched diagonally for the 365,000 ha 2027 farmland pilot. |
| **Completed Deals (2021–26)** | Off (toggleable) | 11 | Cool teal triangles (`▲`). Historical benchmarks: Mobiuz ($351M + $500M capex, June 2026), Ipoteka Bank ($324M, OTP), Coca-Cola ($252.3M, CCI), Qizilqumsement (~$170M, UCG), Ferganaazot ($140M, Indorama), Hyatt Regency ($87M), SamAuto ($80M + $80M capex, Anadolu Isuzu, Nov 2025), **First Rubber Engineering Plant Angren ($80M)**, Humo ($65M, Paynet, Jan 2025), **UzAuto Trailer Samarkand ($50M)**, Poytaxt Bank ($10M). |
| **Reversed / Contested** | Off (toggleable) | 4 | Crimson alert diamonds (`◆!`). Governance & reversal flashpoints: Fergana Oil Refinery renationalization (June 2026), Saneg / Enter Engineering / Eriell forced divestment (8 Silk Road Samarkand hotels & $131M unpaid wages), UzPost board dispute (Anti-Corruption Agency probe), and Uzcard / Asia Alliance Bank insider precedents. |

---

## Exact Official PF-177 Regional Breakdown (Lex.uz Annexes 1, 7, 7a, 8 & 9)

All figures below are parsed directly from the official published annexes of **Presidential Decree No. PF-177 (28 August 2026)** (`lex.uz/uz/docs/8458324`) and embedded into each clickable region on the map:

| Region | PF-177 Stakes (A2 + A4) | Real Estate Sites (Total) | Attached RE Land (ha) | RE Floor Area (m²) | Annex 7 Non-Ag Land (ha) | Annex 7a Master-Plan (ha / lots) | Combined Non-Ag Land (ha) | Ready Lots (A8) | 1M UZS Relist (A9) | Top Annex 7 District |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| **Samarkand** | 5 | 126 | 85.6 | 84,439 | 915.7 | 330.5 (297) | **1,246.2** | 54 | 5 | Samarkand City (160.0 ha) |
| **Tashkent Region** | 9 | 110 | 46.2 | 54,401 | 988.7 | 49.2 (48) | **1,037.9** | 70 | 1 | Bekabad (160.1 ha) |
| **Karakalpakstan** | 3 | 67 | 35.2 | 79,429 | 631.9 | 253.5 (123) | **885.4** | 68 | 20 | Beruniy (84.8 ha) |
| **Kashkadarya** | 2 | 61 | 48.9 | 70,581 | 401.8 | 211.2 (468) | **613.0** | 62 | 8 | Chiroqchi (80.5 ha) |
| **Navoi** | 1 | 52 | 21.8 | 63,587 | 509.8 | 59.8 (114) | **569.6** | 42 | 9 | Karmana (146.4 ha) |
| **Surkhandarya** | 3 | 126 | 62.4 | 111,858 | 495.5 | 28.8 (51) | **524.3** | 60 | 4 | Termez District (180.0 ha) |
| **Bukhara** | 2 | 71 | 51.0 | 184,799 | 474.6 | 26.6 (187) | **501.2** | 50 | 5 | Bukhara District (62.7 ha) |
| **Namangan** | 10 | 94 | 30.1 | 75,337 | 260.4 | 214.8 (390) | **475.2** | 48 | 0 | Chust (48.1 ha) |
| **Syrdarya**\* | 2 | 54 | 36.5 | 164,559 | 410.2 | 48.8 (64) | **459.0** | 40 | 3 | Syrdarya District (98.3 ha) |
| **Jizzakh** | 0 | 35 | 24.4 | 26,220 | 372.8 | 30.6 (161) | **403.4** | 51 | 18 | Sh. Rashidov (71.0 ha) |
| **Khorezm** | 0 | 68 | 27.6 | 74,448 | 356.0 | 24.3 (117) | **380.3** | 46 | 9 | Khazorasp (42.5 ha) |
| **Fergana** | 6 | 110 | 40.1 | 79,750 | 340.1 | 34.4 (58) | **374.5** | 68 | 1 | Fergana District (35.4 ha) |
| **Andijan** | 1 | 65 | 18.4 | 37,132 | 250.3 | 38.0 (126) | **288.3** | 55 | 1 | Andijan District (47.3 ha) |
| **Tashkent City** | 40 | 203 | 52.6 | 166,589 | 207.8 | 0.0 (0) | **207.8** | 36 | 0 | Yangihayot (61.1 ha) |
| **TOTAL** | **84** | **1,242** | **580.8** | **1,273,128** | **6,615.6** | **1,350.4**† (**1,384.3** official) | **7,966.1**† (**7,999.9** official) | **750** | **84** | — |

*\*Syrdarya Region additionally hosts the landmark **365,000 ha Agricultural Land Privatization Pilot** launching in 2027 (announced December 2026).*  
*†Official Lex.uz clerical discrepancy transparently preserved: PF-177 Annex 7a's summary header row states **2,200 lots / 1,384.3 ha** (summing with Annex 7's 6,615.6 ha to **7,999.9 ha**, reported as ~8,000 ha), whereas summing the published regional line items in Annex 7a yields **2,204 lots / 1,350.4 ha** (a 33.9 ha official table variance).*

---

## PF-177 Buyer Terms & Auction Rules (2026 Overhaul)

The atlas includes an **interactive PF-177 Payment Terms Calculator** inside the `PF-177` tab (enter any lot value in USD millions or UZS billions) modeling the exact statutory payment incentives:

| Parameter | Prior Regime | Under PF-177 (Effective 8 Sep 2026) |
|---|---|---|
| **Advance Down Payment** | 35% (or 30%) | **15%** payable within 30 calendar days |
| **Installment Interest Rate** | ~14% / yr (Central Bank base rate) | **0% interest-free** |
| **Full-Payment Cash Discount** | 15–20% (limited scope) | **25% discount** if paid in full within 6 months (assets >23,000 BRV / land >8,000 BRV) |
| **5-Year Installment Plan** | 3 years max | **Up to 5 years at 0%** upon paying 35% within 3 months |
| **7-Year Installment Plan** | Not available | **Up to 7 years at 0%** upon paying 50% within 6 months |
| **Early Redevelopment Right** | Only after 100% payoff | **Permitted at 50% paid** (renovation, demolition & new construction allowed) |
| **Collateral Pledge Right** | Only after 100% payoff | **Permitted at 35% paid within 1 month** (requires bank guarantee or insurance policy for remaining balance) |
| **Unsold Price Step-Down** | Static appraisal floor | **−10% steps down to 10% of book value** after 3 months unsold; lot split/re-bundle after 2 months |
| **Stalled Legacy Relistings** | Repeated failed auctions | **84 assets relisted from 1 million UZS (~$80)** (Annex 9; led by Karakalpakstan 20, Jizzakh 18) |

---

## Official MIIT Investor Pitch Decks & Law No. OʻRQ-907 Framework

Thirty-three mapped deals — plus the dedicated `Sources` tab — link directly to six official downloadable investor pitch decks hosted by the Ministry of Investment, Industry and Trade (`invest.miit.uz` / `invest.gov.uz/en/guide/project/category/7` / `us-uz.gov.uz/en/window/7`):

1. **[Privatization of State Assets — 15-Page Flagship Prospectus (PDF)](https://invest.miit.uz/document/services/portal/PRIVATIZATION/Privatization%20of%20state%20assets.pdf)** — 10 TPPs (1,420.8 ha / 1,062,570 m²), Tashkent City 3 bank skyscrapers (229,123 m²), Technopark (110.7 ha), 5 hotels, Sherabad Cement, insurance, leasing, coal & auto suppliers.
2. **[UzAuto Motors JSC Pitch Deck (PDF)](https://invest.miit.uz/document/services/portal/PRIVATIZATION/Uzautomotors/%D0%9F%D1%80%D0%B5%D0%B7%D0%B5%D0%BD%D1%82%D0%B0%D1%86%D0%B8%D1%8F%20UzAuto%20Motors.pdf)** — 99.7% stake · $4.1B revenue · $2.4B assets · 16,640 staff · 72 ha Asaka & 40 ha Khorezm plants.
3. **[UzAuto Motors Powertrain JSC (UMPT) Pitch Deck (PDF)](https://invest.miit.uz/document/services/portal/PRIVATIZATION/UzAuto%20Motors%20Powertrain/%D0%9F%D1%80%D0%B5%D0%B7%D0%B5%D0%BD%D1%82%D0%B0%D1%86%D0%B8%D1%8F%20UMPT.pdf)** — 100% stake · 304k engine capacity (CSS Prime + B-DOHC) · 16 ha Tashkent site · $78.1M net profit.
4. **[Uzagroleasing JSC Investor Presentation (PDF)](https://invest.miit.uz/document/services/portal/PRIVATIZATION/Uzagro%20leasing/%D0%9F%D1%80%D0%B5%D0%B7%D0%B5%D0%BD%D1%82%D0%B0%D1%86%D0%B8%D1%8F_DI_ENG.pdf)** — 97.5% stake · $66.3M income · $315.4M assets · 14 regional branches.
5. **[Uzbekistan GTL LLC — Privatization Goldmine (PDF)](https://invest.miit.uz/document/services/portal/PRIVATIZATION/Uzbekistan%20GTL/Uzbekistan%20GTL_%20Privatization%20Goldmine.pdf)** — 100% stake · 235.7 ha plant · $400.3M revenue · $2.3B assets · 3.6 bcm gas → 1.6 Mt/yr synthetic fuels.
6. **[Uzmetkombinat JSC — 2025 Steel Giant Unleashed (PDF)](https://invest.miit.uz/document/services/portal/PRIVATIZATION/Uzmetkombinat/Uzmetkombinat%202025_%20Steel%20Giant%20Unleashed.pdf)** — 91% stake (PQ-145 #28) · $607.3M income · $982.8M assets · $21.8M net profit · 33% domestic share.

The `Sources` tab also embeds the **7 statutory privatization methods** and **3 transaction stages** under **Law No. OʻRQ-907** ([Lex.uz doc 6800650](https://lex.uz/en/docs/6800650), as amended through Nov 2026): Electronic auction, Competitive tender (80/20 price/conditions score), Public invitation for negotiations (NDA → VDR → NBO → BO), Competitive dialogue, Stock exchange trading, Contribution to charter capital, and Lease with subsequent privatization (regulatory sandbox), alongside UzSAMA Call Center **1082** and MIIT contact channels.

---

## Interactive Features, Controls & Deep-Linking

- **Clickable Layer Chips (top bar):** Toggle `PF-177 Stakes`, `PQ-145 & TPPs`, `UzNIF & IPOs`, `Land & RE`, `Regions & Land`, `Completed`, and `Reversed` independently on and off.
- **Clickable Location Pins & On-Map Tender Cards:** Click any marker icon or its text label (all **111 pins**) to open an instant floating on-map tender card with stake/land metrics, direct **Pitch Deck PDF** download button (on 33 flagship deals), and one-click jump into the full dossier & official PF-177 STIR registry table.
- **Colour Mode Switch (Legend):** Recolour all mapped entities by **Deal Track** (PF-177 / PQ-145 / UzNIF / Land / Completed / Reversed) or by **Economic Sector** (Banking & Finance / Power & Energy / Industry, Mining & Auto / Aviation, Rail & Telecom / Real Estate, Land & Tourism / Chemicals & Agribusiness).
- **Synchronized Directory & Search:** Filter by track, region, or sort order (`Scale / Value`, `Stake %`, `Land Area`, `Region`, `A–Z`) in the `Directory` tab — non-matching pins automatically dim on the map. Global search covers all **111 mapped pins**, all **14 regions**, and all **84 official PF-177 companies** (including STIR tax IDs and Uzbek/Russian aliases).
- **Zoom & Navigation:** Drag to pan, scroll/pinch to zoom, one-click **Tashkent Metro Zoom** crosshair button, **Fit Uzbekistan**, and **Dark / Light Theme Switcher** (persisted in `localStorage`).
- **Keyboard Shortcuts:** Press `/` to focus search; press `Escape` to clear the active selection.
- **Shareable URL Parameters:**
  - `?tab=pf177` (or `overview`, `directory`, `land`, `uznif`, `sources`) — open directly on a specific ledger tab
  - `?id=pf-turonbank` or `?id=reg-samarkand` — fly straight to any entity, land parcel, or region dossier
  - `?zoom=tashkent` — open zoomed directly into the Tashkent metropolitan cluster
  - `?theme=light` or `?theme=dark` — force Light Archival or Dark Dispatch mode

---

## Repository Structure & Local Development

```text
uzbekistan-privatization-atlas/
├── index.html                  Built standalone page (committed; served directly by Vercel)
├── og.png                      Custom 1200×630 Open Graph / Twitter share card
├── favicon.svg                 Custom vector emblem (cadastral parcel + gold stake ring)
├── favicon.ico                 32×32 multi-browser ICO icon
├── favicon-32.png              32×32 PNG favicon
├── apple-touch-icon.png        180×180 iOS home-screen icon
├── vercel.json                 Clean URLs & HTTP security/cache headers
├── .vercelignore               Excludes build sources & docs from production deployment
├── README.md                   This documentation
├── dist/
│   └── uzbekistan-privatization-atlas.html   Headless embeddable fragment (--artifact)
├── docs/
│   ├── screenshot-dark.png     1440×900 dark theme render verification
│   └── screenshot-light.png    1440×900 light theme render verification
├── scripts/
│   └── og/
│       ├── render.py           Re-renders og.png (from 2× 2400×1260), favicons & .ico via Chrome
│       └── og@2x.png           Retina 2400×1260 master share image
└── src/
    ├── base.json               Natural Earth borders/rivers/lakes/cities + geoBoundaries 14 UZB regions
    ├── d_sources.js            Canonical linked bibliography (50 primary & analytical sources + 6 MIIT PDFs)
    ├── d_regions.js            All 14 oblasts with exact PF-177 Annex 1, 7, 7a, 8 & 9 metrics
    ├── d_pf177_registry.js     Complete official 84-company PF-177 registry (STIR IDs & stakes)
    ├── d_entities.js           Mapped PF-177 stakes, PF-70 tenders, 10 TPPs & UzNIF/IPO flagships
    ├── d_land.js               Major land zones, mega PF-177 properties, resorts & FEZ corridors
    ├── d_precedents.js         Completed benchmarks (2021–2026) & reversed/contested cases
    ├── d_meta.js               Header KPIs, 2020–2026 proceeds series, PF-177 rules, overview & method
    ├── page.tpl.html           CSS themes, interactive SVG map engine, calculator & directory UI
    └── build.py                Single-file assembler
```

### Rebuilding After Data or Style Edits

```bash
# 1. Rebuild standalone index.html (runs directly from disk)
python3 src/build.py

# 2. Rebuild headless artifact fragment
python3 src/build.py --artifact

# 3. Re-render custom Open Graph card (og.png) and favicon suite (uses installed Google Chrome + sips)
python3 scripts/og/render.py
```

---

## Methodology, Data Limits & Primary Sources

- **Compiled:** December 2026 exclusively from public official legislation, capital-market disclosures, multilateral reviews, and open-source reporting.
- **Primary Legal & Market Sources:**
  - [Presidential Decree No. PF-177 (28 Aug 2026) — Full Text & 13 Annexes (Lex.uz)](https://www.lex.uz/uz/docs/8458324)
  - [Presidential Resolution No. PQ-145 (21 Apr 2025) — 29 Large SOEs & 12 IPOs (Lex.uz)](https://lex.uz/uz/docs/7488164)
  - [Law No. OʻRQ-907 "On Privatization of State Property" (Lex.uz)](https://lex.uz/en/docs/6800650)
  - [State Assets Management Agency (UzSAMA / Davaktiv)](https://davaktiv.uz/en/), [Gov.uz Privatization Section (Call Center 1082)](https://gov.uz/en/davaktiv/sections/davlat-aktivlarini-sotish-va-xususiylashtirish) & [Gov.uz PF-177 Release](https://gov.uz/en/davaktiv/news/view/208623)
  - [Invest Uzbekistan (MIIT) Privatisation Guide](https://invest.gov.uz/en/guide/privatisation), [Category 7 Proposals](https://invest.gov.uz/en/guide/project/category/7) & [US–Uzbekistan Business Council Window 7](https://us-uz.gov.uz/en/window/7)
  - [E-Auksion Uzbekistan — Live Electronic Auction Platform](https://e-auksion.uz/)
  - [London Stock Exchange — National Investment Fund of Uzbekistan (UzNIF) Listing (May 2026)](https://www.londonstockexchange.com/en/news/new-listings/2026/london-stock-exchange-welcomes-listing-national-investment-fund-republic-uzbekistan-uznif) & [UzNIF Portal](https://uznif.com/)
  - [IMF 2026 Article IV Consultation — Republic of Uzbekistan](https://www.elibrary.imf.org/view/journals/002/2026/152/article-A001-en.xml)
  - [U.S. Department of State — 2026 Investment Climate Statement: Uzbekistan](https://www.state.gov/reports/2026-investment-climate-statements/uzbekistan)
  - [Fitch Ratings — Uzbekistan Bank Privatization Review](https://www.fitchratings.com/research/banks/uzbekistan-bank-privatization-supported-by-more-focused-program-11-11-2025) & [S&P Global Ratings — Asakabank](https://www.spglobal.com/ratings/en/regulatory/article/-/view/type/HTML/id/3656851)
  - [World Bank in Uzbekistan](https://www.worldbank.org/en/country/uzbekistan) & [EBRD in Uzbekistan](https://www.ebrd.com/where-we-are/uzbekistan/overview.html)
  - Independent & regional reporting: Gazeta.uz, Spot.uz, Interfax, Caspian Post, The Times of Central Asia, Fergana Agency, UzDaily, Tashkent Times, Mining.com, bne IntelliNews, RFE/RL (Ozodlik), Dentons, Cleary Gottlieb, Pactum Legal, and Cappa.uz.
- **Map Geometry Attribution:** Country borders, lakes, rivers, and cities from [Natural Earth](https://www.naturalearthdata.com/) (Public Domain); Uzbekistan's 14 internal ADM1 regional boundaries from [geoBoundaries](https://www.geoboundaries.org/) / OpenStreetMap contributors (ODbL 1.0).
- **Scope & Disclaimer:** Individual small rural real estate properties among the 1,242 objects and 2,950+ district land lots are aggregated into exact regional profiles on the clickable 14-region layer, while all 84 PF-177 corporate stakes and the largest mega-parcels are individually searchable. Indicative valuations reflect published transaction figures or asset-scale markers where UzSAMA starting appraisals have not yet posted. Always verify live lot status, encumbrances, and cadastral surveys directly on `e-auksion.uz` and `davaktiv.uz` before bidding.
