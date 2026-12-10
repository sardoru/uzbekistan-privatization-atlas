/* Mapped land parcels, urban expansion zones, resort leases, mega real estate complexes & Free Economic Zones.
   track: 'land' (Land & Real Estate Privatization)
   sector: 'realestate' | 'agro' | 'industry'
   ha: land area in hectares (used for proportional cadastral halo on map).
*/
D.land=[
{id:'l-syrdarya-agro',name:'Syrdarya 365,000 ha Agricultural Land Pilot (2027–2029)',short:'Syrdarya 365k ha Pilot',alt:'Historic first private farmland ownership reform in Uzbekistan · Announced Dec 2026',
 lat:40.510,lon:68.620,region:'Syrdarya',regId:'reg-syrdarya',track:'land',sector:'agro',kind:'land',
 ha:365000,valM:2000,valTxt:'Est. $20–25B national farmland asset unlock',status:'ANNOUNCED DEC 2026 · Launches 2027 (3-yr pilot)',
 decree:'Presidential Agricultural Land Reform Initiative (Dec 2026)',
 facts:[
  ['Scale & tenure breakthrough','365,000 hectares across Syrdarya Region (also referenced in regional press as Turan corridor) — Uzbekistan\'s FIRST-EVER transition of agricultural farmland from strict state-only leaseholds into private ownership rights.'],
  ['Timeline','3-year regional pilot beginning in 2027, designed as the legal & cadastral blueprint for nationwide agricultural land privatization.'],
  ['Economic rationale','Grants farmers bankable land collateral (estimated nationwide potential $20–25B) to unlock commercial credit, drip irrigation, and agribusiness investment.'],
  ['PF-177 companion land','Separate from this 365,000 ha farmland pilot, PF-177 also auctions 459.0 ha of non-agricultural land + 54 properties (36.5 ha) in Syrdarya in 2026.']
 ],
 risks:[
  'Water rights & irrigation infrastructure maintenance remain state-controlled; without transparent cadastral registries, farmland privatization risks rapid land consolidation by well-connected agro-clusters.'
 ],
 approx:'Centered across Syrdarya Region (entire oblast highlighted on the Regional Land Layer).',src:[S.syrd,S.lex177]},

{id:'l-new-tashkent',name:'New Tashkent (Yangi Toshkent) Land Auctions',short:'New Tashkent (19.7k ha)',alt:'19,700 ha eastern satellite city · 181.9 ha offered / 111.2 ha sold (1.88T UZS)',
 lat:41.245,lon:69.478,region:'Tashkent Region',regId:'reg-tashkent-region',track:'land',sector:'realestate',kind:'land',
 ha:19700,valM:1500,valTxt:'1.88T UZS (~$148M) from initial 64 plots alone',status:'ACTIVE E-AUKSION · Phased 49-yr Lease Auctions',
 decree:'New Tashkent Master Plan & PF-177 Annex 7 (43.2 ha Q1–Q4)',
 facts:[
  ['Master-plan footprint','19,700 hectares carved out east of Tashkent between the Chirchiq and Qorasuv rivers (Yuqori Chirchiq & O\'rta Chirchiq districts) to house up to 2 million residents & relocated ministries.'],
  ['Active land auctions','181.9 hectares across 105 plots offered for residential & commercial towers; first tranche of 64 plots covering 111.2 hectares sold at auction for 1.88 trillion UZS (~$148M). PF-177 Annex 7 adds a further 43.2 ha in 2026.'],
  ['Land tenure','Commercialized via E-auksion as long-term construction-ready lease rights (typically 49 years) with pre-planned utility corridors.']
 ],
 risks:[
  'Massive infrastructure financing requirement (metro extension, water, power, bridges); rapid credit expansion into Tashkent real estate monitored by IMF & Central Bank.'
 ],
 approx:'Placed at New Tashkent Phase 1 development zone east of Chirchiq River.',src:[S.newtash,S.lex177,S.eauk]},

{id:'l-seabreeze',name:'Sea Breeze Uzbekistan (Charvak Reservoir)',short:'Sea Breeze Charvak',alt:'577 ha $5B resort · Direct 25-yr lease (Cabinet Res. No. 490) · Agalarov Development',
 lat:41.632,lon:70.055,region:'Tashkent Region',regId:'reg-tashkent-region',track:'land',sector:'realestate',kind:'land',
 ha:577,valM:5000,valTxt:'$5B masterplan · Lease cut 100× to 17B UZS',status:'DIRECT LEASE AWARDED · Phase 1 (100–190 ha)',
 decree:'Cabinet of Ministers Resolution No. 490 (Direct Lease)',
 facts:[
  ['Associated land','577 hectares along the Charvak Reservoir shoreline (Bostanlyk district, near Yusufkhona and between Yakkatut & Boladala); Phase 1 covers 100–190 ha.'],
  ['Developer & design','Joint venture Sea Breeze Uzbekistan spearheaded by Azerbaijani developer Emin Agalarov (Agalarov Development); master plan by UK firm Scott Brownrigg.'],
  ['Land valuation & discount','Granted via DIRECT 25-year lease with priority renewal (bypassing open E-auksion bidding). Market lease value was appraised at ~1.7 trillion UZS (~$135M) but reduced 100-fold via an official reduction coefficient to 17 billion UZS (~$1.35M) payable over 5 years.']
 ],
 risks:[
  'Major transparency & environmental flashpoint: Charvak Reservoir is Tashkent\'s primary drinking-water source; civil society criticized the non-competitive 100× land discount, prompting strict sewage-bypass mandates.'
 ],
 approx:'Placed on the eastern shoreline of Charvak Reservoir near Yusufkhona, Bostanlyk district.',src:[S.seabr]},

{id:'l-chimgan',name:'Chimgan–Beldersoy–Chorvoq Mountain Resort Corridor',short:'Chimgan–Beldersoy Zone',alt:'Bostanlyk Free Tourist Zone · Alpine hospitality & privatized resort bases',
 lat:41.545,lon:70.005,region:'Tashkent Region',regId:'reg-tashkent-region',track:'land',sector:'realestate',kind:'land',
 ha:420,valM:350,valTxt:'Multi-hotel alpine land & resort privatization',status:'ACTIVE TOURISM ZONE · Private Resort Rollout',
 decree:'Chorvoq Free Tourist Zone & Davaktiv Resort Program',
 facts:[
  ['Scope','Flagship mountain tourism & ski corridor encompassing Beldersoy Oromgohi, Chimgan, Chorvoq Oromgohi, and Amirsoy — legacy Soviet state resort complexes privatized earlier and now surrounded by international hotel expansions (Hyatt, Wyndham, Accor, Hilton).'],
  ['PF-177 companion assets','Joined in 2026 by Bostanlyk & Parkent PF-177 divestments (Oqtosh Sanatorium, Republic Recreation Center, and Parkent 8.0 ha Chashma resort complex).']
 ],
 risks:['High alpine water, power, and road-access bottlenecks during peak winter/summer weekends.'],
 approx:'Placed at Chimgan–Beldersoy mountain resort basin, Bostanlyk district.',src:[S.pac177,S.lex177]},

{id:'l-bukhara-univ',name:'PF-177 Bukhara State University Property Complex',short:'Bukhara 15 ha Complex',alt:'15.0 ha land · 101,312 m² buildings · #1 largest building lot in PF-177 Annex 4',
 lat:39.760,lon:64.422,region:'Bukhara',regId:'reg-bukhara',track:'land',sector:'realestate',kind:'re',
 ha:15.0,valM:45,valTxt:'15.0 ha / 101,312 m² (largest PF-177 building)',status:'PF-177 Annex 4 · Accelerated Real Estate Sale',
 decree:'PF-177 (28 Aug 2026), Annex 4 (Accelerated Real Estate)',
 facts:[
  ['Scale','15.00 hectares of prime urban land and 101,311.8 m² of existing buildings at M. Iqbol St. 11, Bukhara City — the single largest building floor-area asset in the entire PF-177 decree!'],
  ['Current holder','Bukhara State University (relocating / optimizing campus holdings; part of Bukhara\'s 71 PF-177 properties totaling 51.0 ha & 184,799 m²).'],
  ['Buyer terms','Eligible for PF-177 15% down payment, 25% 6-month full-payment discount, or 5–7 yr 0% installments + right to renovate/redevelop at 50% paid.']
 ],
 risks:['Urban heritage buffer zones around historic Bukhara may cap building heights and require architectural sign-off.'],
 approx:'Placed at M. Iqbol St. campus area, Bukhara City.',src:[S.lex177]},

{id:'l-yangiyer-gh',name:'PF-177 Yangiyer Hydroponic Greenhouse Complex',short:'Yangiyer 14 ha Greenhouse',alt:'14.02 ha land · 96,962 m² glasshouse structures · SQB Bank asset',
 lat:40.276,lon:68.822,region:'Syrdarya',regId:'reg-syrdarya',track:'land',sector:'agro',kind:'re',
 ha:14.02,valM:28,valTxt:'14.02 ha / 96,962 m² (#2 PF-177 floor area)',status:'PF-177 Annex 3.10 · Public E-Auksion',
 decree:'PF-177 (28 Aug 2026), Annex 3.10 (Syrdarya)',
 facts:[
  ['Scale','14.02 hectares and 96,962.4 m² of hydroponic greenhouse & auxiliary structures at Amir Temur St. 56, Shodiyona mahalla, Yangiyer (+ adjacent 3.0 ha / 20,051 m² SQB greenhouse on the same street = 17.0 ha / 117,014 m² combined!).'],
  ['Balance holder','SQB (Sanoat Qurilish Bank) Syrdarya branch — bank foreclosure/repossessed agro-collateral monetized under PF-177 to clean SQB\'s balance sheet.']
 ],
 risks:['Winter heating fuel costs (gas vs coal conversion) heavily drove greenhouse defaults across Uzbekistan in 2023–2025.'],
 approx:'Placed at Yangiyer city, Syrdarya Region.',src:[S.lex177]},

{id:'l-sam-mironqul',name:'PF-177 Samarkand Mironqul Complex (29.1 ha)',short:'Samarkand Mironqul 29 ha',alt:'23.30 ha + 5.79 ha adjacent parcels · Largest single PF-177 Annex 3 land lot',
 lat:39.588,lon:66.915,region:'Samarkand',regId:'reg-samarkand',track:'land',sector:'realestate',kind:'re',
 ha:29.09,valM:25,valTxt:'29.09 ha Davaktiv peri-urban land complex',status:'PF-177 Annex 3.8 · Public E-Auksion',
 decree:'PF-177 (28 Aug 2026), Annex 3.8 (Samarkand)',
 facts:[
  ['Scale','Two adjacent vacant non-residential complexes in Mironqul village, Samarkand district totaling 29.09 hectares (23.30 ha + 5.79 ha) with 3,198 m² of existing structures — largest standalone land parcel in PF-177 Annex 3!'],
  ['Balance holder','State Assets Management Agency (Davaktiv); sits inside Samarkand Region, Uzbekistan\'s #1 PF-177 land market (1,246.2 ha total non-ag land).'],
  ['Also in Samarkand Annex 3.8','13.87 ha veterinary-university parcel in Nurobod + 10.30 ha former fuel depot in Pastdarg\'om.']
 ],
 risks:['Low existing building density (3,198 m² on 29 ha) makes this essentially a greenfield industrial/logistics or residential redevelopment play.'],
 approx:'Placed at Mironqul area south of Samarkand city.',src:[S.lex177]},

{id:'l-termez-hotel',name:'PF-177 Termez 20.1 ha Hotel & Trade Land Corridor',short:'Termez 20 ha + 180 ha Zone',alt:'20.10 ha Hotel Complex (Annex 3.9) + 180.0 ha Termez District Land (#1 district in Uz)',
 lat:37.245,lon:67.278,region:'Surkhandarya',regId:'reg-surkhandarya',track:'land',sector:'realestate',kind:'re',
 ha:200.1,valM:35,valTxt:'20.1 ha hotel site + 180 ha Termez land',status:'PF-177 Annex 3.9 & Annex 7 · Active Auctions',
 decree:'PF-177 (28 Aug 2026), Annex 3.9 & Annex 7 (Surkhandarya)',
 facts:[
  ['Flagship property','20.10-hectare Hotel Complex with 3,862.7 m² of buildings in Xalqobod mahalla, Termez district (held by Surkhandarya Regional Hokimiyat).'],
  ['#1 district land block','Termez district carries 180.0 hectares in PF-177 Annex 7 — the SINGLE LARGEST single-district non-agricultural land allocation anywhere in Uzbekistan!'],
  ['Trade gateway','Adjacent to Termez International Trade Center (Afghan/South Asian border free-trade hub) and Amu Darya river port.']
 ],
 risks:['Cross-border security and transit logistics tied to Afghanistan / Trans-Afghan rail developments.'],
 approx:'Placed at Termez district north of Termez city, Surkhandarya.',src:[S.lex177]},

{id:'l-karshi-def',name:'PF-177 Karshi Defense Complex (12.63 ha)',short:'Karshi 12.6 ha Site',alt:'12.63 ha land · 8,727 m² buildings · Ministry of Defense urban land transfer',
 lat:38.868,lon:65.778,region:'Kashkadarya',regId:'reg-kashkadarya',track:'land',sector:'realestate',kind:'re',
 ha:12.63,valM:18,valTxt:'12.63 ha / 8,727 m² urban redevelopment site',status:'PF-177 Annex 3.5 · Public E-Auksion',
 decree:'PF-177 (28 Aug 2026), Annex 3.5 (Kashkadarya)',
 facts:[
  ['Scale','12.63 hectares and 8,727 m² of buildings at Buyuk Turon St. 11B, Karshi City (held by Kashkadarya Regional Defense Department).'],
  ['Regional context','Part of Kashkadarya\'s 61 properties (48.9 ha) and 613.0 ha of non-agricultural land (including 468 Annex 7a master-plan lots — the highest lot count in Uzbekistan).']
 ],
 risks:['Military-to-commercial land conversion requires site remediation and municipal rezoning confirmation.'],
 approx:'Placed at Buyuk Turon district, Karshi city, Kashkadarya.',src:[S.lex177]},

{id:'l-parkent-qibray',name:'PF-177 Parkent Resort (8 ha) & Qibray DXX Wellness (4.9 ha)',short:'Parkent & Qibray Sites',alt:'8.0 ha Chashma Resort (Annex 4) + 4.89 ha / 6,598 m² DXX Wellness Hotel #1 (Annex 3.11)',
 lat:41.300,lon:69.675,region:'Tashkent Region',regId:'reg-tashkent-region',track:'land',sector:'realestate',kind:'re',
 ha:12.89,valM:22,valTxt:'12.89 ha foothills hospitality & wellness sites',status:'PF-177 Annex 3.11 & Annex 4 · Public Sale',
 decree:'PF-177 (28 Aug 2026), Annex 4 & Annex 3.11',
 facts:[
  ['Parkent Resort (Annex 4)','8.00 hectares & 3,132 m² recreation complex in Chashma mahalla, Parkent district (accelerated disposal).'],
  ['Qibray Hotel No. 1 (Annex 3.11)','4.89 hectares & 6,598 m² Health/Wellness Center Hotel #1 in O\'nqo\'rg\'on mahalla, Qibray — notably divested by the State Security Service (DXX)!'],
  ['Regional land boom','Parkent district alone allocates 117.2 ha of additional PF-177 non-ag land in Annex 7.']
 ],
 risks:['Strong weekend hospitality demand from Tashkent\'s 3M+ metro population.'],
 approx:'Placed at Parkent foothills east of Tashkent.',src:[S.lex177]},

{id:'l-tash-mendeleev',name:'PF-177 Tashkent Accelerated Real Estate Cluster (62 lots)',short:'Tashkent 62 Annex-4 Lots',alt:'Mendeleev Univ. (18,180 m²), Aerogeodesy (9,975 m²), Qorasaroy (4.1 ha), Emergency Hosp. (3.0 ha)',
 lat:41.356,lon:69.348,region:'Tashkent City',regId:'reg-tashkent-city',track:'land',sector:'realestate',kind:'re',
 ha:32.5,valM:140,valTxt:'203 Tashkent City lots · 52.6 ha / 166.6k m²',status:'PF-177 Annex 3.14, 4 & 5b · Accelerated Sales',
 decree:'PF-177 (28 Aug 2026), Annex 1, 3.14, 4 & 5b (Tashkent City)',
 facts:[
  ['Flagship Tashkent properties','D.I. Mendeleev Univ. Tashkent branch (2.60 ha / 18,180 m², TTZ-1), Aerogeodesy Center (1.13 ha / 9,975 m², Yunusabad), Central Street Ops HQ (4.10 ha / 8,216 m², Qorasaroy St. 65), Emergency Hospital complex (3.00 ha / 4,682 m², Sergeli), plus Yashnabad & Mirabad Tax Inspection HQ buildings (5,300 m² & 4,521 m²).'],
  ['Total Tashkent City RE','203 real estate objects (44 Annex 3 + 62 Annex 4 + 97 NGO-held Annex 5b) totaling 52.6 ha of capital land and 166,589 m² of buildings, plus 207.8 ha of non-ag land (led by Yangihayot 61.1 ha & Bektemir 40.0 ha).']
 ],
 risks:['Highest land price per square meter in Central Asia; strong competition among domestic developers and Gulf/Turkish real estate groups.'],
 approx:'Placed at Mirzo Ulugbek / TTZ-1 site (represents 203 Tashkent City PF-177 properties).',src:[S.lex177]},

{id:'l-toshloq-chem',name:'PF-177 Toshloq 10 ha Logistics Complex (Fergana)',short:'Toshloq 10 ha Site',alt:'10.0 ha Uzkimyosanoat warehouse complex · Fergana Valley',
 lat:40.478,lon:71.766,region:'Fergana',regId:'reg-fergana',track:'land',sector:'industry',kind:'re',
 ha:10.0,valM:12,valTxt:'10.0 ha industrial warehouse site',status:'PF-177 Annex 3.12 · Public E-Auksion',
 decree:'PF-177 (28 Aug 2026), Annex 3.12 (Fergana)',
 facts:[
  ['Scale','10.00 hectares & 2,065 m² warehouse complex at Amir Temur St. 86A, Toshloq district, Fergana (held by Uzkimyosanoat JSC).'],
  ['Regional context','Anchors Fergana\'s 110 PF-177 properties (40.1 ha) and 374.5 ha of non-agricultural land across the Fergana Valley industrial belt.']
 ],
 risks:['Industrial zoning suited for logistics, textile warehousing, or agro-chemical distribution.'],
 approx:'Placed at Toshloq district between Fergana and Margilan.',src:[S.lex177]},

/* ---- FLAGSHIP STATE SKYSCRAPERS & HOTELS FROM MIIT PRIVATIZATION BOOK ---- */
{id:'l-tashcity-towers',name:'Tashkent City 3 State Bank Skyscrapers (229,123 m²)',short:'Tashkent City 3 Towers',alt:'SQB Tower (33 fl, 82.3k m²), Aloqabank Tower (26 fl, 80.6k m²), Asakabank Tower (26 fl, 66.2k m²)',
 lat:41.316,lon:69.248,region:'Tashkent City',regId:'reg-tashkent-city',track:'land',sector:'realestate',kind:'re',
 ha:3.5,valM:420,valTxt:'229,123 m² Grade-A towers · 1,219 parking',status:'MIIT Prospectus · Flagship Commercial Towers',
 decree:'MIIT / UzSAMA Privatization Prospectus (Slide 9)',
 deck:S.miitpdf,
 facts:[
  ['Sanoat Qurilish Bank (SQB) Building','33 floors · 82,284 m² total area (~80% net usable) · 456 underground parking lots · Tashkent City IBC.'],
  ['Aloqabank Building','26 floors · 80,637 m² total area (~80% net usable) · 431 parking lots · Tashkent City IBC.'],
  ['Asakabank Building','26 floors · 66,202 m² total area (~80% net usable) · 332 parking lots · Tashkent City IBC.'],
  ['Strategic rationale','Divesting high-cost flagship headquarters frees up hundreds of millions in bank tier-1 capital ahead of SQB, Asakabank, and Aloqabank privatizations.']
 ],
 risks:['Absorption of 229,000 m² of Grade-A office space tests Tashkent\'s commercial office occupancy and corporate lease yields.'],
 approx:'Placed directly at Tashkent City International Business Center (IBC), Shaykhantahur.',src:[S.miitpdf,S.davsec]},

{id:'l-hotel-uzb',name:'Hotel Uzbekistan LLC (80.10%)',short:'Hotel Uzbekistan',alt:'80.10% state stake · Iconic 315-room Amir Temur Sq. landmark · $3.3M income · RevPAR $28',
 lat:41.311,lon:69.284,region:'Tashkent City',regId:'reg-tashkent-city',track:'land',sector:'realestate',kind:'re',
 pct:80.1,ha:1.5,valM:40,valTxt:'315 rooms · $3.3M income · RevPAR $28',status:'MIIT Prospectus · Landmark Hotel Sale',
 decree:'MIIT / UzSAMA Privatization Prospectus (Slide 10)',
 deck:S.miitpdf,
 facts:[
  ['State stake offered','80.10% LLC stake in Tashkent\'s iconic Soviet-modernist flagship hotel overlooking Amir Temur Square.'],
  ['Official MIIT metrics','315 guest rooms · Annual Income: $3.3 million · Total Assets: $1.6 million · Authorized Capital: $550k · RevPAR: $28.']
 ],
 risks:['Protected modernist façade and heavy full-renovation CapEx required to reposition rooms from $28 RevPAR into 5-star pricing.'],
 approx:'Placed directly at Hotel Uzbekistan, Amir Temur Square, central Tashkent.',src:[S.miitpdf,S.davsec]},

{id:'l-zomin-hotels',name:'Zomin Resort 3 Branded Hotels (Wyndham / Tryp / Ramada)',short:'Zomin 3 Branded Hotels',alt:'99.99% each · 326 rooms · 3.0 ha · 7,655 m² · Jizzakh alpine resort',
 lat:39.675,lon:68.455,region:'Jizzakh',regId:'reg-jizzakh',track:'land',sector:'realestate',kind:'re',
 pct:99.99,ha:3.0,valM:45,valTxt:'326 rooms · 3.0 ha · 3 Wyndham hotels',status:'MIIT Prospectus · 99.99% Hospitality Sales',
 decree:'MIIT / UzSAMA Privatization Prospectus (Slide 10)',
 deck:S.miitpdf,
 facts:[
  ['Wyndham Garden Zomin Resort (99.99%)','100 rooms · 1.0 ha land plot · 2,525 m² building area.'],
  ['Tryp by Wyndham Zomin Resort (99.99%)','110 rooms · 1.0 ha land plot · 2,650 m² building area.'],
  ['Ramada Encore Zomin Resort (99.99%)','116 rooms · 1.0 ha land plot · 2,480 m² building area.'],
  ['Destination context','Located in the newly upgraded Zomin National Park / Suffa Plateau tourist zone (Jizzakh also allocates 68.0 ha in Zomin district under PF-177 Annex 7).']
 ],
 risks:['Seasonality in alpine resort occupancy; relies on regional air/rail connectivity and domestic weekend tourism growth.'],
 approx:'Placed at Zomin Tourist & Recreation Zone, Zomin district, Jizzakh Region.',src:[S.miitpdf,S.lex177]},

{id:'l-khiva-farovon',name:'Khiva Farovon Hotel LLC (100%)',short:'Khiva Farovon Hotel',alt:'100% state stake · 106 rooms · $30.5M assets · $1.5M income · RevPAR $22',
 lat:41.384,lon:60.354,region:'Khorezm',regId:'reg-khorezm',track:'land',sector:'realestate',kind:'re',
 pct:100,ha:2.0,valM:31,valTxt:'106 rooms · $30.5M assets · RevPAR $22',status:'MIIT Prospectus · 100% Hotel Sale',
 decree:'MIIT / UzSAMA Privatization Prospectus (Slide 10)',
 deck:S.miitpdf,
 facts:[
  ['State stake offered','100% LLC stake in Khiva\'s premier 5-star modern heritage resort hotel next to UNESCO-listed Ichan Kala.'],
  ['Official MIIT metrics','106 rooms · Annual Income: $1.5 million · Total Assets: $30.5 million · Authorized Capital: $31.2 million · RevPAR: $22.']
 ],
 risks:['High book value ($30.5M assets) relative to current $1.5M annual revenue / $22 RevPAR implies significant negotiation gap unless seasonal Silk Road occupancy climbs.'],
 approx:'Placed directly at Farovon Khiva Hotel, Khiva, Khorezm Region.',src:[S.miitpdf]},

/* ---- MAJOR INDUSTRIAL & FREE ECONOMIC ZONE LAND CORRIDORS (PF-177 8,000 HA + FEZs) ---- */
{id:'l-fez-navoi',name:'Navoi FEZ & Karmana Industrial Land Corridor',short:'Navoi FEZ / Karmana',alt:'569.6 ha PF-177 Navoi land (146.4 ha in Karmana) · Uzbekistan\'s oldest FEZ',
 lat:40.145,lon:65.245,region:'Navoi',regId:'reg-navoi',track:'land',sector:'industry',kind:'fez',
 ha:569.6,valM:95,valTxt:'569.6 ha PF-177 land + Navoi FEZ tax breaks',status:'ACTIVE FEZ & PF-177 LAND AUCTIONS',
 decree:'PF-177 Annex 7/7a (569.6 ha) & Navoi FEZ Statute',
 facts:[
  ['PF-177 land volume','569.6 hectares of non-agricultural land across Navoi Region (509.8 ha Annex 7 + 59.8 ha Annex 7a), led by Karmana district (146.4 ha), Konimex (70.8 ha), and Qiziltepa (53.1 ha), plus 42 ready-made utility lots.'],
  ['FEZ incentives','3–10 year exemptions from land tax, property tax, income tax, and customs duties on imported industrial machinery; directly connected to Navoi International Intermodal Cargo Airport.']
 ],
 risks:['Water and grid capacity must be confirmed for heavy electro-metallurgical or chemical entrants.'],
 approx:'Placed at Karmana / Navoi FEZ corridor west of Navoi city.',src:[S.lex177,S.ics26]},

{id:'l-fez-urgut',name:'Samarkand & Urgut FEZ Land Corridor (#1 PF-177 Land)',short:'Samarkand / Urgut FEZ',alt:'1,246.2 ha PF-177 land (#1 in Uzbekistan) · Urgut FEZ & Bulungur',
 lat:39.420,lon:67.245,region:'Samarkand',regId:'reg-samarkand',track:'land',sector:'industry',kind:'fez',
 ha:1246.2,valM:160,valTxt:'1,246.2 ha PF-177 land (#1 nationwide)',status:'ACTIVE FEZ & PF-177 LAND AUCTIONS',
 decree:'PF-177 Annex 7 (915.7 ha) + Annex 7a (330.5 ha) & Urgut FEZ',
 facts:[
  ['#1 regional land allocation','1,246.2 hectares of PF-177 non-agricultural land — highest of all 14 regions — led by Samarkand City (160.0 ha), Bulungur (103.4 ha), and Urgut (98.3 ha), plus 297 Annex 7a master-plan lots and 54 ready-made packages.'],
  ['FEZ profile','Urgut FEZ is one of Uzbekistan\'s most active light-manufacturing, electrical-appliance, and food-processing zones with 3–10 yr tax/customs holidays.']
 ],
 risks:['High investor demand around Samarkand has driven rising auction clearing prices compared to western oblasts.'],
 approx:'Placed at Urgut Free Economic Zone southeast of Samarkand.',src:[S.lex177,S.ics26]},

{id:'l-fez-angren',name:'Angren FEZ & Bekabad–Ohangaron Corridor (#2 PF-177 Land)',short:'Angren–Bekabad Corridor',alt:'1,037.9 ha PF-177 Tashkent Region land · Bekabad (160 ha) & Ohangaron (152 ha)',
 lat:40.915,lon:69.645,region:'Tashkent Region',regId:'reg-tashkent-region',track:'land',sector:'industry',kind:'fez',
 ha:1037.9,valM:150,valTxt:'1,037.9 ha PF-177 land (#2 nationwide)',status:'ACTIVE FEZ & PF-177 LAND AUCTIONS',
 decree:'PF-177 Annex 7 (988.7 ha) + Annex 7a (49.2 ha) & Angren FEZ',
 facts:[
  ['#2 regional land allocation','1,037.9 hectares in Tashkent Region (plus 70 ready-made lots — #1 nationwide in Annex 8!), concentrated in Bekabad (160.1 ha), Ohangaron (151.5 ha), and Parkent (117.2 ha).'],
  ['Industrial spine','Connects Angren FEZ, Ohangaron building-materials & copper-processing cluster, Almalyk (AMMC), and Bekabad (Uzmetkombinat) along rail and highway links to Tashkent.']
 ],
 risks:['Industrial air-quality regulations tightening across Ohangaron–Angren cement and metallurgy belt.'],
 approx:'Placed at Ohangaron / Angren industrial corridor, Tashkent Region.',src:[S.lex177,S.ics26]},

{id:'l-fez-nukus',name:'Karakalpakstan 885 ha Land Drive & Nukus FEZ (#3 PF-177 Land)',short:'Karakalpakstan 885 ha',alt:'885.4 ha PF-177 land · 20 assets from 1M UZS · Beruniy, Amudarya, Kungrad & Nukus FEZ',
 lat:41.960,lon:60.680,region:'Karakalpakstan',regId:'reg-karakalpakstan',track:'land',sector:'industry',kind:'fez',
 ha:885.4,valM:75,valTxt:'885.4 ha PF-177 land + 20 1M-UZS lots',status:'ACTIVE FEZ & DISCOUNTED LAND AUCTIONS',
 decree:'PF-177 Annex 7 (631.9 ha), 7a (253.5 ha), 8 (68 lots) & 9 (20 lots)',
 facts:[
  ['#3 regional land allocation','885.4 hectares total across Karakalpakstan — led by Beruniy (84.8 ha), Amudarya (66.8 ha + 103.9 ha Annex 7a), Kungrad (52.7 ha + 64.0 ha Annex 7a), and Nukus City (45.6 ha).'],
  ['Deepest buyer discounts','20 previously unsold state properties relisted from 1 million UZS (~$80) in Annex 9 (#1 nationwide), backed by special Karakalpakstan full-payment discounts and Nukus FEZ incentives.']
 ],
 risks:['Distance from Tashkent consumer market and Aral Sea ecological conditions require export-oriented or resource-linked business models.'],
 approx:'Placed at Beruniy–Amudarya–Nukus corridor, Republic of Karakalpakstan.',src:[S.lex177,S.tca177]},

{id:'l-fez-jizzakh',name:'Jizzakh FEZ & Zomin–Forish Land Zone (403 ha)',short:'Jizzakh FEZ & Zomin',alt:'403.4 ha PF-177 land · 18 assets from 1M UZS · Auto/EV & tourism hub',
 lat:40.125,lon:67.845,region:'Jizzakh',regId:'reg-jizzakh',track:'land',sector:'industry',kind:'fez',
 ha:403.4,valM:65,valTxt:'403.4 ha PF-177 land + Jizzakh FEZ',status:'ACTIVE FEZ & PF-177 LAND AUCTIONS',
 decree:'PF-177 Annex 7 (372.8 ha), 7a (30.6 ha) & Annex 9 (18 lots)',
 facts:[
  ['Land allocation','403.4 hectares concentrated in Sharof Rashidov (71.0 ha), Forish (70.5 ha), and Zomin mountain-resort district (68.0 ha), plus 51 ready-made lots and 18 relisted 1M UZS assets (#2 nationwide).'],
  ['Industrial anchor','Jizzakh FEZ already hosts BYD Uzbekistan Factory and ADM Jizzakh (Kia/Chery/Haval), making it Uzbekistan\'s fastest-growing private automotive cluster outside Asaka.']
 ],
 risks:['Fast-growing industrial electricity and rail logistics demand along the M39 Tashkent–Samarkand spine.'],
 approx:'Placed at Jizzakh Free Economic Zone, Jizzakh Region.',src:[S.lex177,S.tca177]},

{id:'l-fez-khazorasp',name:'Khazorasp FEZ & Khorezm Land Zone (380 ha)',short:'Khazorasp FEZ / Khorezm',alt:'380.3 ha PF-177 land · 68 properties (Shovot 6 ha, Urgench greenhouse) · Khiva tourism',
 lat:41.318,lon:61.072,region:'Khorezm',regId:'reg-khorezm',track:'land',sector:'industry',kind:'fez',
 ha:380.3,valM:50,valTxt:'380.3 ha PF-177 land + Khazorasp FEZ',status:'ACTIVE FEZ & PF-177 LAND AUCTIONS',
 decree:'PF-177 Annex 7 (356.0 ha), 7a (24.3 ha) & Annex 3.13 (68 properties)',
 facts:[
  ['Land & property scope','380.3 hectares led by Khazorasp (42.5 ha), Qo\'shko\'pir (41.2 ha), and Yangiariq (36.3 ha), plus 68 properties (including a 6.0 ha Shovot complex and 2.4 ha / 16,182 m² Urgench greenhouse) and 9 assets relisted from 1M UZS.'],
  ['FEZ & tourism','Khazorasp FEZ anchors western industrial assembly (adjacent to Pitnak auto plant) while Khiva/Urgench draw hospitality land bids alongside planned Urgench Airport PPP.']
 ],
 risks:['Lower domestic buyer liquidity than Tashkent/Samarkand, increasing reliance on PF-177 installment plans.'],
 approx:'Placed at Khazorasp Free Economic Zone, Khorezm Region.',src:[S.lex177]}
];
