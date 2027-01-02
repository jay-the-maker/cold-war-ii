# Research data

Machine-readable public estimates behind [../magazine-depth.md](../magazine-depth.md). Every value is a public estimate with a source. Blank cells mean the figure is UNAVAILABLE in the sources reviewed; nothing is filled by guesswork. Each CSV has a JSON copy with the same rows.

| File | Rows | What it holds |
| --- | --- | --- |
| munitions.csv | 47 | One row per weapon system per country: stocks, production, cost, range, sources |
| production-inputs.csv | 24 | Factors of production: explosives, propellants, solid rocket motors, critical minerals, metals, shipbuilding, chips, labor, lead times |
| companies.csv | 63 | Defense primes, neoprimes and state makers |
| people.csv | 42 | Founders, CEOs and key figures, including Chinese and Russian military and defense officials |
| theaters.csv | 8 | Theaters and the H3 cells covering them |
| opportunity-costs.csv | 13 | Cost comparisons, with the arithmetic shown |
| cost-stack.csv | 5 | Fielded unit cost against cheaper neoprime comparables |
| client-states.csv | 98 | Dependence and alignment with the United States and China: treaty, bases, debt, trade, arms, UN voting, currency and political signals, with both scores; see [../client-states.md](../client-states.md) |
| fdi-screening-cases.csv | 44 | Chinese acquisitions and screening cases in Europe (KUKA, Aixtron, 50Hertz, Leifeld, Newport Wafer Fab, Pirelli, Nexperia and 2025 MERICS cases), Chinese FDI in Europe by year, IFR robot figures for China, Nvidia China revenue share and US export control dates; see [../theme-tech-transfer-strategic-autonomy.md](../theme-tech-transfer-strategic-autonomy.md) |
| critical-materials.csv | 14 | Critical materials: China mining and refining shares, US net import reliance, Chinese export control dates and rules, defense uses, price changes; see [../theme-commodity-shorts.md](../theme-commodity-shorts.md) |
| short-squeezes.csv | 5 | Commodity short squeezes and related episodes: positions, price moves, interventions, losses, fines, later rulings and quotes |

## Columns

**munitions.csv**, **production-inputs.csv** and **companies.csv** end with two columns added 2027-01-01: source_language (language of the source) and source_basis (primary Chinese source, primary own-government or company statement, Western estimate, estimate by a foreign government or intelligence service, press report, or company claim). Chinese primary-source rows are described in [../china-primary-sources.md](../china-primary-sources.md).

**munitions.csv**: country, system, type (anti-ship, land attack, surface-to-air interceptor, artillery, drone, ballistic missile), stock_low, stock_high, as_of, production_per_year_current, production_per_year_planned, unit_cost_usd, unit_cost_year, range_km, speed, warhead_kg, launch_platforms, salvo_or_interceptors_per_target, source_url, confidence, notes, chapters, then location columns.

**production-inputs.csv**: input, category, country, measure, value, unit, as_of, world_share_pct, export_controls, plants_or_makers, lead_time, single_point_of_failure, depends_systems (systems in munitions.csv that use the input), source_url, confidence, notes, chapters, then location columns.

**companies.csv**: company, country, type (prime, neoprime, state-owned), revenue, revenue_year, backlog, backlog_year, key_systems (linked by name to munitions.csv), main_plants, capacity_claims, leaders, leader_quote, quote_date, quote_url, inputs (linked by name to production-inputs.csv), source_url, confidence, notes, flag, chapters, then location columns.

**people.csv**: name, role, company, country, background, stated_views, quote_date, quote_url, notable_decisions, source_url, confidence, notes, flag, chapters, then location columns.

**opportunity-costs.csv**: item, item_cost, item_cost_year, item_source, comparison, comparison_cost, comparison_cost_year, comparison_source, ratio_or_equivalent, calculation_note, chapters, then location columns, confidence, notes. Ratios marked "calculation from the sources above" are this project's arithmetic, not a finding of the cited sources. No inflation adjustment was made.

**chapters** lists the site chapters (Ch 1 to Ch 7) a row belongs to, judged by the chapter's time span and topic.

**confidence** also uses "investor/company claim" (low to medium) for claims from a16z or the companies themselves, and Russian rows distinguish state or company claims from independent reporting. Munitions notes mark "demo claim" and "combat record" where both exist. Claims made at defense trade shows (Army forum, Zhuhai Airshow, IDEX, AUSA, Sea-Air-Space, SOF Week, DSEI, Eurosatory) are marked "trade show claim" and are not treated as evidence that a system is fielded.

**flag**: SpaceX and Elon Musk rows carry `flag: Jay disclosure call`. They use widely published public facts only.

## Location columns and H3

Location columns: location, lat, lon, h3_res1, h3_res2.

- lat and lon are approximate public coordinates (city or site level) for headquarters, plants or places named in public sources. They are not precise site positions.
- h3_res1 and h3_res2 are the cells of Uber's H3 discrete global grid at resolution 1 and resolution 2 that contain that point, computed with the h3 Python library (version 4.5.1). H3 divides the globe into hexagons (with a few pentagons). A resolution 1 cell averages about 609,000 square km, and a resolution 2 cell about 87,000 square km. Cell IDs are hexadecimal strings.
- Rows without a publicly reported location leave these columns blank.

**cost-stack.csv**: system, fielded_unit_cost, fielded_cost_year, fielded_source, cost_breakdown, raw_materials_estimate, neoprime_comparable, neoprime_unit_cost, neoprime_source, gap_ratio, confidence, notes, chapters. Breakdown and raw-materials cells are blank because no public bill of materials was found.

**theaters.csv**: theater, bounds_note (the approximate outline used), h3_res1 and h3_res2 (space-separated lists of cells covering the outline), h3_res1_count, h3_res2_count, chapters. Outlines are approximate and drawn for indexing, not as claims about boundaries. The Arctic is taken as everything north of 66.5 N.

**client-states.csv**: country, iso3, group, centroid_lat, centroid_lon, h3_res1, h3_res2 (H3 cells of the country centroid), then for each measure the value, year and source for both sides (treaty, bases, trade, arms, UN voting, currency, debt, Taiwan recognition), score_us, score_prc, the weight available for each score, lean (US score minus PRC score), source_language, source_basis and notes. Debt is recorded but not included in the scores. Scores are this project's arithmetic, with the formula in [../client-states.md](../client-states.md).

**fdi-screening-cases.csv**: case_id, record_type (screening case, Chinese FDI in Europe, industrial robots China, robot density, Nvidia China revenue, export control rule), year, date, target, target_country, acquirer, acquirer_country, reviewing_authority, outcome, value, metric, unit, notes, source_url, source_language, source_basis, chapters. FDI figures are given with the report vintage because later reports revised earlier years. Shares are this project's arithmetic, with the calculation in the notes.

**critical-materials.csv**: material, category, china_mining_share_pct, china_refining_share_pct, share_year, us_net_import_reliance_pct, us_import_reliance_year, export_control_date, export_control_rule, control_status_2027_01_01, defense_uses, price_change, price_period, year, source_url, source_language, source_basis, then location columns, notes.

**short-squeezes.csv**: episode, start_date, end_date, market_or_exchange, commodity, short_side, long_or_squeeze_side, price_before, price_peak_or_trough, price_change, intervention_or_outcome, losses_or_fines, later_rulings, irony_or_motive, source_url, source_language, source_basis, then location columns, notes.
