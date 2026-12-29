# Health care costs and needs of older Kenyans (60+): evidence for a retirement-planning calculator

Researcher notes, compiled 29 Dec 2026 (UTC). Labels used on every item:
- **[READ-PRIMARY]**: I read the primary dataset or document myself and reproduced the figure.
- **[ABSTRACT]**: I read the abstract only, via Europe PMC metadata, which confirms the paper exists.
- **[SEARCH-SUMMARY]**: The figure comes from a search-engine summary or press report; I did not read the primary source. Treat as a lead, not a citable figure.

Licence note: KNBS is the origin of Kenya's CPI. The CPI health figures below are taken from the **CBK Monthly Economic Indicators**, which republish KNBS data under CBK's notice. That follows the house rule (KNBS figures enter through CBK).

---

## 1. Out-of-pocket (OOP) health spending: Kenya overall and for households with older members

### Takeaway
Households pay about a quarter of Kenya's current health spending out of pocket: 24.25% in 2023, roughly flat at 22.7–25% since 2016. That is about US$20.6 per person per year, out of about US$85 total health spending per person. I found no recent national OOP figure for households with older members: KHHEUS 2022 and any 2025 round were not reachable, and the newest elderly-specific OOP analysis I traced uses 2013 data.

### Cited Findings
- **[READ-PRIMARY]** OOP spending as a share of current health expenditure, Kenya (World Bank WDI, sourced from WHO GHED; API last updated 16 Dec 2026). Reproduced from the API on 29 Dec 2026:

  | Year | OOP share of current health expenditure |
  |---|---|
  | 2023 | 24.25% |
  | 2022 | 24.01% |
  | 2021 | 22.65% |
  | 2020 | 23.33% |
  | 2019 | 24.30% |
  | 2018 | 23.37% |
  | 2017 | 23.28% |
  | 2016 | 25.00% |

  [World Bank API SH.XPD.OOPC.CH.ZS](https://api.worldbank.org/v2/country/KEN/indicator/SH.XPD.OOPC.CH.ZS?format=json)
- **[READ-PRIMARY]** OOP spending per person, current US$ (WDI/GHED): 20.60 in 2023, 21.89 in 2022, 21.34 in 2021, 20.20 in 2020 and 20.81 in 2019. — [World Bank API SH.XPD.OOPC.PC.CD](https://api.worldbank.org/v2/country/KEN/indicator/SH.XPD.OOPC.PC.CD?format=json)
- **[READ-PRIMARY]** Current health spending per person, current US$: 84.96 in 2023, 91.18 in 2022 and 94.20 in 2021. As a share of GDP it was 4.35% in 2023, 4.32% in 2022 and 4.57% in 2021. — [World Bank API SH.XPD.CHEX.PC.CD](https://api.worldbank.org/v2/country/KEN/indicator/SH.XPD.CHEX.PC.CD?format=json); [SH.XPD.CHEX.GD.ZS](https://api.worldbank.org/v2/country/KEN/indicator/SH.XPD.CHEX.GD.ZS?format=json)
- **[READ-PRIMARY]** Share of the population aged 65+: 3.02% in 2025, 2.86% in 2022 and 2.64% in 2018 (WDI). — [World Bank API SP.POP.65UP.TO.ZS](https://api.worldbank.org/v2/country/KEN/indicator/SP.POP.65UP.TO.ZS?format=json)
- **[SEARCH-SUMMARY]** A BMJ Global Health paper used KHHEUS 2018 to study catastrophic and impoverishing OOP spending. The summary says the share of people who were poor rose by 2.2 percentage points after OOP payments. — [BMJ Global Health 4(6):e001809](https://gh.bmj.com/content/4/6/e001809.full). I did not read the full text or check the age breakdown.
- **[SEARCH-SUMMARY]** An analysis of KHHEUS 2013 found OOP payments among older people were concentrated in the richest quintile and called OOP a "regressive" way of financing care for the elderly. — [Global Journal of Health Science, "Out-of-Pocket Health Expenditure Among the Elderly in Kenya"](https://ccsenet.org/journal/index.php/gjhs/article/view/0/43694). It is **not** indexed in Europe PMC, and I did not confirm authors or year. Do not cite it until it is verified.
- **[SEARCH-SUMMARY]** Secondary sources give different 2021 OOP shares. P4H reports household OOP at about 22.8% of current health expenditure in 2021, down from 32.1% in 2013; Statista (citing WHO) reports 22.77%. A press report cites the Kenya National Health Accounts at about 27% of total health expenditure. — [P4H Kenya](https://p4h.world/en/countries/kenya/); [Statista](https://statista.com/statistics/1440645/share-of-health-spending-in-kenya-by-source). The WB/GHED figure above (22.65% for 2021) is the one I reproduced.
- **[SEARCH-SUMMARY]** A press report on a "HeriAfya" study by Liberty Life Kenya says fewer than 3% of Kenyans aged 60+ hold formal health insurance, and that most older people are not covered under SHA despite being eligible. — surfaced via search ([Standard, "Ageing and ailing"](https://standardmedia.co.ke/business/amp/health-science/article/2001550882/ageing-and-ailing-the-rising-cost-of-growing-old); paywalled, and the visible text did not contain the figure). Confidence is low; I did not read the primary study.

### Inferences
- A calculator could use "about 24% of health spending is paid out of pocket (WHO GHED, 2023)" as national context. It is not a figure for older people, who use far more care than average (see section 2).
- US$85 per person per year is a population average dominated by young people. It badly understates what a 60+ person with a chronic condition spends; the condition-level costs below are a better default.
- If fewer than 3% of over-60s hold private cover (unverified), the realistic baseline for most retirees is SHA plus out of pocket.

### Gaps
- KHHEUS 2022 (and any 2025 round) report: not found. It is published by MoH/KNBS, and KNBS (`www.knbs.or.ke`) is unreachable from a session and refused under `licences.ts`. No age-disaggregated OOP or catastrophic-spending figure for households with members aged 60+ dated 2020–2026 was found.
- The Kenya National Health Accounts (MoH) 2021/22 report was not found online, so the gap between the ~22.8% and ~27% OOP figures is unresolved.
- WB/WHO financial-protection indicators (share of population spending more than 10% or 25% of budget on health) are no longer served by the WB API under the codes tried (`SH.UHC.OOPC.10.ZS` and `SH.UHC.OOPC.25.ZS` return "indicator not found"). The WHO GHO API could be tried next.

---

## 2. NCD prevalence among older Kenyans and the annual cost of managing a chronic condition

### Takeaway
The best national measurement is the 2015 WHO STEPS survey. **58.3% of Kenyans aged 60–69 had hypertension**, and only 29.4% of all hypertensives knew it. Kenyan cost-of-illness studies put the patient's **annual direct cost** of public-facility care at:
- about **US$305 for hypertension**: Oyando et al. 2019, data from public facilities in two counties
- about **KES 53,907 (US$528.5) for diabetes**: Oyando et al. 2020
- much less (**KES 7,458 to 13,149**) at subsidised primary care in Western Kenya in 2020

Catastrophic-cost incidence among these patients was 43–75%.

Dialysis is the extreme case:
- SHA tariff: **KES 10,650 per haemodialysis session**, capped at two a week, which is about KES 1.1m a year at the tariff
- providers: a full cost of about KES 25,000 per session

### Cited Findings
- **[READ-PRIMARY]** Pengpid S, Peltzer K. "Prevalence, awareness, treatment and control of hypertension among adults in Kenya: cross-sectional national population-based survey." *East Mediterr Health J.* 2020;26(8):923–932, doi:10.26719/emhj.20.063. I read the PDF text.
  - Data: Kenya STEPS Survey, Apr–Jun 2015, n=4,500 aged 18–69.
  - Hypertension (BP ≥140/90 or on medication): 28.6% overall; **58.3% at ages 60–69**; 17.7% at 18–29.
  - Among hypertensives: 29.4% aware, 6.5% on medication, 12.5% controlled.
  - Type 2 diabetes was positively associated with hypertension.

  [EMHJ PDF](https://applications.emro.who.int/emhj/v26/08/1020-3397-2020-2608-923-932-eng.pdf)
- **[ABSTRACT]** Oyando R, Njoroge M, Nguhiu P, et al. (incl. Barasa E). "Patient costs of hypertension care in public health care facilities in Kenya." *Int J Health Plann Manage* 2019, doi:10.1002/hpm.2752.
  - Sample: 212 patients at five public facilities in two counties.
  - Mean annual direct cost US$304.8 (95% CI 235.7–374.0): medicines US$168.9, transport US$126.7, user charges US$57.7.
  - Indirect cost US$171.7.
  - Catastrophic-cost incidence 43.3%, or 59.0% with transport.

  [PMC6618067](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6618067/)
- **[ABSTRACT]** Oyando R, et al. "Patient costs of diabetes mellitus care in public health care facilities in Kenya." *Int J Health Plann Manage* 2020, doi:10.1002/hpm.2905.
  - Sample: 163 patients; 57.7% had hypertension as well.
  - Mean annual direct cost **KES 53,907 (US$528.5)**: medicines 52.4%, transport 22.6%, user charges 17.5%, food 7.5%.
  - Indirect cost KES 23,174 (US$227.2).
  - Catastrophic-cost incidence 63.1%, or 75.4% with transport.
  - Patients with hypertension as well paid more.

  [PMC7043382](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7043382/)
- **[ABSTRACT]** Kishindo M, Kamano J, et al. "Are outpatient costs for hypertension and diabetes care affordable? Evidence from Western Kenya." *Afr J Prim Health Care Fam Med* 2023;15(1), doi:10.4102/phcfm.v15i1.3889.
  - Setting: Busia and Trans-Nzoia, Aug–Dec 2020, n=719, at facilities supported by the PIC4C subsidised-medication project.
  - Annual cost: KES 13,149 for diabetes plus hypertension, KES 8,408 for diabetes only, KES 7,458 for hypertension only.
  - Private clinics cost more than dispensaries.
  - Catastrophic share reported as 41.8% (abstract truncated before the denominator).

  [PMC10546227](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10546227/)
- **[SEARCH-SUMMARY]** A separate national study gave annual hypertension medicine costs of US$26–234 in public facilities and US$418–987 in private facilities. — surfaced in search ([PMC5755777](https://pmc.ncbi.nlm.nih.gov/articles/PMC5755777)). I did not confirm the title, year or definitions.
- **[SEARCH-SUMMARY]** The SHA tariff schedule (Legal Notice 146 of 2024; a 2025 schedule, L.N. 56, is reported to have replaced it) sets **haemodialysis or haemodiafiltration at KES 10,650 per session, limited to two sessions a week**, and peritoneal dialysis at **KES 85,200 a month**. — [Kenya Law, L.N. 146/2024](https://new.kenyalaw.org/akn/ke/act/ln/2024/146/eng@2024-09-20); [L.N. 56 SHA Tariffs (PDF)](https://mgr.ctnt.pesaflow.com/cms/assets/uploads/2024/10/L.-N.-56-SHA-Tariffs-For-Healthcare-Services-under-SHA-March-25.pdf). I did not open the gazette text myself, so verify before use. kenyalaw.org answers from a session.
- **[SEARCH-SUMMARY]** Providers say the full cost of a haemodialysis session is about KES 25,302, leaving a gap of about KES 14,652 per session against the tariff; the Kenya Renal Association asks for at least KES 25,000. — [People Daily](https://peopledaily.digital/news/kidney-patients-dangerous-sha-reality/amp); [People Daily, Jul 2025](https://peopledaily.digital/insights/dialysis-inadequate-sha-payments-endanger-lives/amp)
- **[SEARCH-SUMMARY]** Business Daily says an Aga Khan session costs about KES 13,000, with SHA paying KES 11,650 and the patient KES 1,350; that conflicts with the gazetted 10,650. It also reports dialysis consumables up about 30% in three years and more than 8,000 dialysis patients in Kenya. — [Business Daily](https://www.businessdailyafrica.com/bd/corporate/health/pain-as-dialysis-consumables-prices-up-by-30-percent-5418290)
- **[ABSTRACT]** LOSHAK pilot: Mwangi EM, et al. *Front Aging* 2025, doi:10.3389/fragi.2025.1693701.
  - Sample: n=203 aged 45+, mean age 63.8.
  - 54.7% classed poor; 36.9% working; median income KES 11,246.60 over three months.
  - Only 15.8% reported "very good" health; 36.9% reported "not good".
  - The abstract cites about 2.74 million older Kenyans, expected to reach 12 million by 2050.

  [Europe PMC](https://doi.org/10.3389/fragi.2025.1693701)

### Inferences
- **Arithmetic at the tariff, not a published figure:** KES 10,650 × 2 sessions a week × 52 weeks ≈ **KES 1.11m a year** of haemodialysis.
- The cost studies date from 2019 (Oyando et al.) and 2020 (Kishindo et al.). Bringing them to 2026 shillings needs an index. CPI health (section 3) gives roughly +3% a year; Aon's trend gives +10–13% a year. The choice of index matters more than the base figure.
- A defensible "chronic condition" default range for a calculator is about **KES 7,500 to 54,000 a year in direct patient cost**, with each figure labelled by its study and year:
  - lower end: subsidised public primary care in 2020 (Kishindo et al.)
  - upper end: diabetes at public facilities (Oyando et al. 2020)
  - private-sector care is several times higher

### Gaps
- No national NCD prevalence measured for people **70+**: STEPS 2015 stops at 69. No national diabetes, cancer or CKD prevalence for 60+ was found. KDHS 2022 age-specific NCD figures were not located; it is KNBS-published, refused and unreachable.
- STEPS 2015 is the latest national STEPS I could confirm. I found no evidence of a newer Kenya STEPS round with published results.
- No Kenyan published cost for a full cancer treatment course, and no annual cost study specific to people over 60.
- Not checked: the full SHA 2025 tariff for oncology and chronic-disease packages, and the Chronic Illness / Emergency Fund caps.
- The Ombogo et al. 2026 PLoS One study ("Health needs of older persons in UHC implementation in Kenya", doi:10.1371/journal.pone.0359703; [ABSTRACT]) reports facility readiness, not prevalence or cost:
  - 12% of 598 facilities had any welfare programme for older persons.
  - 17.7% (UHC pilot counties) and 15.9% (others) held national policy documents.
  - Focus groups cited rising healthcare costs.

---

## 3. Medical inflation in Kenya: CPI health component vs insurers' medical trend

### Takeaway
Two very different numbers measure different things:
- **The health division of the CPI** (KNBS, republished by CBK) measures the price of a fixed basket of health goods and services. It ran **2.4–3.7% a year from June 2024 to September 2026** (2.84% in September 2026), **below headline inflation** (6.76% in September 2026).
- **Aon's medical trend rate** measures the growth in cost per insured person, including utilisation and the move to costlier care. It is **12.5–13.5% for 2024–2026** and 13% projected for 2027.

For cost growth in medical cover premiums, the trend rate is the relevant figure; for medicine prices, the CPI is.

### Cited Findings
- **[READ-PRIMARY]** CBK *Monthly Economic Indicators, September 2026*, Table 1.2 "12-Month Inflation Across Categories" (source line: "Kenya National Bureau of Statistics and Central Bank of Kenya"). I downloaded the PDF from the CBK media library (published 16 Dec 2026) and read the table. Selected rows, Health vs Overall:

  | Month | Health | Overall |
  |---|---|---|
  | Jun 2024 | 2.43 | 4.64 |
  | Dec 2024 | 3.00 | 2.99 |
  | Jun 2025 | 3.73 (2025 peak) | 3.82 |
  | Dec 2025 | 2.58 | 4.49 |
  | Mar 2026 | 2.73 | 4.39 |
  | May 2026 | 2.64 | 6.68 |
  | Sep 2026 | **2.84** | **6.76** |

  The health range across all 28 months shown is 2.43–3.73. Transport drove headline inflation in 2026 (16.50% in May 2026). — [CBK MEI September 2026](https://centralbank.go.ke/wp-content/uploads/documents/Monthly-Economic-Indicators-September-2026.pdf)
- **[SEARCH-SUMMARY]** A press report says the health division rose 2.8% in the year to December 2025, which conflicts with CBK's table (2.58%). — [The Star / search result](https://www.the-star.co.ke/health/2025-09-02-kenyans-urged-to-consider-insurance-as-healthcare-costs-spirals). Prefer the CBK table.
- **[READ-PRIMARY, press article]** Business Daily, 2 Nov 2026, reporting Aon's *2027 Global Medical Trend Rates Report*:
  - Kenya medical trend: **9.8% (2023), 12.5% (2024), 13% (2025), 13.5% (2026), 13% projected for 2027**.
  - Expected general inflation 5.9%, so the projected excess is 7.1 percentage points.
  - Comparators: global average 9%; Africa 12.2% projected.

  I read the article, not the Aon report. — [Business Daily](https://www.businessdailyafrica.com/bd/economy/medical-bills-set-to-rise-13pc-signalling-higher-premiums-5656034)
- **[SEARCH-SUMMARY]** An earlier report on Aon's *2026* edition gives 13.5% (2026) against 4.9% general inflation, and a net trend (excluding general inflation) of 8.6% for 2026, up from 7.5% for 2025. The year labels differ between outlets. — surfaced via search (Business Daily earlier article [link](https://www.businessdailyafrica.com/bd/economy/medical-bills-set-to-rise-13pc-signalling-higher-premiums-11200570)).
- **[SEARCH-SUMMARY]** Medical insurance claims (IRA data, as reported) nearly doubled, from KES 26.69bn in 2021 to KES 52.61bn in 2025. — via search summary; the [IRA Q1 2025 release](https://ira.go.ke/assets/file/360e7875-quarter-1-2025-industry-release.pdf) is the primary to check.

### Inferences
- From December 2025 to September 2026 the CPI health index rose more slowly than headline CPI, so in real terms the **prices** of health items fell. In 2024–2025 Aon's trend ran about 8–9 points above general inflation. A calculator projecting medical-cover **premiums** or private-care costs should not use the CPI health rate. A defensible default is "general inflation + about 7–9 points (Aon net trend, 2025–2027)", with the Aon edition and year shown.
- Over a 15–20-year retirement horizon, the difference compounds enormously: 3% a year for 17 years is ×1.65, while 13% a year for 17 years is ×8.0. Present both as scenarios rather than choosing one.

### Gaps
- I did not read the Aon report itself. It is gated, and the figures are from press. No other actuary's Kenya trend figure (WTW, Mercer Marsh Benefits, Zamara, Minet, AKI) was found in two searches.
- AKI and IRA claims-cost-per-life series were not examined.
- I did not check whether CBK's MEI carries longer health-CPI history (pre-June 2024); earlier MEI issues are in the same CBK media library.

---

## 4. Life expectancy at 60 in Kenya (years of cover a plan needs)

### Takeaway
A Kenyan who reaches 60 can expect about **17.4 more years**: 18.9 for women and 15.9 for men (WHO, 2023). About 13.3 of those years are in good health (healthy life expectancy, or HALE, at 60), which means roughly **4 years of expected ill-health** per retiree, more for women in absolute terms.

### Cited Findings
- **[READ-PRIMARY]** WHO Global Health Observatory, life expectancy at age 60 (indicator WHOSIS_000015), Kenya, read from the GHO OData API on 29 Dec 2026. Life expectancy at birth (WDI) was 63.83 years in 2024. — [WHO GHO API](https://ghoapi.azureedge.net/api/WHOSIS_000015?$filter=SpatialDim%20eq%20'KEN'); [World Bank SP.DYN.LE00.IN](https://api.worldbank.org/v2/country/KEN/indicator/SP.DYN.LE00.IN?format=json)

  | Year | Both sexes | Female | Male |
  |---|---|---|---|
  | 2023 | **17.4** | **18.9** | **15.9** |
  | 2022 | 16.7 | 18.1 | 15.1 |
  | 2021 (COVID dip) | 15.2 | 16.9 | 13.5 |
  | 2019 | 17.2 | 18.3 | 16.0 |
  | 2015 | 16.8 | 17.8 | 15.8 |

- **[READ-PRIMARY]** WHO GHO healthy life expectancy (HALE) at age 60 (WHOSIS_000007), Kenya. — [WHO GHO API](https://ghoapi.azureedge.net/api/WHOSIS_000007?$filter=SpatialDim%20eq%20'KEN'):

  | Year | Both sexes | Female | Male |
  |---|---|---|---|
  | 2023 | **13.3** | **14.1** | **12.4** |
  | 2019 | 13.2 | 13.8 | 12.5 |

### Inferences
- Subtracting HALE at 60 from life expectancy at 60 gives about 4.1 years for both sexes, 4.8 for women and 3.5 for men in 2023. This is my arithmetic on WHO figures and is a reasonable rough measure of "years needing significant care".
- A calculator should default to about 18–19 years of cover for women and about 16 for men from age 60, and offer a longevity buffer (for example to age 85), because these are period averages and anyone already retired at 60 has survived the mortality behind the averages.

### Gaps
- UN World Population Prospects 2024 life expectancy at 60 was not fetched (the WPP data API needs a token). WHO GHO is the source used.
- No Kenya-specific annuitant or insured-lives mortality table was examined; the Kenya life tables used by actuaries are another lead.

---

## 5. Academic and institutional research on financing health in old age in Kenya

### Takeaway
Recent peer-reviewed work confirms that older Kenyans face high needs, poor facility readiness and rising costs. I could confirm no recent paper that quantifies **spending by older Kenyans** from national data. The confirmed items are:
- condition-cost studies (Oyando et al. 2019 and 2020; Kishindo et al. 2023)
- the national hypertension survey (Pengpid and Peltzer 2020)
- an older-persons UHC readiness study (Ombogo et al. 2026)
- the LOSHAK ageing cohort pilot (Mwangi et al. 2025; protocol: Nagarajan et al. 2024)

### Cited Findings
- **[ABSTRACT, existence confirmed in Europe PMC]** Ombogo L, Otambo P, Mokua S, et al. (incl. Bukania Z). "Health needs of older persons in Universal Health Coverage implementation in Kenya." *PLoS One*, first published 3 Dec 2026, doi:10.1371/journal.pone.0359703.
  - Mixed methods: 12 counties, 598 facilities surveyed with SARAM, 36 focus groups.
  - 12% of facilities had any welfare programme for older persons.
  - Copies of guidelines for older-person care: 29.1% (UHC pilot counties) vs 21.9% (others).
  - Suitable physical environment: 64.8% vs 52.6%.
  - Focus groups reported limited access and increased cost of care.

  [doi](https://doi.org/10.1371/journal.pone.0359703)
- **[ABSTRACT, confirmed]** Nagarajan N, et al. "Development of the Longitudinal Study of Health and Ageing in Kenya (LOSHAK)." *Innovation in Aging* 2024, doi:10.1093/geroni/igad111. The pilot results (Mwangi et al. 2025) are in section 2. — [doi](https://doi.org/10.1093/geroni/igad111)
- **[ABSTRACT, confirmed]** Maina LW, Chepngeno-Langat G, Mwangi SM. "Developing a Standardized Questionnaire for Measuring Older Adult's Health and Well-Being in Kenya." *Innovation in Aging* 2024, doi:10.1093/geroni/igad137. — [doi](https://doi.org/10.1093/geroni/igad137)
- **[SEARCH-SUMMARY]** A 2012 quasi-experimental study in the Pan African Medical Journal (1,104 people aged 60+ in rural Kenya) found insurance coverage rose from about 7.7% to 23.8% after a 10-month education programme. High premiums were a main reason for staying uninsured. — [AJOL / PAMJ](https://ajol.info/index.php/pamj/article/view/81956/72106). This is outside the 2020–2026 window: historical context only.
- **[SEARCH-SUMMARY]** A 2022 study from rural western Kenya says subsidy programmes cover indigent households, older persons and people with severe disabilities (a health insurance subsidy programme under NHIF). — [PMC9901092](https://pmc.ncbi.nlm.nih.gov/articles/PMC9901092). This describes the NHIF era; SHA replaced NHIF in October 2024, so the arrangements may have changed.

### Inferences
- The evidence base is thin on what older Kenyans themselves spend. A calculator should present condition-level costs and national OOP context as illustrations, never as an "average retiree medical bill".

### Gaps
- No World Bank, KIPPRA, APHRC or HelpAge report on old-age health financing in Kenya was read in this pass. No HelpAge Kenya cost figures were found.
- No study found on SHA (2024–) coverage or uptake among people 60+ beyond the unverified "under 3% insured" press figure.
- The GJHS elderly-OOP paper (KHHEUS 2013) remains unverified (see section 1).
