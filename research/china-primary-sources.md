# Chinese primary sources on PLA magazine depth

Research note, compiled 2027-01-01. Companion to [magazine-depth.md](magazine-depth.md). Public sources only. Every source below was fetched and read for this note. Quotes are given in the original Chinese with an English translation; the translations are this project's own, not official translations. Where a figure is not in a source that was read, it is marked UNAVAILABLE. Machine-readable rows are in [data/munitions.csv](data/munitions.csv), [data/production-inputs.csv](data/production-inputs.csv) and [data/companies.csv](data/companies.csv), which now carry two extra columns, `source_language` and `source_basis` (primary Chinese source, primary other, or Western estimate).

Labels used here:

- **Primary Chinese source**: a document published by a Chinese government body, the PLA's own media, a Chinese state news outlet, or a Chinese company's own filing.
- **Stated**: the source gives the figure or fact directly. **Inferred**: this project's reading or arithmetic, shown in full.
- **Western estimate**: a figure produced by a non-Chinese government, think tank or analyst. The China stock figures already in [magazine-depth.md](magazine-depth.md) (the Pentagon's 2026 China Military Power Report, CSIS) are Western estimates, not Chinese primary data.

Bias note: PLA Daily, China Military Online, the Ministry of National Defense and CCTV are state or military media. Their exercise reports stress precision and success, and they are written to deter as well as to inform. Listed-company filings are audited disclosures, but on military output they follow state secrecy rules, described below. Neither kind of source is neutral, and both are used here as evidence of what the Chinese side published, not as proof that every claim in them is true.

## Bottom line

**The PRC does not publish stockpile totals, and it treats the quantities of weapons produced and delivered as state secrets.** The clearest primary statement of this is in the IPO prospectus of a listed ammunition maker. Anhui Great Wall Military Industry (安徽长城军工, stock code 601606), 招股意向书 (IPO prospectus), signed 2018-07-17, says that under the defense industry's state-secret rules, "武器装备生产、交付的数量"属于国家秘密 ("the quantities of weapons and equipment produced and delivered" are state secrets), and that the defense industry regulator approved the company to leave out its military order quantities. [Prospectus PDF, via Sina Finance](http://file.finance.sina.com.cn/211.154.219.97:9494/MRGG/CNSESH_STOCK/2018/2018-7/2018-07-17/4583437.PDF)

So no Chinese primary source found here gives how many DF-series missiles, anti-ship missiles, HQ-9 interceptors, shells, rockets, torpedoes or military drones China holds or builds per year. What the Chinese primary record does give are proxies:

1. **Capacity signals**: capacity utilization rates, expansion projects and revenue, with the absolute capacity withheld.
2. **Contracts**: order values in yuan, with order quantities withheld.
3. **Expenditure in exercises**: live-fire reports, usually with no count, and in one case "dozens" of rockets.
4. **Stated reserve and replenishment policy**: how ammunition is stored and issued, and how fast it can be moved.

## 1. Why the numbers are missing: secrecy rules in company filings

| Source (Chinese title, translation) | Date | What it says |
| --- | --- | --- |
| 安徽长城军工股份有限公司首次公开发行股票招股意向书 (Anhui Great Wall Military Industry Co., IPO prospectus) | signed 2018-07-17 | Military capacity, output and sales exempt from disclosure; order quantities exempt because production and delivery quantities are state secrets. |
| 江西国科军工集团股份有限公司首次公开发行股票并在科创板上市招股说明书 (Jiangxi Guoke Military Industry Group, IPO prospectus) | signed 2023-06-16 | Military capacity, output, sales and unit prices exempt from disclosure. |
| 安徽长城军工股份有限公司2025年年度报告 (Anhui Great Wall Military Industry, 2025 annual report) | 2026-04 | The production and sales table leaves out military ("special product") quantities because they are classified. |

Quotes:

- Great Wall prospectus, risk section: 国防科工局同意发行人豁免披露军品产能、产量、销量，军品销售价格和配套件采购价格变动情况 ("The State Administration of Science, Technology and Industry for National Defense agreed that the issuer may be exempt from disclosing military product capacity, output and sales volume, and changes in military product sales prices and component purchase prices").
- Great Wall prospectus, order table note: 根据《国防科技工业国家秘密范围规定》（科工安密[2009]1488 号），"武器装备生产、交付的数量"属于国家秘密 ("According to the Provisions on the Scope of State Secrets in the Defense Science and Technology Industry, 'the quantities of weapons and equipment produced and delivered' are state secrets"). The same note says the military order quantities in the table are exempt from disclosure. The order table gives values in yuan but leaves every quantity cell as "-". [Prospectus PDF](http://file.finance.sina.com.cn/211.154.219.97:9494/MRGG/CNSESH_STOCK/2018/2018-7/2018-07-17/4583437.PDF)
- Guoke prospectus: 根据国防科工局的批准，公司豁免披露军用产品的产能、产量和销量情况。 ("With the approval of the State Administration of Science, Technology and Industry for National Defense, the company is exempt from disclosing the capacity, output and sales of military products.") Elsewhere: 根据国防科工局的批准，公司豁免披露军用产品单价、产量、销量情况。 ("...exempt from disclosing the unit price, output and sales volume of military products.") [Prospectus PDF, via Sina Finance](http://file.finance.sina.com.cn/211.154.219.97:9494/MRGG/CNSESH_STOCK/2023/2023-6/2023-06-16/9294673.PDF)
- Great Wall 2025 annual report, production and sales table note: 根据国防科工局、中国人民银行、中国证监会《军工企业对外融资特殊财务信息披露管理暂行办法》，特品的产销量、库存量信息涉密，上表不含公司特品产销量、库存量。 ("Under the Interim Measures for the Administration of Special Financial Information Disclosure by Military Enterprises in External Financing, issued by the defense industry administration, the People's Bank of China and the China Securities Regulatory Commission, production, sales and inventory information for special products is classified; the table above does not include the company's special-product production, sales and inventory.") The table lists only civilian products. [2025 annual report PDF, via Sina Finance](http://file.finance.sina.com.cn/211.154.219.97:9494/MRGG/CNSESH_STOCK/2026/2026-4/2026-04-25/12186260.PDF)

## 2. Capacity signals (primary Chinese company filings)

### Great Wall Military Industry: utilization above 100 percent, 2015 to 2017

The Great Wall prospectus withholds absolute military capacity but publishes capacity utilization and sales-to-output ratios by subsidiary and product line (stated):

| Subsidiary | Product line | Utilization 2015 (%) | 2016 (%) | 2017 (%) |
| --- | --- | --- | --- | --- |
| Shenjian Technology (神剑科技) | Mortar shell series (迫击炮弹系列) | 110.70 | 101.73 | 126.09 |
| Shenjian Technology | Optoelectronic countermeasure series (光电对抗系列) | 73.08 | 23.08 | 23.08 |
| Fangyuan Electromechanical (方圆机电) | Individual rocket series (单兵火箭系列) | 130.00 | 105.14 | 110.93 |
| Dongfeng Electromechanical (东风机电) | Fuze series (引信系列) | 109.46 | 113.70 | 115.14 |
| Dongfeng Electromechanical | Submunition series (子弹药系列) | 80.25 | 44.88 | 39.42 |
| Hongxing Electromechanical (红星机电) | Propelling charge series (发射装药系列) | 141.96 | 167.40 | 189.72 |
| Hongxing Electromechanical | Initiating explosive device series (火工品系列) | 60.93 | 106.53 | 107.85 |

- Stated: utilization above 100 percent for mortar shells, individual rockets, fuzes and propelling charges in all three years, reaching 189.72 percent for propelling charges in 2017.
- Inferred: output above rated capacity means those lines ran beyond their rated capacity, for example through extra shifts. The prospectus does not say how. The same prospectus defines civilian capacity as 产能按一天生产 16 小时，一年生产 225 天测算 ("capacity calculated on 16 hours of production a day and 225 days a year") for its civilian anchor products; it does not say whether the military lines use the same basis. So the spare capacity in a crisis cannot be read from these figures.
- The data are old (2015 to 2017). Later utilization figures: UNAVAILABLE in the filings read.

### Great Wall Military Industry: order values, 2015 to 2017

Military order backlog at period end, in 万元 (10,000 yuan), stated; quantities withheld:

| Year | Mortar shells and optoelectronic countermeasures | Individual rockets | Ammunition and fuzes | Initiating explosive devices | Total |
| --- | --- | --- | --- | --- | --- |
| 2015 | 21,510.50 | 32,332.00 | 7,290.40 | 6,467.00 | 67,599.90 |
| 2016 | 38,138.50 | 36,358.48 | 4,521.88 | 10,245.99 | 89,264.85 |
| 2017 | 31,453.54 | 16,983.64 | 8,503.76 | 6,881.20 | 63,822.14 |

Inferred: the backlog in yuan fell about 28.5 percent from the end of 2016 to the end of 2017 (63,822.14 / 89,264.85 = 0.715). Because quantities and prices are both withheld, this cannot be turned into a count of rounds.

2025 annual report: revenue 15.64亿元 (1.564 billion yuan); 装备制造 (equipment manufacturing, the military segment) revenue 1,126,063,736.75 yuan, up 9.65 percent (stated).

The 2024 annual report summary says: 实战化训练将在三个方面为兵器行业带来长期的市场需求，一是加速了武器装备的更新换代；二是加快弹药及配套产品的消耗；三是加大武器装备售后保障需求。 ("Realistic combat training will bring long-term market demand to the ordnance industry in three ways: first, it speeds up the replacement of weapons and equipment; second, it speeds up the consumption of ammunition and supporting products; third, it increases demand for after-sales support of weapons and equipment.") This ties training expenditure to demand, but gives no quantity. [2024 annual report summary PDF](https://static.cninfo.com.cn/finalpage/2025-04-26/1223308549.PDF)

### Guoke Military Industry: revenue and capacity projects

- Prospectus, military revenue in 万元 (stated): ammunition equipment products (弹药装备产品) 39,231.30 (2020), 47,465.54 (2021), 49,017.55 (2022); missile and rocket solid-motor power and control products (导弹（火箭弹）固体发动机动力与控制产品) 10,277.84 (2020), 13,580.91 (2021), 30,570.14 (2022). Inferred: solid-motor product revenue grew about 197 percent from 2020 to 2022 (30,570.14 / 10,277.84 = 2.97), while ammunition revenue grew about 25 percent (49,017.55 / 39,231.30 = 1.25). Revenue is not output.
- The prospectus does disclose capacity for one civilian product, the gun-launched weather modification shell DT017/XF: licensed capacity 50.00万发 (500,000 rounds) a year, output 18.07, 22.50 and 12.50万发 in 2020, 2021 and 2022. This is a civilian line and says nothing about military output.
- 2026 half-year report (2026-08-25): 国内弹药订货总体符合预期 ("domestic ammunition orders are generally in line with expectations"), but 弹药品类订货有所下滑，固体发动机装药、军贸配套等高景气板块实现大幅增长 ("orders for ammunition categories declined somewhat, while high-growth segments such as solid-motor loading and military trade supporting products grew substantially"). On capacity: 航天经纬通过流程优化、布局升级、工艺创新，完成现有产能升级改造，改造后可提升 20%以上生产能力 ("Aerospace Jingwei completed an upgrade of existing capacity through process optimization, layout upgrading and process innovation; after the upgrade, production capacity can be raised by more than 20 percent"). Revenue for the half year was 38,395.03万元, down 8.02 percent. The report also says the ammunition product line includes 军方定型列装批产产品 20 型 (20 types finalized, fielded and in batch production for the military). [2026 half-year report PDF](https://static.cninfo.com.cn/finalpage/2026-08-25/1225498409.PDF)
- Stated: a capacity gain of more than 20 percent at one subsidiary, for solid-motor products. Absolute capacity: withheld.

## 3. Expenditure in exercises (primary Chinese state and military media)

| Date | Exercise | What the Chinese source reports | Count |
| --- | --- | --- | --- |
| 2022-08 | Joint military operations around Taiwan after the Pelosi visit | Rocket Force fired conventional missiles; army fired long-range rockets | UNAVAILABLE |
| 2023-04-08 to 2023-04-10 | Joint Sword (联合利剑) | Simulated strikes | No live expenditure reported |
| 2024-10-14 | Joint Sword-2024B (联合利剑-2024B) | Rocket Force simulated strikes; long-range rocket units drilled | No live expenditure reported |
| 2025-04-02 | Strait Thunder-2025A (海峡雷霆—2025A) | Army long-range rocket live fire | UNAVAILABLE |
| 2025-12-29 to 2025-12-30 | Justice Mission-2025 (正义使命-2025) | Army long-range rocket live fire; Rocket Force simulated strikes | "Dozens" (数十枚) of rockets |

- **2022-08, Ministry of National Defense, 东部战区在台岛周边海空域组织的联合军事行动成功完成各项任务 (The Eastern Theater Command's joint military operations in the sea and air around Taiwan successfully completed all tasks), PLA Daily report dated 2022-08-10.** 战区火箭军部队...依令对台岛东部外海预定海域，实施多区域、多型号常导火力突击，导弹全部精准命中目标 ("The theater's Rocket Force units... on orders carried out conventional missile strikes with multiple types in multiple areas against designated waters off the east of Taiwan island; all missiles precisely hit their targets"). 战区陆军依令对台湾海峡东部特定区域进行精确打击，远程火箭弹喷射烈焰直扑目标 ("The theater army, on orders, carried out precision strikes on specific areas in the eastern Taiwan Strait; long-range rockets shot flames straight at the targets"). Number of missiles and rockets fired: not stated. [mod.gov.cn](http://www.mod.gov.cn/power/2022-08/11/content_4917890.htm)
- **2023-04, Xinhua via China Military Online, 东部战区圆满完成环台岛战备警巡和"联合利剑"演习 (Eastern Theater Command successfully completes combat readiness patrol around Taiwan and the "Joint Sword" exercise), 2023-04-10.** 模拟联合火力打击随即展开 ("simulated joint fire strikes then began"); the Rocket Force 实施大弹量、多波次模拟火力打击 ("carried out simulated fire strikes with a large volume of fire and multiple waves"). Photo caption: 模拟精确打击 ("simulated precision strike"). [81.cn](http://www.81.cn/syjdt/16215704.html)
- **2024-10, China Military Online, 现场画面！东部战区开展"联合利剑-2024B"演习 (Live footage! Eastern Theater Command conducts the "Joint Sword-2024B" exercise).** 火箭军某旅...接令后立即对预定目标发起多型号、大弹量、多波次模拟火力打击 ("A Rocket Force brigade... on receiving the order immediately launched simulated fire strikes of multiple types, large volume and multiple waves against designated targets"). [81.cn](https://www.81.cn/yw_208727/16345231.html)
- **2025-04-02, CCTV via CNR, 独家视频丨东部战区远箱火分队对模拟台岛目标展开远程精确火力打击 (Exclusive video: Eastern Theater Command long-range box rocket units carry out long-range precision fire strikes on simulated Taiwan targets).** 东部战区陆军部队按照演练计划，位东海相关海域实施远程火力实弹射击演练 ("Eastern Theater Command army units, according to the drill plan, carried out a long-range live-fire drill in relevant waters of the East China Sea"). Count: not stated. [CNR](https://news.cnr.cn/native/gd/kx/20250402/t20250402_527121231.shtml)
- **2025-12-31, PLA Daily via China Military Online, 东部战区继续位台岛周边海空域开展"正义使命-2025"演习 (Eastern Theater Command continues the "Justice Mission-2025" exercise in the sea and air around Taiwan).** 随着指挥员一声令下，数十枚火箭弹呼啸而出。记者通过无人机回传画面看到，海面激起一个个巨大浪柱，所有火箭弹均精确命中预定弹着海域。 ("At the commander's order, dozens of rockets roared out. Through footage sent back by drones, the reporter saw huge columns of water rise from the sea; all the rockets precisely hit the designated impact area.") The H-6K bombers 使用精确制导弹药，对多个重要目标实施模拟打击 ("used precision-guided munitions to carry out simulated strikes on several important targets"). [81.cn](https://www.81.cn/yw_208727/16433610.html)
- **2025-12-29, Beijing Daily client, 视频｜东部战区火箭军装载实弹模拟打击目标 (Video: Eastern Theater Command Rocket Force loads live rounds and simulates strikes on targets).** 东部战区火箭军多支部队多型导弹发射车装载实弹完成集结部署。发射命令下达后，各作战单元对"敌"陆上固定重要军事目标进行多波次、大弹量模拟打击 ("Several Eastern Theater Command Rocket Force units' missile launch vehicles of several types loaded live rounds and completed assembly and deployment. After the launch order was given, the combat units carried out simulated strikes of multiple waves and large volume against the 'enemy's' important fixed land targets"). Stated: launchers carried live rounds, but the strike was simulated. [Beijing Daily](https://xinwen.bjd.com.cn/content/s69523087e4b0687a288efe22.html)

What this shows: in the Taiwan exercises of 2023, 2024 and December 2025, Chinese official coverage describes Rocket Force missile strikes as simulated (模拟), while army long-range rockets were fired live. The only quantity stated in the reports read is "dozens" of rockets on 2025-12-30. Inferred: simulated missile strikes do not draw down missile stocks, but they also give no public measure of expenditure. Exercise expenditure as a share of stocks: UNAVAILABLE.

## 4. Reserve and replenishment policy (primary Chinese military media)

- **PLA Daily via Ministry of National Defense, 联勤保障部队探索应急应战弹药基数化储备模式 (The Joint Logistic Support Force explores a unit-of-issue reserve model for ammunition for emergencies and war), 2021-08-25.** [mod.gov.cn](https://www.mod.gov.cn/gfbw/wzll/yw_214068/4892948.html)
  - Exercise request: "请你部迅速向参演部队供应1个营基数的防空导弹。" ("Please have your unit quickly supply the participating troops with one battalion basic load of air-defense missiles.")
  - Delivery time: "这批弹药从搬运出库到装载运输，再到送抵前线，整个过程用时不足6小时，比以往更高效。" ("From moving this batch of ammunition out of storage, to loading and transport, to delivery to the front line, the whole process took less than 6 hours, more efficient than before.")
  - Problems the old system had: 联战联训联保中，有时会出现"弹药储量不足，需从其他仓库调运补充""品类太多，需从多个库房转运""堆码不集中，需来回倒垛"等情况 ("In joint combat, joint training and joint support, problems sometimes arose such as 'ammunition stocks insufficient, needing to be transferred from other depots', 'too many types, needing to be moved from several storerooms', and 'stacks not concentrated, needing repeated restacking'").
  - Policy: "我们瞄准实战要求，就近就便设置预存预储单元，储备满足战略战役层级基数弹药，确保遇有情况能快速准确发出。" ("Aiming at actual combat requirements, we set up pre-storage units nearby and conveniently, and reserve ammunition in basic loads that meet strategic and campaign-level needs, to make sure it can be issued quickly and accurately when something happens.")
  - Also: 使用集装箱、托盘等包装应急应战弹药 (emergency and wartime ammunition packed in containers and on pallets).
  - Stated: one battalion basic load of air-defense missiles issued in under 6 hours in an exercise. How many missiles are in a battalion basic load (营基数): UNAVAILABLE. Depot stock levels: UNAVAILABLE. The article itself admits that depots sometimes had too little ammunition on hand and had to draw from other depots.
- **PLA Daily via China Military Online, 在变革转型中换羽新生——来自联勤保障部队某储供基地的观察报告 (Reborn through reform and transformation: an observation report from a storage and supply base of the Joint Logistic Support Force), 2024-08-26.** Describes 托盘化打包、模块化入储、基数化堆垛 (palletized packing, modular storage, stacking by basic load) with robots moving goods. No quantities. [81.cn](http://www.81.cn/lq_208565/jdt_208566/16333438.html)
- **PLA Daily via China Military Online, 3个发射营，同扛"一杆枪"——"中原观训"系列报道⑥ (Three launch battalions, carrying "one gun" together: "Central Plains training observation" series, part 6), 2026-10-21.** A Rocket Force brigade exercise in which launch crews were cut by simulated casualties: 3个发射营已连续鏖战数十个小时 ("three launch battalions had been fighting continuously for dozens of hours"); 导调组要求：一枚都不能少，导弹必须全部准点发射 ("the control group demanded: not one missile fewer, all missiles must be launched on time"). The crews were recombined across battalions. This is about crew endurance and backup under losses, not reloading speed or missile numbers. Reload times and missile counts: UNAVAILABLE. [81.cn](http://www.81.cn/yw_208727/16495033.html)
- **PLA Daily, republished by People's Daily, 提高保障的精度与速度 (Improving the precision and speed of support), 2026-10-29, signed 宋志刚.** 部队机动以小时乃至分钟计，弹药消耗呈指数级攀升 ("units maneuver in hours or even minutes, and ammunition consumption rises exponentially"). A qualitative statement about modern war, not a figure. It also says support should move from "猜着送" (guessing what to send) to "算着送" (calculating what to send). [People's Daily republication](http://military.people.com.cn/n1/2026/1029/c1011-40823814.html)

## 5. Production inputs (primary Chinese government and company sources)

- **Ministry of Industry and Information Technology, 2025年民爆行业统计年报 (2025 Statistical Annual Report on the Civil Explosives Industry), PDF file date 2026-04-21.** Industrial explosives output 436.46万吨 (4.3646 million tonnes) in 2025, down 3.08 percent; licensed production capacity 615.48万吨 (6.1548 million tonnes) at the end of 2025, utilization 70.70 percent; industrial detonator output 6.88亿发 (688 million). [MIIT PDF](https://www.miit.gov.cn/cms_files/filemanager/1226211233/attach/20263/47eab05b80964f0ea79e3c2a37c80a18.pdf)
  - Caveat: these are civilian explosives for mining and construction, not military fillings. They show the size of the wider explosives industry, not military capacity.
  - Inferred: unused licensed capacity was about 179.02万吨 (615.48 − 436.46). Whether any of it could be turned to military use: UNAVAILABLE.
- **North Chemical Industry Co. (北化股份, 002246), 投资者关系活动记录表 (Investor relations activity record), 2024-11-05.** 西安生产线关停后，公司民用硝化棉产能 3 万吨/年。 ("After the Xi'an production line was shut down, the company's civilian nitrocellulose capacity is 30,000 tonnes a year.") Nitrocellulose is a base material for gun propellant, but this figure is civilian capacity only. Military nitrocellulose or propellant capacity: UNAVAILABLE. [Record PDF](http://static.cninfo.com.cn/finalpage/2024-11-05/1221638276.PDF)

## 6. Procurement notices

- 全军武器装备采购信息网 (Military Weapons and Equipment Procurement Network, weain.mil.cn): not reachable from this research session (the fetch timed out; a direct request returned 403). Contract notices there: UNAVAILABLE.
- 军队采购网 (Army Procurement Network, plap.mil.cn), run by the Central Military Commission Logistic Support Department, was reachable. The notices found with ammunition-related search terms were not combat munitions:
  - 炸药及火工产品采购项目（二次）竞争性谈判 (Explosives and initiating explosive products procurement project (second round), competitive negotiation), 2026-05-27: 200 tonnes of No. 2 explosive (30 + 170), 50,000 digital electronic detonators, 60,000 meters of detonating cord; budget 4,524,712 yuan; suppliers must hold a civil explosives sales license. This looks like blasting supplies, not munitions (inferred from the license requirement). [plap.mil.cn](https://www.plap.mil.cn/freecms/site/juncai/ggxx/info/2026/8a1d008b9e2aad93019e623d41337bd0.html?noticeType=001013&channel=a2399540-ac44-4c68-a612-9bdbdb3634e5)
  - 2025年度驱鸟弹采购项目招标公告 (Tender announcement for the 2025 bird-scaring cartridge procurement project), 2025-05-20: 10万发 low-altitude and 2万发 high-altitude bird-scaring cartridges, price ceilings 3.5 and 5 yuan each. Airfield bird control, not combat ammunition. [plap.mil.cn](https://www.plap.mil.cn/freecms/site/juncai/ggxx/info/2025/8a1d044996b942840196d13b20647fb6.html)
  - 无人机配套采购更正公告 (Correction notice for drone accessories procurement), 2025-05-28: specifications for civilian-type drones able to drop 250 g grenades within 8 km. No quantities in the notice. [plap.mil.cn](https://www.plap.mil.cn/freecms/site/juncai/ggxx/info/2025/8a1d04ed970696e5019714e0f0e660f9.html)
- Combat munitions contract quantities on public procurement sites: UNAVAILABLE in the notices reviewed.

## 7. Western estimates already in the file, for comparison

These are not Chinese primary data and are listed only so the two kinds of evidence are not mixed. See [magazine-depth.md](magazine-depth.md), China section.

- 2026 China Military Power Report (US Department of War, released 2026-12-29), Western estimate: IRBM class 650 missiles, MRBM class 1,350, SRBM class 800, ground-launched cruise missiles 200.
- CSIS (2024-03-06), Western estimate: China acquires high-end weapons five to six times faster than the United States.

## UNAVAILABLE

- PLA stockpile totals for any munition: UNAVAILABLE. Production and delivery quantities are treated as state secrets (Great Wall prospectus).
- Annual production of DF-series missiles, anti-ship missiles, HQ-9 or other interceptors, artillery shells, rockets, torpedoes or military drones: UNAVAILABLE in Chinese primary sources reviewed.
- Absolute military capacity of listed ammunition makers: withheld by exemption.
- Number of missiles fired by the Rocket Force in August 2022: not stated in the MOD release.
- Number of rounds in a battalion basic load (营基数): UNAVAILABLE.
- Missile reload times: UNAVAILABLE.
- Military nitrocellulose, propellant and TNT capacity: UNAVAILABLE.
- Combat munitions contract quantities on procurement sites: UNAVAILABLE; weain.mil.cn could not be reached.
- Chinese defense white papers, CCTV 军事报道, 兵器知识, 舰船知识 and CNKI abstracts: not reviewed in this pass.
