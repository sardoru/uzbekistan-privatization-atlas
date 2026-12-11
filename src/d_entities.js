/* Mapped corporate, banking, industrial, power & capital-market privatization entities across Uzbekistan.
   track: 'pf177' (Decree PF-177 Aug 2026), 'pf70' (Decree PF-70 / PP-145 Strategic Tenders & 10 TPPs), 'uznif' (UzNIF LSE IPO & 12 Flagships)
   sector: 'finance' | 'energy' | 'industry' | 'transport' | 'realestate' | 'agro'
   valM: indicative valuation / scale in USD millions used for marker sizing (null where not published).
   pct: state stake % offered or held in UzNIF. ha: directly associated land footprint in hectares (where published).
*/
D.entities=[
/* ==================== TRACK 1: PF-177 (28 AUG 2026) CORPORATE STAKES ==================== */
{id:'pf-turonbank',name:'Turonbank JSCB',short:'Turonbank',alt:'АКБ «Туронбанк» · STIR 201055108 (+ Trastbank 0.001% lot)',
 lat:41.320,lon:69.256,region:'Tashkent City',regId:'reg-tashkent-city',track:'pf177',sector:'finance',kind:'corp',
 pct:98.9,valM:220,valTxt:'Not published (top-15 Uzbek state bank)',status:'PF-177 Annex 2 · Advisor-gated sale',
 decree:'PF-177 (28 Aug 2026), Annex 2 #15',
 facts:[
  ['State stake offered','98.9% via Ministry of Economy & Finance (footnote 1: sale timing & terms set on international consultant advice). Also paired with a 0.001% residual state lot in Trastbank (Annex 2 #18) cleared for direct exchange sale without re-appraisal.'],
  ['Legal form / STIR','JSCB · STIR 201055108 · Abay St. 4A, Tashkent'],
  ['Sector role','Mid-tier state commercial bank specializing in hydropower, agro-processing, and SME lending; previously shifted into the 2026–2027 privatization window.'],
  ['Sale mechanism','Open competitive international tender coordinated by Ministry of Economy & Finance & UzSAMA with international advisory sign-off.'],
  ['PF-177 buyer terms','15% down payment within 30 days; 0% interest installments up to 5 yrs (35% in 3 mo) or 7 yrs (50% in 6 mo); 25% discount if paid in full in 6 months (subject to tender terms).']
 ],
 risks:[
  'Fitch Ratings (Nov 2025) notes state bank privatizations were pushed into 2026–2027 to unwind directed policy lending and clean legacy non-performing loans.',
  'Requires explicit Ministry of Economy & Finance and international-advisor sign-off on privatization readiness before binding bids close.'
 ],
 approx:'Placed at Turonbank head office, Shaykhantahur district, Tashkent.',src:[S.lex177,S.casp177,S.ifx177,S.fitch]},

{id:'pf-uzexpocentre',name:'Uzexpocentre National Exhibition Co.',short:'Uzexpocentre',alt:'АО «Узэкспоцентр» · STIR 201121745 · ~42 ha prime central Tashkent campus',
 lat:41.340,lon:69.282,region:'Tashkent City',regId:'reg-tashkent-city',track:'pf177',sector:'realestate',kind:'corp',
 pct:91.83,ha:42,valM:180,valTxt:'Not published (prime Tashkent exhibition grounds)',status:'PF-177 Annex 2 · Presidential Admin terms',
 decree:'PF-177 (28 Aug 2026), Annex 2 #17',
 facts:[
  ['State stake offered','91.83% (held through Interforum State Enterprise)'],
  ['Associated land','~42 hectares of central Tashkent exhibition pavilions, park grounds, Japanese Garden perimeter & conference halls along Amir Temur Avenue (Yunusabad).'],
  ['Special condition','Footnote 2 of PF-177 Annex 2: privatization concept and sale conditions must be expressly agreed with the Presidential Administration of Uzbekistan.'],
  ['Legal form / STIR','JSC · STIR 201121745 · Amir Temur Ave. 107, Tashkent']
 ],
 risks:[
  'One of the highest-profile urban land and commercial real estate assets in Tashkent; Presidential Administration approval gate makes deal structure discretionary rather than a plain E-auksion lot.',
  'Adjacent to International Cooperation Center (79.27%, also in PF-177) — potential bundled redevelopment corridor near Bodomzor metro.'
 ],
 approx:'Placed directly on the Uzexpocentre main pavilion grounds, Yunusabad, Tashkent.',src:[S.lex177,S.ifx177,S.pac177]},

{id:'pf-ibc',name:'International Cooperation Center (IBC)',short:'Intl Cooperation Ctr',alt:'АО «Халқаро ҳамкорлик маркази» · STIR 203348018 · Bodomzor business hub',
 lat:41.337,lon:69.284,region:'Tashkent City',regId:'reg-tashkent-city',track:'pf177',sector:'realestate',kind:'corp',
 pct:79.27,ha:4.5,valM:95,valTxt:'Not published (Class-A diplomatic & business complex)',status:'PF-177 Annex 2 · Presidential Admin terms',
 decree:'PF-177 (28 Aug 2026), Annex 2 #16',
 facts:[
  ['State stake offered','79.27% (held via Interforum State Enterprise)'],
  ['Asset profile','Prime 15-story commercial business center and convention hub adjacent to Uzexpocentre and International Hotel Tashkent on Amir Temur Avenue.'],
  ['Special condition','Footnote 2 of PF-177 Annex 2: requires Presidential Administration approval on sale terms and post-privatization development concept.'],
  ['Legal form / STIR','JSC · STIR 203348018 · Amir Temur Ave. 107B, Tashkent']
 ],
 risks:[
  'Tenanted by diplomatic missions, multilateral institutions, and multinational offices — redevelopment covenants will heavily influence valuation.'
 ],
 approx:'Placed directly at International Business Center, Amir Temur Ave., Tashkent.',src:[S.lex177,S.ifx177,S.pac177]},

{id:'pf-humo-air',name:'Humo Air LLC',short:'Humo Air',alt:'Авиакомпания «Humo Air» · STIR 307257884 · Regional & domestic carrier',
 lat:41.258,lon:69.281,region:'Tashkent City',regId:'reg-tashkent-city',track:'pf177',sector:'transport',kind:'corp',
 pct:100,valM:35,valTxt:'Not published (re-listed state airline)',status:'PF-177 Annex 2 · 100% Public Sale',
 decree:'PF-177 (28 Aug 2026), Annex 2 #37',
 facts:[
  ['State stake offered','100% via State Assets Management Agency (UzSAMA / Davaktiv)'],
  ['Background','Originally formed in 2020 from Uzbekistan Airways\' An-2 / small-aircraft fleet and previously transferred to Swiss-linked ValleyRoad Capital before operational suspension and re-auctioning under UzSAMA.'],
  ['Legal form / STIR','LLC · STIR 307257884 · Tashkent International Airport base'],
  ['Sale mechanism','Open public auction / competitive tender via UzSAMA under PF-177 terms (15% down, 0% installments up to 5–7 years).']
 ],
 risks:[
  'Earlier 2023–2024 privatization attempt struggled with fleet leasing, route economics, and suspension of domestic flights; buyers inherit regulatory certification and intense competition from Uzbekistan Airways, Centrum Air, and Qanot Sharq.'
 ],
 approx:'Placed at Tashkent International Airport aviation hub.',src:[S.lex177,S.casp177,S.ifx177,S.pac177]},

{id:'pf-xalq-sugurta',name:'Xalq Sug\'urta JSC',short:'Xalq Sug\'urta',alt:'СК «Халк сугурта» · STIR 207119228 · Xalq Banki insurance subsidiary',
 lat:41.304,lon:69.224,region:'Tashkent City',regId:'reg-tashkent-city',track:'pf177',sector:'finance',kind:'corp',
 pct:100,valM:25,valTxt:'Not published (state general insurer)',status:'PF-177 Annex 2 · 100% Public Sale',
 decree:'PF-177 (28 Aug 2026), Annex 2 #12',
 facts:[
  ['State stake offered','100% (divested by state-owned Xalq Banki / People\'s Bank)'],
  ['Legal form / STIR','JSC · STIR 207119228 · Tashkent'],
  ['Strategic context','Part of Uzbekistan\'s bank balance-sheet clean-up stripping non-banking insurance and agro subsidiaries out of state lenders ahead of banking reforms.']
 ],
 risks:[
  'Heavy historical reliance on bancassurance referrals from Xalq Banki; valuation depends on whether distribution agreements survive privatization.'
 ],
 approx:'Placed at Xalq Banki / Chilonzor financial district, Tashkent.',src:[S.lex177,S.casp177,S.ifx177]},

{id:'pf-tash-railcar',name:'Tashkent Passenger Car Building & Repair Plant',short:'Tashkent Railcar Plant',alt:'Тошкент йўловчи вагонларини қуриш ва таъмирлаш заводи · STIR 203507673',
 lat:41.292,lon:69.295,region:'Tashkent City',regId:'reg-tashkent-city',track:'pf177',sector:'industry',kind:'corp',
 pct:90,valM:65,valTxt:'Not published (major rolling-stock factory)',status:'PF-177 Annex 2 · 90% Public Sale',
 decree:'PF-177 (28 Aug 2026), Annex 2 #34',
 facts:[
  ['State stake offered','90% via UzSAMA (formerly part of Uzbekistan Railways / O\'zbekiston Temir Yo\'llari)'],
  ['Asset profile','Central Asia\'s flagship passenger railcar manufacturing and heavy overhaul plant, producing new mainline coaches, dining cars, and metro-car refurbishments for domestic & CIS export orders.'],
  ['Legal form / STIR','JSC · STIR 203507673 · Kichik Halqa Yo\'li / Yashnabad rail yard, Tashkent'],
  ['Associated land','Extensive industrial rail-spur yard and assembly halls in eastern Tashkent.']
 ],
 risks:[
  'Order book heavily concentrated in state-owned Uzbekistan Railways; potential buyer needs multi-year fleet procurement commitments or CIS export channels.'
 ],
 approx:'Placed at the Tashkent railcar plant industrial complex, Yashnabad/Mirabad rail corridor.',src:[S.lex177,S.ifx177]},

{id:'pf-andijan-mech',name:'Andijan Mechanical Plant JSC',short:'Andijan Mech. Plant',alt:'Андижон механика заводи · STIR 200240345 · Uzbekistan Railways unbundling',
 lat:40.783,lon:72.344,region:'Andijan',regId:'reg-andijan',track:'pf177',sector:'industry',kind:'corp',
 pct:100,valM:40,valTxt:'Not published (rail freight & tank-car plant)',status:'PF-177 Annex 2 · 100% Public Sale',
 decree:'PF-177 (28 Aug 2026), Annex 2 #1',
 facts:[
  ['State stake offered','100% (divested directly from JSC "O\'zbekiston Temir Yo\'llari" — item #1 in PF-177 Annex 2)'],
  ['Asset profile','Specialized freight railcar repair, tank-car manufacturing, and railway metal fabrication complex serving Fergana Valley and national freight corridors.'],
  ['Legal form / STIR','JSC · STIR 200240345 · Andijan City']
 ],
 risks:[
  'Part of systemic rail unbundling mandated by multilateral lenders (ADB/EBRD) to separate manufacturing from railway monopoly operations.'
 ],
 approx:'Placed at Andijan City industrial railway zone.',src:[S.lex177,S.ifx177,S.pac177]},

{id:'pf-koprikqurilish',name:'Ko\'prikqurilish JSC (Bridge Construction)',short:'Ko\'prikqurilish',alt:'«Кўприкқурилиш» АЖ · STIR 200796358 · National bridge & viaduct contractor',
 lat:41.275,lon:69.255,region:'Tashkent City',regId:'reg-tashkent-city',track:'pf177',sector:'industry',kind:'corp',
 pct:100,valM:55,valTxt:'Not published (heavy civil engineering JSC)',status:'PF-177 Annex 2 · 100% Public Sale',
 decree:'PF-177 (28 Aug 2026), Annex 2 #33',
 facts:[
  ['State stake offered','100% via UzSAMA (transferred from Uzbekistan Railways construction arm)'],
  ['Asset profile','Uzbekistan\'s principal state bridge, overpass, rail viaduct, and elevated Tashkent metro construction enterprise, owning heavy precast concrete yards and crane fleets.'],
  ['Legal form / STIR','JSC · STIR 200796358 · Tashkent']
 ],
 risks:[
  'Heavy exposure to state infrastructure budgets and legacy public-works receivables; requires careful working-capital due diligence.'
 ],
 approx:'Placed in southern Tashkent industrial-construction zone.',src:[S.lex177]},

{id:'pf-inno-tech',name:'Inno Texnopark LLC (& Mehnat Gigiyenasi)',short:'Inno Texnopark',alt:'«Инно технопарк» МЧЖ · STIR 309018032 · Almazar R&D & prototyping hub',
 lat:41.352,lon:69.210,region:'Tashkent City',regId:'reg-tashkent-city',track:'pf177',sector:'industry',kind:'corp',
 pct:100,valM:18,valTxt:'Not published (tech & prototyping center)',status:'PF-177 Annex 2 · 100% Public Sale',
 decree:'PF-177 (28 Aug 2026), Annex 2 #36 & #35',
 facts:[
  ['State stake offered','100% in Inno Texnopark (STIR 309018032) and 100% in Mehnat Gigiyenasi (STIR 303954733), both via UzSAMA.'],
  ['Asset profile','Modern innovation technopark in the Olmazor university district (near NUUz / Tashkent Tech) offering prototyping labs, robotics workshops, and startup offices.']
 ],
 risks:['Valuation depends on keeping educational/technopark zoning vs commercial office conversion.'],
 approx:'Placed at Olmazor / Talabalar Shaharchasi innovation cluster, Tashkent.',src:[S.lex177,S.ifx177]},

{id:'pf-vgen-bio',name:'V-Gen Biopharma LLC',short:'V-Gen Biopharma',alt:'«V-GEN BIOPHARMA» МЧЖ · STIR 308298794 · Tashkent Pharma Park JV',
 lat:41.298,lon:69.420,region:'Tashkent Region',regId:'reg-tashkent-region',track:'pf177',sector:'industry',kind:'corp',
 pct:50,valM:22,valTxt:'Not published (biotech & pharma JV)',status:'PF-177 Annex 2 · 50% State Stake',
 decree:'PF-177 (28 Aug 2026), Annex 2 #40',
 facts:[
  ['State stake offered','50% via Agency for Development of Pharmaceutical Industry'],
  ['Location & profile','Tashkent Region (Tashkent Pharma Park / Zangiota–Qibray pharmaceutical cluster) — biopharmaceutical production joint venture.'],
  ['Legal form / STIR','LLC · STIR 308298794']
 ],
 risks:['50% joint-venture exit requires alignment with existing private partner pre-emption rights.'],
 approx:'Placed at Tashkent Region pharmaceutical cluster.',src:[S.lex177,S.ifx177]},

{id:'pf-koung-cylinder',name:'KO-UNG Cylinder JV',short:'KO-UNG Cylinder',alt:'«KO-UNG CYLINDER» ҚК · STIR 301941514 · Navoi FEZ CNG cylinders',
 lat:40.125,lon:65.175,region:'Navoi',regId:'reg-navoi',track:'pf177',sector:'industry',kind:'corp',
 pct:54.76,valM:20,valTxt:'Not published (Uzbek-Korean industrial JV)',status:'PF-177 Annex 2 · 54.76% Controlling Stake',
 decree:'PF-177 (28 Aug 2026), Annex 2 #8',
 facts:[
  ['State stake offered','54.76% via Avtogazta\'minot LLC (Uzbekneftegaz gas-filling subsidiary)'],
  ['Location & profile','Navoi Free Economic Zone (Karmana) — Uzbek-Korean joint venture manufacturing high-pressure compressed natural gas (CNG) automotive cylinders.'],
  ['Legal form / STIR','JV LLC · STIR 301941514 · Navoi FEZ']
 ],
 risks:['CNG vehicle demand in Uzbekistan is sensitive to winter gas rationing and CNG tariff hikes (doubled since 2024).'],
 approx:'Placed at Navoi Free Economic Zone industrial site near Navoi airport.',src:[S.lex177,S.ifx177]},

{id:'pf-korung-inv',name:'Kor-UNG Investment JV (& Yashil Energiya)',short:'Kor-UNG Investment',alt:'«Kor-UNG Investment» ҚК · STIR 207116248 · + Yashil Energiya 2.6%',
 lat:41.312,lon:69.298,region:'Tashkent City',regId:'reg-tashkent-city',track:'pf177',sector:'energy',kind:'corp',
 pct:50,valM:15,valTxt:'Not published (Uzbek-Korean CNG network JV)',status:'PF-177 Annex 2 · 50% JV Exit',
 decree:'PF-177 (28 Aug 2026), Annex 2 #9 & #22',
 facts:[
  ['State stakes offered','50% in Kor-UNG Investment JV (STIR 207116248, via Avtogazta\'minot) and 2.6% residual Energy Ministry stake in Yashil Energiya LLC (STIR 310243547).'],
  ['Asset profile','Operates compressed natural gas (CNG) automotive filling station infrastructure built with Korean Kogas/Kolon partners.']
 ],
 risks:['Exposed to seasonal CNG station closures during winter gas supply shortfalls.'],
 approx:'Placed in Tashkent city.',src:[S.lex177,S.ifx177]},

{id:'pf-uzeltex-motorola',name:'Uzeltexprom-Motorola-Telekom-Radio (& Chegara)',short:'Uzeltex-Motorola',alt:'STIR 202957581 (43.3%) & Chegara STIR 201178904 (20%) · Almazar SIZ',
 lat:41.364,lon:69.228,region:'Tashkent City',regId:'reg-tashkent-city',track:'pf177',sector:'industry',kind:'corp',
 pct:43.3,valM:12,valTxt:'Not published (electronics & radio-telecom JV)',status:'PF-177 Annex 2 · Minority Exits',
 decree:'PF-177 (28 Aug 2026), Annex 2 #4 & #5',
 facts:[
  ['State stakes offered','43.3% in Uzeltexprom-Motorola-Telekom-Radio LLC (STIR 202957581) and 20% in Chegara LLC (STIR 201178904), both divested by Almazar Small Industrial Zone JSC.']
 ],
 risks:['Minority JV stakes require co-shareholder agreement or buyout by majority partner.'],
 approx:'Placed at Almazar Small Industrial Zone, northern Tashkent.',src:[S.lex177]},

{id:'pf-ustudy',name:'Ustudy IT Education Center',short:'Ustudy IT',alt:'IT ta\'lim berish markazi «Ustudy» · STIR 303337614 · Uzinfocom spin-off',
 lat:41.341,lon:69.335,region:'Tashkent City',regId:'reg-tashkent-city',track:'pf177',sector:'transport',kind:'corp',
 pct:50,valM:8,valTxt:'Not published (IT training JV)',status:'PF-177 Annex 2 · 50% Stake',
 decree:'PF-177 (28 Aug 2026), Annex 2 #7',
 facts:[
  ['State stake offered','50% held by Unified Integrator Uzinfocom LLC (Ministry of Digital Technologies).'],
  ['Legal form / STIR','LLC · STIR 303337614 · IT Park corridor, Tashkent']
 ],
 risks:['Small digital-services divestment; fits Uzbekistan\'s push to exit commercial IT training while keeping Uzinfocom focused on e-gov core.'],
 approx:'Placed near IT Park Tashkent, Mirzo Ulugbek district.',src:[S.lex177,S.ifx177]},

{id:'pf-uzturk-test',name:'Uzbek-Turkish Test Center & Conformity Center',short:'Uzbek-Turk Test Ctr',alt:'O\'zbek-Turk Test Markazi (51%) & Conformity Assessment Center (100%)',
 lat:41.326,lon:69.236,region:'Tashkent City',regId:'reg-tashkent-city',track:'pf177',sector:'industry',kind:'corp',
 pct:51,valM:10,valTxt:'Not published (product testing & standards labs)',status:'PF-177 Annex 2 · Testing Labs Exit',
 decree:'PF-177 (28 Aug 2026), Annex 2 #38 & #39',
 facts:[
  ['State stakes offered','51% in O\'zbek-Turk Test Markazi LLC (STIR 202285564, Turkish Standards Institution JV) and 100% in Conformity Assessment Center LLC (STIR 312036629), both from Uzbekistan Agency for Technical Regulation.']
 ],
 risks:['Directly linked to Uzbekistan\'s WTO accession commitment to liberalize conformity assessment and product certification.'],
 approx:'Placed at Technical Regulation Agency district, Almazar, Tashkent.',src:[S.lex177,S.ifx177]},

{id:'pf-navoi-drill',name:'Innovative Drilling Company (Navoiyuran JV)',short:'Innovative Drilling',alt:'«Инновацион бурғилаш компанияси» МЧЖ · STIR 307455385',
 lat:41.305,lon:69.268,region:'Tashkent City',regId:'reg-tashkent-city',track:'pf177',sector:'industry',kind:'corp',
 pct:25,valM:14,valTxt:'Not published (uranium/geological drilling JV)',status:'PF-177 Annex 2 · 25% Non-Core Exit',
 decree:'PF-177 (28 Aug 2026), Annex 2 #14',
 facts:[
  ['State stake offered','25% divested by state uranium miner Navoiyuran SE to strip non-core service holdings ahead of Navoiyuran\'s planned IPO.'],
  ['Legal form / STIR','LLC · STIR 307455385 · Registered in Tashkent City']
 ],
 risks:['Minority oil/geological drilling service exit designed to clean Navoiyuran\'s balance sheet.'],
 approx:'Placed in Tashkent city (registered HQ).',src:[S.lex177]},

{id:'pf-neftgazinnov',name:'Neftgazinnovatsiya LLC',short:'Neftgazinnovatsiya',alt:'«Нефтгазинновация» МЧЖ · STIR 305357270 · Uzbekneftegaz R&D spin-off',
 lat:41.308,lon:69.286,region:'Tashkent City',regId:'reg-tashkent-city',track:'pf177',sector:'energy',kind:'corp',
 pct:96.9,valM:14,valTxt:'Not published (UNG non-core accelerated exit)',status:'PF-177 Annex 4 · Accelerated Sale',
 decree:'PF-177 (28 Aug 2026), Annex 4 #2',
 facts:[
  ['State stake offered','96.9% held by JSC Uzbekneftegaz — placed on Annex 4 accelerated disposal track.'],
  ['Legal form / STIR','LLC · STIR 305357270 · Tashkent City']
 ],
 risks:['Part of Uzbekneftegaz\'s IMF/World Bank-backed divestment of non-core subsidiaries alongside Marjon Sanatorium (Kashkadarya) and Buxorogazsanoatqurilish (2.4%).'],
 approx:'Placed near Uzbekneftegaz headquarters corridor, Mirabad, Tashkent.',src:[S.lex177]},

{id:'pf-marjon',name:'Marjon Sanatorium-Preventorium (UNG)',short:'Marjon Sanatorium',alt:'«Маржон» санаторий профилакторийси · STIR 200697686 · Kashkadarya',
 lat:38.862,lon:65.795,region:'Kashkadarya',regId:'reg-kashkadarya',track:'pf177',sector:'realestate',kind:'corp',
 pct:100,valM:8,valTxt:'Not published (UNG hospitality complex)',status:'PF-177 Annex 4 · Accelerated Sale',
 decree:'PF-177 (28 Aug 2026), Annex 4 #1',
 facts:[
  ['State stake offered','100% held by JSC Uzbekneftegaz — item #1 in PF-177 Annex 4 accelerated corporate exits.'],
  ['Legal form / STIR','LLC · STIR 200697686 · Kashkadarya Region (Karshi area)']
 ],
 risks:['Non-core hospitality asset shed by Uzbekneftegaz to concentrate capital on declining gas production.'],
 approx:'Placed at Karshi area, Kashkadarya Region.',src:[S.lex177]},

{id:'pf-uzkimyo-loyiha',name:'O\'zkimyosanoatloyiha & Central Asia Fertilizers',short:'Uzkimyosanoatloyiha',alt:'Chemical Engineering Institute (38.1%, Chirchiq) & Central Asia Fertilizers (26%)',
 lat:41.469,lon:69.582,region:'Tashkent Region',regId:'reg-tashkent-region',track:'pf177',sector:'agro',kind:'corp',
 pct:38.1,valM:16,valTxt:'Not published (Uzkimyosanoat accelerated exits)',status:'PF-177 Annex 4 · Accelerated Sale',
 decree:'PF-177 (28 Aug 2026), Annex 4 #4 & #5',
 facts:[
  ['State stakes offered','38.1% in O\'zkimyosanoatloyiha JSC (STIR 200941533, Tashkent Region / Chirchiq chemical engineering institute) and 26% in Central Asia Fertilizers JV LLC (STIR 309389600, Tashkent City), both from Uzkimyosanoat.']
 ],
 risks:['Chemical-sector support divestments preparing Uzkimyosanoat for core plant sales (Navoiyazot, Dehkanabad).'],
 approx:'Placed at Chirchiq chemical-engineering hub, Tashkent Region.',src:[S.lex177]},

{id:'pf-tash-bazaars',name:'Tashkent 15 Municipal Bazaars & Trade Complexes',short:'Tashkent 15 Bazaars',alt:'Chilonzor, Farhod, Qo\'yliq, Yunusobod, Urikzor, Sergeli, Bek To\'pi, Parkent, Yangiobod, Aviasozlar & 5 more',
 lat:41.280,lon:69.210,region:'Tashkent City',regId:'reg-tashkent-city',track:'pf177',sector:'realestate',kind:'corp',
 pct:95,valM:160,valTxt:'Combined prime municipal retail land & market stakes',status:'PF-177 Annex 4 · 15 Accelerated Market Sales',
 decree:'PF-177 (28 Aug 2026), Annex 4 #8–#22 (+ 3 Tashkent City Annex 2 exits)',
 facts:[
  ['15 Tashkent markets in Annex 4','Urikzor Trade Complex (100%), Bek To\'pi (100%), Sergeli Auto & Parts Market (100%), Yangiobod Market (100%), Beshqo\'rg\'on (100%), Farhod Bazaar (99%), Navro\'z (96.5%), Qoraqamish (95.9%), Sergeli Dehqon (95.8%), Yunusobod (94.95%), Qo\'yliq (94.8%), Parkent Complex (94.5%), Aviasozlar (87.1%), Chilonzor Clothing (69.1%), Chilonzor Dehqon (51%).'],
  ['Associated urban land','Dozens of hectares of ultra-high-footfall commercial land across every major Tashkent district (Chilonzor, Sergeli, Yunusobod, Yashnabad, Uchtepa, Olmazor, Bektemir).'],
  ['Special condition','Footnote 1 of Annex 4: markets must preserve core trading profile or execute hokimiyat-approved modernization concepts; see PF-177 tab for all 15 individual STIR IDs.'],
  ['Also in Tashkent City Annex 2','Kommunal Ta\'minot Markazi (100%), Nevrologiya (80%), Architecture & Construction Journal (100%).']
 ],
 risks:[
  'Politically sensitive urban real estate — municipal bazaars sit on prime land coveted for mixed-use malls and residential redevelopment, creating displacement and transparency scrutiny.'
 ],
 approx:'Placed at Chilonzor/Uchtepa commercial bazaar cluster, Tashkent (spans 15 sites citywide).',src:[S.lex177,S.ifx177]},

{id:'pf-oqtosh',name:'Oqtosh Sanatorium & Republic Recreation Center',short:'Oqtosh Sanatorium',alt:'Оқтош пансионати (100%, MTRK) & Республика дам олиш маскани (100%)',
 lat:41.648,lon:69.772,region:'Tashkent Region',regId:'reg-tashkent-region',track:'pf177',sector:'realestate',kind:'corp',
 pct:100,ha:12,valM:18,valTxt:'Mountain resort & sanatorium campuses',status:'PF-177 Annex 2 · 100% Public Sale',
 decree:'PF-177 (28 Aug 2026), Annex 2 #21 & #41',
 facts:[
  ['State stakes offered','100% in Oqtosh Sanatorium SE (STIR 200441024, divested by National TV & Radio Company MTRK) and 100% in Republic Recreation Center SE (STIR 200946344, Ministry of Preschool & School Education).'],
  ['Location','Bostanlyk mountain foothills north of Tashkent (Oqtosh alpine resort valley), prime eco-tourism and boutique hotel conversion land.']
 ],
 risks:['Mountain watershed & forestry zoning rules apply in Bostanlyk district.'],
 approx:'Placed at Oqtosh mountain resort valley, Bostanlyk district, Tashkent Region.',src:[S.lex177]},

{id:'pf-avtomagistral',name:'Avtomagistral & Road-Lighting Enterprises',short:'Avtomagistral',alt:'«Автомагистрал» ДМ (100%) & «Автойўлнуртаъмир» ДМ (100%)',
 lat:41.225,lon:69.340,region:'Tashkent Region',regId:'reg-tashkent-region',track:'pf177',sector:'transport',kind:'corp',
 pct:100,valM:28,valTxt:'Highway construction & maintenance yards',status:'PF-177 Annex 2 · 100% Public Sale',
 decree:'PF-177 (28 Aug 2026), Annex 2 #30 & #31',
 facts:[
  ['State stakes offered','100% in Avtomagistral SE (STIR 200443614, Tashkent Region) and 100% in Avtoyo\'lnurta\'mir SE (STIR 308520082, Tashkent City), both divested by Committee for Automobile Roads.'],
  ['National road divestment wave','Part of 7 state road-maintenance & bridge entities privatized across Karakalpakstan, Bukhara, Kashkadarya, Namangan, and Tashkent under PF-177.']
 ],
 risks:['Depends on competitive public highway-maintenance tendering replacing direct state-enterprise awards.'],
 approx:'Placed at eastern Tashkent Region highway depot corridor.',src:[S.lex177,S.ifx177]},

{id:'pf-tashreg-agro',name:'Tashkent Region Agro & Qibray Market Stakes (5 firms)',short:'Tashkent Reg. Agro/Mkts',alt:'Qibray Bazaar (51%), Telekom Chorva (21.6%), Toshagroinvest (18.9%), 2 Oltin Ko\'z firms (100%)',
 lat:41.390,lon:69.465,region:'Tashkent Region',regId:'reg-tashkent-region',track:'pf177',sector:'agro',kind:'corp',
 pct:51,valM:10,valTxt:'5 non-core agro & market stakes',status:'PF-177 Annex 2 · 5 Regional Stakes',
 decree:'PF-177 (28 Aug 2026), Annex 2 #10, #11, #42, #43, #57',
 facts:[
  ['Entities included','Qibray Dehqon Bazaar (51%), Oltin Ko\'z Durdonasi (100%), Oltinko\'z Zar-Zamin (100%), Telekom Chorva-Parranda (21.6%), and Toshagroinvest (18.86%).'],
  ['Sellers','Tashkent Region Hokimiyat, Electromagnetic Compatibility Center, and liquidated regional plant-protection agency.']
 ],
 risks:['Small/medium lots likely to test PF-177\'s 3-month automatic 10% step-down auction rule.'],
 approx:'Placed at Qibray district center, Tashkent Region.',src:[S.lex177]},

{id:'pf-fergana-hubs',name:'Namangan & Fergana Bazaars, Trade & Energy Cluster (16 firms)',short:'Fergana Valley 16 Firms',alt:'Namangan Chorsu (77.6%), Sardoba (51%), Qoqonenergomarkaz (21.2%), Besharik Turon & 12 valley markets',
 lat:40.998,lon:71.672,region:'Namangan',regId:'reg-namangan',track:'pf177',sector:'realestate',kind:'corp',
 pct:51,valM:48,valTxt:'16 valley corporate & market stakes',status:'PF-177 Annex 2 & 4 · Valley Divestment',
 decree:'PF-177 (28 Aug 2026), Annex 2 (#6, #29, #44–#50, #58–#62) & Annex 4 (#6, #7)',
 facts:[
  ['Namangan stakes (10)','Chorsu Universal Bazaar (77.6%, Annex 4), Sardoba Bazaar (51%, Annex 4), Yashil Dehqon (68%), Namangan Avto Megastroy (51%), Construction Materials Complex (51%), Do\'stlik Trade Complex (51%), Chust Bazaar (51%), Yangiqo\'rg\'on (51.42%), Turakurgan Bazaar (51%), Uzyulko\'prik Namangan Branch (100%).'],
  ['Fergana stakes (6)','Qoqonenergomarkaz (21.2%, heat utility JV), Besharik Turon Industrial Trade Complex (51%), Farg\'ona Yusufjon Fayzi (51%), Rapqon Bazaar (51%), Yakkatut Bazaar (52.1%), Beshariklik Umarovlar Fayzi (51%).']
 ],
 risks:['Regional retail markets attract primarily domestic SME groups; full 16-company list with STIR IDs is searchable in the PF-177 tab.'],
 approx:'Placed at Namangan city (covers Namangan, Chust, Turakurgan, Kokand & Besharik sites).',src:[S.lex177,S.ifx177]},

{id:'pf-sam-markets',name:'Samarkand Auto Market, Bazaars & Agro Stakes (5 firms)',short:'Samarkand 5 Stakes',alt:'Samarkand Auto Market (51%), Toyloq Bazaar (51%), Gulobod Timber (51%), Vet Farm (100%), Housing Mgmt (100%)',
 lat:39.654,lon:66.960,region:'Samarkand',regId:'reg-samarkand',track:'pf177',sector:'realestate',kind:'corp',
 pct:51,valM:24,valTxt:'5 Samarkand corporate stakes',status:'PF-177 Annex 2 · 5 Regional Stakes',
 decree:'PF-177 (28 Aug 2026), Annex 2 #24, #51–#54',
 facts:[
  ['Entities included','Samarkand Innovative Auto Market (51%), Toyloq Dehqon Bazaar (51%), Gulobod Timber Trade Complex (51%), Samarkand Housing Repair Management Co. (100%), and Samarkand Veterinary University Experimental Farm (100%).'],
  ['Regional context','Samarkand also carries the #1 non-agricultural land privatization allocation in PF-177 nationwide (1,246.2 ha).']
 ],
 risks:['Auto-market and timber-hub land plots sit near rapidly appreciating Samarkand metropolitan ring roads.'],
 approx:'Placed at Samarkand City / Toyloq trade corridor.',src:[S.lex177]},

{id:'pf-surkhandarya',name:'Surkhandarya Mechanical & Bazaar Stakes (3 firms)',short:'Surkhandarya 3 Stakes',alt:'Kumkurgan Repair Mechanical Plant (25%), Jarqurghon Bazaar (54.6%), Lolazor Denov Barakat (51%)',
 lat:37.828,lon:67.595,region:'Surkhandarya',regId:'reg-surkhandarya',track:'pf177',sector:'industry',kind:'corp',
 pct:54.6,valM:10,valTxt:'3 Surkhandarya stakes',status:'PF-177 Annex 2 · 3 Regional Stakes',
 decree:'PF-177 (28 Aug 2026), Annex 2 #32, #55, #56',
 facts:[
  ['Entities included','Kumkurgan District Repair Mechanical Plant (25%, UzSAMA), Jarqurghon Dehqon Food Bazaar (54.6%), and Lolazor Denov Barakat Trade Complex (51%).'],
  ['Regional synergy','Surkhandarya ranks #1 nationwide at the single-district land level with 180.0 ha in Termez district alone (Annex 7).']
 ],
 risks:['Southern border trade corridor (Termez–Afghanistan logistics) drives demand for commercial warehousing and trade hubs.'],
 approx:'Placed at Kumkurgan / Jarqurghon corridor, Surkhandarya.',src:[S.lex177]},

{id:'pf-syrdarya-agro',name:'Yashil Ferma & Sayxun Tomorqa Export',short:'Syrdarya Agro Stakes',alt:'Яшил ферма (33.3%, Direct Inv. Fund) & Sayxun Tomorqa Export (100%, Asakabank)',
 lat:40.495,lon:68.780,region:'Syrdarya',regId:'reg-syrdarya',track:'pf177',sector:'agro',kind:'corp',
 pct:100,valM:12,valTxt:'2 agribusiness exits in Syrdarya',status:'PF-177 Annex 2 · Agribusiness Exits',
 decree:'PF-177 (28 Aug 2026), Annex 2 #2 & #13',
 facts:[
  ['Entities included','Yashil Ferma LLC (33.3%, exited by Uzbekistan Direct Investment Fund) and Sayxun Tomorqa Export LLC (100%, exited by Asakabank to clean non-banking subsidiaries).'],
  ['Land context','Located inside Syrdarya Region — chosen for Uzbekistan\'s 365,000 ha 2027 Agricultural Land Privatization Pilot.']
 ],
 risks:['Private farmland ownership pilot starting 2027 could significantly lift Syrdarya agribusiness land collateral values.'],
 approx:'Placed at Gulistan / Sayxunobod corridor, Syrdarya.',src:[S.lex177,S.syrd]},

{id:'pf-orient-tech',name:'Orient Technology LLC (Karakalpakstan)',short:'Orient Technology',alt:'«Orient Technology» МЧЖ · STIR 301623426 · Direct Investment Fund exit',
 lat:42.460,lon:59.615,region:'Karakalpakstan',regId:'reg-karakalpakstan',track:'pf177',sector:'industry',kind:'corp',
 pct:45.1,valM:14,valTxt:'45.1% industrial venture stake',status:'PF-177 Annex 2 · DIF Exit',
 decree:'PF-177 (28 Aug 2026), Annex 2 #3',
 facts:[
  ['State stake offered','45.1% divested by Uzbekistan Direct Investment Fund (UzDIF) — item #3 in PF-177 Annex 2.'],
  ['Legal form / STIR','LLC · STIR 301623426 · Republic of Karakalpakstan (Nukus)'],
  ['Regional perks','Karakalpakstan offers enhanced full-payment discounts for private buyers acquiring state assets.']
 ],
 risks:['Remote Aral Sea region logistics offset by tax breaks in Nukus FEZ and regional buyer discounts.'],
 approx:'Placed at Nukus, Republic of Karakalpakstan.',src:[S.lex177]},

{id:'pf-roads-kk',name:'Karakalpakstan & Kungrad Road Enterprises',short:'KK Road Enterprises',alt:'Karakalpakstan Road Maintenance (100%) & Kungrad Road Maintenance (100%)',
 lat:43.050,lon:58.905,region:'Karakalpakstan',regId:'reg-karakalpakstan',track:'pf177',sector:'transport',kind:'corp',
 pct:100,valM:12,valTxt:'2 western highway maintenance enterprises',status:'PF-177 Annex 2 · 100% Public Sale',
 decree:'PF-177 (28 Aug 2026), Annex 2 #25 & #26',
 facts:[
  ['Entities included','Karakalpakstan Republic Regular Road Maintenance Enterprise (100%, STIR 300117192) and Kungrad Road Maintenance Enterprise (100%, STIR 200365094), divested by Committee for Automobile Roads.'],
  ['Strategic route','Located along the A380 Trans-Ustyurt international highway linking Uzbekistan to Kazakhstan and Caspian ports.']
 ],
 risks:['Heavy machinery maintenance costs in arid Ustyurt terrain.'],
 approx:'Placed at Kungrad / Nukus highway hub, Karakalpakstan.',src:[S.lex177]},

{id:'pf-roads-bukh',name:'Buxoro Yo\'lloyiha & Buxorogazsanoatqurilish',short:'Bukhara Engineering',alt:'Bukhara Road Design (50%) & Bukhara Gas-Industrial Construction (2.4% UNG)',
 lat:39.775,lon:64.428,region:'Bukhara',regId:'reg-bukhara',track:'pf177',sector:'industry',kind:'corp',
 pct:50,valM:10,valTxt:'2 engineering & construction exits',status:'PF-177 Annex 2 & 4 · Regional Exits',
 decree:'PF-177 (28 Aug 2026), Annex 2 #27 & Annex 4 #3',
 facts:[
  ['Entities included','Buxoro Yo\'lloyiha LLC (50%, Road Committee design institute, STIR 201514628) and a 2.4% residual Uzbekneftegaz stake in Buxorogazsanoatqurilish JSC (STIR 200856338, Annex 4).']
 ],
 risks:['Residual 2.4% stake in Buxorogazsanoatqurilish mainly appeals to existing majority shareholders.'],
 approx:'Placed at Bukhara city.',src:[S.lex177]},

{id:'pf-roads-kash',name:'Kashkadarya Road Maintenance Enterprise',short:'Kashkadarya Roads',alt:'Қашқадарё йўллардан мунтазам фойдаланиш корхонаси · STIR 206820624',
 lat:38.842,lon:65.815,region:'Kashkadarya',regId:'reg-kashkadarya',track:'pf177',sector:'transport',kind:'corp',
 pct:100,valM:8,valTxt:'100% regional highway enterprise',status:'PF-177 Annex 2 · 100% Public Sale',
 decree:'PF-177 (28 Aug 2026), Annex 2 #28',
 facts:[
  ['State stake offered','100% via Committee for Automobile Roads (STIR 206820624, Kashkadarya).']
 ],
 risks:['Part of national shift from state-owned road maintenance units to private contracting.'],
 approx:'Placed at Karshi, Kashkadarya Region.',src:[S.lex177]},

/* ==================== TRACK 2: PF-70 / PQ-145 STRATEGIC INTERNATIONAL TENDERS & 10 TPPs ==================== */
{id:'t-uzauto',name:'UzAuto Motors JSC',short:'UzAuto Motors',alt:'99.7% state stake · $4.1B revenue · $2.4B assets · Asaka (72 ha) & Pitnak (40 ha) plants',
 lat:40.642,lon:72.238,region:'Andijan',regId:'reg-andijan',track:'pf70',sector:'industry',kind:'corp',
 pct:99.7,ha:112,valM:2400,valTxt:'$4.1B net rev · $2.4B assets · 500k cap.',status:'PQ-145 #2 · Open International Tender Prep',
 decree:'PQ-145 (21 Apr 2025) #2 & PF-70 · UzAvtosanoat / UzSAMA',
 deck:S.pdfuam,
 facts:[
  ['State stake offered','99.7% of UzAuto Motors JSC via UzAvtosanoat (PQ-145 target: consultant Q4 2025, public tender Q1 2026). Separate 100% tender for UzAuto Motors Powertrain in Tashkent.'],
  ['Official MIIT financials','Net Revenue: $4.1 billion · Total Assets: $2.4 billion · Authorized Capital: $104 million · Workforce: 16,640 employees (12,465 Andijan, 3,567 Tashkent, 608 Khorezm).'],
  ['Manufacturing & land','Asaka main plant: 72 ha / 192,000 m² (350,000 vehicles/yr; 3 press shops, 3 welding shops, paint & GA). Khorezm (Pitnak) plant: 40 ha / 16,000 m² (150,000 vehicles/yr). Plus 5,000 m² R&D center (125 engineers, 6 labs).'],
  ['Output & export reach','10 models (Cobalt, Onix, Tracker, Damas, Labo, Malibu, Captiva, Equinox, Traverse, Tahoe); 410k–460k/yr output targeting 1M vehicles by 2030; 38 CIS dealerships & SKD/CKD assembly in Kazakhstan, Azerbaijan & Kyrgyzstan.'],
  ['Advisor & GM clause','Alvarez & Marsal conducting due diligence; officials confirmed NO preferential priority rights for General Motors (GM alliance expires 2027).']
 ],
 risks:[
  'Post-2027 GM licensing/platform transition is the central valuation risk: buyers must secure replacement platforms or renew GM IP.',
  'Tariff protection has historically shielded UzAuto\'s margins; Uzbekistan\'s pending WTO accession will progressively lower import barriers.'
 ],
 approx:'Placed at the main UzAuto Motors assembly complex (72 ha) in Asaka, Andijan Region.',src:[S.pdfuam,S.miitpdf,S.lex145,S.uzauto,S.usuz7]},

{id:'t-umpt',name:'UzAuto Motors Powertrain JSC (UMPT)',short:'UzAuto Powertrain',alt:'100% state stake · $361.5M income · $280M assets · 415,000 engines/yr',
 lat:41.228,lon:69.218,region:'Tashkent City',regId:'reg-tashkent-city',track:'pf70',sector:'industry',kind:'corp',
 pct:100,valM:280,valTxt:'$361.5M income · $280M assets · 415k engines/yr',status:'PQ-145 #3 · Open International Tender',
 decree:'PQ-145 (21 Apr 2025) #3 & PF-70 · UzAvtosanoat / UzSAMA',
 deck:S.pdfumpt,
 facts:[
  ['State stake offered','100% via UzAvtosanoat (PQ-145 schedule: consultant Q3 2025, public tender Q4 2025 onward).'],
  ['Official MIIT financials','Annual Income: $361.5 million · Total Assets: $280 million · Charter Capital: $10.8 million · Workforce: 1,300 employees.'],
  ['Products & capacity','415,000 automotive engines per year — 1.5L BDOHC (Cobalt) and 1.2L CSS Prime turbocharged (Onix, Tracker 2); opened Nov 2011 as GM Powertrain Uzbekistan, surpassed 1,000,000th engine in July 2020.']
 ],
 risks:[
  'Tightly integrated single-anchor customer dependency on UzAuto Motors assembly volumes and GM engine licensing post-2027.'
 ],
 approx:'Placed at UzAuto Motors Powertrain plant, Sergeli industrial zone, Tashkent.',src:[S.pdfumpt,S.miitpdf,S.lex145,S.uzauto,S.usuz7]},

{id:'t-uzgtl',name:'Uzbekistan GTL LLC',short:'Uzbekistan GTL',alt:'100% state stake · 235.7 ha · $400.3M rev · $2.3B assets · Air Products $1B syngas complex carve-out',
 lat:38.528,lon:65.792,region:'Kashkadarya',regId:'reg-kashkadarya',track:'pf70',sector:'energy',kind:'corp',
 pct:100,ha:235.7,valM:2300,valTxt:'$400.3M rev · $2.3B assets · $1B AP syngas',status:'PQ-145 #6 · Audit & Debt Restructuring',
 decree:'PQ-145 (21 Apr 2025) #6 & PF-70 · Uzbekneftegaz',
 deck:S.pdfgtl,
 facts:[
  ['State stake offered','100% of Uzbekistan GTL LLC via Uzbekneftegaz (PQ-145 schedule: consultant Q3 2025, public sale announcement Q2 2026).'],
  ['Official MIIT financials','Net Revenue: $400.3 million · Total Assets: $2.3 billion (original $3.42B build with Sasol / Haldor Topsoe / Chevron Fischer-Tropsch trains; ~$1B front-end syngas complex carved out to Air Products).'],
  ['Air Products $1B carve-out','Air Products signed a US$1 billion investment agreement with the Government of Uzbekistan and Uzbekneftegaz (UNG) to acquire, own, and operate the natural gas-to-syngas complex inside Uzbekistan GTL — specifically two large-scale Air Separation Units (ASUs), two large-scale Auto-Thermal Reforming (ATR) units, and a Hydrogen production unit. Air Products supplies oxygen, nitrogen, hydrogen, and syngas under a long-term take-or-pay / fixed-fee contract, while UNG supplies natural gas feedstock and utilities and offtakes all synthetic fuel products.'],
  ['Associated land & capacity','235.7-hectare fully integrated industrial site adjacent to Shurtan — one of only 5 gas-to-liquid plants worldwide. Processes up to 3.6 bcm/yr of natural gas into 1.5–1.6 million tonnes/yr of Euro-6 synthetic diesel, aviation kerosene & naphtha (MIIT deck highlights $80–120/t export premium to Turkey & Balkans + 6% CAGR air-cargo kerosene growth).'],
  ['Status (2026)','UzSAMA drafted privatization/IPO concepts and audits; legacy project-finance debt restructuring and feed-gas guarantees remain gating milestones.']
 ],
 risks:[
  'Take-or-pay carve-out obligation: Air Products owns and operates the core front-end syngas train (2 ASUs, 2 ATRs, H₂ unit) under a long-term fixed-fee / take-or-pay supply agreement — any GTL equity buyer inherits this fixed industrial-gas tolling commitment.',
  'Feedstock risk: Uzbekistan\'s natural gas output dropped 16.4% YoY in Jan–Sep 2026, squeezing the 3.6 bcm/yr gas allocation UNG must deliver to GTL.',
  'Heavy legacy debt service to Chinese, Korean, and Russian lenders must be restructured before international strategic oil majors bid.'
 ],
 approx:'Placed directly at the 235.7 ha Uzbekistan GTL plant site near Shurtan, Guzar district, Kashkadarya.',src:[S.pdfgtl,S.airprod,S.miitpdf,S.lex145,S.usuz7,S.cappa70]},

{id:'t-navoiyazot',name:'Navoiyazot JSC',short:'Navoiyazot',alt:'75% state stake · Uzbekistan\'s largest chemical & fertilizer complex',
 lat:40.092,lon:65.324,region:'Navoi',regId:'reg-navoi',track:'pf70',sector:'agro',kind:'corp',
 pct:75,ha:300,valM:650,valTxt:'75% stake (separate PQ-145 schedule)',status:'PQ-145 #29 · Balance-Sheet Cleanup',
 decree:'PQ-145 (21 Apr 2025) #29 & PF-70 · Ministry of Economy & Finance',
 facts:[
  ['State stake offered','75% state stake earmarked for international competitive sale under a separate Cabinet/UzSAMA schedule (PQ-145 item #29).'],
  ['Industrial profile','Flagship producer of ammonia, urea, PVC, caustic soda, and nitric acid — backed by recent $1.7B+ Chinese & Japanese modernization lines.'],
  ['Pre-sale prep','UzSAMA is stripping non-core social/auxiliary assets and legacy debts to form a "clean asset" package before opening international bidding.']
 ],
 risks:[
  'Gas feedstock pricing and winter supply curtailments directly govern fertilizer & PVC plant margins.',
  'Large legacy environmental & Soviet-era equipment liabilities on older production lines.'
 ],
 approx:'Placed at Navoiyazot industrial zone on the western edge of Navoi city.',src:[S.lex145,S.invguide,S.cappa70,S.dav]},

{id:'t-dehkanabad',name:'Dehkanabad Potash Plant',short:'Dehkanabad Potash',alt:'Деҳқонобод калий заводи · 100% strategic chemical divestment',
 lat:38.352,lon:66.480,region:'Kashkadarya',regId:'reg-kashkadarya',track:'pf70',sector:'agro',kind:'corp',
 pct:100,valM:240,valTxt:'Sole Central Asian potash mine',status:'PF-70 · Financial Restructuring',
 decree:'PF-70 (21 Apr 2025) · Uzkimyosanoat / UzSAMA',
 facts:[
  ['State stake offered','100% targeted for international strategic investor tender.'],
  ['Asset profile','Mining and processing complex at the Tyubegatan potash deposit (Dehkanabad district, Kashkadarya), producing ~600k t/yr potassium chloride fertilizer for domestic farms and regional export.'],
  ['Pre-sale prep','Underwent UFRD debt restructuring to clean balance sheet ahead of re-marketing.']
 ],
 risks:['Remote mountain logistics and prior stalled privatization cycles; sensitive to global potash price swings.'],
 approx:'Placed at Dehkanabad Potash Plant site, Dehkanabad district, Kashkadarya.',src:[S.cappa70,S.dav]},

{id:'t-uzmetkombinat',name:'Uzmetkombinat JSC (Uzbek Metallurgical Plant)',short:'Uzmetkombinat (91%)',alt:'91% state stake (PQ-145 #28) · $607.3M income · $982.8M assets · $21.8M net profit',
 lat:40.218,lon:69.270,region:'Tashkent Region',regId:'reg-tashkent-region',track:'pf70',sector:'industry',kind:'corp',
 pct:91,valM:983,valTxt:'$607.3M income · $982.8M assets · 91% stake',status:'PQ-145 #28 · International Open Sale',
 decree:'PQ-145 (21 Apr 2025) #28 · Ministry of Economy & Finance',
 deck:S.pdfumk,
 facts:[
  ['State stake offered','91% controlling state stake via Ministry of Economy & Finance (PQ-145 Annex 2 directed open international sale launch from March 2026 following pre-sale restructuring).'],
  ['Official MIIT financials','Annual Income: $607.3 million · Total Assets: $982.8 million · Net Profit: $21.8 million.'],
  ['Market dominance','Supplies ~33% of Uzbekistan\'s domestic steel demand (14% exports) via low-cost Electric-Arc Furnace (EAF) production backed by a captive domestic scrap collection network and Uzbekistan\'s state ban on ferrous scrap exports.'],
  ['Product mix','Long rolled products, rebar, steel grinding balls, non-ferrous metals, enameled cookware, ferroalloys, plus new hot-rolled flat-steel casting & rolling expansion.']
 ],
 risks:[
  'High power intensity; profitability heavily benefits from Uzbekistan\'s domestic scrap export ban (a policy sensitivity under WTO accession talks).'
 ],
 approx:'Placed directly at Uzmetkombinat industrial complex, Bekabad, Tashkent Region.',src:[S.pdfumk,S.miitpdf,S.lex145,S.usuz7,S.invguide]},

{id:'t-uzagroleasing',name:'Uzagroleasing JSC',short:'Uzagroleasing (97.5%)',alt:'97.5% state stake (PQ-145 #22) · $340.4M assets · $251.8M leasing portfolio · >70% agro share',
 lat:41.324,lon:69.272,region:'Tashkent City',regId:'reg-tashkent-city',track:'pf70',sector:'finance',kind:'corp',
 pct:97.5,valM:340,valTxt:'$25M income · $340.4M assets · $251.8M book',status:'PQ-145 #22 · Open International Sale',
 decree:'PQ-145 (21 Apr 2025) #22 · UzSAMA',
 deck:S.pdfagl,
 facts:[
  ['State stake offered','97.5% via UzSAMA (PQ-145 schedule: consultant Q2 2025, public sale Q1 2026).'],
  ['Official MIIT financials','Income: $25.0 million · Total Assets: $340.4 million · Leasing Portfolio: $251.8 million · Authorized Capital: $30.1 million (recapitalized by $25M under PD-198 & PD-78).'],
  ['Market leadership','>24% of Uzbekistan\'s entire leasing market and >70% share of agricultural machinery leasing; 13 regional branches nationwide, 275+ staff; delivered 7,352 units ($193M) in 10M 2024 targeting 11,000 machines (~4.1T UZS) in 2025.'],
  ['Funding partners','All prior litigation closed and bonds repaid; active financing ties with World Bank, EBRD, ADB, IFC, IDB, JICA, KDB, and China Eximbank.']
 ],
 risks:[
  'Heavily reliant on subsidized 10-year agricultural machinery credit lines and state farmer-support budgets; private buyer must navigate transition to commercial lease spreads.'
 ],
 approx:'Placed at Uzagroleasing headquarters, Abay / Shaykhantahur district, Tashkent.',src:[S.pdfagl,S.miitpdf,S.lex145,S.usuz7,S.invcat7]},

{id:'t-uzbekleasing',name:'Uzbek Leasing International JV JSC',short:'Uzbek Leasing (45.5%)',alt:'45.5% state stake (PQ-145 #21) · $22.2M income · $87.7M assets · $54.1M portfolio',
 lat:41.335,lon:69.286,region:'Tashkent City',regId:'reg-tashkent-city',track:'pf70',sector:'finance',kind:'corp',
 pct:45.5,valM:88,valTxt:'$22.2M income · $87.7M assets · 45.5% stake',status:'PQ-145 #21 · Open International Sale',
 decree:'PQ-145 (21 Apr 2025) #21 · National Bank of Uzbekistan (NBU)',
 deck:S.miitpdf,
 facts:[
  ['State stake offered','45.5% state stake held via National Bank of Uzbekistan (NBU / O\'zmilliybank) — PQ-145 public sale window from Q1 2026.'],
  ['Official MIIT financials','Income: $22.2 million · Total Assets: $87.7 million · Leasing Portfolio: $54.1 million · Authorized Capital: $1.3 million.'],
  ['Profile','Uzbekistan\'s oldest commercial SME & equipment leasing joint venture (co-founded with international DFI/banking partners including Maybank & Uzbek-Oman).']
 ],
 risks:['Minority 45.5% stake subject to existing JV co-shareholder rights; strong ROE relative to small charter capital.'],
 approx:'Placed at Uzbek Leasing International HQ, Amir Temur Ave. 88A, Yunusabad, Tashkent.',src:[S.miitpdf,S.lex145,S.invguide]},

{id:'t-sqb-ins',name:'SQB Insurance JSC',short:'SQB Insurance',alt:'100% state stake · $6.4M income · $31.9M assets · $17M premiums · SQB divestment',
 lat:41.320,lon:69.290,region:'Tashkent City',regId:'reg-tashkent-city',track:'pf70',sector:'finance',kind:'corp',
 pct:100,valM:32,valTxt:'$6.4M income · $31.9M assets · $17M prem.',status:'MIIT Prospectus · 100% Bank Non-Core Exit',
 decree:'MIIT / UzSAMA Privatization Prospectus (Slide 3) · SQB',
 deck:S.miitpdf,
 facts:[
  ['State stake offered','100% general insurance subsidiary divested by SQB (Sanoat Qurilish Bank) as part of pre-privatization balance-sheet cleanup.'],
  ['Official MIIT financials','Income: $6.4 million · Total Assets: $31.9 million · Insurance Premiums: $17.0 million · Authorized Capital: $4.9 million.']
 ],
 risks:['Bancassurance revenue durability depends on post-sale distribution agreement with SQB.'],
 approx:'Placed near SQB headquarters, Yunusabad, Tashkent.',src:[S.miitpdf]},

{id:'t-technopark',name:'Technopark LLC (Tashkent Industrial Hub)',short:'Technopark (110.7 ha)',alt:'100% stake (PQ-145 #20) · 110.7 ha land · 380,200 m² bldgs · $206.4M income · 14+ plants',
 lat:41.298,lon:69.342,region:'Tashkent City',regId:'reg-tashkent-city',track:'pf70',sector:'industry',kind:'corp',
 pct:100,ha:110.7,valM:350,valTxt:'$206.4M income · 110.7 ha · 380k m²',status:'PQ-145 #20 · 100% Public Sale',
 decree:'PQ-145 (21 Apr 2025) #20 · Tashkent City Hokimiyat',
 deck:S.miitpdf,
 facts:[
  ['State stake offered','100% via Tashkent City Hokimiyat (PQ-145 schedule: consultant Q3 2025, public sale announcement Q1 2026).'],
  ['Official MIIT scale','Land plot area: 110.7 hectares (former TAPOiCh aircraft plant site, Yashnabad) · Buildings & structures: 380,200 m² · Annual Income: $206.4 million.'],
  ['Hosted manufacturing','Industrial management hub hosting 14+ high-tech factories producing smart gas/water meters (Osten), elevators & escalators, commercial refrigerators, industrial HVAC, pumps, and copper pipes.']
 ],
 risks:[
  'Massive prime urban-industrial real estate campus inside Tashkent; buyer must balance ongoing tenant lease/manufacturing commitments against industrial redevelopment potential.'
 ],
 approx:'Placed directly at Technopark LLC (former TAPOiCh industrial campus), Yashnabad, Tashkent.',src:[S.miitpdf,S.lex145,S.invguide]},

{id:'t-sherabad-cem',name:'Sherabad Cement Plant LLC',short:'Sherabad Cement (100%)',alt:'100% stake (PQ-145 #24) · Carved out of AMMC · $16.4M net income · $109M assets',
 lat:37.672,lon:67.015,region:'Surkhandarya',regId:'reg-surkhandarya',track:'pf70',sector:'industry',kind:'corp',
 pct:100,valM:140,valTxt:'$16.4M net income · $109M assets',status:'PQ-145 #24 · 100% Public Sale',
 decree:'PQ-145 (21 Apr 2025) #24 & Annex 2 · Carved out of AMMC',
 deck:S.miitpdf,
 facts:[
  ['State stake offered','100% of Sherabad Cement Plant LLC — spun off from Almalyk MMC (AMMC) and transferred to UzSAMA under PQ-145 Annex 2 to clean AMMC ahead of its IPO.'],
  ['Official MIIT financials','Net Income: $16.4 million · Total Assets: $109.0 million · Charter Capital: $109.1 million.'],
  ['Capacity & geography','Modern dry-process cement plant (~1.5M t/yr capacity) in Sherabad district, Surkhandarya — ideally positioned for southern Uzbekistan infrastructure and cross-border Afghan reconstruction exports.']
 ],
 risks:['Intense nationwide cement oversupply following 2023–2025 private Chinese-backed kiln additions; exposed to gas/coal kiln fuel costs.'],
 approx:'Placed at Sherabad Cement Plant site, Sherabad district, Surkhandarya.',src:[S.miitpdf,S.lex145,S.invguide]},

{id:'t-shargun',name:'Sharg\'unko\'mir JSC (Shargun Coal)',short:'Shargun Coal (99.9%)',alt:'99.93% state stake (PQ-145 #27) · Modernized high-grade underground coal mine',
 lat:38.545,lon:67.942,region:'Surkhandarya',regId:'reg-surkhandarya',track:'pf70',sector:'energy',kind:'corp',
 pct:99.93,valM:120,valTxt:'99.93% modernized coal mine (PQ-145 #27)',status:'PQ-145 #27 · 99.93% Public Sale',
 decree:'PQ-145 (21 Apr 2025) #27 · UzSAMA',
 facts:[
  ['State stake offered','99.93% via UzSAMA (PQ-145 schedule: consultant Q2 2025, public sale Q4 2025 onward).'],
  ['Asset profile','Flagship modernized bituminous coal mine in Sariosiyo district, Surkhandarya (~900k t/yr modernized mechanized longwall capacity funded via Chinese Eximbank), producing high-calorific coal for power plants, cement kilns, and industry.']
 ],
 risks:['Coal ESG financing limits Western lenders; heavy legacy modernization loan servicing and rugged mountain rail logistics.'],
 approx:'Placed at Shargun mining town, Sariosiyo district, Surkhandarya.',src:[S.lex145,S.invguide]},

{id:'t-baysunkumir',name:'Baysunkumir LLC (Boysun Coal Deposit)',short:'Baysunkumir Coal',alt:'100% state stake · 20.3M tonnes reserves (6,500–7,000 kcal/kg) · Surkhandarya',
 lat:38.206,lon:67.202,region:'Surkhandarya',regId:'reg-surkhandarya',track:'pf70',sector:'energy',kind:'corp',
 pct:100,valM:45,valTxt:'20.3M t reserves · 6,500–7,000 kcal/kg',status:'MIIT Prospectus · 100% Coal Mine Sale',
 decree:'MIIT / UzSAMA Privatization Prospectus (Slide 11)',
 deck:S.miitpdf,
 facts:[
  ['State stake offered','100% LLC stake offered in MIIT official privatization book.'],
  ['Reserves & quality','12.9 million tonnes Category B+C1 reserves plus 7.4 million tonnes Category C2 reserves (20.3M tonnes total); high calorific value of 6,500–7,000 kcal/kg, 0–200 mm fraction; current capacity 25,000 t/yr with steep expansion upside.']
 ],
 risks:['Early-scale output (25k t/yr) requires greenfield/brownfield mining capex and mountain haulage infrastructure.'],
 approx:'Placed at Boysun coal mining area, Surkhandarya Region.',src:[S.miitpdf]},

{id:'t-infra-const',name:'Uzsuvqurilish (100%), Yo\'lqurilish (100%) & O\'zbekgidroenergoqurilish (96.7%)',short:'3 National Infra Builders',alt:'PQ-145 #7, #25, #26 · 46 regional water branches ($22.4M rev) · Roads & Hydro construction',
 lat:41.300,lon:69.250,region:'Tashkent City',regId:'reg-tashkent-city',track:'pf70',sector:'industry',kind:'corp',
 pct:100,valM:130,valTxt:'3 national EPC holdings ($45.7M+ water assets)',status:'PQ-145 #7, #25, #26 · Public Sales',
 decree:'PQ-145 (21 Apr 2025) #7, #25, #26 · UzSAMA & Uzbekhydroenergo',
 deck:S.miitpdf,
 facts:[
  ['Uzsuvqurilish JSC (100%, PQ-145 #26)','National water & irrigation infrastructure builder — Net Revenue $22.4M, Assets $45.7M, Charter Capital $17.2M, operating 46 branches across all regions and 14 production divisions.'],
  ['Yo\'lqurilish JSC (100%, PQ-145 #25)','National highway & road construction holding divested via UzSAMA alongside PF-177\'s 7 regional road-maintenance units.'],
  ['O\'zbekgidroenergoqurilish JSC (96.7%, PQ-145 #7)','Hydroelectric dam, tunnel, and power-station construction arm spun off by Uzbekhydroenergo.']
 ],
 risks:['Public-works contractors depend on state budget CapEx cycles and timely Treasury receivables settlement.'],
 approx:'Placed at central Tashkent engineering headquarters corridor.',src:[S.miitpdf,S.lex145,S.invguide]},

{id:'t-gas-epc',name:'Transgazmaxsusqurilish (77.6%), Maxsusenergogaz (41%) & 93-Maxsus Trest',short:'Gas Pipeline EPC Trio',alt:'PQ-145 #8 & #9 · Pipeline capital repair ($13.1M net income, $22.7M assets, 16 branches)',
 lat:41.284,lon:69.290,region:'Tashkent City',regId:'reg-tashkent-city',track:'pf70',sector:'energy',kind:'corp',
 pct:77.6,valM:55,valTxt:'$13.1M net income · 16 branches',status:'PQ-145 #8 & #9 · Public Sales',
 decree:'PQ-145 (21 Apr 2025) #8 & #9 · Uztransgaz & Uzbekneftegaz',
 deck:S.miitpdf,
 facts:[
  ['Transgazmaxsusqurilish JSC (77.6%, PQ-145 #8)','Divested by Uztransgaz; specializes in trunk gas pipeline construction and capital repair (MIIT prospectus reports Net Income $13.1M, Assets $22.7M, 16 regional branches).'],
  ['Maxsusenergogaz JSC (41%, PQ-145 #9)','Divested by Uzbekneftegaz; oil & gas electrical/energy maintenance contractor.'],
  ['93-Maxsus Trest (MIIT Slide 12)','Construction & installation company with 8 divisions and 969 m² Tashkent HQ (Assets $1.1M).']
 ],
 risks:['High demand from Uzbekistan\'s $470M+ northern gas import upgrades and leak repairs, but concentrated customer risk with Uztransgaz & Uzbekneftegaz.'],
 approx:'Placed in Mirabad / Yashnabad industrial EPC district, Tashkent.',src:[S.miitpdf,S.lex145,S.invguide]},

{id:'t-uzsungwoo',name:'UzSungwoo LLC (Fergana Auto Stamping)',short:'UzSungwoo (50%)',alt:'50% state stake · $96.7M income · $45.3M assets · Charter $14M · Fergana',
 lat:40.386,lon:71.756,region:'Fergana',regId:'reg-fergana',track:'pf70',sector:'industry',kind:'corp',
 pct:50,valM:95,valTxt:'$96.7M income · $45.3M assets · 50% JV',status:'MIIT Prospectus · Auto Parts Divestment',
 decree:'MIIT / UzSAMA Privatization Prospectus (Slide 4) · UzAvtosanoat',
 deck:S.miitpdf,
 facts:[
  ['State stake offered','50% state JV stake in UzSungwoo LLC (Uzbek-Korean automotive body-stamping & welded metal components supplier to UzAuto Motors).'],
  ['Official MIIT financials','Annual Income: $96.7 million · Total Assets: $45.3 million · Charter Capital: $14.0 million.']
 ],
 risks:['Revenue closely linked to UzAuto Motors\' Asaka assembly schedules and Korean partner Sungwoo Hitech rights.'],
 approx:'Placed at UzSungwoo plant, Fergana industrial zone.',src:[S.miitpdf]},

{id:'t-uzchasys',name:'Uz Chasys LLC (Namangan Auto Lighting)',short:'Uz Chasys (70%)',alt:'70% state stake · $49.7M income · $26.7M assets · Polymer automotive headlights',
 lat:40.985,lon:71.612,region:'Namangan',regId:'reg-namangan',track:'pf70',sector:'industry',kind:'corp',
 pct:70,valM:50,valTxt:'$49.7M income · $26.7M assets · 70% stake',status:'MIIT Prospectus · Auto Parts Divestment',
 decree:'MIIT / UzSAMA Privatization Prospectus (Slide 5) · UzAvtosanoat',
 deck:S.miitpdf,
 facts:[
  ['State stake offered','70% controlling stake in Uz Chasys LLC (Namangan) — Uzbekistan\'s primary manufacturer of automotive headlights and polymer taillights.'],
  ['Official MIIT financials','Annual Income: $49.7 million · Total Assets: $26.7 million · Charter Capital: $6.5 million.']
 ],
 risks:['High return on assets ($49.7M income on $26.7M assets); diversifying beyond Chevrolet/GM models to new BYD/Kia/Chery assemblers is key upside.'],
 approx:'Placed at Namangan industrial zone, Namangan Region.',src:[S.miitpdf]},

{id:'t-avtoclimate',name:'Avto Climate Control LLC (Andijan Auto HVAC)',short:'Avto Climate Control',alt:'100% state stake · $70.8M income · $26.6M assets · Automotive HVAC systems',
 lat:40.768,lon:72.302,region:'Andijan',regId:'reg-andijan',track:'pf70',sector:'industry',kind:'corp',
 pct:100,valM:70,valTxt:'$70.8M income · $26.6M assets · 100% stake',status:'MIIT Prospectus · Auto Parts Divestment',
 decree:'MIIT / UzSAMA Privatization Prospectus (Slide 5) · UzAvtosanoat',
 deck:S.miitpdf,
 facts:[
  ['State stake offered','100% stake in Avto Climate Control LLC (Andijan) — manufactures automotive heating, ventilation, and air-conditioning (HVAC) modules and radiators.'],
  ['Official MIIT financials','Annual Income: $70.8 million · Total Assets: $26.6 million · Charter Capital: $7.0 million.']
 ],
 risks:['Strong turnover-to-asset ratio; sits 15 km from UzAuto Motors\' Asaka assembly hub.'],
 approx:'Placed at Andijan automotive supplier belt, Andijan Region.',src:[S.miitpdf]},

{id:'t-asakabank',name:'Asakabank JSCB',short:'Asakabank',alt:'Асакабанк · UZS 1.2T recapitalization & planned ~15% EBRD stake',
 lat:41.299,lon:69.274,region:'Tashkent City',regId:'reg-tashkent-city',track:'pf70',sector:'finance',kind:'corp',
 pct:88,valM:450,valTxt:'Top-3 state commercial bank',status:'Pre-Privatization · EBRD Entry Bridge',
 decree:'Bank Privatization Strategy (2025–2027) · MEF',
 facts:[
  ['Privatization bridge','Ministry of Economy & Finance injected UZS 1.2 trillion (~$95M) in fresh capital; EBRD is preparing a ~15% minority equity entry via capital increase as the institutional anchor before full majority sale.'],
  ['Balance-sheet cleanup','Divesting non-core subsidiaries (Sayxun Tomorqa Export 100% in PF-177) plus putting its 26-story, 66,202 m² Tashkent City skyscraper on sale separately.']
 ],
 risks:['Fitch & S&P highlight remaining directed-lending stock and asset-quality seasoning; full majority privatization shifted into 2026–2027.'],
 approx:'Placed at Asakabank headquarters, Nukus St., Tashkent.',src:[S.fitch,S.spbank,S.ebrd,S.miitpdf]},

{id:'t-aloqabank',name:'Aloqabank JSCB',short:'Aloqabank',alt:'Алоқабанк · State telecom & SME lender · 2026–2027 window',
 lat:41.314,lon:69.280,region:'Tashkent City',regId:'reg-tashkent-city',track:'pf70',sector:'finance',kind:'corp',
 pct:85,valM:210,valTxt:'Mid-large state commercial bank',status:'Bank Reform · 2026–2027 Window',
 decree:'Bank Privatization Strategy (2025–2027) · MEF',
 facts:[
  ['Status','Privatization deadline deferred from earlier 2023–2025 targets into 2026–2027 while balancing digital commercial growth with youth-entrepreneurship policy mandates; its 26-story, 80,637 m² Tashkent City tower is marketed separately for sale.'],
  ['Sector footprint','Historically the settlement bank for Uzbekistan\'s telecom and digital sector (Uzbektelecom ecosystem).']
 ],
 risks:['Policy-lending mandates (youth/SME credit quotas) complicate commercial valuation for foreign strategic bank buyers.'],
 approx:'Placed at Aloqabank headquarters, Amir Temur Ave., Tashkent.',src:[S.fitch,S.miitpdf]},

{id:'t-uzagrosugurta',name:'O\'zagrosug\'urta JSC',short:'O\'zagrosug\'urta (99.35%)',alt:'99.35% state stake (PQ-145 #5 & PF-177 A12) · $17.4M income · $42.8M assets · $33.1M prem.',
 lat:41.318,lon:69.245,region:'Tashkent City',regId:'reg-tashkent-city',track:'pf70',sector:'finance',kind:'corp',
 pct:99.35,valM:45,valTxt:'$17.4M income · $42.8M assets · $33.1M prem.',status:'PQ-145 #5 / PF-177 A12 · International Tender',
 decree:'PQ-145 (21 Apr 2025) #5 & PF-177 Annex 12 · UzSAMA',
 deck:S.miitpdf,
 facts:[
  ['State stake offered','99.35% via UzSAMA — schedule explicitly updated in PF-177 Annex 12 (28 Aug 2026) and showcased on us-uz.gov.uz & invest.gov.uz.'],
  ['Official MIIT financials','Income: $17.4 million · Total Assets: $42.8 million · Insurance Premiums: $33.1 million · Authorized Capital: $8.6 million.'],
  ['Network','Nationwide branch footprint across every district in Uzbekistan, historically dominant in crop/cotton and compulsory insurance.']
 ],
 risks:['Underwriting profitability historically tied to state agricultural subsidies; transitioning to commercial retail & property lines.'],
 approx:'Placed at O\'zagrosug\'urta headquarters, Shaykhantahur, Tashkent.',src:[S.miitpdf,S.lex145,S.lex177,S.usuz7,S.invcat7]},

{id:'t-ttz',name:'Tashkent Tractor Plant (TTZ LLC)',short:'Tashkent Tractor Plant',alt:'100% state stake · $76.0M income · $128.3M assets · Charter $15.6M',
 lat:41.354,lon:69.376,region:'Tashkent City',regId:'reg-tashkent-city',track:'pf70',sector:'industry',kind:'corp',
 pct:100,ha:45,valM:128,valTxt:'$76.0M income · $128.3M assets · 100% LLC',status:'MIIT Prospectus / PF-70 · Strategic Sale',
 decree:'PF-70 (21 Apr 2025) & MIIT Prospectus (Slide 5) · UzSAMA',
 deck:S.miitpdf,
 facts:[
  ['State stake offered','100% of Toshkent Traktor Zavodi LLC — agricultural tractors & cotton harvesters.'],
  ['Official MIIT financials','Annual Income: $76.0 million · Total Assets: $128.3 million · Charter Capital: $15.6 million.'],
  ['Associated industrial land','Historic tractor assembly campus in northeastern Tashkent (Mirzo Ulugbek / TTZ massif) with substantial urban-industrial land value.']
 ],
 risks:['Legacy Soviet industrial layout requires major capex; real estate land value often rivals standalone machinery cash flows.'],
 approx:'Placed at TTZ industrial complex, Mirzo Ulugbek district, Tashkent.',src:[S.miitpdf,S.cappa70]},

{id:'t-maxam',name:'Maxam-Chirchiq & Ammofos-Maxam',short:'Maxam Chemical JVs',alt:'Chirchiq nitrogen & Almalyk phosphate fertilizer JVs (Uzkimyosanoat / MaxamCorp)',
 lat:41.482,lon:69.590,region:'Tashkent Region',regId:'reg-tashkent-region',track:'pf70',sector:'agro',kind:'corp',
 pct:51,valM:260,valTxt:'51% state JV stakes under rationalization',status:'Portfolio Rationalization & Restructuring',
 decree:'Chemical Sector Privatization Roadmap · Uzkimyosanoat',
 facts:[
  ['Structure','Spanish industrial group MaxamCorp holds historical 49% stakes alongside state holding Uzkimyosanoat (51%) in both Maxam-Chirchiq (nitrogen) and Ammofos-Maxam (phosphate, Almalyk).'],
  ['Privatization context','Tied into chemical-sector restructuring and state exit strategy; minority/partner governance alignment precedes any full stake sale.']
 ],
 risks:['Existing 49% foreign partner rights and gas-feedstock tariff reforms shape buyer options.'],
 approx:'Placed at Maxam-Chirchiq industrial site, Chirchiq, Tashkent Region.',src:[S.cappa70,S.dav]},

/* ---- 10 THERMAL POWER PLANTS (PQ-145 #10–#19 — 1,420.8 HA COMBINED LAND BANK!) ---- */
{id:'tpp-turakurgan',name:'Turakurgan Thermal Power Plant',short:'Turakurgan TPP',alt:'980 MW CCGT (2019) · 91.6 ha land bank · 206,600 m² bldgs · 100% auction',
 lat:40.967,lon:71.485,region:'Namangan',regId:'reg-namangan',track:'pf70',sector:'energy',kind:'tpp',
 pct:100,ha:91.6,valM:600,valTxt:'980 MW CCGT · 91.6 ha · 206.6k m²',status:'PQ-145 #10 · 100% International Auction',
 decree:'PQ-145 (21 Apr 2025) #10 · JSC Thermal Power Plants (1 of 10 TPPs)',
 deck:S.miitpdf,
 facts:[
  ['State stake offered','100% via open international auction (PQ-145 target: consultant Q2 2025, public tender Q4 2025 onward).'],
  ['Official MIIT specs','Installed capacity: 980 MW (Mitsubishi CCGT, operational since 2019) · Land Bank: 91.6 hectares · Optimized Buildings: 206,600 m² · Fuel: gas / backup.'],
  ['Grid role','Newest, highest-efficiency plant in the 10-TPP basket; anchor baseload supplier for the entire densely populated Fergana Valley.']
 ],
 risks:[
  'PPA (Power Purchase Agreement) tariff reform & fuel-supply pass-through with Uzenergosotish / Uztransgaz will dictate international IPP bid prices.'
 ],
 approx:'Placed directly at the 91.6 ha Turakurgan TPP site, Namangan Region.',src:[S.miitpdf,S.lex145,S.cappa70]},

{id:'tpp-syrdarya',name:'Syrdarya Thermal Power Plant',short:'Syrdarya TPP',alt:'3,200 MW (1972) · 210.2 ha land bank · 163,000 m² bldgs · 100% auction',
 lat:40.233,lon:69.104,region:'Syrdarya',regId:'reg-syrdarya',track:'pf70',sector:'energy',kind:'tpp',
 pct:100,ha:210.2,valM:500,valTxt:'3,200 MW · 210.2 ha · 163k m²',status:'PQ-145 #13 · 100% International Auction',
 decree:'PQ-145 (21 Apr 2025) #13 · JSC Thermal Power Plants (2 of 10 TPPs)',
 deck:S.miitpdf,
 facts:[
  ['State stake offered','100% of legacy JSC Syrdarya TPP (separate from ACWA Power\'s new adjacent 1,500 MW CCGT IPP).'],
  ['Official MIIT specs','Installed capacity: 3,200 MW (operational since 1972) · Land Bank: 210.2 hectares · Optimized Buildings: 163,000 m² · Fuel: gas, coal, mazut.'],
  ['Grid role','Central Asia\'s largest legacy gas steam station, historically supplying ~15–20% of national electricity.']
 ],
 risks:[
  'Aging steam turbines consume ~35–40% more natural gas per MWh than modern CCGTs — buyer must commit to repowering/rehabilitation capex.'
 ],
 approx:'Placed directly at the 210.2 ha Syrdarya TPP complex in Shirin, Syrdarya Region.',src:[S.miitpdf,S.lex145,S.cappa70]},

{id:'tpp-navoi',name:'Navoi Thermal Power Plant',short:'Navoi TPP',alt:'2,018 MW / 277 Gcal/h (1963) · 148.1 ha land bank · 126,700 m² bldgs · 100% auction',
 lat:40.118,lon:65.302,region:'Navoi',regId:'reg-navoi',track:'pf70',sector:'energy',kind:'tpp',
 pct:100,ha:148.1,valM:450,valTxt:'2,018 MW · 148.1 ha · 126.7k m²',status:'PQ-145 #18 · 100% International Auction',
 decree:'PQ-145 (21 Apr 2025) #18 · JSC Thermal Power Plants (3 of 10 TPPs)',
 deck:S.miitpdf,
 facts:[
  ['State stake offered','100% via international auction.'],
  ['Official MIIT specs','Installed capacity: 2,018 MW & 277 Gcal/h heat (operational since 1963; combines modern Mitsubishi CCGT blocks with legacy steam units) · Land Bank: 148.1 hectares · Optimized Buildings: 126,700 m².'],
  ['Strategic off-take','Directly powers Navoi Mining & Metallurgical Combine (NMMC), Navoiyazot, and Navoi FEZ.']
 ],
 risks:['High industrial load stability, but requires clarity on long-term gas supply contracts and legacy unit decommissioning.'],
 approx:'Placed directly at the 148.1 ha Navoi TPP site, Karmana / Navoi.',src:[S.miitpdf,S.lex145,S.cappa70]},

{id:'tpp-tashkent',name:'Tashkent TPP (Kibray) & Tashkent CHPP',short:'Tashkent TPP & CHPP',alt:'2,230 MW TPP (84.9 ha) & 57 MW / 650 Gcal/h CHPP (13.9 ha) · 98.8 ha combined',
 lat:41.368,lon:69.342,region:'Tashkent Region',regId:'reg-tashkent-region',track:'pf70',sector:'energy',kind:'tpp',
 pct:100,ha:98.8,valM:420,valTxt:'2,287 MW / 927 Gcal/h · 98.8 ha total',status:'PQ-145 #16 & #17 · 100% Auctions',
 decree:'PQ-145 (21 Apr 2025) #16 & #17 · JSC Thermal Power Plants (4 & 5 of 10 TPPs)',
 deck:S.miitpdf,
 facts:[
  ['Tashkent TPP (PQ-145 #17)','100% stake · 2,230 MW & 277 Gcal/h (op. 1961) · Land Bank: 84.9 hectares · Buildings: 66,200 m² · Kibray district.'],
  ['Tashkent CHPP (PQ-145 #16)','100% stake · 57 MW & 650 Gcal/h city cogeneration (op. 1939) · Land Bank: 13.9 hectares inside Tashkent City · Buildings: 42,200 m².']
 ],
 risks:['Heavy winter district-heating obligation in Tashkent City; air-quality pressure during winter mazut (fuel oil) burning when gas runs short.'],
 approx:'Placed at the 84.9 ha Tashkent TPP complex in Kibray northeast of Tashkent.',src:[S.miitpdf,S.lex145,S.cappa70]},

{id:'tpp-angren',name:'Yangi-Angren (99.6%) & Angren TPP (100%)',short:'Angren & Yangi-Angren',alt:'2,493 MW coal pair · 528.2 ha combined land bank (376.1 + 152.1 ha) · 238.9k m²',
 lat:41.028,lon:70.118,region:'Tashkent Region',regId:'reg-tashkent-region',track:'pf70',sector:'energy',kind:'tpp',
 pct:99.6,ha:528.2,valM:350,valTxt:'2,493 MW coal pair · 528.2 ha land',status:'PQ-145 #11 & #12 · Trust-Right / Auction',
 decree:'PQ-145 (21 Apr 2025) #11 & #12 · JSC Thermal Power Plants (6 & 7 of 10 TPPs)',
 deck:S.miitpdf,
 facts:[
  ['Yangi-Angren TPP (PQ-145 #11)','99.6% stake · 2,100 MW (op. 1985) · Land Bank: 376.1 hectares (#1 largest TPP land footprint in Uzbekistan!) · Buildings: 160,500 m².'],
  ['Angren TPP (PQ-145 #12)','100% stake (99% in MIIT deck) · 393 MW & 278 Gcal/h (op. 1967) · Land Bank: 152.1 hectares · Buildings: 78,400 m².'],
  ['Trust-management clause','Invest.gov.uz notes that where state shares are under trust management (previously Central Asia Energy), shares are first offered to the trustee at appraised value before open bidding.']
 ],
 risks:[
  'Coal-fired assets face strict Western/DFI ESG financing exclusions, narrowing bidders primarily to Asian, Gulf, CIS, or regional industrial groups.'
 ],
 approx:'Placed at the 528.2 ha Angren / Nurabad coal-power corridor, Tashkent Region.',src:[S.miitpdf,S.lex145,S.invguide,S.cappa70]},

{id:'tpp-takhiatash',name:'Takhiatash Thermal Power Plant',short:'Takhiatash TPP',alt:'1,080 MW (1956 + 2020 CCGT) · 225.2 ha land bank · 47,670 m² bldgs · 100% auction',
 lat:42.333,lon:59.546,region:'Karakalpakstan',regId:'reg-karakalpakstan',track:'pf70',sector:'energy',kind:'tpp',
 pct:100,ha:225.2,valM:320,valTxt:'1,080 MW · 225.2 ha · 47.7k m²',status:'PQ-145 #19 · 100% International Auction',
 decree:'PQ-145 (21 Apr 2025) #19 · JSC Thermal Power Plants (8 of 10 TPPs)',
 deck:S.miitpdf,
 facts:[
  ['State stake offered','100% under PQ-145 (98.9% in MIIT deck) via international auction.'],
  ['Official MIIT specs','Installed capacity: 1,080 MW (operational since 1956; includes two modern 280 MW Hyundai CCGT blocks financed by ADB in 2020) · Land Bank: 225.2 hectares · Optimized Buildings: 47,670 m².']
 ],
 risks:['Amu Darya cooling-water scarcity during severe Aral basin droughts requires closed-loop water management.'],
 approx:'Placed directly at the 225.2 ha Takhiatash TPP site on the Amu Darya south of Nukus.',src:[S.miitpdf,S.lex145,S.cappa70]},

{id:'tpp-mubarek',name:'Mubarek CHPP (Thermal Power Center)',short:'Mubarek CHPP',alt:'100 MW / 1,348 Gcal/h (1985) · 33.1 ha land bank · 36,400 m² bldgs · 100% auction',
 lat:39.256,lon:65.150,region:'Kashkadarya',regId:'reg-kashkadarya',track:'pf70',sector:'energy',kind:'tpp',
 pct:100,ha:33.1,valM:60,valTxt:'100 MW / 1,348 Gcal/h · 33.1 ha',status:'PQ-145 #14 · 100% International Auction',
 decree:'PQ-145 (21 Apr 2025) #14 · JSC Thermal Power Plants (9 of 10 TPPs)',
 deck:S.miitpdf,
 facts:[
  ['State stake offered','100% via open auction.'],
  ['Official MIIT specs','Installed capacity: 100 MW electricity & 1,348 Gcal/h process steam (operational since 1985) · Land Bank: 33.1 hectares · Buildings: 36,400 m².'],
  ['Industrial role','Supplies process steam and power directly to the Mubarek Gas Processing Plant and town district heating.']
 ],
 risks:['Tightly coupled single-customer industrial off-take with Mubarek GPP (which ran at 43% load in Q1 2026).'],
 approx:'Placed at the 33.1 ha Mubarek CHPP industrial site, Kashkadarya Region.',src:[S.miitpdf,S.lex145,S.cappa70]},

{id:'tpp-fergana',name:'Fergana CHPP (Thermal Power Center)',short:'Fergana CHPP',alt:'329 MW / 1,438 Gcal/h (1956) · 85.7 ha land bank · 134,900 m² bldgs · 100% auction',
 lat:40.376,lon:71.812,region:'Fergana',regId:'reg-fergana',track:'pf70',sector:'energy',kind:'tpp',
 pct:100,ha:85.7,valM:85,valTxt:'329 MW / 1,438 Gcal/h · 85.7 ha',status:'PQ-145 #15 · 100% International Auction',
 decree:'PQ-145 (21 Apr 2025) #15 · JSC Thermal Power Plants (10 of 10 TPPs)',
 deck:S.miitpdf,
 facts:[
  ['State stake offered','100% via open auction.'],
  ['Official MIIT specs','Installed capacity: 329 MW electricity & 1,438 Gcal/h steam/heat (operational since 1956) · Land Bank: 85.7 hectares · Buildings: 134,900 m².'],
  ['Industrial role','Supplies industrial steam to Fergana Oil Refinery (returned to state ownership in 2026), Ferganaazot (Indorama), and Fergana city district heating.']
 ],
 risks:['Legacy Soviet cogeneration boilers need modernization; payment reliability tied to municipal heating tariffs and Fergana Oil Refinery rehabilitation.'],
 approx:'Placed at the 85.7 ha Fergana CHPP industrial zone, Fergana Region.',src:[S.miitpdf,S.lex145,S.cappa70]},

/* ==================== TRACK 3: UzNIF (FRANKLIN TEMPLETON LSE IPO) & 12 FLAGSHIP IPOs ==================== */
{id:'u-uznif',name:'UzNIF — National Investment Fund of Uzbekistan',short:'UzNIF (LSE/TSE IPO)',alt:'Managed by Franklin Templeton · Dual-listed May 18, 2026 ($1.95B cap)',
 lat:41.311,lon:69.279,region:'Tashkent City',regId:'reg-tashkent-city',track:'uznif',sector:'finance',kind:'ipo',
 pct:35,valM:1950,valTxt:'$1.95B market cap · ~$600–604M IPO raised',status:'DUAL-LISTED MAY 2026 · LSE & Tashkent SE',
 decree:'May 2026 Landmark Dual IPO · Franklin Templeton Manager',
 facts:[
  ['Historic milestone','Uzbekistan\'s first-ever international public equity offering — dual-listed May 18, 2026 on London Stock Exchange (Main Market GDRs at $25.00/GDR) and Tashkent Stock Exchange.'],
  ['Deal metrics','~$600M–$604M raised via ~35% secondary offering by the Ministry of Economy & Finance; $1.95 billion market cap at offer price.'],
  ['Cornerstone investors','BlackRock, Franklin Resources, Redwheel, and Allan & Gill Gray Foundation.'],
  ['Portfolio (13 SOEs)','Optimized from 18 initial SOEs to 13 flagship holdings (25–40% minority stakes): Uzbekistan Airways (25%), Uzbekhydroenergo (40%), Uzbektelecom (30%), Temiryo\'linfratuzilma (40%), SQB (40%), Khududgaztaminot (40%), Uzsuvtaminot (40%), Regional Electric Networks, National Electric Grids, Thermal Power Plants, UZEX, Uzbekinvest, plus 1 designated utility holding.'],
  ['Sector weights','Transportation ~32%, Energy Production ~19%, Telecoms ~15%, Utilities ~15%, Banking & Finance ~13%, Other ~5%.']
 ],
 risks:[
  'UzNIF holds non-controlling 25–40% stakes; shareholder value depends on whether Franklin Templeton\'s OECD governance overhaul genuinely curbs directed state pricing and tariff subsidies across its 13 SOEs.',
  'Uzbekistan Airports and UzPost were carved out of UzNIF before the May 2026 prospectus.'
 ],
 approx:'Placed at Ministry of Economy & Finance / UzNIF headquarters, central Tashkent.',src:[S.lse,S.cleary,S.uznif]},

{id:'u-nmmc',name:'Navoi Mining & Metallurgical Combine (NMMC)',short:'NMMC (Muruntau Gold)',alt:'НКМК · World #4 gold producer · 10–15% Direct IPO pipeline (paused)',
 lat:41.500,lon:64.572,region:'Navoi',regId:'reg-navoi',track:'uznif',sector:'industry',kind:'ipo',
 pct:15,valM:15000,valTxt:'10–15% IPO planned (multi-billion $ flagship)',status:'12-Flagship IPO Pipeline · Timing Paused',
 decree:'12 Flagship SOE IPO Program (2025–2028)',
 facts:[
  ['IPO plan','10–15% minority IPO planned on London Stock Exchange & Tashkent Stock Exchange.'],
  ['Asset profile','Operates the Muruntau open-pit gold mine (world\'s largest single open-pit gold mine, ~3M+ oz/yr gold output) across Zarafshan, Uchkuduk, and Navoi processing complexes.'],
  ['2026 status','Mining.com reports IPO timing has been temporarily paused/recalibrated as record gold prices make NMMC\'s direct state dividend flows an irreplaceable pillar of Uzbekistan\'s fiscal budget.']
 ],
 risks:[
  'Fiscal dependency: NMMC and AMMC together supply a huge share of state budget revenues and dividends, creating tension between selling equity abroad vs retaining 100% of record gold cash flows.'
 ],
 approx:'Placed directly at Muruntau / Zarafshan gold complex, Navoi Region (HQ in Navoi city).',src:[S.ipo12,S.nmmc]},

{id:'u-ammc',name:'Almalyk Mining & Metallurgical Complex (AMMC)',short:'AMMC (Almalyk Copper)',alt:'ОКМК · Yoshlik-1 copper-gold mega-mine · 10–15% Direct IPO pipeline',
 lat:40.844,lon:69.598,region:'Tashkent Region',regId:'reg-tashkent-region',track:'uznif',sector:'industry',kind:'ipo',
 pct:15,valM:6500,valTxt:'10–15% Direct IPO planned (copper & gold)',status:'12-Flagship IPO Pipeline · Prep & Expansion',
 decree:'12 Flagship SOE IPO Program (2025–2028)',
 facts:[
  ['IPO plan','10–15% minority IPO targeted for 2026–2028 on international & Tashkent exchanges following JORC reserve certification and IFRS audits.'],
  ['Asset profile','Operates Kalmakyr and the $4.8B Yoshlik-1 copper-gold-molybdenum expansion — aiming to double Uzbekistan\'s cathode copper output to ~300k–400k tonnes/yr.'],
  ['Associated footprint','Massive mining, tailings, smelter, and industrial rail complex across Almalyk and Ohangaron valley.']
 ],
 risks:['Multi-billion capex on Copper Concentrator-3 & new smelter requires careful debt-to-EBITDA management prior to international equity syndication.'],
 approx:'Placed directly at Almalyk mining & smelter complex, Tashkent Region.',src:[S.ipo12,S.nmmc]},

{id:'u-navoiyuran',name:'Navoiyuran SE (Uranium)',short:'Navoiyuran',alt:'Навоийуран · World top-5 uranium producer · 10–15% Direct IPO pipeline',
 lat:42.155,lon:63.555,region:'Navoi',regId:'reg-navoi',track:'uznif',sector:'industry',kind:'ipo',
 pct:15,valM:2500,valTxt:'10–15% Direct IPO planned (world #5 uranium)',status:'12-Flagship IPO Pipeline · JORC/ESG Prep',
 decree:'12 Flagship SOE IPO Program (2025–2028)',
 facts:[
  ['IPO plan','10–15% minority IPO slated for international & domestic capital markets (with Big Four valuation and JORC/ESG reporting upgrades).'],
  ['Asset profile','Carved out from NMMC in 2022; produces ~3,500–4,200+ tU/yr via in-situ leach (ISL) uranium mines across Kyzylkum desert (Uchkuduk, Zafarabad, Nurabad), with French Orano & Japanese JOGMEC exploration JVs.'],
  ['PF-177 cleanup','Shedding non-core 25% stake in Innovative Drilling Company under PF-177 Annex 2 #14.']
 ],
 risks:['Strategic nuclear fuel export licensing & sovereign oversight mean state retains 85–90% super-majority control.'],
 approx:'Placed at Uchkuduk uranium mining district, Kyzylkum desert, Navoi Region.',src:[S.ipo12,S.nmmc,S.lex177]},

{id:'u-sqb',name:'SQB (Sanoat Qurilish Bank)',short:'SQB Bank',alt:'Ўзсаноатқурилишбанк · 40% UzNIF holding · Pilot bank privatization',
 lat:41.321,lon:69.286,region:'Tashkent City',regId:'reg-tashkent-city',track:'uznif',sector:'finance',kind:'ipo',
 pct:40,valM:1100,valTxt:'40% in UzNIF · #2 bank in Uzbekistan',status:'UzNIF Portfolio (LSE) · Pilot Privatization',
 decree:'UzNIF LSE Listing (May 2026) & Bank Reform Strategy',
 facts:[
  ['Ownership & track','40% equity stake held inside LSE-listed UzNIF (managed by Franklin Templeton); serves as Uzbekistan\'s pilot state bank transformation blueprint with IFC/EBRD technical support.'],
  ['Capital markets','Issued landmark Additional Tier 1 (AT1) perpetual Eurobonds to strengthen capital ratios; selling dozens of repossessed real estate properties via PF-177 Annex 3 (including the 14.02 ha Yangiyer greenhouse!).']
 ],
 risks:['Still transitioning away from legacy state-enterprise directed credit toward commercial corporate & retail banking.'],
 approx:'Placed at SQB headquarters, Shakhrisabz St. 3, Tashkent.',src:[S.lse,S.fitch,S.uznif,S.lex177]},

{id:'u-uzairways',name:'Uzbekistan Airways JSC',short:'Uzbekistan Airways',alt:'Ўзбекистон ҳаво йўллари · 25% UzNIF + 15–20% Direct IPO pipeline',
 lat:41.262,lon:69.266,region:'Tashkent City',regId:'reg-tashkent-city',track:'uznif',sector:'transport',kind:'ipo',
 pct:25,valM:900,valTxt:'25% in UzNIF + 15–20% Direct IPO planned',status:'UzNIF Portfolio (LSE) + Direct IPO Pipeline',
 decree:'UzNIF LSE Listing (May 2026) & 12-Flagship IPO List',
 facts:[
  ['Ownership & pipeline','25% minority stake sits inside LSE-listed UzNIF (largest single sub-sector weight in UzNIF\'s 32% transport sleeve), PLUS slated for an individual 15–20% direct IPO on domestic/international exchanges.'],
  ['Fleet & hub','National flag carrier operating Boeing 787 Dreamliner & Airbus A320neo fleet across Eurasia, undergoing commercial unbundling & profitability restructuring.']
 ],
 risks:['Rising competition from private Uzbek carriers (Qanot Sharq, Centrum Air) and Gulf/Turkish airlines; fuel & aircraft-lease FX exposure.'],
 approx:'Placed at Uzbekistan Airways HQ / Tashkent International Airport.',src:[S.lse,S.ipo12,S.uznif]},

{id:'u-uzairports',name:'Uzbekistan Airports JSC',short:'Uzbekistan Airports',alt:'11 international airports · 15–20% IPO & PPP concessions',
 lat:41.254,lon:69.295,region:'Tashkent City',regId:'reg-tashkent-city',track:'uznif',sector:'transport',kind:'ipo',
 pct:20,valM:750,valTxt:'15–20% Direct IPO + regional airport PPPs',status:'12-Flagship IPO Pipeline · Carved Out of UzNIF',
 decree:'12-Flagship IPO Program (2025–2028) · PPP Track',
 facts:[
  ['Status shift','Originally included in UzNIF\'s 18-company 2024 concept, but reallocated out of UzNIF prior to the May 2026 LSE prospectus to pursue dedicated airport PPP concessions (e.g., Urgench, Bukhara, Namangan, new Tashkent airport) and a standalone 15–20% IPO.'],
  ['Footprint','Manages 11 international airports nationwide (Samarkand already operated under Air Marakanda PPP).']
 ],
 risks:['New Tashkent International Airport mega-capex and concession revenue-sharing terms will determine standalone equity value.'],
 approx:'Placed at Tashkent International Airport terminal complex.',src:[S.ipo12,S.nmmc]},

{id:'u-uztelecom',name:'Uzbektelecom JSC (Uztelecom)',short:'Uzbektelecom',alt:'Ўзбектелеком · 30% UzNIF + 10–15% Direct SPO pipeline',
 lat:41.316,lon:69.248,region:'Tashkent City',regId:'reg-tashkent-city',track:'uznif',sector:'transport',kind:'ipo',
 pct:30,valM:850,valTxt:'30% in UzNIF + 10–15% SPO planned',status:'UzNIF Portfolio (LSE) + Direct SPO Pipeline',
 decree:'UzNIF LSE Listing (May 2026) & 12-Flagship SPO List',
 facts:[
  ['Ownership & pipeline','30% held by LSE-listed UzNIF (representing ~15% of UzNIF\'s NAV); additionally scheduled for a 10–15% direct Secondary Public Offering (SPO) after its earlier domestic TSE float.'],
  ['Market position','National fixed-line, international gateway, broadband, and Uzmobile wireless operator; now faces newly private US-backed Mobiuz ($351M sale + $500M 5G commitment).']
 ],
 risks:['Loss of historical international bandwidth monopoly and intensified 5G competition following Mobiuz privatization.'],
 approx:'Placed at Uzbektelecom headquarters, Navoi Ave. 28A, Tashkent.',src:[S.lse,S.ipo12,S.uznif,S.mobiuz]},

{id:'u-hydro',name:'Uzbekhydroenergo JSC',short:'Uzbekhydroenergo',alt:'Ўзбекгидроэнерго · 40% UzNIF + 15–20% Direct IPO pipeline',
 lat:41.615,lon:69.968,region:'Tashkent Region',regId:'reg-tashkent-region',track:'uznif',sector:'energy',kind:'ipo',
 pct:40,valM:700,valTxt:'40% in UzNIF + 15–20% Direct IPO planned',status:'UzNIF Portfolio (LSE) + Direct IPO Pipeline',
 decree:'UzNIF LSE Listing (May 2026) & 12-Flagship IPO List',
 facts:[
  ['Ownership & pipeline','40% held by LSE-listed UzNIF; also scheduled for a standalone 15–20% direct IPO.'],
  ['Asset profile','Operates ~2.2+ GW of hydro stations nationwide (led by Charvak 666 MW & Chirchiq–Bozsu cascade, plus Pskem & Mullalak mega-hydro projects).']
 ],
 risks:['Hydrology volatility from Central Asian glacial melt and upstream Kyrgyz/Tajik water releases.'],
 approx:'Placed at Charvak Hydroelectric Station (Uzbekistan\'s largest hydro dam), Bostanlyk, Tashkent Region.',src:[S.lse,S.ipo12,S.uznif]},

{id:'u-grids',name:'National Electric Grids & Regional Electric Networks',short:'Power Grids (NEGU & HET)',alt:'Миллий электр тармоқлари (10–20% IPO) & Ҳудудий электр тармоқлари (20–25% IPO)',
 lat:41.328,lon:69.291,region:'Tashkent City',regId:'reg-tashkent-city',track:'uznif',sector:'energy',kind:'ipo',
 pct:25,valM:1200,valTxt:'UzNIF core holdings + 10–25% Direct IPOs',status:'UzNIF Portfolio (LSE) + Direct IPO Pipeline',
 decree:'UzNIF LSE Listing (May 2026) & 12-Flagship IPO List',
 facts:[
  ['Assets','National Electric Grids of Uzbekistan (high-voltage transmission & single buyer, 10–20% direct IPO planned) and Regional Electric Networks / HET (low-voltage distribution, 20–25% direct IPO planned) — both core holdings of LSE-listed UzNIF.'],
  ['Tariff reform','2024–2026 residential and commercial power tariff hikes are designed to eliminate historical losses and make both utilities bankable.']
 ],
 risks:['Large contingent PPA liabilities to foreign solar/wind/CCGT IPPs (ACWA, Masdar, Voltalia) flagged repeatedly by IMF Article IV reviews.'],
 approx:'Placed at Energy / Grid headquarters cluster, Yunusabad, Tashkent.',src:[S.lse,S.ipo12,S.imf26]},

{id:'u-utilities',name:'Hududgazta\'minot, Uzsuvtaminot & Temiryo\'linfratuzilma',short:'Gas, Water & Rail Infra',alt:'40% UzNIF stakes across regional gas distribution, water utilities & rail tracks',
 lat:41.288,lon:69.266,region:'Tashkent City',regId:'reg-tashkent-city',track:'uznif',sector:'transport',kind:'ipo',
 pct:40,valM:1100,valTxt:'40% UzNIF stakes · Utility & rail backbone',status:'UzNIF Portfolio (LSE) + Direct IPO Track',
 decree:'UzNIF LSE Listing (May 2026) & 12-Flagship IPO List',
 facts:[
  ['3 core UzNIF stakes (40% each)','Temiryo\'linfratuzilma JSC (unbundled national railway track & station infrastructure, 40% UzNIF), Hududgazta\'minot JSC (regional gas distribution, 40% UzNIF + 15–20% direct IPO), and Uzsuvtaminot JSC (national water supply & sanitation, 40% UzNIF).'],
  ['Also in 12-Flagship IPO list','Uztransgaz JSC (trunk gas pipeline operator, 15–20% direct IPO planned separately).']
 ],
 risks:['Subsidized household utility tariffs remain below cost-recovery; long-term investment return depends on sustained tariff liberalization through 2028.'],
 approx:'Placed at central Tashkent railway & utility administration corridor.',src:[S.lse,S.ipo12,S.uznif,S.imf26]},

{id:'u-uzex',name:'UZEX Commodity Exchange & Uzbekinvest Insurance',short:'UZEX & Uzbekinvest',alt:'ЎзРТХБ (Exchange) & Ўзбекинвест ($38.2M income, $178.6M assets, $22.9M prem.)',
 lat:41.294,lon:69.239,region:'Tashkent City',regId:'reg-tashkent-city',track:'uznif',sector:'finance',kind:'ipo',
 pct:25,valM:350,valTxt:'UZEX + Uzbekinvest ($178.6M assets)',status:'UzNIF Portfolio (LSE) / PQ-145',
 decree:'UzNIF LSE Listing (May 2026) · PQ-145 & PF-177 A12',
 deck:S.miitpdf,
 facts:[
  ['UZEX (Uzbekistan Republican Commodity Exchange)','Highly profitable monopoly platform for domestic commodity trading, cotton, fuel, metals, and public procurement — already TSE-listed and a dividend anchor of UzNIF.'],
  ['Uzbekinvest Export-Import Insurance','Official MIIT financials: Income $38.2 million, Total Assets $178.6 million, Authorized Capital $98.3 million, Insurance Premiums $22.9 million (75% listed in PQ-145 / 95.2% in MIIT book; minority stake sits in UzNIF; PF-177 Annex 12 harmonized legacy schedules).']
 ],
 risks:['UZEX earnings are sensitive to regulatory changes in mandatory exchange-trading quotas for state commodities.'],
 approx:'Placed at UZEX headquarters, Bobur St. 77, Yakkasaray, Tashkent.',src:[S.lse,S.uznif,S.miitpdf,S.invguide,S.lex177]}
];
