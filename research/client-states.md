# Client states, dependencies and aligned states: a symmetric index for the United States and China

Research note, compiled 2027-01-01 (PT). Public sources only. Data: [data/client-states.csv](data/client-states.csv) and [data/client-states.json](data/client-states.json), 98 rows (96 states plus Puerto Rico and Guam, listed separately as US territories).

Jay asked for "Chinese vassal states" and "US vassal states" (2027-01-01). "Vassal" is kept here as his game term. The research uses neutral terms and applies the same measures to both sides. Every figure below comes from a cited source or is this project's arithmetic, shown in full. Gaps are marked UNAVAILABLE.

## 1. Terms

| Term | Meaning in this note |
| --- | --- |
| Vassal | Jay's game term. Not used as a finding about any country. See section 8 for the word and its critics. |
| Client state | A state whose security, economy or finances depend heavily on one outside power, usually with a formal security tie. |
| Dependency | A broader measure: how much a country's trade, arms, finance and diplomacy run through one outside power, with or without a treaty. The scores below measure dependency in this sense. |
| Aligned | Votes and acts with one power more than the other, without necessarily depending on it. |
| Each side's own framing | Beijing describes partners as "comprehensive strategic partners" and says it does not form alliances. Washington calls its treaty partners "allies" and gives 21 countries "Major Non-NATO Ally" status. The State Department says MNNA status "does not entail any security commitments to the designated country" (fact sheet, 2025-01-20), so MNNA status is recorded but not scored. |

A high score means measurable dependence or alignment. It does not mean the country lacks its own choices. Several high scorers hedge openly (section 6).

## 2. Method

Six measures, the same for the United States and the PRC. Each is scored from 0 to 1 for each side.

| Measure | Weight | How it is scored |
| --- | --- | --- |
| Defense treaty or formal alliance | 22 | US: 1 for NATO members, the bilateral mutual defense treaties with Japan (1960), South Korea (1953) and the Philippines (1951), ANZUS (Australia), and the Compacts of Free Association (Micronesia, Marshall Islands, Palau), under which the US is responsible for defense. 0.5 for Rio Treaty members, Thailand (Manila Pact ally; the commitment is not a mutual defense treaty of the 1951–1960 kind) and Taiwan (the Taiwan Relations Act is a US law, not a treaty). 0.25 for New Zealand (the US suspended its ANZUS obligations to New Zealand in 1986). PRC: 1 only for North Korea (1961 Treaty of Friendship, Cooperation and Mutual Assistance). The PRC has no other mutual-defense treaty. |
| Foreign military bases or access | 18 | US: active-duty personnel assigned, DMDC figures for 2026-09-30: 1 for 10,000 or more; 0.75 for 1,000–9,999; 0.5 for 100–999; 0.25 for 50–99; 0 if not listed (fewer than 50). Philippines scored 0.5 for US rotational access to 9 bases under the 2014 Enhanced Defense Cooperation Agreement, with more sites added in 2023. Cuba scored 0: the 595 personnel at Guantanamo Bay are on a base held under a lease Cuba disputes. PRC: 1 for the Djibouti support base (opened 2017, Xinhua); 0.6 for Cambodia's Ream Naval Base (reported PLA presence; Cambodia denies hosting a Chinese base); 0.3 for Laos (joint training centre with the Lao air force announced 2026-09-29, reported). |
| Trade share | 15 | Goods trade with the US or China (exports plus imports) divided by goods trade with the world, 2024, IMF IMTS. Taiwan: Taiwan Ministry of Finance 2024 figures, where the China figure includes Hong Kong. |
| Arms import share | 15 | Share of major arms imports supplied by the US or China, 2021–2025, SIPRI trend-indicator values. If a supplier is not among the recipient's top 10 suppliers and the top 10 cover at least 95%, the share is taken as 0. |
| UN General Assembly voting | 18 | Agreement with the US or China, mean of 2022, 2023 and 2024, Bailey–Strezhnev–Voeten agreement scores. |
| Currency and financial ties | 12 | US: 1 if the US dollar is the official or legal-tender currency; 0.5 for a standing Federal Reserve dollar swap line (Canada, United Kingdom, Japan, and euro-area members through the ECB); 0.25 for Mexico's NAFA swap line. PRC: 0.5 for a PBOC bilateral local-currency swap line (PBOC list at end-2025). |

**Score = 100 × Σ(weight × component) ÷ Σ(weights of available components).** If a component is UNAVAILABLE, it is left out and the remaining weights are rescaled. The columns score_weight_available_us and score_weight_available_prc show how much of the 100 weight was available.

**Debt is recorded but not scored.** Outstanding debt owed to Chinese lenders by debtor, and debt owed to US government lenders, were not available as downloadable symmetric series (section 9). AidData loan commitments are shown instead, as commitments, not debt owed.

Worked examples:

- Japan, US score: 22×1 + 18×1 + 15×0.1733 + 15×0.95 + 18×0.747 + 12×0.5 = 22 + 18 + 2.5995 + 14.25 + 13.446 + 6 = 76.2955, so 76.3.
- North Korea, PRC score: arms data UNAVAILABLE, so weights available = 85. 22×1 + 18×0 + 15×0.6947 + 18×0.8642 + 12×0 = 22 + 10.4205 + 15.5556 = 47.9761; 47.9761 ÷ 85 × 100 = 56.4.
- Cambodia, PRC score: 22×0 + 18×0.6 + 15×0.2737 + 15×0.95 + 18×0.7893 + 12×0 = 10.8 + 4.1055 + 14.25 + 14.2074 = 43.4.

Sources and labels: source_language and source_basis columns follow the style of the other data files. Most sources are English. The PBOC swap list is an English translation of a Chinese original. DMDC troop numbers come through a secondary compilation (AtlasBig), and Taiwan's diplomatic allies through a secondary list (Orbis), checked against Taiwan's MOFA statement that it has 12 diplomatic allies.

## 3. Top dependents of the PRC

Sovereign states only. "US score" is shown for comparison.

| Rank | Country | PRC score | US score | Main drivers |
| --- | --- | --- | --- | --- |
| 1 | North Korea | 56.4 | 4.4 | 1961 mutual-defense treaty; China 69.5% of goods trade; UN votes with China 86% |
| 2 | Cambodia | 43.4 | 10.3 | Reported PLA presence at Ream; China 95% of arms imports; China 27.4% of goods trade; UN votes with China 79% |
| 3 | Djibouti | 40.8 | 7.9 | PLA support base; China 37% of arms imports; UN votes with China 76%; Chinese loan commitments 46.7% of 2023 GDP |
| 4 | Pakistan | 36.5 | 13.4 | China 80% of arms imports; UN votes with China 82%; PBOC swap line; Chinese loan commitments 19.3% of GDP |
| 5 | Tajikistan | 35.1 | 6.7 | China 96% of arms imports; China 39.6% of goods trade; UN votes with China 82% |
| 6 | Laos | 34.9 | 7.4 | Reported joint training centre; China 38.4% of goods trade; UN votes with China 79%; PBOC swap line; Chinese loan commitments 59.3% of GDP |
| 7 | Mongolia | 30.1 | 8.4 | China 70.0% of goods trade; UN votes with China 76%; PBOC swap line |
| 8 | Thailand | 30.0 | 32.7 | China 49% of arms imports; UN votes with China 74%; PBOC swap line |
| 9 | Congo (Republic) | 29.7 | 7.9 | China 72% of arms imports; China 34.2% of goods trade; UN votes with China 76% |
| 10 | Malaysia | 28.8 | 11.8 | China 37% of arms imports; UN votes with China 76%; PBOC swap line |

Next: Nigeria 27.2, DR Congo 26.6, Russia 26.3, Uzbekistan 25.9.

## 4. Top dependents of the United States

Puerto Rico and Guam are US territories, not allies. Their scores are 100.0 (US) and 0.0 (PRC), but only the sovereignty, bases and currency components are available (52 of 100 weight), so they are not ranked with sovereign states. Guam had 7,086 US active-duty personnel on 2026-09-30; all US territories together had 7,822.

| Rank | Country | US score | PRC score | Main drivers |
| --- | --- | --- | --- | --- |
| 1 | Japan | 76.3 | 18.7 | Defense treaty; 56,601 US troops; US 95% of arms imports; UN votes with US 75%; Fed swap line |
| 2 | United Kingdom | 76.0 | 15.3 | NATO; 10,372 US troops; US 85% of arms imports; UN votes with US 85%; Fed swap line |
| 3 | Italy | 75.5 | 9.5 | NATO; 12,919 US troops; US 93% of arms imports; UN votes with US 80% |
| 4 | South Korea | 70.4 | 18.7 | Defense treaty; 22,332 US troops; US 93% of arms imports; UN votes with US 78% |
| 5 | Canada | 67.3 | 15.1 | NATO; US 70.1% of goods trade; UN votes with US 83%; Fed swap line |
| 6 | Germany | 67.2 | 9.6 | NATO; 37,479 US troops; UN votes with US 80% |
| 7 | Netherlands | 65.8 | 9.8 | NATO; US 89% of arms imports; UN votes with US 79% |
| 8 | Belgium | 64.7 | 9.5 | NATO; 1,108 US troops; US 54% of arms imports |
| 9 | Spain | 63.6 | 9.8 | NATO; 3,972 US troops; US 49% of arms imports |
| 10 | Micronesia | 60.9 | 13.1 | Compact of Free Association; UN votes with US 89%; uses the US dollar |

Next: Australia 59.3, Palau 57.6, Slovakia 56.5, Marshall Islands 56.2.

The top US scores (about 60–76) are higher than the top PRC scores (about 30–56). The main reason is structural: the US has formal alliances and large overseas garrisons, and the PRC has one mutual-defense treaty and one acknowledged overseas base. Part of the gap may also come from scoring choices, such as giving NATO 1 and reported access less than 1.

## 5. All scores

| Country | ISO3 | US score | PRC score | US minus PRC |
| --- | --- | --- | --- | --- |
| Albania | ALB | 38.5 | 10.2 | 28.3 |
| Angola | AGO | 8.7 | 19.2 | -10.5 |
| Argentina | ARG | 27.4 | 18.0 | 9.4 |
| Australia | AUS | 59.3 | 19.3 | 40.0 |
| Bahrain | BHR | 37.4 | 14.6 | 22.8 |
| Bangladesh | BGD | 9.8 | 24.3 | -14.5 |
| Belarus | BLR | 5.6 | 16.6 | -11.0 |
| Belgium | BEL | 64.7 | 9.5 | 55.2 |
| Brazil | BRA | 27.3 | 22.7 | 4.6 |
| Bulgaria | BGR | 45.9 | 9.2 | 36.7 |
| Cambodia | KHM | 10.3 | 43.4 | -33.1 |
| Canada | CAN | 67.3 | 15.1 | 52.2 |
| Colombia | COL | 43.9 | 14.5 | 29.4 |
| Congo | COG | 7.9 | 29.7 | -21.8 |
| Croatia | HRV | 44.6 | 9.2 | 35.4 |
| Cuba | CUB | 7.8 | 20.3 | -12.5 |
| Czechia | CZE | 42.7 | 8.8 | 33.9 |
| DR Congo | COD | 9.7 | 26.6 | -16.9 |
| Denmark | DNK | 49.5 | 9.7 | 39.8 |
| Djibouti | DJI | 7.9 | 40.8 | -32.9 |
| Ecuador | ECU | 29.7 | 14.8 | 14.9 |
| Egypt | EGY | 17.4 | 21.9 | -4.5 |
| Estonia | EST | 47.6 | 8.9 | 38.7 |
| Ethiopia | ETH | 8.2 | 21.6 | -13.4 |
| Finland | FIN | 43.1 | 9.5 | 33.6 |
| France | FRA | 49.5 | 9.3 | 40.2 |
| Germany | DEU | 67.2 | 9.6 | 57.6 |
| Greece | GRC | 54.1 | 10.2 | 43.9 |
| Guam (US territory) | GUM | 100.0 | 0.0 | 100.0 |
| Hungary | HUN | 44.3 | 14.8 | 29.5 |
| Iceland | ISL | 44.4 | 18.3 | 26.1 |
| India | IND | 15.3 | 14.9 | 0.4 |
| Indonesia | IDN | 10.8 | 24.3 | -13.5 |
| Iran | IRN | 4.5 | 18.6 | -14.1 |
| Israel | ISR | 34.3 | 8.0 | 26.3 |
| Italy | ITA | 75.5 | 9.5 | 66.0 |
| Japan | JPN | 76.3 | 18.7 | 57.6 |
| Jordan | JOR | 19.4 | 18.1 | 1.3 |
| Kazakhstan | KAZ | 8.0 | 19.2 | -11.2 |
| Kenya | KEN | 11.2 | 17.5 | -6.3 |
| Kuwait | KWT | 27.3 | 15.3 | 12.0 |
| Kyrgyzstan | KGZ | 6.7 | 23.4 | -16.7 |
| Laos | LAO | 7.4 | 34.9 | -27.5 |
| Latvia | LVA | 45.6 | 9.0 | 36.6 |
| Lithuania | LTU | 50.1 | 8.8 | 41.3 |
| Luxembourg | LUX | 42.6 | 9.1 | 33.5 |
| Malaysia | MYS | 11.8 | 28.8 | -17.0 |
| Maldives | MDV | 9.2 | 15.7 | -6.5 |
| Marshall Islands | MHL | 56.2 | 15.9 | 40.3 |
| Mexico | MEX | 34.2 | 13.3 | 20.9 |
| Micronesia | FSM | 60.9 | 13.1 | 47.8 |
| Mongolia | MNG | 8.4 | 30.1 | -21.7 |
| Montenegro | MNE | 50.1 | 9.4 | 40.7 |
| Morocco | MAR | 17.9 | 14.9 | 3.0 |
| Myanmar | MMR | 9.2 | 24.0 | -14.8 |
| Nepal | NPL | 8.8 | 16.8 | -8.0 |
| Netherlands | NLD | 65.8 | 9.8 | 56.0 |
| New Zealand | NZL | 33.4 | 18.4 | 15.0 |
| Nicaragua | NIC | 11.1 | 19.4 | -8.3 |
| Nigeria | NGA | 9.3 | 27.2 | -17.9 |
| North Korea | PRK | 4.4 | 56.4 | -52.0 |
| North Macedonia | MKD | 47.8 | 8.0 | 39.8 |
| Norway | NOR | 54.6 | 9.9 | 44.7 |
| Pakistan | PAK | 13.4 | 36.5 | -23.1 |
| Palau | PLW | 57.6 | 14.6 | 43.0 |
| Panama | PAN | 42.2 | 17.3 | 24.9 |
| Philippines | PHL | 43.5 | 17.5 | 26.0 |
| Poland | POL | 52.3 | 9.5 | 42.8 |
| Portugal | PRT | 53.6 | 9.4 | 44.2 |
| Puerto Rico (US territory) | PRI | 100.0 | 0.0 | 100.0 |
| Qatar | QAT | 25.1 | 22.1 | 3.0 |
| Romania | ROU | 52.8 | 9.1 | 43.7 |
| Russia | RUS | 4.9 | 26.3 | -21.4 |
| Saudi Arabia | SAU | 28.7 | 22.9 | 5.8 |
| Serbia | SRB | 11.2 | 22.8 | -11.6 |
| Singapore | SGP | 24.8 | 21.7 | 3.1 |
| Slovakia | SVK | 56.5 | 9.1 | 47.4 |
| Slovenia | SVN | 47.8 | 9.7 | 38.1 |
| Solomon Islands | SLB | 7.7 | 20.7 | -13.0 |
| South Africa | ZAF | 8.6 | 22.0 | -13.4 |
| South Korea | KOR | 70.4 | 18.7 | 51.7 |
| Spain | ESP | 63.6 | 9.8 | 53.8 |
| Sri Lanka | LKA | 21.1 | 23.6 | -2.5 |
| Sudan | SDN | 6.6 | 16.4 | -9.8 |
| Sweden | SWE | 50.3 | 9.5 | 40.8 |
| Taiwan | TWN | 34.3 | 4.9 | 29.4 |
| Tajikistan | TJK | 6.7 | 35.1 | -28.4 |
| Thailand | THA | 32.7 | 30.0 | 2.7 |
| Turkey | TUR | 50.8 | 17.5 | 33.3 |
| Turkmenistan | TKM | 4.6 | 24.2 | -19.6 |
| Ukraine | UKR | 21.0 | 10.9 | 10.1 |
| United Arab Emirates | ARE | 23.6 | 22.2 | 1.4 |
| United Kingdom | GBR | 76.0 | 15.3 | 60.7 |
| Uzbekistan | UZB | 7.5 | 25.9 | -18.4 |
| Venezuela | VEN | 19.7 | 9.5 | 10.2 |
| Vietnam | VNM | 13.7 | 18.7 | -5.0 |
| Zambia | ZMB | 12.1 | 16.1 | -4.0 |
| Zimbabwe | ZWE | 7.5 | 21.2 | -13.7 |

## 6. Swing states and close calls

Countries where the two scores are within 8 points.

| Country | US score | PRC score | US minus PRC | Trade share US | Trade share China | Arms from US % | Arms from China % | UN agreement US | UN agreement China |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| India | 15.3 | 14.9 | 0.4 | 11.5% | 12.7% | 7.9 | 0.0 | 44.0% | 72.1% |
| Jordan | 19.4 | 18.1 | 1.3 | 13.3% | 15.2% | 36.0 | 13.0 | 41.4% | 77.1% |
| United Arab Emirates | 23.6 | 22.2 | 1.4 | 5.0% | 14.8% | 42.0 | 0.0 | 42.2% | 77.6% |
| Sri Lanka | 21.1 | 23.6 | -2.5 | 10.7% | 17.4% | 83.0 | 6.1 | 39.0% | 78.5% |
| Thailand | 32.7 | 30.0 | 2.7 | 13.3% | 22.2% | 15.0 | 49.0 | 47.1% | 74.1% |
| Morocco | 17.9 | 14.9 | 3.0 | 5.5% | 5.9% | 60.0 | 0.8 | 44.6% | 77.0% |
| Qatar | 25.1 | 22.1 | 3.0 | 4.4% | 19.2% | 48.0 | 0.0 | 45.9% | 73.2% |
| Singapore | 24.8 | 21.7 | 3.1 | 11.2% | 18.8% | 33.0 | 0.0 | 51.0% | 71.8% |
| Zambia | 12.1 | 16.1 | -4.0 | 0.8% | 19.7% | 21.0 | 0.0 | 49.1% | 72.8% |
| Egypt | 17.4 | 21.9 | -4.5 | 6.1% | 12.7% | 5.5 | 0.0 | 36.8% | 77.8% |
| Brazil | 27.3 | 22.7 | 4.6 | 15.1% | 27.7% | 5.2 | 0.0 | 48.9% | 69.7% |
| Vietnam | 13.7 | 18.7 | -5.0 | 18.1% | 30.5% | 23.0 | 0.0 | 41.7% | 78.2% |
| Saudi Arabia | 28.7 | 22.9 | 5.8 | 5.3% | 19.6% | 77.0 | 0.8 | 41.1% | 76.7% |
| Kenya | 11.2 | 17.5 | -6.3 | 4.3% | 26.2% | 18.0 | 0.0 | 43.8% | 75.5% |
| Maldives | 9.2 | 15.7 | -6.5 | 2.5% | 16.5% | 0.0 | 0.0 | 48.8% | 73.2% |
| Nepal | 8.8 | 16.8 | -8.0 | 2.1% | 18.2% | 0.0 | 5.2 | 46.9% | 74.0% |

Reading the swing states:

- **India** is the closest call (15.3 US, 14.9 PRC). It buys most of its arms from Russia (40%), France (29%) and Israel (15%), not from either power.
- **The Gulf states lean to the US on arms and basing but vote with China at the UN.** Saudi Arabia gets 77% of its arms imports from the US and hosted 267 US personnel, yet agreed with China on 76.7% of UN votes and with the US on 41.1%. The UAE and Qatar show the same split.
- **UN voting pulls almost every developing country toward China.** Most states agree with China far more than with the US, because the US votes "no" often. In 2025 the United States voted no on 174 of the 192 recorded votes, according to a secondary tally (Orbis). So voting agreement measures shared positions, not dependence, and it lifts PRC scores across the board.
- **Turkey** (NATO, 1,623 US personnel) scores 50.8 US and 17.5 PRC. It is not a swing state on these measures.
- **Indonesia** (10.8 US, 24.3 PRC), **South Africa** (8.6, 22.0) and **Vietnam** (13.7, 18.7) lean toward China on trade and voting, but none has a security tie to Beijing.

## 7. Surprises and contested cases

- **Thailand, a US treaty ally, scores slightly higher with the US (32.7) than with China (30.0), but China supplied 49% of its arms imports in 2021–2025 and the US 15%.** Thailand is an MNNA.
- **The Philippines, a US treaty ally, agreed with China on 72.3% of UN votes and with the US on 48.4%.** Its main arms suppliers in 2021–2025 were South Korea (42%) and Israel (20%), with the US at 15%.
- **Solomon Islands** scores 20.7 PRC and 7.7 US. China took 44.4% of its goods trade, but Australia supplied 100% of its recorded arms imports. Reports in 2026 say Solomon Islands plans to replace its 2022 security pact with China with a treaty with Australia (Reuters, 2026-11-24; BBC).
- **Sri Lanka** scores 23.6 PRC and 21.1 US. It is often cited as a Belt and Road debt case (Chinese loan commitments 17.1% of 2023 GDP), yet the US supplied 83% of its arms imports in 2021–2025.
- **Pakistan** is both a Major Non-NATO Ally of the US and China's largest arms customer in this table (China 80%).
- **Russia** scores 26.3 PRC. It is a partner, not a dependent, on security: SIPRI records Russia's arms imports in 2021–2025 as coming mainly from Iran (51%) and North Korea (45%). Its Chinese PPG loan commitments for 2000–2023 were USD 101.5 billion. Whether Russia is a junior partner is contested; the score does not settle it.
- **Iran** scores only 18.6 PRC, because SIPRI records its arms imports as 100% from Russia and it has no treaty or base tie.
- **Venezuela** borrowed heavily from China (PPG loan commitments USD 89.9 billion, 87.8% of 2023 GDP), but its PRC score is 9.5. Its UN voting agreement is UNAVAILABLE in the dataset used, and its goods trade share with the US (34.2%) is higher than with China (20.9%). Its Rio Treaty membership is disputed.
- **Hungary**, a NATO member, has a PBOC swap line and scores 44.3 US and 14.8 PRC.
- **Israel** has no defense treaty with the US. It scores 34.3 US, driven by arms (US 68%) and UN voting (88.7% agreement with the US, second only to Micronesia's 89.5%).
- **Taiwan** scores 34.3 US. UN voting is UNAVAILABLE because Taiwan is not a UN member, and its China trade share includes Hong Kong.
- **Laos** bought most of its arms from Russia (77%), not China (23%).

## 8. Debt exposure to Chinese lenders (not scored)

AidData CLG-LMIC 1.0 and CLG-HIC 1.0 (published 2025-11-18): loan commitments from official Chinese lenders, 2000–2023, public and publicly guaranteed debt only, divided by World Bank GDP for 2023. These are commitments, not outstanding debt.

| Country | Chinese PPG loan commitments, USD billion | Share of 2023 GDP | PRC score | US score |
| --- | --- | --- | --- | --- |
| Venezuela | 89.89 | 87.8% | 9.5 | 19.7 |
| Laos | 9.39 | 59.3% | 34.9 | 7.4 |
| Angola | 56.99 | 53.7% | 19.2 | 8.7 |
| Djibouti | 1.82 | 46.7% | 40.8 | 7.9 |
| Congo (Republic) | 6.69 | 43.7% | 29.7 | 7.9 |
| Zambia | 9.09 | 33.0% | 16.1 | 12.1 |
| Mongolia | 6.32 | 31.1% | 30.1 | 8.4 |
| Sudan | 10.58 | 26.5% | 16.4 | 6.6 |
| Maldives | 1.64 | 24.8% | 15.7 | 9.2 |
| Turkmenistan | 8.76 | 22.4% | 24.2 | 4.6 |
| Tajikistan | 2.64 | 21.6% | 35.1 | 6.7 |
| Pakistan | 65.12 | 19.3% | 36.5 | 13.4 |

Arithmetic example: Laos 9,388,728,607 ÷ GDP. Laos share 59.26% means World Bank GDP 2023 = USD 15,843,155,731; 9,388,728,607 ÷ 15,843,155,731 = 59.26%.

If debt were added with a weight of 10, the ranking of the PRC side would change for Laos, Angola, Djibouti and Congo. Because there is no matching US series, it is left out so both scores use the same inputs.

## 9. The word "vassal" and its critics

"Vassal" comes from medieval lord-vassal relations. In modern politics it is usually a charge made by one side against the other's partners. This note does not adopt it as a description. Two cautions:

- Dependence is not control. Treaty allies such as Turkey and Thailand act against US wishes on some issues, and countries with heavy Chinese lending, such as Sri Lanka, buy arms from the US.
- Both governments reject the framing for their own partners. Beijing describes its ties as partnerships without alliances; Washington describes its partners as allies.

No direct quote from a critic of the term is included here, because none was checked for this note.

## 10. What is UNAVAILABLE

- Outstanding debt owed to Chinese lenders, by debtor, as a downloadable series. The World Bank publishes creditor-country breakdowns, but no bulk file with debtor-by-creditor detail was found.
- Debt owed to US government bilateral lenders, by debtor.
- Boston University's Chinese overseas development finance database: the site is an interactive app and no data file was retrieved.
- UN voting agreement for Venezuela (not in the agreement files used) and for Taiwan, Puerto Rico and Guam (not UN members).
- SIPRI arms import shares for North Korea, Cuba, Nicaragua, Micronesia, Marshall Islands, Palau, Panama, Iceland, Zimbabwe, Puerto Rico and Guam (not listed in the SIPRI top-recipient tables retrieved).
- Trade shares for Puerto Rico and Guam (not in the IMF IMTS file used).
- US troop numbers below 50 per country (the compilation lists only hosts with 50 or more).
- Puerto Rico's own US personnel count (only the total for all US territories, 7,822, was found).
- The Pentagon's 2025 and 2026 China Military Power Reports: the downloads got a 403, so reported or alleged PRC facilities beyond Djibouti, Ream and Laos were not checked against them.
- Sanctions alignment over Russia, country by country: not compiled for this version.
- CIPS versus SWIFT use by country: not found.

## Sources

- SIPRI Arms Transfers Database, top recipients and main suppliers, 2021–2025 and 2016–2020, generated 2027-01-02: https://armstransfers.sipri.org/ArmsTransfer/
- SIPRI Fact Sheet, Trends in International Arms Transfers 2025, March 2026: https://www.sipri.org/sites/default/files/2026-03/fs_2603_at_2025.pdf
- AidData, China's Loans and Grants to Low- and Middle-Income Countries Dataset, Version 1.0, 2025-11-18: https://www.aiddata.org/data/chinas-loans-and-grants-to-low-and-middle-income-countries-dataset-1-0
- AidData, China's Loans and Grants to High-Income Countries Dataset, Version 1.0: https://www.aiddata.org/data/chinas-loans-and-grants-to-high-income-countries-dataset-1-0
- World Bank, International Debt Statistics, bulk CSV (November 2026): https://databank.worldbank.org/data/download/IDS_CSV.zip
- World Bank, GDP (current US$), NY.GDP.MKTP.CD: https://data.worldbank.org/indicator/NY.GDP.MKTP.CD
- IMF IMTS goods trade by partner, 2024, via Nations on Record: https://nationsonrecord.org/data
- Bailey, Strezhnev and Voeten UNGA agreement scores, 2022–2024, via Nations on Record: https://nationsonrecord.org/data (original: https://doi.org/10.7910/DVN/LEJUQZ)
- Taiwan Ministry of Finance, Trade Figures for Dec. 2024, 2025-01-09: https://service.mof.gov.tw/public/Data/statistic/trade/news/11312/11312_%E8%8B%B1%E6%96%87%E6%96%B0%E8%81%9E%E7%A8%BF.pdf
- NATO member countries, updated 2024-03-11: https://www.nato.int/cps/en/natohq/nato_countries.htm
- US Department of State, Major Non-NATO Ally Status, 2025-01-20: https://www.state.gov/major-non-nato-ally-status./
- Rio Treaty members, via Wikipedia citing OAS signatories: https://en.wikipedia.org/wiki/Inter-American_Treaty_of_Reciprocal_Assistance
- DMDC active-duty personnel by country, 2026-09-30, via AtlasBig, updated 2026-12-19: https://www.atlasbig.com/military/us-troops-abroad-by-country (DMDC source page: https://dwp.dmdc.osd.mil/dwp/app/dod-data-reports/workforce-reports)
- Xinhua, China opens its first army support base overseas, 2017-08-01: https://www.xinhuanet.com/english/2017-08/01/c_136491533.htm
- Radio Free Asia, China sends 2 more ships to Cambodia's Ream naval base, 2025-02-18: https://www.rfa.org/english/cambodia/2025/02/18/china-navy-cambodia-ream-naval-base/
- The Strategist (ASPI), China is building military presence in Indochina, and eyeing it in the Pacific, 2026-12-07: https://www.aspistrategist.org.au/?p=102791
- Reuters, Philippines grants U.S. greater access to bases amid China concerns, 2023-02-02: https://www.reuters.com/world/philippines-grants-us-greater-access-bases-amid-china-concerns-2023-02-02/
- Reuters, Solomon Islands plans to replace China security pact with Australia treaty, report says, 2026-11-24: https://www.reuters.com/world/china/solomon-islands-plans-replace-china-security-pact-with-australia-treaty-report-2026-11-24/
- PBOC, Status of Bilateral Local Currency Swap Agreements Signed by the PBOC (by the end of 2025): https://www.pbc.gov.cn/en/3688241/3688636/3688657/2026033110452257078/index.html
- Federal Reserve, Central bank liquidity swaps: https://federalreserve.gov/monetarypolicy/bst_liquidityswaps.htm
- Dollarized economies list, EBC, 2025: https://www.ebc.com/forex/how-many-countries-use-the-dollar-as-their-currency-in-2025
- Taiwan diplomatic allies as of 2026-12, Orbis: https://learnorbis.com/world/un-votes/taiwan-recognition
- Taiwan MOFA report to the Legislative Yuan, 2026-10-28 (12 diplomatic allies): https://ws.mofa.gov.tw/
- US votes at the UN in 2025, Orbis, 2026-10-13: https://learnorbis.com/world/un-votes/united-states
- Country centroids: https://github.com/gavinr/world-countries-centroids; H3 cells computed with the h3 Python library 4.5.1.
