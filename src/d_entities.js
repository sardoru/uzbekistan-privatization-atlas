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

/* ==================== TRACK 2: PF-70 / PP-145 STRATEGIC INTERNATIONAL TENDERS & 10 TPPs ==================== */
{id:'t-uzauto',name:'UzAuto Motors & UzAuto Motors Powertrain',short:'UzAuto Motors',alt:'99.7% UzAuto Motors (Asaka) & 100% Powertrain (Tashkent) · Alvarez & Marsal',
 lat:40.642,lon:72.238,region:'Andijan',regId:'reg-andijan',track:'pf70',sector:'industry',kind:'corp',
 pct:99.7,valM:1200,valTxt:'Multi-hundred-million $ flagship auto tender',status:'PF-70 / PP-145 · Open International Tender Prep',
 decree:'PF-70 (21 Apr 2025) & PP-145 · UzSAMA',
 facts:[
  ['State stakes offered','99.7% of UzAuto Motors JSC (Asaka assembly plant, ~400k vehicles/yr capacity) and 100% of UzAuto Motors Powertrain JSC (Tashkent engine plant).'],
  ['Advisor','Alvarez & Marsal retained by UzSAMA for financial & operational due diligence.'],
  ['General Motors clause','Officials confirmed an open international competitive tender with NO preferential or priority rights for General Motors; the existing GM alliance agreement expires in 2027.'],
  ['Bidder interest','Reported interest from US, South Korean, and Chinese automotive groups amid growing domestic EV competition (BYD Jizzakh, ADM Jizzakh).'],
  ['Associated industrial land','Major integrated stamping, welding, paint & assembly campus in Asaka (Andijan), plus Pitnak (Khorezm) plant and Tashkent powertrain campus.']
 ],
 risks:[
  'Post-2027 GM licensing/platform transition is the central valuation risk: buyers must secure replacement platforms or renew GM IP.',
  'Tariff protection has historically shielded UzAuto\'s margins; Uzbekistan\'s pending WTO accession will progressively lower import barriers.'
 ],
 approx:'Placed at the main UzAuto Motors assembly complex in Asaka, Andijan Region.',src:[S.uzauto,S.cappa70]},

{id:'t-uzgtl',name:'Uzbekistan GTL LLC',short:'Uzbekistan GTL',alt:'$3.42B synthetic fuel complex · Guzar / Shurtan · 100% pipeline',
 lat:38.528,lon:65.792,region:'Kashkadarya',regId:'reg-kashkadarya',track:'pf70',sector:'energy',kind:'corp',
 pct:100,ha:135,valM:1500,valTxt:'$3.42B build cost; debt cleanup underway',status:'PF-70 / PP-145 · Audit & Restructuring',
 decree:'PF-70 (21 Apr 2025) & PP-145 · Uzbekneftegaz',
 facts:[
  ['State stake offered','100% of Uzbekistan GTL LLC (built at $3.42B using Sasol/Haldor Topsoe/Chevron tech, producing Euro-6 synthetic diesel, jet fuel & naphtha from Shurtan gas).'],
  ['Associated land','~135-hectare fenced mega-industrial complex adjacent to Shurtan Gas Chemical Complex in Guzar district, Kashkadarya.'],
  ['Status (2026)','UzSAMA drafted privatization/IPO concepts and initiated audits, but heavy project-finance debt restructuring and feed-gas supply guarantees take priority ahead of binding bids.']
 ],
 risks:[
  'Feedstock risk: Uzbekistan\'s natural gas output dropped 16.4% YoY in Jan–Sep 2026, squeezing gas allocation to GTL and gas-chemical plants.',
  'Heavy legacy debt service to Chinese, Korean, and Russian lenders must be restructured before international private equity or strategic oil majors bid.'
 ],
 approx:'Placed directly at the Uzbekistan GTL plant site near Shurtan, Guzar district, Kashkadarya.',src:[S.cappa70,S.dav]},

{id:'t-navoiyazot',name:'Navoiyazot JSC',short:'Navoiyazot',alt:'75% state stake · Uzbekistan\'s largest chemical & fertilizer complex',
 lat:40.092,lon:65.324,region:'Navoi',regId:'reg-navoi',track:'pf70',sector:'agro',kind:'corp',
 pct:75,ha:300,valM:650,valTxt:'Not published (mega-chemical complex)',status:'PF-70 / PP-145 · Balance-Sheet Cleanup',
 decree:'PF-70 (21 Apr 2025) & PP-145 · Uzkimyosanoat',
 facts:[
  ['State stake offered','75% state stake earmarked for international competitive auction (supported by World Bank/ADB reform frameworks).'],
  ['Industrial profile','Flagship producer of ammonia, urea, PVC, caustic soda, and nitric acid — backed by recent $1.7B+ Chinese & Japanese modernization lines.'],
  ['Pre-sale prep','UzSAMA is stripping non-core social/auxiliary assets and legacy debts to form a "clean asset" package before opening international bidding.']
 ],
 risks:[
  'Gas feedstock pricing and winter supply curtailments directly govern fertilizer & PVC plant margins.',
  'Large legacy environmental & Soviet-era equipment liabilities on older production lines.'
 ],
 approx:'Placed at Navoiyazot industrial zone on the western edge of Navoi city.',src:[S.cappa70,S.dav]},

{id:'t-dehkanabad',name:'Dehkanabad Potash Plant',short:'Dehkanabad Potash',alt:'Деҳқонобод калий заводи · 100% strategic chemical divestment',
 lat:38.352,lon:66.480,region:'Kashkadarya',regId:'reg-kashkadarya',track:'pf70',sector:'agro',kind:'corp',
 pct:100,valM:240,valTxt:'Not published (sole Central Asian potash mine)',status:'PF-70 / PP-145 · Financial Restructuring',
 decree:'PF-70 (21 Apr 2025) · Uzkimyosanoat / UzSAMA',
 facts:[
  ['State stake offered','100% targeted for international strategic investor tender.'],
  ['Asset profile','Mining and processing complex at the Tyubegatan potash deposit (Dehkanabad district, Kashkadarya), producing ~600k t/yr potassium chloride fertilizer for domestic farms and regional export.'],
  ['Pre-sale prep','Underwent UFRD debt restructuring to clean balance sheet ahead of re-marketing.']
 ],
 risks:['Remote mountain logistics and prior stalled privatization cycles; sensitive to global potash price swings.'],
 approx:'Placed at Dehkanabad Potash Plant site, Dehkanabad district, Kashkadarya.',src:[S.cappa70,S.dav]},

{id:'t-uzmetkombinat',name:'Uzmetkombinat (Uzbek Metallurgical Plant)',short:'Uzmetkombinat',alt:'Ўзметкомбинат · Bekabad steel giant · Strategic equity / capital market track',
 lat:40.218,lon:69.270,region:'Tashkent Region',regId:'reg-tashkent-region',track:'pf70',sector:'industry',kind:'corp',
 pct:25,valM:480,valTxt:'TSE-listed flagship steelmaker',status:'Strategic Transformation & Equity Pipeline',
 decree:'Strategy Uzbekistan-2030 · Capital Markets Track',
 facts:[
  ['Asset profile','Central Asia\'s largest ferrous steel producer (Bekabad, Tashkent Region), expanding hot-rolled flat-steel casting & rolling complex (~1M+ t/yr steel).'],
  ['Privatization track','Listed on Tashkent Stock Exchange (UZMK); positioned for strategic institutional investment / secondary offering following international IFRS & governance upgrades.']
 ],
 risks:['High power intensity and scrap-metal supply constraints; historically subject to state pricing mandates for domestic rebar.'],
 approx:'Placed directly at Uzmetkombinat industrial site, Bekabad, Tashkent Region.',src:[S.cappa70,S.ipo12]},

{id:'t-asakabank',name:'Asakabank JSCB',short:'Asakabank',alt:'Асакабанк · UZS 1.2T recapitalization & planned ~15% EBRD stake',
 lat:41.299,lon:69.274,region:'Tashkent City',regId:'reg-tashkent-city',track:'pf70',sector:'finance',kind:'corp',
 pct:88,valM:450,valTxt:'Top-3 state commercial bank',status:'Pre-Privatization · EBRD Entry Bridge',
 decree:'Bank Privatization Strategy (2025–2027) · MEF',
 facts:[
  ['Privatization bridge','Ministry of Economy & Finance injected UZS 1.2 trillion (~$95M) in fresh capital; EBRD is preparing a ~15% minority equity entry via capital increase as the institutional anchor before full majority sale.'],
  ['Balance-sheet cleanup','Divesting non-core agro/industrial subsidiaries (e.g., Sayxun Tomorqa Export 100% in PF-177 Annex 2) and working down auto-sector and legacy NPLs.']
 ],
 risks:['Fitch & S&P highlight remaining directed-lending stock and asset-quality seasoning; full majority privatization shifted into 2026–2027.'],
 approx:'Placed at Asakabank headquarters, Nukus St., Tashkent.',src:[S.fitch,S.spbank,S.ebrd]},

{id:'t-aloqabank',name:'Aloqabank JSCB',short:'Aloqabank',alt:'Алоқабанк · State telecom & SME lender · 2026–2027 window',
 lat:41.314,lon:69.280,region:'Tashkent City',regId:'reg-tashkent-city',track:'pf70',sector:'finance',kind:'corp',
 pct:85,valM:210,valTxt:'Mid-large state commercial bank',status:'Bank Reform · 2026–2027 Window',
 decree:'Bank Privatization Strategy (2025–2027) · MEF',
 facts:[
  ['Status','Privatization deadline deferred from earlier 2023–2025 targets into 2026–2027 while the bank balances commercial digital growth with policy mandates supporting youth entrepreneurship.'],
  ['Sector footprint','Historically the settlement bank for Uzbekistan\'s telecom and digital sector (Uzbektelecom ecosystem).']
 ],
 risks:['Policy-lending mandates (youth/SME credit quotas) complicate commercial valuation for foreign strategic bank buyers.'],
 approx:'Placed at Aloqabank headquarters, Amir Temur Ave., Tashkent.',src:[S.fitch]},

{id:'t-uzagrosugurta',name:'O\'zagrosug\'urta JSC',short:'O\'zagrosug\'urta',alt:'99.35% state stake · Updated directly in PF-177 Annex 12',
 lat:41.318,lon:69.245,region:'Tashkent City',regId:'reg-tashkent-city',track:'pf70',sector:'finance',kind:'corp',
 pct:99.35,valM:45,valTxt:'99.35% national agricultural & general insurer',status:'PF-70 / PF-177 Updated · International Tender',
 decree:'PF-70 & PF-177 Annex 12 (explicit schedule update)',
 facts:[
  ['State stake offered','99.35% via UzSAMA — schedule explicitly amended in PF-177 Annex 12 (28 Aug 2026) to advance sales execution.'],
  ['Network','Nationwide branch footprint across every district in Uzbekistan, historically dominant in crop/cotton and compulsory insurance.']
 ],
 risks:['Underwriting profitability historically tied to state agricultural subsidies; transitioning to commercial retail & property lines.'],
 approx:'Placed at O\'zagrosug\'urta headquarters, Shaykhantahur, Tashkent.',src:[S.lex177,S.cappa70]},

{id:'t-ttz',name:'Tashkent Tractor Plant (TTZ)',short:'Tashkent Tractor Plant',alt:'Тошкент трактор заводи · Agricultural machinery divestment',
 lat:41.354,lon:69.376,region:'Tashkent City',regId:'reg-tashkent-city',track:'pf70',sector:'industry',kind:'corp',
 pct:100,ha:45,valM:75,valTxt:'Industrial campus + agro-machinery brand',status:'PF-70 · Strategic Auction Pipeline',
 decree:'PF-70 (21 Apr 2025) · UzSAMA',
 facts:[
  ['Asset profile','Historic tractor and cotton-harvester assembly complex in northeastern Tashkent (Mirzo Ulugbek / TTZ massif), sitting on valuable urban-industrial land.'],
  ['Status','Targeted under Uzbekistan\'s 2025–2026 state machinery divestment and industrial-cluster consolidation program.']
 ],
 risks:['Legacy Soviet industrial layout requires major capex; real estate land value often exceeds standalone machinery cash flows.'],
 approx:'Placed at TTZ industrial complex, Mirzo Ulugbek district, Tashkent.',src:[S.cappa70]},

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

/* ---- 10 THERMAL POWER PLANTS (PF-70 / PP-145 — 100% PUBLIC AUCTION LIST) ---- */
{id:'tpp-turakurgan',name:'Turakurgan Thermal Power Plant',short:'Turakurgan TPP',alt:'Тўрақўрғон ИЭС · 900 MW Mitsubishi CCGT · 100% auction',
 lat:40.967,lon:71.485,region:'Namangan',regId:'reg-namangan',track:'pf70',sector:'energy',kind:'tpp',
 pct:100,valM:600,valTxt:'900 MW modern CCGT (~$1.2B build)',status:'PF-70 10-TPP List · 100% International Auction',
 decree:'PF-70 / PP-145 · JSC Thermal Power Plants (1 of 10 TPPs)',
 facts:[
  ['State stake offered','100% via open international auction (Big Four valuation & international financial advisors).'],
  ['Capacity & tech','900 MW (2×450 MW) modern combined-cycle gas turbine (CCGT) plant commissioned 2019–2020 with JICA financing and Mitsubishi Hitachi Power Systems turbines — the newest, most efficient plant in the 10-TPP basket.'],
  ['Grid role','Anchor baseload power supplier for the entire densely populated Fergana Valley (Namangan, Andijan, Fergana).']
 ],
 risks:[
  'PPA (Power Purchase Agreement) tariff reform & fuel-supply pass-through with Uzenergosotish / Uztransgaz will dictate international IPP bid prices.'
 ],
 approx:'Placed directly at Turakurgan TPP site, Namangan Region.',src:[S.cappa70]},

{id:'tpp-syrdarya',name:'Syrdarya Thermal Power Plant',short:'Syrdarya TPP',alt:'Сирдарё ИЭС · 3,215 MW · Central Asia\'s largest legacy gas TPP',
 lat:40.233,lon:69.104,region:'Syrdarya',regId:'reg-syrdarya',track:'pf70',sector:'energy',kind:'tpp',
 pct:100,valM:500,valTxt:'3,215 MW (10 units, 1972–1981)',status:'PF-70 10-TPP List · 100% International Auction',
 decree:'PF-70 / PP-145 · JSC Thermal Power Plants (2 of 10 TPPs)',
 facts:[
  ['State stake offered','100% of the legacy JSC Syrdarya TPP (separate from ACWA Power\'s new adjacent 1,500 MW CCGT IPP).'],
  ['Capacity','3,215 MW installed across 10 Soviet-era steam units in Shirin — supplies ~15–20% of national electricity, though with high specific gas consumption.'],
  ['Associated site','Vast industrial generation & cooling-canal footprint on the South Golodnaya Steppe Canal near Shirin.']
 ],
 risks:[
  'Aging steam turbines consume ~35–40% more natural gas per MWh than modern CCGTs — buyer must commit to repowering/rehabilitation capex.'
 ],
 approx:'Placed directly at Syrdarya TPP in Shirin, Syrdarya Region.',src:[S.cappa70]},

{id:'tpp-navoi',name:'Navoi Thermal Power Plant',short:'Navoi TPP',alt:'Навоий ИЭС · ~2,068 MW gas/CCGT station · 100% auction',
 lat:40.118,lon:65.302,region:'Navoi',regId:'reg-navoi',track:'pf70',sector:'energy',kind:'tpp',
 pct:100,valM:450,valTxt:'~2,068 MW mixed CCGT & steam units',status:'PF-70 10-TPP List · 100% International Auction',
 decree:'PF-70 / PP-145 · JSC Thermal Power Plants (3 of 10 TPPs)',
 facts:[
  ['State stake offered','100% via international auction.'],
  ['Capacity','~2,068 MW (combining 478 MW & 450 MW modern Mitsubishi CCGT blocks with older steam units; 3rd 650 MW CCGT in development).'],
  ['Strategic off-take','Directly powers Navoi Mining & Metallurgical Combine (NMMC), Navoiyazot, and Navoi FEZ.']
 ],
 risks:['High industrial load stability, but requires clarity on long-term gas supply contracts and legacy unit decommissioning.'],
 approx:'Placed directly at Navoi TPP industrial site, Karmana / Navoi.',src:[S.cappa70]},

{id:'tpp-tashkent',name:'Tashkent TPP (Kibray) & Tashkent CHPP',short:'Tashkent TPP & CHPP',alt:'Тошкент ИЭС (2,230 MW) & Тошкент ИЭМ · 2 of 10 TPPs for 100% auction',
 lat:41.368,lon:69.342,region:'Tashkent Region',regId:'reg-tashkent-region',track:'pf70',sector:'energy',kind:'tpp',
 pct:100,valM:420,valTxt:'2,230 MW TPP + city cogeneration plant',status:'PF-70 10-TPP List · 100% International Auction',
 decree:'PF-70 / PP-145 · JSC Thermal Power Plants (4 & 5 of 10 TPPs)',
 facts:[
  ['Assets included','JSC Tashkent Thermal Power Plant (Kibray district, 2,230 MW — 12 legacy 150 MW blocks + 370 MW CCGT) AND JSC Tashkent Combined Heat & Power Plant (Tashkent CHPP, supplying district heating & power inside Tashkent City).'],
  ['State stake offered','100% in both generation companies.']
 ],
 risks:['Heavy winter heating obligation in Tashkent City; air-quality pressure during winter mazut (fuel oil) burning when gas runs short.'],
 approx:'Placed at Tashkent TPP in Kibray / Salar corridor northeast of Tashkent.',src:[S.cappa70]},

{id:'tpp-angren',name:'Angren TPP & Yangi-Angren (Novo-Angren) TPP',short:'Angren & Yangi-Angren',alt:'Ангрен ИЭС & Янги Ангрен ИЭС · ~2,584 MW coal-fired pair',
 lat:41.028,lon:70.118,region:'Tashkent Region',regId:'reg-tashkent-region',track:'pf70',sector:'energy',kind:'tpp',
 pct:100,valM:350,valTxt:'~2,584 MW coal-fired generation pair',status:'PF-70 10-TPP List · 100% International Auction',
 decree:'PF-70 / PP-145 · JSC Thermal Power Plants (6 & 7 of 10 TPPs)',
 facts:[
  ['Assets included','JSC Yangi-Angren TPP (2,100 MW, 7×300 MW coal/gas units) and JSC Angren TPP (~484 MW, including 150 MW high-ash coal unit).'],
  ['Fuel base','Located directly beside the Angren lignite coal mine — previously managed under trust management by Central Asia Energy / Kazakhstani partners before full 100% privatization listing.']
 ],
 risks:[
  'Coal-fired assets face strict ESG/DFI financing exclusions (Western/multilateral banks cannot finance coal), narrowing the bidder pool primarily to Asian, Gulf, CIS, or regional industrial groups.'
 ],
 approx:'Placed at the Angren / Nurabad power generation corridor, Tashkent Region.',src:[S.cappa70]},

{id:'tpp-takhiatash',name:'Takhiatash Thermal Power Plant',short:'Takhiatash TPP',alt:'Тахиатош ИЭС · ~730+ MW CCGT · Western Uzbekistan anchor',
 lat:42.333,lon:59.546,region:'Karakalpakstan',regId:'reg-karakalpakstan',track:'pf70',sector:'energy',kind:'tpp',
 pct:100,valM:320,valTxt:'~730+ MW (2×280 MW Hyundai CCGT + legacy)',status:'PF-70 10-TPP List · 100% International Auction',
 decree:'PF-70 / PP-145 · JSC Thermal Power Plants (8 of 10 TPPs)',
 facts:[
  ['State stake offered','100% via international auction.'],
  ['Capacity','Two modern 280 MW Hyundai CCGT blocks (560 MW, ADB-financed, commissioned 2020) plus legacy steam units supplying Karakalpakstan and Khorezm.']
 ],
 risks:['Amu Darya cooling-water scarcity during severe Aral basin droughts requires closed-loop water management.'],
 approx:'Placed directly at Takhiatash TPP on the Amu Darya south of Nukus.',src:[S.cappa70]},

{id:'tpp-mubarek',name:'Mubarek CHPP (Combined Heat & Power)',short:'Mubarek CHPP',alt:'Муборак ИЭМ · Industrial steam & power for Mubarek Gas Plant',
 lat:39.256,lon:65.150,region:'Kashkadarya',regId:'reg-kashkadarya',track:'pf70',sector:'energy',kind:'tpp',
 pct:100,valM:60,valTxt:'60 MW + industrial process steam',status:'PF-70 10-TPP List · 100% International Auction',
 decree:'PF-70 / PP-145 · JSC Thermal Power Plants (9 of 10 TPPs)',
 facts:[
  ['State stake offered','100% via open auction.'],
  ['Industrial role','Supplies process steam and electricity directly to the Mubarek Gas Processing Plant and town district heating in Kashkadarya.']
 ],
 risks:['Tightly coupled single-customer industrial off-take with Mubarek GPP (which ran at 43% load in Q1 2026).'],
 approx:'Placed at Mubarek industrial complex, Kashkadarya Region.',src:[S.cappa70]},

{id:'tpp-fergana',name:'Fergana CHPP (Combined Heat & Power)',short:'Fergana CHPP',alt:'Фарғона ИЭМ · Industrial steam & district heat for Fergana',
 lat:40.376,lon:71.812,region:'Fergana',regId:'reg-fergana',track:'pf70',sector:'energy',kind:'tpp',
 pct:100,valM:85,valTxt:'~305 MW + industrial steam & heat',status:'PF-70 10-TPP List · 100% International Auction',
 decree:'PF-70 / PP-145 · JSC Thermal Power Plants (10 of 10 TPPs)',
 facts:[
  ['State stake offered','100% via open auction.'],
  ['Industrial role','Supplies industrial steam to Fergana Oil Refinery (returned to state ownership in 2026), Ferganaazot (Indorama), and Fergana city district heating.']
 ],
 risks:['Legacy Soviet cogeneration boilers need modernization; payment reliability tied to municipal heating tariffs and Fergana Oil Refinery rehabilitation.'],
 approx:'Placed at Fergana industrial zone, Fergana Region.',src:[S.cappa70]},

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

{id:'u-uzex',name:'UZEX Commodity Exchange & Uzbekinvest Insurance',short:'UZEX & Uzbekinvest',alt:'ЎзРТХБ (Commodity Exchange) & Ўзбекинвест (Export-Import Insurance) · UzNIF holdings',
 lat:41.294,lon:69.239,region:'Tashkent City',regId:'reg-tashkent-city',track:'uznif',sector:'finance',kind:'ipo',
 pct:25,valM:320,valTxt:'High-margin exchange & export insurer in UzNIF',status:'UzNIF Portfolio (LSE)',
 decree:'UzNIF LSE Listing (May 2026) · PF-177 Annex 12 update',
 facts:[
  ['UZEX (Uzbekistan Republican Commodity Exchange)','Highly profitable monopoly platform for domestic commodity trading, cotton, fuel, metals, and public procurement — already TSE-listed and a dividend anchor of UzNIF.'],
  ['Uzbekinvest Export-Import Insurance','Uzbekistan\'s largest insurer with international credit rating; minority stake sits in UzNIF (PF-177 Annex 12 also cleaned legacy overlapping privatization clauses).']
 ],
 risks:['UZEX earnings are sensitive to regulatory changes in mandatory exchange-trading quotas for state commodities.'],
 approx:'Placed at UZEX headquarters, Bobur St. 77, Yakkasaray, Tashkent.',src:[S.lse,S.uznif,S.lex177]}
];
