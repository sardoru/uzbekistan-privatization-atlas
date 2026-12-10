/* Header KPIs, 2020–2026 privatization proceeds series, PF-177 terms, editorial overview, method & bibliography. */
D.asof='Presidential Decree PF-177 (28 Aug 2026), PF-70 strategic tenders, UzNIF LSE IPO & regional land allocations — compiled Dec 2026 from Lex.uz, UzSAMA & LSE filings.';

D.kpi=[
 {v:'€7.6B',u:'100T UZS',l:'PF-177 state assets on sale'},
 {v:'84',u:'firms',l:'Stakes (62 Annex 2 + 22 Annex 4)'},
 {v:'1,242',u:'sites',l:'Real estate (581 ha · 1.27M m²)'},
 {v:'8,000',u:'ha',l:'Non-ag land (+365k ha farm pilot)'},
 {v:'€1.06B',u:'14T UZS',l:'Min. 2026 budget proceeds target'}
];

/* Privatization proceeds & asset-sale volumes (trillion UZS) from Davaktiv / UzDaily / President.uz / PF-177.
   Note: 2020–2025 cumulative proceeds reached 77.6T UZS (55× the 1.1T UZS total of the prior decade). */
D.proceeds=[
 {y:2020,sold:1.1,lbl:'1.1T'},
 {y:2021,sold:4.5,lbl:'4.5T'},
 {y:2022,sold:11.3,lbl:'11.3T'},
 {y:2023,sold:13.2,lbl:'13.2T'},
 {y:2024,sold:17.4,offered:24.4,lbl:'17.4T'},
 {y:2025,sold:30.1,budget:10.0,lbl:'30.1T'},
 {y:2026,sold:29.5,offered:100.0,budget:14.0,est:true,lbl:'~€2.3B (11m)'}
];

D.pf177Terms=[
 {rule:'Advance down payment',before:'35% (or 30%)',now:'15% within 30 calendar days',note:'Unified across state corporate stakes, real estate & non-ag land plots.'},
 {rule:'Installment interest rate',before:'~14% / yr (CB rate)',now:'0% interest-free',note:'Eliminates financing carry on remaining installment balances.'},
 {rule:'Full-payment discount',before:'15–20% (limited)',now:'25% discount (if paid in 6 mo)',note:'Applies to large lots (>23,000 BRV assets or >8,000 BRV land).'},
 {rule:'5-year 0% installment',before:'3 years',now:'Up to 5 years (0% interest)',note:'Unlocked upon paying 35% of lot value within 3 months.'},
 {rule:'7-year 0% installment',before:'Not available',now:'Up to 7 years (0% interest)',note:'Unlocked upon paying 50% of lot value within 6 months.'},
 {rule:'Early redevelopment right',before:'Only at 100% paid',now:'Permitted at 50% paid',note:'Buyers may renovate, reconstruct, or demolish & rebuild before final payoff.'},
 {rule:'Unsold price step-down',before:'Static book floor',now:'−10% steps down to 10% book',note:'Triggered after 3 months unsold; Davaktiv can also split/re-bundle lots after 2 months.'},
 {rule:'Symbolic 1M UZS relistings',before:'Repeated failed lots',now:'84 lots from 1M UZS (~$80)',note:'Annex 9 relists long-unsold regional assets (led by Karakalpakstan 20, Jizzakh 18).'}
];

D.overview={
 title:'€7.6 billion on the block — and a test of who buys Uzbekistan',
 lead:[
  'On 28 August 2026, President Shavkat Mirziyoyev signed Decree No. PF-177, launching Uzbekistan’s most aggressive state-asset sell-off to date: 100 trillion UZS (~€7.6 billion / ~$8.3B) of state stakes in 84 companies, 1,242 real estate properties (581 hectares and 1.27 million m² of buildings), and 8,000 hectares of non-agricultural land across all 14 regions — aiming for at least 14 trillion UZS (€1.06B) in budget receipts before year-end.',
  'PF-177 sits atop two wider privatization tracks already reshaping the country: the May 2026 London & Tashkent dual IPO of Franklin Templeton-managed UzNIF ($1.95B market cap, ~$600M raised across 13 strategic SOEs) and the PF-70 / PP-145 international auction pipeline covering UzAuto Motors, Uzbekistan GTL, Navoiyazot, 10 thermal power plants, and 12 flagship IPO candidates — plus a landmark December 2026 announcement opening 365,000 hectares of Syrdarya farmland to private ownership in 2027.'
 ],
 chartNote:'Annual privatized asset-sale values (trillion UZS) compiled from UzSAMA/Davaktiv & UzDaily reports (2020–2025 cumulative sales reached 77.6T UZS vs 1.1T UZS across the entire 2010–2019 decade). *2026 reflects ~€2.3B (~29.5T UZS) reported over the first 11 months against the 100T UZS PF-177 pipeline and 14T UZS minimum cash budget target.',
 issues:[
  {t:'Why PF-177 slashed prices and down payments',d:'Previous auctions stalled on inflated state appraisals and 35% upfront cash demands. PF-177 cuts down payments to 15%, drops installment interest from ~14% to 0% for up to 7 years, offers a 25% discount for 6-month cash settlement, lets buyers demolish/rebuild at 50% paid, and forces 10% step-downs down to 10% of book value after 3 months unsold.'},
  {t:'Where the 8,000 hectares of land actually sit',d:'Direct parsing of PF-177 Annex 7 (6,615.6 ha) and Annex 7a (1,384.3 ha official headline / 1,350.4 ha sum of lines) reveals Samarkand (#1, 1,246 ha), Tashkent Region (#2, 1,038 ha), and Karakalpakstan (#3, 885 ha) absorb nearly 40% of all non-agricultural auction land. At the single-district level, Termez district (180 ha), Bekabad (160 ha), Samarkand City (160 ha), Ohangaron (152 ha), and Karmana/Navoi (146 ha) lead nationwide.'},
  {t:'The 2027 agricultural land watershed (365,000 ha)',d:'While PF-177 covers non-agricultural urban & industrial land, President Mirziyoyev announced in December 2026 a historic 3-year pilot beginning in 2027 to privatize 365,000 hectares of farmland in Syrdarya Region — ending Uzbekistan’s post-Soviet prohibition on private farmland ownership.'},
  {t:'Capital markets breakthrough vs. mega-miner hesitation',d:'UzNIF’s May 2026 dual listing in London and Tashkent (anchored by BlackRock and Franklin Resources) and Mobiuz’s $351M sale to a US consortium in June 2026 proved global institutional appetite exists. Yet NMMC’s planned gold IPO was paused as record gold prices made retaining 100% of state dividends too valuable to the Treasury.'},
  {t:'The Saneg / Enter Engineering reversal warning',d:'In mid-2026 Uzbekistan terminated the $100M 2022 privatization of Fergana Oil Refinery and returned it 100% to state ownership amid the collapse of Bakhtiyor Fazylov’s Enter Engineering / Eriell / Saneg empire ($131M in unpaid wages to 38,700 workers). A January 2026 Cabinet order forced the distress sale of 8 Silk Road Samarkand hotels and corporate HQs via Saneg Aktiv, while former Uzbekneftegaz leadership went on trial.'},
  {t:'Discretionary carve-outs & governance watchpoints',d:'IMF (2026 Article IV), U.S. State Dept. (2026 ICS), and watchdogs note persistent beneficial-ownership opacity. PF-177 exempts prime assets like Uzexpocentre (91.83%) and IBC (79.27%) into Presidential Administration-approved terms; Sea Breeze Charvak (577 ha) received a direct non-auction lease at a 100× valuation discount; and UzPost’s board reshuffle drew Anti-Corruption Agency intervention.'},
  {t:'85 SOEs slated for liquidation & 2030 state-creation freeze',d:'Alongside active sales, PF-177 orders the liquidation or reorganization of 85 structurally inefficient state enterprises (Annex 6/10) while Decree PF-70 enforces a moratorium until 1 January 2030 banning creation of new state-owned companies outside defense and security.'}
 ],
 howto:'Click any marker or any of Uzbekistan’s 14 regions to open its full dossier — including exact PF-177 regional land hectares, real estate counts, stake bars, risks, and primary sources. Toggle layers at the top to isolate planned PF-177 deals, strategic PF-70 tenders, UzNIF IPOs, land zones, or completed/reversed precedents. Switch between Deal Track and Sector colors in the Legend.'
};

D.method=[
 'Compiled in December 2026 directly from primary official Uzbek legislation — including the full unabridged text and all 13 annexes of <b>Presidential Decree No. PF-177 (28 August 2026)</b> published on Lex.uz (doc 8458324) — alongside UzSAMA (Davaktiv), London Stock Exchange UzNIF listing disclosures, Decree PF-70 / PP-145 schedules, IMF 2026 Article IV, Fitch, S&P Global, U.S. State Dept. 2026 Investment Climate Statement, and reporting by Gazeta.uz, Spot.uz, Interfax, Caspian Post, Times of Central Asia, Fergana Agency, and RFE/RL.',
 '<b>Exact official PF-177 accounting.</b> Regional counts in all 14 oblast panels come directly from PF-177 Annex 1 (84 corporate stakes = 62 in Annex 2 + 22 accelerated in Annex 4; 1,242 properties = 724 Annex 3 + 221 Annex 4 + 191 administrative buildings Annex 5 + 106 NGO properties Annex 5b; totaling 580.83 ha of attached land and 1,273,128 m² of buildings), Annex 7 (6,615.6 ha non-agricultural land by district), Annex 7a (master-planned mahalla lots), Annex 8 (750 ready-made utility lots), and Annex 9 (84 long-unsold lots relisted from 1M UZS).',
 '<b>Official table discrepancy noted transparently.</b> In PF-177 Annex 7a on Lex.uz, the headline summary row states 2,200 lots totaling 1,384.3 ha (making 6,615.6 + 1,384.3 = 7,999.9 ha, reported as ~8,000 ha), while summing the published regional line items yields 2,204 lots totaling 1,350.4 ha (a 33.9 ha official clerical gap). Regional panels display the exact summed line items while national KPIs report the official ~8,000 ha decree headline.',
 '<b>Geographic placement & footprints.</b> Industrial plants, power stations, resorts, and headquarters are placed at their mapped facility or district coordinates; multi-site bundles (such as the 15 Tashkent bazaars or Fergana Valley market cluster) sit on their primary commercial hub and list every individual entity & STIR ID inside the dossier and PF-177 registry tab. Dashed emerald circles on land markers scale logarithmically with land area (hectares). Markers that overlap at national zoom nudge apart cleanly and return to their true coordinates as you zoom in.',
 '<b>What is not individually pinned.</b> All 1,242 individual real estate buildings (many of which are small rural mahalla offices or garages under 0.1 ha) and all 2,950+ district land lots are aggregated into exact regional profiles on the clickable 14-region map layer, while the largest mega-parcels (10–365,000 ha) and all 84 PF-177 corporate stakes are individually searchable.',
 '<b>Disclaimer.</b> This is an independent open-source research atlas. Valuation figures marked indicative or "not published" reflect the absence of public UzSAMA starting appraisals prior to E-auksion lot publication. Always verify live bidding status, encumbrances, and cadastral boundaries directly on E-auksion.uz and Davaktiv.uz before making investment decisions.'
];

D.sources=[
 S.lex177,S.gov177,S.dav,S.eauk,S.casp177,S.tca177,S.gaz177,S.spot177,S.ifx177,S.pac177,
 S.lse,S.cleary,S.uznif,S.cappa70,S.ipo12,S.nmmc,S.uzauto,S.fitch,S.spbank,S.mobiuz,
 S.samauto,S.humo,S.saneg1,S.saneg2,S.saneg3,S.uzpost,S.seabr,S.newtash,S.syrd,S.tot55,
 S.rferl,S.ics26,S.imf26,S.wb,S.ebrd,S.geob,S.ne
];
