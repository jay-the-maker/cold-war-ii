# Commodity shorts: strategic shortfalls, dependencies and short squeezes

Research note, compiled 2027-01-01 (PT). Public sources only. Jay asked for "Commodity shorts" (2027-01-01). The phrase is read two ways, and both are covered: (A) strategic shortfalls and dependencies by bloc, as game factors of production, and (B) notable commodity short squeezes and short bets.

Data: [data/critical-materials.csv](data/critical-materials.csv) and [data/critical-materials.json](data/critical-materials.json) (14 rows); [data/short-squeezes.csv](data/short-squeezes.csv) and [data/short-squeezes.json](data/short-squeezes.json) (5 rows). Related rows are in [data/production-inputs.csv](data/production-inputs.csv).

Every figure comes from a cited source or is this project's arithmetic, with the calculation shown. Shares marked "calculation" are computed from the source's own tonnage figures. Gaps are marked UNAVAILABLE. Each source is labeled by language and basis, as in the data files.

## Summary

- China does not publish stockpile figures for the minerals it controls, but it does publish the rules. From 2023-08-01 to 2025-10-09 the Ministry of Commerce (MOFCOM) moved from licensing gallium and germanium to licensing rare earths, magnets, battery materials and processing technology, and to a rule reaching foreign-made products.
- As of 2027-01-01 the April 2025 rare earth licensing is in force. The October 2025 package is suspended until 2027-01-10, and the pause on China's ban on gallium, germanium and antimony exports to the US runs to 2027-01-27. On 2026-12-23 the US and China agreed to extend their trade truce to 2027-07-10, but no Chinese notice carrying that out was found.
- China's grip is tightest in processing: 99 percent of primary low-purity gallium, about 91 percent of magnet rare earth separation and refining, and 94 percent of sintered permanent magnets.
- China's own shortfalls are in bulk commodities: crude oil (imports of 577.7 million tonnes in 2025), iron ore (1,258.7 million tonnes), soybeans (111.8 million tonnes) and copper concentrate (30.3 million tonnes). Russia was China's largest crude supplier in 2025.
- The US Strategic Petroleum Reserve held 261.9 million barrels on 2026-12-24, against 411 million at the end of 2025. The EIA estimates China's strategic oil inventories at nearly 1.4 billion barrels in December 2025, counting commercial stocks.
- In the March 2022 LME nickel squeeze, the world's largest nickel producer, Tsingshan, held a short of about 150,000 tons. The exchange cancelled about US$12 billion of trades, the courts upheld the cancellation, and the UK regulator fined the LME £9.2 million in 2025.

## Part A. Strategic shortfalls and dependencies

### A1. China's export controls: timeline from MOFCOM texts

| Date | Rule | What it does | Status on 2027-01-01 |
| --- | --- | --- | --- |
| 2023-07-03 (in force 2023-08-01) | MOFCOM and GAC Announcement No. 23 of 2023 | Export licensing for gallium and germanium items | In force |
| 2023-10-20 (in force 2023-12-01) | MOFCOM and GAC Announcement No. 39 of 2023 | Export licensing for high-purity, high-strength, high-density synthetic graphite and for natural flake graphite and its products, including spherical and expanded graphite | In force |
| 2023-12-21 | MOFCOM and MOST Announcement No. 57 of 2023 | Revised catalogue of banned and restricted export technologies. Jiemian reports four banned rare earth processing technologies: extraction and separation, production of rare earth metals and alloys, preparation of samarium-cobalt, neodymium-iron-boron and cerium magnets, and preparation of rare earth calcium oxyborate | In force |
| 2024-08-15 (in force 2024-09-15) | MOFCOM and GAC Announcement No. 33 of 2024 | Export licensing for antimony items and superhard materials | In force |
| 2024-12-03 | MOFCOM Announcement No. 46 of 2024 | Paragraph 1: bans export of dual-use items to US military users or for military uses. Paragraph 2: in principle does not permit export of gallium, germanium, antimony and superhard materials to the United States, and applies stricter checks to dual-use graphite exports to the US | Paragraph 1 in force. Paragraph 2 suspended |
| 2025-02-04 | MOFCOM and GAC Announcement No. 10 of 2025 | Export controls on items related to tungsten, tellurium, bismuth, molybdenum and indium | In force |
| 2025-04-04 | MOFCOM and GAC Announcement No. 18 of 2025 | Export licensing for samarium, gadolinium, terbium, dysprosium, lutetium, scandium and yttrium items, including NdFeB magnets containing terbium or dysprosium and samarium-cobalt magnets | In force |
| 2025-10-09 | MOFCOM Announcements No. 55, 56, 57, 58, 61 and 62 of 2025 | Adds europium, holmium, erbium, thulium and ytterbium (No. 57); battery and graphite anode materials (No. 58); foreign-made products with 0.1 percent or more Chinese-origin rare earths by value, or made with Chinese rare earth technology (No. 61); rare earth technology and services (No. 62) | Suspended |
| 2025-11-07 | Announcement No. 70 of 2025 | Suspends the October package until 2026-11-10 | Replaced |
| 2025-11-09 | MOFCOM Announcement No. 72 of 2025 | Suspends paragraph 2 of No. 46 of 2024 until 2026-11-27 | Extended |
| 2026-01-06 | MOFCOM Announcement No. 1 of 2026 | Bans export of all dual-use items to Japanese military users, military uses, and other end users or uses that help raise Japan's military strength | In force |
| 2026-11-09 | MOFCOM and GAC Announcement No. 58 of 2026 | Continues the suspension of the October 2025 package from 2026-11-11 to 2027-01-10 | In force until 2027-01-10 |
| 2026-11-23 | MOFCOM announcement | Suspends paragraph 2 of No. 46 of 2024 from 2026-11-28 to 2027-01-27 | In force until 2027-01-27 |
| 2026-12-23 and 2026-12-24 | US and Chinese statements | Trade truce extended from 2027-01-10 to 2027-07-10. MOFCOM said both sides would publish implementing announcements "in due course" (Lianhe Zaobao, 2026-12-24) | Implementing Chinese notice not found as of 2027-01-01 |

MOFCOM's stated reason in each control notice is "to safeguard national security and interests" (为维护国家安全和利益). A MOFCOM spokesperson said of the February 2025 controls that the move was "a common international practice" and that "exports that comply with relevant regulations will be permitted" (Xinhua, 2025-02-05).

Reuters reported on 2026-12-23 that Beijing was weighing broader rare earth curbs, possibly including a full export ban, over a US bill tightening chip export controls (reported by Lianhe Zaobao). This is a reported consideration, not a decision.

### A2. Materials China dominates

| Material | China share | US net import reliance (2025e) | Price move | Defense use |
| --- | --- | --- | --- | --- |
| Gallium | 99 percent of primary low-purity production (USGS) | 100 percent | US import unit value $439/kg (2024) to $580/kg (2025e), about 32 percent higher: (580 − 439) / 439 | Integrated circuits, including defense applications (USGS) |
| Germanium | Leading producer; share UNAVAILABLE (USGS) | More than 50 percent | European metal price $3,150/kg (January 2025) to $5,380/kg (October 2025), about 71 percent higher: (5,380 − 3,150) / 3,150 | Infrared optics, space solar cells, radiation detectors (USGS) |
| Graphite (natural) | 82 percent (USGS stated); table gives 77.8 percent: 1,400,000 / 1,800,000 tonnes | 100 percent | Flake graphite fob China down 16.59 percent from 2023-12-07 to 2024-07-18 (Fastmarkets) | Specific defense use UNAVAILABLE; battery anodes |
| Antimony | 36.4 percent of mine production: 40,000 / 110,000 tonnes (USGS) | 91 percent | Monthly average $9.8/lb (August 2024) to $18.10/lb (December 2024), about 85 percent higher: (18.10 − 9.8) / 9.8 | Antimonial lead and ammunition, 40 percent of US use (USGS) |
| Rare earths | 69.2 percent of mine production: 270,000 / 390,000 tonnes (USGS); about 91 percent of magnet rare earth refining and 94 percent of sintered magnets (IEA) | 67 percent for compounds and metals | European prices up to six times Chinese prices after April 2025 (IEA) | Magnets; F-35 case below |
| Tungsten | 78.8 percent of mine production: 67,000 / 85,000 tonnes (USGS) | More than 50 percent | Rotterdam concentrate $266 to $551 per mtu and APT $331 to $675 during 2025, about 107 and 104 percent higher (USGS) | Armor-piercing projectiles (USGS lists substitutes for tungsten in them) |
| Indium | 70 percent (USGS); 69.1 percent: 760 / 1,100 tonnes | 100 percent | UNAVAILABLE | UNAVAILABLE |
| Bismuth | 87.5 percent of refinery production: 14,000 / 16,000 tonnes | 92 percent | UNAVAILABLE | UNAVAILABLE |
| Tellurium | 80 percent of refined production (USGS) | More than 25 percent | UNAVAILABLE | UNAVAILABLE |

The graphite figures disagree: USGS states 82 percent in its text, while its own table gives 1,400,000 of 1,800,000 tonnes. Both are shown.

**Effects on trade.** China's germanium metal exports in January to September 2025 fell to 7,520 kg, from 18,787 kg and 36,656 kg in the same periods of 2024 and 2023 (USGS). US imports of germanium metal fell an estimated 67 percent in 2025 because of the 2024 ban (USGS). Average monthly Chinese exports from April 2025 to October 2026 were lower than from January 2024 to March 2025 by 57 percent for yttrium, 42 percent for dysprosium and 66 percent for terbium (Chinese customs data compiled by Silverado Policy Accelerator, cited by the Oregon Group and reported by Rare Earth Directory). Yet China's total rare earth exports in 2025 were 62,585.2 tonnes, up 12.9 percent (China Customs).

**The F-35 case.** In September 2022 the Pentagon suspended F-35 deliveries after a contractor reported that "an alloy that goes into a magnet was made in China," which triggered defense acquisition rules (Bill LaPlante, Under Secretary of Defense for Acquisition and Sustainment, USNI News, 2022-09-09). The magnet was in a Honeywell turbomachine component. The F-35 program office said the magnet "does not transmit information or harm the integrity of the aircraft." Bloomberg reported that Honeywell had used the alloy for close to two decades before learning where it came from (via USNI News). Deliveries resumed in October 2022 (Politico headline, 2022-10-07; article not read).

**US response.** USGS reports Department of Energy and Department of War funding for domestic gallium, germanium and tungsten projects in 2025. The Defense Logistics Agency committed $2 billion in fiscal year 2026 to acquire materials for the National Defense Stockpile (DLA, 2026-11-05). From 2027-01-01, new defense contracts bar covered magnets made from Chinese-mined or Chinese-processed material (DFARS rule, as summarized by Rare Earth Directory).

### A3. China's own shortfalls

| Input | China's imports, 2025 | Dependence | Main suppliers | Source |
| --- | --- | --- | --- | --- |
| Crude oil | 577.726 million tonnes (57,772.6 × 10,000 tonnes) | About 72.8 percent of supply: 577.726 / (577.726 + 216), using domestic output of 216 million tonnes (NBS). This ignores exports and stock builds | Russia 100.855 million tonnes (17.5 percent), Saudi Arabia 80.770 (14.0 percent), Iraq 64.631 (11.2 percent), Malaysia 64.742 (11.2 percent), by weight (UN Comtrade via WITS, divided by customs total) | China Customs; NBS; WITS |
| Natural gas | 176.5 billion cubic metres | 40.7 percent external dependence (NEA) | Pipeline gas 82.1 billion cubic metres (46.5 percent); LNG 94.4 billion (53.5 percent). Australia remained the top LNG supplier, Qatar second; US LNG exports direct to China "接近归零" (close to zero) (NEA) | NEA, China Natural Gas Development Report 2026 |
| Iron ore | 1,258.709 million tonnes | About 56.1 percent of supply by weight: 1,258.709 / (1,258.709 + 983.71), with domestic output of 983.71 million tonnes (NBS via IndexBox). Chinese ore is lower grade, so the iron-content share is higher; that figure is UNAVAILABLE | Australia 759.074 million tonnes (60.3 percent), Brazil 277.287 (22.0 percent) (WITS, divided by customs total) | China Customs; WITS; IndexBox |
| Soybeans | 111.833 million tonnes | About 84.2 percent of supply: 111.833 / (111.833 + 20.91), with domestic output of 20.91 million tonnes (ThinkChina) | Brazil 73.6 percent, United States 15 percent, Argentina 7.1 percent (ThinkChina) | China Customs; ThinkChina |
| Copper ore and concentrate | 30.310 million tonnes (customs); SMM gives 30.365 million dmt | Import share of consumption UNAVAILABLE | Chile 9.64 million dmt (31.7 percent) and Peru 7.42 million (24.4 percent), together about 56.2 percent (SMM) | China Customs; SMM |
| Integrated circuits | 591.69 billion pieces, worth 3,035.54 billion yuan | UNAVAILABLE | UNAVAILABLE | China Customs |
| Lithography | ASML net sales to China €9,519.7 million in 2025 | China was 29.1 percent of ASML net sales in 2025: 9,519.7 / 32,667.3; 36.1 percent in 2024 and 26.3 percent in 2023 | ASML (Netherlands) | ASML 2025 annual report, SEC filing |
| Aviation engines | UNAVAILABLE | UNAVAILABLE | The US suspended engine export licences for COMAC and later lifted the suspensions (Reuters headlines, 2025; articles not read) | Reuters headlines only |

**The Malacca dilemma.** China accounted for 48 percent of import volumes passing through the Strait of Malacca in the first half of 2025. Persian Gulf OPEC producers supplied nearly 60 percent of the crude going through the strait (EIA). A pipeline carries Middle Eastern crude from Myanmar to southwest China (EIA). The share of China's own oil imports that passes through Malacca is UNAVAILABLE in the sources reviewed.

**Russia as supplier.** Russia supplied 100.855 million tonnes of crude to China in 2025, 17.5 percent of China's crude imports by weight (calculation above). Russia mined an estimated 32,000 tonnes of antimony in 2025, close to China's 40,000 tonnes (USGS). Russia received 28 percent of China's germanium metal exports in January to September 2025 (USGS).

### A4. Stockpiles

| Stockpile | Level | Date | Source |
| --- | --- | --- | --- |
| US Strategic Petroleum Reserve | 726.6 million barrels, the record high | 2009-12-27 | DOE SPR Quick Facts |
| US SPR | 411 million barrels | 2025-12-31 | DOE SPR Quick Facts |
| US SPR | 261.9 million barrels, 36.7 percent of the 714 million barrel capacity (261.9 / 714) | 2026-12-24 | DOE SPR Quick Facts, site table |
| Change in US SPR | Down 149.1 million barrels, 36.3 percent: (411 − 261.9) / 411 | End of 2025 to 2026-12-24 | Calculation from DOE figures |
| China strategic oil inventories | Nearly 1.4 billion barrels, including commercial stocks; government-held stocks about 360 million barrels | December 2025 | EIA, 2026-04-20 (estimate; China does not report stocks) |
| China crude added to stocks | About 1.1 million barrels a day on average | 2025 | EIA estimate |
| US National Defense Stockpile | Holdings by material: UNAVAILABLE (USGS says government stock changes are no longer available from 2023). DLA committed $2 billion to acquisitions in fiscal year 2026 | 2026 | USGS MCS 2026; DLA |

The EIA notes that IEA members agreed a coordinated emergency release in March 2026 after "the effective closure of the Strait of Hormuz." How much of the SPR fall came from that release is UNAVAILABLE in the sources reviewed. Reuters reported on 2026-12-28 that SPR stocks fell to their lowest level on record (headline only).

### A5. Supply nodes and H3 cells

Approximate public coordinates, with H3 cells at resolutions 1 and 2 computed with h3 version 4.5.1, as in the other data files.

| Node | Why it matters | lat | lon | h3_res1 | h3_res2 |
| --- | --- | --- | --- | --- | --- |
| Bayan Obo, Baotou, Inner Mongolia, China | Main Chinese rare earth mining district | 41.77 | 109.97 | 81247ffffffffff | 8224effffffffff |
| Mountain Pass mine, California, US | Only active primary US rare earth mine (USGS) | 35.478 | −115.532 | 8129bffffffffff | 822987fffffffff |
| Strait of Malacca | Sea route for Middle East oil to East Asia | 2.5 | 101.3 | 81653ffffffffff | 82652ffffffffff |
| Pilbara, Western Australia | Australian iron ore region | −22.3 | 118.6 | 81a7bffffffffff | 82a79ffffffffff |
| Carajás, Pará, Brazil | Brazilian iron ore region | −6.06 | −50.16 | 81817ffffffffff | 82814ffffffffff |
| Mato Grosso, Brazil | Soybean region | −12.64 | −55.72 | 818bbffffffffff | 828b87fffffffff |
| Escondida, Chile | Chilean copper mine | −24.27 | −69.07 | 81b23ffffffffff | 82b227fffffffff |
| Morowali Industrial Park, Indonesia | Indonesian nickel processing | −2.83 | 122.16 | 81953ffffffffff | 82952ffffffffff |
| SPR Bryan Mound, Texas, US | One of four SPR sites | 28.93 | −95.36 | 81447ffffffffff | 824897fffffffff |
| ASML, Veldhoven, Netherlands | Lithography supplier | 51.405 | 5.405 | 811fbffffffffff | 821fa7fffffffff |
| London Metal Exchange, London, UK | Nickel pricing and the 2022 squeeze | 51.5145 | −0.08 | 81197ffffffffff | 82194ffffffffff |

The link between each named region and the trade flows above is general knowledge of where these commodities are produced; the trade figures themselves come from the sources cited.

## Part B. Short squeezes and short bets

### B1. LME nickel, March 2022

- **The position.** Xiang Guangda, founder of Tsingshan Holding Group, "the world's largest nickel producer," built a short of about 30,000 tons on the LME and about 120,000 tons in over-the-counter trades with banks including JPMorgan, BNP Paribas, Standard Chartered and UOB (CNN, 2022-07-12). The High Court judgment says the claimants argued Tsingshan's shorts were "the major factor," but the independent review found "the position was more complex" and that several participants held large shorts ([2023] EWHC 2969 (Admin), paragraphs 93–94).
- **The squeeze.** The official settlement price rose from $29,800 on 2022-03-04 to $42,995 on 2022-03-07 (LME). In the early hours of 2022-03-08 the price "rose to over $100,000, more than double the closing price on 7 March 2022" (FCA). CNN puts the rise from roughly $29,000 to $100,000 at about 245 percent: (100,000 − 29,000) / 29,000.
- **The cancellation.** The LME suspended nickel trading at 08:15 on 2022-03-08 and cancelled all nickel trades of that day. "The aggregate value of the cancelled trades was around US$12 billion" (judgment, paragraph 3). CNN gives roughly $4 billion; the court figure is used here.
- **The motive.** The court records that the LME's chief executive judged the trades reflected a disorderly market, and that letting them stand risked defaults by members. FIA reports that LME executives said $19.7 billion of margin calls would have pushed clearing members to default.
- **The outcome.** Tsingshan settled its outstanding debts with banks for about $1 billion, according to JPMorgan (CNN). JPMorgan reported a nickel-related loss of $120 million for the first quarter of 2022. Elliott said the cancellation cost it net profits of about US$456 million (judgment, paragraph 3).
- **The courts.** The Divisional Court ruled for the LME on 2023-11-29. The Court of Appeal dismissed Elliott's appeal on 2024-10-07. The Supreme Court refused permission to appeal on 2025-01-29, and three further damages claims were discontinued (LME).
- **The regulator.** On 2025-03-20 the FCA fined the LME £9.2 million, its first enforcement action against a UK recognised investment exchange. The FCA found that junior staff on duty overnight "even disabling the price bands, during the most extreme period of volatility."

**Irony.** A Chinese producer that bet on falling nickel prices was saved by a London exchange cancelling trades, after a squeeze fed by Russia's invasion of Ukraine. Cliff Asness of AQR, which lost money on the cancelled trades, wrote: "Nice to see that JPMorgan and The Big Shot got out of this whole thing with only scratches... It's just heartwarming." (CNN).

**After the squeeze.** The LME added volatility controls, required weekly reporting of OTC positions, and added up to 100,000 metric tons of deliverable supply from four suppliers, "primarily new Chinese refiners" using Indonesian ore (FIA, 2024-05-09). Open interest fell from 236,000 contracts at the end of February 2022 to 126,000 at the end of 2022, and recovered to 223,000 by the end of March 2024 (FIA). Transtrend left the LME, saying it had "lost confidence" in it. Volumes for 2025 and 2026: UNAVAILABLE in sources reviewed.

### B2. Wheat and energy after the invasion, 2022

Russia and Ukraine together accounted for 28 percent of all wheat exports in 2020/21. US export prices in March 2022 were up 78 percent (Hard Red Winter) and 64 percent (Soft Red Winter) from March 2021 (USDA ERS). Brent futures traded at about $139 on 2022-03-07, the highest since 2008, and on 2022-03-31 the US announced the sale of about 180 million barrels from the SPR over six months (EIA data via crudeoilprice.org). The CBOT wheat futures record price: UNAVAILABLE (the Bloomberg page could not be read).

### B3. Negative oil and Bank of China's "Crude Oil Treasure," April 2020

On 2020-04-20 the May WTI contract fell from $17.73 to settle at −$37.63 a barrel, the first negative price since the contract was listed 37 years earlier (CFTC). Bank of China told clients that the settlement price was −$37.63, "出现了芝加哥商品交易所集团WTI原油期货合约上市以来第一个负值结算价" (the first negative settlement price since CME Group listed WTI crude futures) (Bank of China statement, 2020-04-22). A Chinese press estimate put the losses of more than 60,000 clients at all of their 4.2 billion yuan of margin plus more than 5.8 billion yuan owed to the bank, at least 9 billion yuan in total (ifeng.com). The regulator fined Bank of China 50.5 million yuan in December 2020 (Securities Times headline; Reuters headline).

**Irony.** Retail investors who bought a product to own oil ended up owing the bank money because oil was worth less than nothing.

### B4. Soybeans as leverage

China imported 111.833 million tonnes of soybeans in 2025. Brazil supplied 73.6 percent and the US 15 percent, down from 21 percent in 2024 (ThinkChina). Washington said China committed to buy at least 25 million tonnes of US soybeans a year from 2026 to 2028, "a commitment China has not publicly confirmed" (ThinkChina). US beans face a reported 13 percent import duty, against 3 percent for Brazilian beans.

## Game use

- Each bloc has resource tiles: China's controlled minerals, and China's imported oil, iron ore, soybeans and copper. Export controls act as a lever that raises the other side's costs but also speeds up its search for other suppliers, as graphite prices falling after the controls suggest.
- Stockpiles act as a buffer. The SPR's fall from 411 to 261.9 million barrels in 2026 shows a buffer being spent.
- Squeezes are event cards: a large hidden short, a supply shock, and an exchange that may cancel trades.

## UNAVAILABLE

- China's share of germanium refining, and refining shares for antimony, tungsten and molybdenum.
- Stockpiles of any controlled mineral in China, and holdings by material in the US National Defense Stockpile.
- The share of China's own oil imports that passes through the Strait of Malacca.
- China's dependence on imported integrated circuits and aviation engines, beyond the figures above.
- The CBOT wheat futures record price in March 2022, and short positions in wheat or energy in 2022.
- LME nickel volumes in 2025 and 2026.
- Whether China has issued the notice carrying out the truce extension to 2027-07-10.

## Sources

- MOFCOM and GAC Announcement No. 23 of 2023: https://www.mofcom.gov.cn/zcfb/dwmygl/art/2023/art_52b9a321087f402bb3d310d18b07967e.html
- MOFCOM and GAC Announcement No. 39 of 2023: https://www.mofcom.gov.cn/zcfb/blgg/art/2023/art_f6b1bc49e2c8482f8eb749012bc66dec.html
- MOFCOM and MOST Announcement No. 57 of 2023: https://www.mofcom.gov.cn/zfxxgk/gkml/art/2023/art_9394a4a581cb4e6ab28616690a22c6f7.html
- Jiemian, on the 2023 technology catalogue, 2023-12-22: https://www.jiemian.com/article/10578760.html
- MOFCOM and GAC Announcement No. 33 of 2024, via Xinhua, 2024-08-15: http://www.xinhuanet.com/fortune/20240815/3438d5b3729241d3abd791bac43031bd/c.html
- MOFCOM Announcement No. 46 of 2024, CSET translation: https://cset.georgetown.edu/publication/china-rare-earth-export-ban/
- Xinhua, tungsten and other controls, 2025-02-05: http://english.scio.gov.cn/pressroom/2025-02/05/content_117695751.html
- MOFCOM and GAC Announcement No. 18 of 2025: https://www.mofcom.gov.cn/cms_files/filemanager/policySummary/viewcore_f3a1432ba20248eca12ff7b91bc73fda.html
- MOFCOM Announcement No. 61 of 2025: https://www.mofcom.gov.cn/zfxxgk/gkml/art/2025/art_439da9350b8d439cba2b9f0ed57a1de6.html
- MOFCOM Announcement No. 72 of 2025: https://www.mofcom.gov.cn/zfxxgk/gkml/art/2025/art_43489ca6f2094b70954c25249702b4cc.html
- MOFCOM Announcement No. 1 of 2026: https://www.mofcom.gov.cn/zfxxgk/gkml/art/2026/art_cd758ab3e7fb4f8e93d6863b5bfe391e.html
- MOFCOM and GAC Announcement No. 58 of 2026: https://www.mofcom.gov.cn/zfxxgk/gkml/art/2026/art_49ee4b8ac7f14aa892b9e66c14f7a328.html
- MOFCOM suspension of paragraph 2 of No. 46, 2026-11-23: https://www.mofcom.gov.cn/cms_files/filemanager/policySummary/viewcore_1bb17d2be5de433283d33f213f0824ef.html
- Rare Earth Directory, export controls timeline, checked 2026-12-28: https://rareearthdirectory.com/policy/china-export-controls-timeline/
- Lianhe Zaobao, China confirms truce extension, 2026-12-24: https://www.zaobao.com.sg/news/china/story20261224-10201545
- USGS Mineral Commodity Summaries 2026: https://pubs.usgs.gov/periodicals/mcs2026/ (gallium, germanium, graphite, antimony, tungsten, rare-earths, indium, bismuth, tellurium, molybdenum, yttrium, scandium, nickel)
- IEA, With new export controls on critical minerals, supply concentration risks become reality, 2025-10-23: https://www.iea.org/commentaries/with-new-export-controls-on-critical-minerals-supply-concentration-risks-become-reality
- Fastmarkets, markets one year after the gallium, germanium and graphite controls: https://www.fastmarkets.com/insights/markets-largely-adjusted-to-chinas-germanium-gallium-graphite-export-controls-one-year-on/
- Fastmarkets, Chinese tungsten prices surge in 2025: https://www.fastmarkets.com/insights/chinese-tungsten-product-prices-surge-2025-export-controls-fresh-demand/
- USNI News, Chinese alloy in F-35 parts, 2022-09-09: https://news.usni.org/2022/09/09/chinese-alloy-in-f-35-parts-not-likely-security-safety-risk-says-pentagon-acquisition-chief
- DLA, $2 billion for the National Defense Stockpile, 2026-11-05: https://www.dla.mil/About-DLA/News/News-Article-View/Article/4641594/
- China Customs, major imports, December 2025: http://english.customs.gov.cn/Statics/24cabded-31f8-47da-b2e0-fe08d845f5da.html
- China Customs, major exports, December 2025: http://english.customs.gov.cn/Statics/7367d7db-7fbd-42a5-8f75-442a7f989e64.html
- NBS, energy supply 2025, 2026-01-19: https://www.stats.gov.cn/zwfwck/sjfb/202601/t20260119_1962334.html
- NEA, China Natural Gas Development Report 2026: https://www.nea.gov.cn/20260724/e7b76d5c25e54353b2ac5d00e3c66725/20260724e7b76d5c25e54353b2ac5d00e3c66725_072b25f552cf6745138abe569d3b650451.pdf
- WITS/UN Comtrade, China imports 2025, crude oil (270900) and iron ore (260111): https://wits.worldbank.org/trade/comtrade/en/country/CHN/year/2025/tradeflow/Imports/partner/ALL/product/270900
- IndexBox, China's 2025 iron ore and steel output: https://www.indexbox.io/blog/chinas-2025-iron-ore-and-steel-production-declines-imports-rise/
- ThinkChina, China wants US soybeans, its buyers prefer Brazil: https://www.thinkchina.sg/economy/china-wants-us-soybeans-its-buyers-prefer-brazil
- SMM, China copper concentrate imports 2025, 2026-01-24: https://news.metal.com/newscontent/HYHQ5QVBJSHZQ233MYM4IAMV7ZOHF7JWGQGC66Y-smm-analysis-chinas-copper-concentrate-imports-hit-record-high-in-2025-yet-geopolitical-risks-threaten-supply-ch
- ASML geographic net sales, 2025 annual report (SEC): https://www.sec.gov/Archives/edgar/data/937966/000162828026011378/R14.htm
- EIA, world oil transit chokepoints: https://www.eia.gov/international/content/analysis/special_topics/World_Oil_Transit_Chokepoints
- EIA, strategic oil inventories in 2025, 2026-04-20: https://www.eia.gov/todayinenergy/detail.php?id=67504
- DOE, SPR Quick Facts, updated 2026-12-30: https://www.energy.gov/hgeo/opr/spr-quick-facts
- Divisional Court judgment, Elliott v LME [2023] EWHC 2969 (Admin): https://caselaw.nationalarchives.gov.uk/ewhc/admin/2023/2969
- FCA, fine against the LME, 2025-03-20: https://www.fca.org.uk/news/press-releases/first-fca-enforcement-action-and-fine-against-recognised-investment-exchange
- LME, nickel litigation: https://www.lme.com/lme-nickel-litigation
- LME, nickel settlement prices March 2022: https://www.lme.com/market-data/disruption-events/lme-nickel-masp-calculation-for-march-2022
- CNN, How a Chinese metal tycoon imploded the nickel market, 2022-07-12: https://www.cnn.com/2022/07/12/economy/nickel-tycoon-lme
- FIA, LME nickel futures bouncing back, 2024-05-09: https://www.fia.org/marketvoice/articles/lme-nickel-futures-bouncing-back
- USDA ERS, US wheat prices surge, 2022-04-22: http://ers.usda.gov/data-products/charts-of-note/103793
- Oil prices in 2022 (EIA data): https://crudeoilprice.org/oil-price-history/2022/
- CFTC, interim report on WTI trading on 2020-04-20: https://www.cftc.gov/PressRoom/PressReleases/8315-20
- Bank of China, statement on Crude Oil Treasure, 2020-04-22: https://www.boc.cn/big5/fimarkets/bi2/202004/t20200422_17781867.html
- ifeng.com, Bank of China fined 50.5 million yuan over Crude Oil Treasure: https://finance.ifeng.com/c/820SKeuFqLd
