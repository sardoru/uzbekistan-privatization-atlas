/* Landmark Completed (2021–2026) and Reversed / Forced-Sale / Contested Privatization Precedents.
   Allows users to toggle historical closed deals and governance flashpoints on/off against planned deals.
   track: 'completed' | 'contested'
*/
D.precedents=[
/* ==================== COMPLETED LANDMARK PRIVATIZATIONS ==================== */
{id:'c-mobiuz',name:'Mobiuz (Universal Mobile Systems)',short:'Mobiuz ($351M)',alt:'SOLD JUNE 2026 · 100% to US consortium ($351M + $500M) · Pre-sale: $166M rev, $38M EBITDA, 7.8M users',
 lat:41.319,lon:69.295,region:'Tashkent City',regId:'reg-tashkent-city',track:'completed',sector:'transport',kind:'done',
 pct:100,valM:351,valTxt:'$351M price + $500M 5G commitment',status:'COMPLETED JUNE 2026 · Landmark Telecom Exit',
 decree:'PQ-145 #1 / UzSAMA International Tender (Rothschild & KPMG)',
 deck:S.miitpdf,
 facts:[
  ['Buyer','US-led consortium comprising McKim & Company and technology partner JVR Enterprises.'],
  ['Deal value','$351 million purchase price for 100% state equity PLUS a binding $500 million capital-investment commitment for 5G and digital network expansion (~9.2× pre-sale EBITDA).'],
  ['Official MIIT pre-sale metrics','Net Revenue: $166 million · EBITDA: $38 million · Subscribers: 7.8 million · ARPU: $1.8 · Authorized Capital: $81.4 million.'],
  ['Advisors','Rothschild & Co (lead privatization consultant) and KPMG (valuation/due diligence).']
 ],
 risks:['Sets a high competitive benchmark for Uzbektelecom\'s upcoming SPO and remaining PQ-145 tenders.'],
 approx:'Placed at Mobiuz headquarters, Amir Temur Ave., Tashkent.',src:[S.mobiuz,S.miitpdf,S.lex145,S.cappa70]},

{id:'c-ipoteka',name:'Ipoteka Bank',short:'Ipoteka Bank ($324M)',alt:'SOLD 2023 · Majority stake to Hungary\'s OTP Bank for $324M',
 lat:41.315,lon:69.266,region:'Tashkent City',regId:'reg-tashkent-city',track:'completed',sector:'finance',kind:'done',
 pct:75,valM:324,valTxt:'$324M (75% first tranche → 100% path)',status:'COMPLETED 2023 · Flagship Bank Privatization',
 decree:'Uzbekistan Banking Reform Strategy (IFC Advisory)',
 facts:[
  ['Buyer','OTP Bank Plc (Hungary\'s largest banking group — first EU strategic bank to enter Uzbekistan).'],
  ['Deal value','$324 million for controlling 75% stake (2023) with structured second-stage buyout path for remaining 25%.'],
  ['Legacy impact','Proved foreign strategic bank privatization is achievable, though subsequent post-closing NPL absorption caused the government to slow SQB/Asakabank/Turonbank timelines for deeper balance-sheet cleanup first.']
 ],
 risks:['Post-closing credit-loss provisioning at Ipoteka became the main lesson driving pre-sale recapitalization at Asakabank and SQB.'],
 approx:'Placed at Ipoteka Bank headquarters, Shakhrisabz St. 30, Tashkent.',src:[S.fitch,S.ebrd]},

{id:'c-cocacola',name:'Coca-Cola Bottlers Uzbekistan',short:'Coca-Cola Uzb ($252M)',alt:'SOLD 2021 · 57.12% to Turkey\'s Coca-Cola İçecek for $252.3M',
 lat:41.362,lon:69.266,region:'Tashkent City',regId:'reg-tashkent-city',track:'completed',sector:'agro',kind:'done',
 pct:57.12,valM:252.3,valTxt:'$252.28M (Rothschild & Dentons)',status:'COMPLETED 2021 · Consumer Benchmark',
 decree:'UzSAMA Competitive International Tender',
 facts:[
  ['Buyer','Coca-Cola İçecek A.Ş. (Turkey / Anadolu Group), advised on the sell-side by Rothschild & Co and Dentons.'],
  ['Deal value','$252.28 million for 57.12% state stake — widely cited by IFIs as the early gold-standard transparent tender in Uzbekistan\'s reform era.'],
  ['Post-privatization','Buyer built major new bottling plants in Samarkand and Namangan, demonstrating strong post-sale FDI follow-through.']
 ],
 risks:['Clean consumer franchise with global brand license — far easier to value than indebted heavy-industrial SOEs.'],
 approx:'Placed at Coca-Cola Bottlers Uzbekistan main plant, Bektemir / Tashkent.',src:[S.tot55,S.dav]},

{id:'c-qizilqum',name:'Qizilqumsement JSC',short:'Qizilqumsement (~$170M)',alt:'SOLD 2022 · 86.92% to United Cement Group for 1.89T UZS (~$170M)',
 lat:40.075,lon:65.375,region:'Navoi',regId:'reg-navoi',track:'completed',sector:'industry',kind:'done',
 pct:86.92,valM:170,valTxt:'1.89T UZS (~$170M)',status:'COMPLETED 2022 · Heavy Industry Exit',
 decree:'UzSAMA Strategic Tender',
 facts:[
  ['Buyer','United Cement Group (Cyprus-registered Central Asian cement group — dominant regional player across Kazakhstan, Kyrgyzstan & Uzbekistan).'],
  ['Deal value','1.89 trillion UZS (~$170 million) for 86.92% state stake in Uzbekistan\'s largest cement producer (~3.5M t/yr capacity).']
 ],
 risks:[
  'Frequently cited by institutional analysts and minority-investor advocates regarding minority-shareholder governance, delisting rules, and domestic cement-market concentration.'
 ],
 approx:'Placed directly at Qizilqumsement plant, Navoi.',src:[S.rferl,S.dav]},

{id:'c-ferganaazot',name:'Ferganaazot JSC',short:'Ferganaazot ($140M)',alt:'SOLD 2023 · 99.02% to Singapore\'s Indorama for $140M + $100M capex',
 lat:40.398,lon:71.825,region:'Fergana',regId:'reg-fergana',track:'completed',sector:'agro',kind:'done',
 pct:99.02,valM:140,valTxt:'$140M + $100M modernization capex',status:'COMPLETED 2023 · Chemical Flagship Exit',
 decree:'UzSAMA Tender (Deloitte & IFC)',
 facts:[
  ['Buyer','Indorama Corporation (Singapore — already Uzbekistan\'s largest private cotton-textile investor).'],
  ['Deal value','$140 million ($130M USD + 107B UZS) for 99.02% stake, paired with a $100M modernization commitment to cut natural gas intensity.']
 ],
 risks:['Blueprint for upcoming Navoiyazot (75%) and Dehkanabad Potash (100%) chemical tenders; heavily exposed to winter gas curtailment in the Fergana Valley.'],
 approx:'Placed directly at Ferganaazot fertilizer complex, Fergana.',src:[S.dav,S.tot55]},

{id:'c-hyatt',name:'Hyatt Regency Tashkent',short:'Hyatt Regency ($87M)',alt:'SOLD 2022 · 100% of Poytaxt Qurilish va Xizmat to Abu Dhabi Uzbek Investment',
 lat:41.318,lon:69.277,region:'Tashkent City',regId:'reg-tashkent-city',track:'completed',sector:'realestate',kind:'done',
 pct:100,valM:87,valTxt:'$87M (KPMG sell-side advisor)',status:'COMPLETED 2022 · Hospitality Benchmark',
 decree:'UzSAMA International Tender (KPMG)',
 facts:[
  ['Buyer','Abu Dhabi Uzbek Investment LLC (sovereign UAE–Uzbekistan investment joint venture).'],
  ['Deal value','$87 million for 100% of the flagship 300-room 5-star hotel in central Tashkent — originally built with ~$200M+ in state financing.']
 ],
 risks:['Highlighted the gap between historical state construction cost and private market clearing price — a key lesson behind PF-177\'s 2026 discounting rules.'],
 approx:'Placed directly at Hyatt Regency Tashkent, Navoi St. 1A, Tashkent.',src:[S.dav,S.tot55]},

{id:'c-samauto',name:'SamAuto (Samarkand Automobile Plant)',short:'SamAuto ($80M)',alt:'SOLD NOV 2025 · 75.2% to Turkey\'s Anadolu Isuzu for $80M + $80M capex',
 lat:39.692,lon:66.988,region:'Samarkand',regId:'reg-samarkand',track:'completed',sector:'industry',kind:'done',
 pct:75.2,valM:80,valTxt:'$80M price + $80M EV-bus commitment',status:'COMPLETED NOV 2025 · Auto Sector Precedent',
 decree:'UzSAMA International Tender (KPMG & Dentons)',
 facts:[
  ['Buyer','Anadolu Isuzu Otomotiv Sanayi ve Ticaret A.Ş. (Turkey — already strategic commercial-vehicle partner).'],
  ['Deal value','$80 million base purchase price for 75.2% stake PLUS an $80 million investment commitment to manufacture 12–18m high-capacity & electric buses in Samarkand.'],
  ['Advisors','KPMG and Dentons advised UzSAMA — establishing the legal template for UzAuto Motors\' upcoming tender.']
 ],
 risks:['Positive proof-of-concept for Uzbekistan\'s automotive privatization push ahead of UzAuto Motors (99.7%).'],
 approx:'Placed directly at SamAuto manufacturing plant, Samarkand.',src:[S.samauto]},

{id:'c-humo',name:'Humo (National Interbank Processing Center)',short:'Humo Payment ($65M)',alt:'SOLD JAN 2025 · 100% to Paynet for $65M (Deloitte advisor)',
 lat:41.310,lon:69.259,region:'Tashkent City',regId:'reg-tashkent-city',track:'completed',sector:'finance',kind:'done',
 pct:100,valM:65,valTxt:'$65M (100% state stake)',status:'COMPLETED JAN 2025 · Fintech Infrastructure',
 decree:'UzSAMA Open Competitive Process (Deloitte)',
 facts:[
  ['Buyer','Paynet JSC (Uzbekistan\'s dominant bill-payment operator, itself privatized in 2022).'],
  ['Deal value','$65 million for 100% of Uzbekistan\'s national payment-card switch (~27M+ cards issued).'],
  ['Market structure','Created a consolidated domestic fintech giant competing alongside Uzcard and Uzum; Paynet outbid regional contenders including Kazakhstan\'s Kaspi.kz (which withdrew earlier).']
 ],
 risks:['Kaspi.kz\'s withdrawal before final bidding raised questions among foreign fintech investors about regulatory symmetry.'],
 approx:'Placed in central Tashkent financial corridor.',src:[S.humo]},

{id:'c-rubber',name:'First Rubber Engineering Plant (Birinchi Rezinotexnika)',short:'Angren Rubber ($80M)',alt:'SOLD · $80M · Central Asia\'s sole auto/agricultural tire & conveyor-belt plant (Angren FEZ)',
 lat:41.008,lon:70.068,region:'Tashkent Region',regId:'reg-tashkent-region',track:'completed',sector:'industry',kind:'done',
 pct:100,valM:80,valTxt:'$80M (MIIT Slide 1 benchmark)',status:'COMPLETED · Foreign Strategic Industrial Exit',
 decree:'UzSAMA Strategic Privatization (MIIT Prospectus Slide 1)',
 deck:S.miitpdf,
 facts:[
  ['Deal value','$80 million sale highlighted in MIIT / UzSAMA\'s flagship completed foreign-investor privatization roster (sold to Tatneft / Bars tires investor group).'],
  ['Asset profile','Located in Angren Free Economic Zone; Central Asia\'s only full-scale manufacturer of automotive tires, agricultural tires, and heavy industrial conveyor belts.']
 ],
 risks:['Demonstrated industrial divestment inside Angren FEZ despite earlier capacity-utilization challenges.'],
 approx:'Placed at Birinchi Rezinotexnika plant in Angren FEZ, Tashkent Region.',src:[S.miitpdf,S.davsec]},

{id:'c-uzautotrailer',name:'UzAuto Trailer LLC (Samarkand)',short:'UzAuto Trailer ($50M)',alt:'SOLD · $50M · Heavy trucks, semi-trailers & special municipal vehicles (Jomboy)',
 lat:39.708,lon:67.088,region:'Samarkand',regId:'reg-samarkand',track:'completed',sector:'industry',kind:'done',
 pct:100,valM:50,valTxt:'$50M (MIIT Slide 1 benchmark)',status:'COMPLETED · Commercial Vehicle Exit',
 decree:'UzSAMA Strategic Privatization (MIIT Prospectus Slide 1)',
 deck:S.miitpdf,
 facts:[
  ['Deal value','$50 million completed privatization cited in MIIT / UzSAMA\'s flagship foreign-investor benchmark table (acquired by Tatarstan\'s Technopolis Khimgrad / industrial consortium).'],
  ['Asset profile','Produces Kamaz/heavy-duty chassis superstructures, dump trucks, tankers, and agricultural trailers in Jomboy district, Samarkand.']
 ],
 risks:['Early automotive-cluster divestment preceding SamAuto ($80M, Nov 2025) and the upcoming UzAuto Motors tender.'],
 approx:'Placed at UzAuto Trailer industrial complex, Jomboy, Samarkand Region.',src:[S.miitpdf,S.davsec]},

{id:'c-poytaxtbank',name:'Poytaxt Bank',short:'Poytaxt Bank ($10M)',alt:'SOLD 2024 · 100% to UAE\'s Bond Investments Ltd. for $10M',
 lat:41.314,lon:69.270,region:'Tashkent City',regId:'reg-tashkent-city',track:'completed',sector:'finance',kind:'done',
 pct:100,valM:10,valTxt:'$10M (100% municipal housing bank)',status:'COMPLETED 2024 · Small Bank Exit',
 decree:'UzSAMA Tender (Deloitte)',
 facts:[
  ['Buyer','Bond Investments Ltd. (UAE) acquired 100% of Tashkent\'s municipal mortgage bank for $10 million after an earlier Russian Expobank deal collapsed post-2022 sanctions.']
 ],
 risks:['Small clean-license bank acquisition demonstrating UAE investor appetite for Uzbek financial charters.'],
 approx:'Placed at Poytaxt Bank office, Islam Karimov Ave., Tashkent.',src:[S.fitch,S.dav]},

/* ==================== REVERSED, FORCED-SALE & CONTESTED PRECEDENTS ==================== */
{id:'x-fnpz',name:'Fergana Oil Refinery (FNPZ) — REVERSAL',short:'Fergana Refinery (REVERSED)',alt:'RENATIONALIZED JUNE 2026 · Terminated $100M Saneg deal & returned 100% to UzSAMA',
 lat:40.362,lon:71.815,region:'Fergana',regId:'reg-fergana',track:'contested',sector:'energy',kind:'alert',
 pct:100,valM:100,valTxt:'$100M 2022 deal TERMINATED → 100% State',status:'REVERSED / RENATIONALIZED (MID-2026)',
 decree:'UzSAMA Contract Termination (2026) · Legal Reversal',
 facts:[
  ['Original sale (May 2022)','Sold 100% to Saneg (Sanoat Energetika Guruhi, linked to Bakhtiyor Fazylov) for $100M with major Euro-5 modernization obligations. By Aug 2024 state still held 58.5% vs Saneg 41.5% amid payment delays.'],
  ['2026 Reversal','Following the financial implosion of the Saneg / Enter Engineering / Eriell group, UzSAMA invoked international legal counsel to terminate the SPA; by June 2026 FNPZ returned 100% to state ownership.'],
  ['Current status','Officials confirmed immediate re-privatization is OFF the table; refinery placed under state financial rehabilitation and international audit while seeking new modernization investors.']
 ],
 risks:[
  'Uzbekistan\'s starkest privatization cautionary tale: awarding flagship energy assets to leveraged domestic conglomerates without ring-fenced escrow/financing ended in renationalization, unpaid workers, and revoked oil licenses.'
 ],
 approx:'Placed directly at Fergana Oil Refinery complex, Fergana.',src:[S.saneg1,S.saneg2,S.saneg3]},

{id:'x-saneg-aktiv',name:'Saneg / Enter Engineering / Eriell Forced Asset Sales',short:'Saneg Aktiv Forced Sales',alt:'JAN–DEC 2026 · Cabinet-ordered sales (8 Silk Road hotels, HQs, clinics) for $131M unpaid wages',
 lat:39.670,lon:67.075,region:'Samarkand',regId:'reg-samarkand',track:'contested',sector:'realestate',kind:'alert',
 pct:100,valM:350,valTxt:'$131M wage arrears (38,700 workers) · Forced sales',status:'FORCED DIVESTMENT (2026) · Saneg Aktiv',
 decree:'Cabinet of Ministers Resolution (Jan 2026) · State Working Group',
 facts:[
  ['Trigger','A Jan 2026 Cabinet resolution exposed $131 million in unpaid wages owed to ~38,700 workers across Bakhtiyor Fazylov\'s Enter Engineering, Eriell Group, and Saneg conglomerate, alongside heavy tax and bank-loan arrears.'],
  ['Assets forced to sale (via Saneg Aktiv)','Eight hotels inside the Silk Road Samarkand tourist complex, Tashkent corporate HQs of Enter Engineering & Eriell, Tashkent International Medical Center, Altyaryk oil refinery, and Angren storage terminal.'],
  ['Criminal prosecutions','Former Uzbekneftegaz chairman Bahodir Siddiqov and executives tied to Enter Engineering & Eriell went on trial on embezzlement, abuse-of-office, and money-laundering charges; state also revoked undeveloped Saneg oil licenses.']
 ],
 risks:[
  'Directly validates years of OCCRP and RFE/RL (Ozodlik) warnings about insider contracting loops between state monopolies and politically connected domestic EPC giants.',
  'Floods the Samarkand and Tashkent commercial real estate market with distressed luxury-hotel and office supply alongside PF-177.'
 ],
 approx:'Placed at Silk Road Samarkand resort complex (8 hotels slated for sale; also spans Tashkent, Altyaryk & Angren).',src:[S.saneg1,S.saneg2,S.saneg3,S.rferl]},

{id:'x-uzpost',name:'UzPost (O\'zbekiston Pochtasi) — Contested Governance',short:'UzPost (Disputed)',alt:'Carved out of UzNIF · Wildberries-linked board shift triggered Anti-Corruption Agency probe',
 lat:41.318,lon:69.286,region:'Tashkent City',regId:'reg-tashkent-city',track:'contested',sector:'transport',kind:'alert',
 pct:29.4,valM:55,valTxt:'~29.4% state block + nationwide post-office real estate',status:'CONTESTED / GOVERNANCE REVIEW (2025–2026)',
 decree:'Anti-Corruption Agency Transparency Intervention',
 facts:[
  ['Background','Originally targeted for UzNIF and a ~29.4% public auction block; controls ~1,600+ post offices and prime nationwide logistics real estate across Uzbekistan.'],
  ['Controversy','Quiet board appointments linked to Russian e-commerce giant Wildberries (RWB) — amid competing interest from domestic champion Uzum — sparked public outcry and a formal transparency demand from Uzbekistan\'s Anti-Corruption Agency.'],
  ['Status','Removed from the final May 2026 UzNIF LSE prospectus while governance and privatization parameters remain under scrutiny.']
 ],
 risks:[
  'Illustrative test of whether strategic logistics/real-estate SOEs can be transferred via back-channel board reshuffles or must go through open E-auksion / international tender.'
 ],
 approx:'Placed at UzPost central headquarters, Oloy Bozori / Yunusabad, Tashkent.',src:[S.uzpost,S.nmmc]},

{id:'x-uzcard-aab',name:'Uzcard & Asia Alliance Bank — Insider Precedents',short:'Uzcard / AAB Precedent',alt:'Offshore/insider privatization risk benchmarks flagged by watchdogs & risk analysts',
 lat:41.326,lon:69.260,region:'Tashkent City',regId:'reg-tashkent-city',track:'contested',sector:'finance',kind:'alert',
 pct:75,valM:90,valTxt:'Flagged offshore & insider-control precedents',status:'GOVERNANCE WATCHPOINT · Prior Deals (2022)',
 decree:'Historical Watchpoints (Uzcard Oct 2022; AAB 2022)',
 facts:[
  ['Uzcard (Oct 2022)','UzSAMA sold a 75% stake in dominant payment network Uzcard via IMC-Capital to UAE-registered Berill Holding (capitalized at $1,000), raising acute beneficial-ownership transparency concerns among foreign investors.'],
  ['Asia Alliance Bank (2022)','Re-privatized after 2019 nationalization with 22.4% returning to UK-registered Gor Investment (linked to Ovik Mkrtchyan) alongside 77.6% domestic control.'],
  ['Relevance to 2026 wave','U.S. State Dept. (2026 ICS), IMF, and investigative watchdogs warn that without strict beneficial-ownership disclosure, PF-177\'s discounted 2026 auctions risk repeating opaque insider transfers.']
 ],
 risks:[
  'Beneficial-ownership transparency (BO registry enforcement) remains the #1 governance test separating Western institutional bids from offshore shell buyers.'
 ],
 approx:'Placed at Shaykhantahur / Abdulla Qodiriy financial corridor, Tashkent.',src:[S.ics26,S.rferl,S.imf26]}
];
