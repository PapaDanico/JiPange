# Kenya post-retirement medical funds (PRMFs): law, tax and providers (as of 29 Dec 2026)

Research track: statute, regulator and market. Researcher notes, 29 Dec 2026.

Confidence labels:
- **[READ]** means I read the primary text myself.
- **[SECONDARY-READ]** means I read a secondary page in full.
- **[SEARCH]** means the claim comes from a search-engine summary only.

Access record (29 Dec 2026):
- kra.go.ke answered 200. I downloaded and read KRA's consolidated *Income Tax Act (Cap. 470), Legislation as at 1 July 2026* (Kenya Law and Laws.Africa edition). Its cover says "outstanding amendments that have not yet been applied: Act No. 19 of 2026".
- rba.go.ke answered **403** to curl for every page and PDF tried, including the Pensioners Survey 2024 PDF and RBA's guide to the 2026 regulations.
- new.kenyalaw.org and kenyalaw.org answered **202 with an AWS WAF JavaScript challenge**. So I could NOT read the text of LN 192/2018 or LN 146/2026 directly. WebFetch returned an empty page. The Parallel fetch tool was rate-limited.
- centralbank.go.ke answered 200. I read the CBK FinAccess pension sub-sector report PDF.

## 1. What the Retirement Benefits Act framework allows: who may set up a fund, who contributes, uses, portability, death and exit, minimum age

### Takeaway
PRMFs are now governed by the **Retirement Benefits (Post-Retirement Medical Funds) Regulations, 2026 (Legal Notice No. 146 of 2026)**, made under s.55(1) of the Retirement Benefits Act and gazetted in August 2026. They replace the reliance on the 2018 Guidelines (LN 192/2018). Key provisions:
- Funds may be **stand-alone** or **internal**. An internal fund sits within an existing scheme and needs RBA approval.
- Members, sponsors or both contribute.
- A retiring member may transfer **up to 50%** of accrued benefits into a PRMF.
- Before commutation, **up to 10%** may be transferred, and AVCs may be transferred too.
- The PRMF retirement age may not be **below 50**.
- At retirement the money can go five ways: insurance, the fund's own cover, paying or reimbursing bills, transfer to a cover provider, or an annuity that pays premiums.
- On death, benefits pass to nominated beneficiaries.
- Existing funds have 12 months to comply.

I could not read the gazetted text myself (the Kenya Law WAF blocked it). Every LN 146 detail below therefore comes from secondary sources, which agree with each other.

### Cited Findings
**Instrument, date and legal basis**
- The regulations are titled "The Retirement Benefits (Post-Retirement Medical Funds) Regulations, 2026", Legal Notice 146 of 2026. Kenya Law lists the version as dated 2025-08-07, which looks like a metadata slip for 2026. [SEARCH] — [Kenya Law LN 146/2026](https://new.kenyalaw.org/akn/ke/act/ln/2026/146/eng@2025-08-07)
- The RBA guide (search summary) says the regulations were signed on **23 July 2026** and gazetted on **7 August 2026**. [SEARCH] — [RBA: Bridging the Post-Retirement Healthcare Gap](https://www.rba.go.ke/bridging-the-post-retirement-healthcare-gap-a-guide-to-kenyas-2026-prmf-regulations/). The page answered 403 to direct fetch.
- The Cabinet Secretary for the National Treasury gazetted the regulations "under section 55(1) of the Retirement Benefits Act". They cover "establishment, registration, governance, administration, funding, investment and payment of benefits". [SECONDARY-READ] — [Liaison Group, 14 Sep 2026](https://www.liaisongroup.net/key-changes-introduced-by-the-retirement-benefits-post-retirement-medical-funds-regulations-2026/). Liaison Group is a pension administrator and corporate trustee.
- A media report dated 27 Aug 2026 confirms that the regulations exist and quotes the gazette notice. [SECONDARY-READ] — [The Star, 27 Aug 2026](https://www.the-star.co.ke/business/kenya/2026-08-27-retirees-free-to-shift-up-to-50-of-pension-into-health-cover)

**Definition and fund structures**
- A PRMF is "a fund into which contributions are made and from which the costs of medical benefits may be met in accordance with its rules". [SECONDARY-READ] — [Liaison Group](https://www.liaisongroup.net/key-changes-introduced-by-the-retirement-benefits-post-retirement-medical-funds-regulations-2026/)
- There are two structures:
  - a stand-alone PRMF;
  - an internal PRMF within an existing retirement benefits scheme, which needs RBA approval.
  
  Setting up an internal fund requires a trustee resolution, sponsor approval where applicable, separate PRMF rules, details of membership and balances, and service-provider arrangements. [SECONDARY-READ] — [Liaison Group](https://www.liaisongroup.net/key-changes-introduced-by-the-retirement-benefits-post-retirement-medical-funds-regulations-2026/)

**Who contributes**
- Employees may contribute alongside their employers. [SECONDARY-READ] — [The Star](https://www.the-star.co.ke/business/kenya/2026-08-27-retirees-free-to-shift-up-to-50-of-pension-into-health-cover)
- The 2018 Guidelines said: "A member, sponsor or both shall make contributions to a post-retirement medical fund in accordance with the medical fund rules". [SEARCH] — [Kenya Law LN 192/2018](https://new.kenyalaw.org/akn/ke/act/ln/2018/192/eng@2022-12-31)
- Imara PRMF accepts joiners "at any age from 18 to 80". Members who are still working pay monthly "up to and including age 60". Members already retired (ages 60 to 80) pay a one-off lump sum. These are the fund's own rules, not the law. [SECONDARY-READ] — [Imara PRMF](https://www.imaraprmf.com/)

**Transfers from pension schemes**
- The gazette notice, as quoted by the Star: "Where a member retires, the member may opt to transfer up to fifty per cent of his or her accrued benefits in a retirement benefits scheme to a registered post-retirement medical fund." [SECONDARY-READ] — [The Star](https://www.the-star.co.ke/business/kenya/2026-08-27-retirees-free-to-shift-up-to-50-of-pension-into-health-cover)
- Trustees "must facilitate transfers by eligible members". [SECONDARY-READ] — [Liaison Group](https://www.liaisongroup.net/key-changes-introduced-by-the-retirement-benefits-post-retirement-medical-funds-regulations-2026/)
- For members who are not in provident funds, transfers before commutation are limited to **10%** of accrued benefits. AVC benefits may also be transferred. [SECONDARY-READ] — [Liaison Group](https://www.liaisongroup.net/key-changes-introduced-by-the-retirement-benefits-post-retirement-medical-funds-regulations-2026/); [The Star](https://www.the-star.co.ke/business/kenya/2026-08-27-retirees-free-to-shift-up-to-50-of-pension-into-health-cover)
- People Daily describes the same rules differently. It says "active members" may transfer 10% "before commutation" and that "100 per cent of additional voluntary contributions" may be transferred. [SECONDARY-READ] — [People Daily](https://peopledaily.digital/insights/inside-the-retirement-benefits-authoritys-proposed-lifetime-medical-insurance-cover-for-kenyan-retirees)
- **Conflict on who the 10% applies to:**
  - Liaison Group and the Star tie it to members not in provident funds.
  - People Daily calls them "active members".
  - The gazetted text must settle this.
- History: under the 2018 regime, one scheme's report said members at retirement could transfer "up to ten percent (10%) of the total accrued benefits to a medical fund". [SEARCH] — [KPPF DC Annual Report 2018](https://kppf.co.ke/wp-content/uploads/2022/07/Financial-Statement-DC-2018.pdf)

**Uses of the money**
- After reaching the fund's retirement age, a member may:
  - buy medical insurance;
  - pay for, or be reimbursed for, medical expenses;
  - transfer the money to a medical cover provider;
  - take medical cover provided through the PRMF;
  - buy an annuity that pays medical insurance premiums.
  
  [SECONDARY-READ] — [Liaison Group](https://www.liaisongroup.net/key-changes-introduced-by-the-retirement-benefits-post-retirement-medical-funds-regulations-2026/)
- Imara PRMF says these five options are "Set out in Regulation 26" of LN 146/2026, and that dependants may use them. [SECONDARY-READ] — [Imara PRMF](https://www.imaraprmf.com/)
- So the money is **not limited to premiums**: direct payment and reimbursement of medical bills are allowed.

**Minimum age and early access**
- "The retirement age specified in PRMF rules cannot be less than 50 years." Access before retirement is generally restricted. Early use may be allowed for ill health or incapacity. [SECONDARY-READ] — [Liaison Group](https://www.liaisongroup.net/key-changes-introduced-by-the-retirement-benefits-post-retirement-medical-funds-regulations-2026/)
- The 2018 Guidelines (search summary) let members take accrued benefits on early exit in order to emigrate. Whether LN 146 keeps this is not confirmed. [SEARCH] — [Kenya Law LN 192/2018](https://new.kenyalaw.org/akn/ke/act/ln/2018/192/eng@2022-12-31)

**Death**
- "Your fund does not lapse." Benefits go to the nominated beneficiary, or to the one the trustees identify, taking the member's wishes into account. Imara attributes this to "Regulation 28" of LN 146/2026. [SECONDARY-READ] — [Imara PRMF](https://www.imaraprmf.com/)
- The framework lets the use options pass to nominated beneficiaries or dependants on the member's death. [SECONDARY-READ] — [People Daily](https://peopledaily.digital/insights/inside-the-retirement-benefits-authoritys-proposed-lifetime-medical-insurance-cover-for-kenyan-retirees)

**Governance, investment and transition**
- Required:
  - an approved Investment Policy Statement;
  - annual audited accounts;
  - annual benefit statements;
  - quarterly reporting of contribution information to the RBA;
  - disclosure of risks, charges and benefit options;
  - an actuarial valuation at least every three years where medical benefits are guaranteed.
  
  Existing medical funds must comply within 12 months of commencement. [SECONDARY-READ] — [Liaison Group](https://www.liaisongroup.net/key-changes-introduced-by-the-retirement-benefits-post-retirement-medical-funds-regulations-2026/)
- The 2018 Guidelines required PRMF assets to be held separately from the scheme's assets and charged administration costs to the medical fund unless the sponsor agreed otherwise. [SEARCH] — [Kenya Law LN 192/2018](https://new.kenyalaw.org/akn/ke/act/ln/2018/192/eng@2022-12-31)

**Public sector**
- Treasury Circular No. 9 of 2024 requires public schemes to allow members to contribute to a PRMF. [SEARCH] — [Treasury Circular No. 9 of 2024](https://treasury.go.ke/wp-content/uploads/2024/07/Treasury-Circular-No.-9-of-2024-on-public-sector-schemes-10.7.2024-updated.pdf)

### Inferences
- A calculator can model these flows:
  - a contribution phase, with no statutory minimum age found; Imara uses 18 to 60;
  - an optional one-off transfer at retirement of up to 50% of the pension pot;
  - a pre-commutation transfer of up to 10% plus AVCs;
  - a drawdown phase starting no earlier than age 50, paying premiums or bills.
- Nothing found says the fund must be used up or annuitised. Under the Imara text it does not lapse at death.
- The rules are new (Aug 2026), with a 12-month transition to about Aug 2027. Product terms are likely to keep changing through 2027.

### Gaps
- I did not read the gazetted text of LN 146/2026 or LN 192/2018, because the Kenya Law WAF and RBA returned 403. Treat every regulation number and percentage above as corroborated by secondary sources, not read from the primary text.
- Not found:
  - whether LN 146 formally revokes LN 192/2018;
  - the exact eligibility for the 10% rule;
  - portability or transfer between PRMFs;
  - whether early exit (emigration, leaving employment) allows a cash withdrawal;
  - any limit on contributions.
- Not established: the exact commencement date (signed 23 Jul and gazetted 7 Aug 2026, per RBA via search; Kenya Law metadata shows 2025-08-07).

## 2. How PRMFs are taxed (Income Tax Act as amended by the Finance Acts 2023 to 2026 and the Tax Laws (Amendment) Act 2024)

### Takeaway
Since **27 Dec 2024**, PRMF contributions are a **deduction from taxable income of up to KSh 15,000 per month** (ITA s.15(2)(ad)). This replaced the 2023 post-retirement medical fund relief. The KSh 15,000 cap is **separate from** the pension contribution cap of KSh 30,000 per month (KSh 360,000 per year) under s.22A. The two are distinct provisions with no aggregation wording.

**Investment income of a PRMF is exempt** (First Schedule para 70, from 2023). I found no ITA provision on the tax treatment of **payouts** from a PRMF, or of a **pension-to-PRMF transfer**. The latter is notably absent from the s.22B(5) list of tax-neutral transfers. I found no tax-law minimum lock-in.

### Cited Findings
**The deduction**
- ITA s.15(2)(ad): "a contribution to a post-retirement medical fund subject to a limit of fifteen thousand shillings per month". This sits in the list of deductions in ascertaining total income, next to (ac) Affordable Housing Levy and (ae) SHIF contributions. [READ] — [KRA, Income Tax Act Cap. 470, as at 1 Jul 2026](https://www.kra.go.ke/images/publications/Income-Tax-Act-2026.pdf), p.35
- KRA Public Notice 2157 says that under the Tax Laws (Amendment) Act, 2024, "which comes into force on 27th December 2024", PAYE "for December 2024 and subsequent periods" deducts, among other items:
  - "Contribution to a post-retirement medical fund subject to a limit of Kshs. 15,000 per month";
  - "Contribution made to a registered pension or provident fund or a registered individual retirement fund up to a limit of Kshs. 360,000 per year (Kshs. 30,000 per month)".
  
  It also says "These Tax Reliefs shall cease to apply: Affordable Housing Relief, Post-Retirement Medical Fund Relief". [READ] — [KRA Public Notice 2157](https://www.kra.go.ke/news-center/public-notices/2157-amendments-to-paye-computation-pursuant-to-the-tax-laws-amendment-act%2C-2024)
- The Tax Laws (Amendment) Act 2024 was assented on 11 Dec 2024 and took effect on 27 Dec 2024. [SEARCH] — [PwC tax alert](https://pwc.com/ke/en/pdf/key-changes-tax-amendment-tax-alert.pdf); [Bowmans](https://bowmanslaw.com/?p=70054)

**The pension cap is separate**
- ITA s.22A(1): the deduction for an employee's pension contributions is the lesser of:
  - the contributions made;
  - 30% of pensionable income;
  - KSh 360,000 per year (KSh 30,000 per month of service for a part year).
  
  The text does not mention medical funds. [READ] — [KRA ITA 2026](https://www.kra.go.ke/images/publications/Income-Tax-Act-2026.pdf), p.53

**The old relief is gone**
- ITA s.31A, "Post-retirement medical fund relief" (added by Act No. 4 of 2023, s.20), is still printed in the consolidation. But the Third Schedule, Head A, para 4, which quantified it, reads "Deleted by Act No. 12 of 2024, s. 16(a)(ii)" with history "[Act No. 4 of 2023, s. 26(a), Act No. 12 of 2024, s. 16(a)(ii)]". The relief therefore has no amount and is inoperative. [READ] — [KRA ITA 2026](https://www.kra.go.ke/images/publications/Income-Tax-Act-2026.pdf), pp.62 and 99
- Pre-2024 relief: 15% of contributions, capped at KSh 60,000 per year. This comes from the PwC summary; I did not read the deleted para 4. [SEARCH] — [PwC Worldwide Tax Summaries, Kenya](https://taxsummaries.pwc.com/kenya/individual/other-tax-credits-and-incentives)
- **Stale source warning:** the PwC tax summary page still describes the 15% / KSh 60,000 relief as current. It is superseded.

**Exempt investment income**
- ITA First Schedule para 70 exempts "Investment income from a post-retirement medical fund, whether or not the fund is part of a retirement benefits scheme. [Act No. 4 of 2023, s. 24.]" [READ] — [KRA ITA 2026](https://www.kra.go.ke/images/publications/Income-Tax-Act-2026.pdf), p.92

**Transfers and payouts**
- ITA s.22B(5) lists the pension transfers that are "not treated as a withdrawal". It covers:
  - transfers to another registered fund or a registered individual retirement fund on change of employer;
  - a new employer fund;
  - leaving employment, into an IRF;
  - between funds of the same employer;
  - IRF to IRF.
  
  **It does not mention post-retirement medical funds.** [READ] — [KRA ITA 2026](https://www.kra.go.ke/images/publications/Income-Tax-Act-2026.pdf), p.54
- A search of the whole consolidated Act for "medical fund" returns only s.15(2)(ad), s.31A and First Schedule para 70. There is no provision on PRMF benefit payments. [READ] — [KRA ITA 2026](https://www.kra.go.ke/images/publications/Income-Tax-Act-2026.pdf)

**Employer contributions**
- Employer-paid medical services and approved medical insurance for full-time employees are excluded from employment income under s.5(2)(b). Employer contributions to pension funds are covered by s.5(2)(c). I found no clause naming employer contributions to a PRMF. [READ] — [KRA ITA 2026](https://www.kra.go.ke/images/publications/Income-Tax-Act-2026.pdf), p.21

### Inferences
- For modelling:
  - tax saving per month ≈ min(contribution, 15,000) × the member's marginal PAYE rate;
  - the bands per the Third Schedule (read) are 10% / 25% / 30% / 32.5% / 35%, with breakpoints at KSh 288,000, 388,000, 6,000,000 and 9,600,000 per year;
  - this sits on top of up to KSh 30,000 per month of pension deduction.
  
  This is a deduction, so the saving depends on the marginal rate, unlike the old flat-percentage relief.
- Two items have no statutory answer in the Act as at 1 Jul 2026:
  - the tax on PRMF payouts;
  - the tax on a 50% pension-to-PRMF transfer.
  
  A calculator should not assume either is tax-free without a KRA ruling or the text of Act No. 19 of 2026.
- Because the investment income is exempt, the fund grows gross, with no WHT on its interest. This rests on para 70, and holds only if the fund is a "post-retirement medical fund" under the RBA regulations.

### Gaps
- Act No. 19 of 2026 (likely the Finance Act 2026) is listed as not yet applied in the consolidation. I did not check whether it touches s.15(2)(ad), the First Schedule or s.22B for PRMFs.
- I found no KRA public notice on the tax treatment of LN 146 transfers.
- I found no statutory lock-in in tax law. Lock-in arises only from the RBA regulations' retirement age of at least 50.

## 3. Which schemes or administrators offer a PRMF, with minimums and fees

### Takeaway
The only confirmed **registered stand-alone PRMF under LN 146/2026** is **Imara PRMF**, an umbrella fund sponsored by **CPF Financial Services and Kenbright**. It was reported as the first registered since the August 2026 gazettement, and is open to employers and individuals. CIC's Jipange Plus is promoted with an optional PRMF. I found no published contribution minimums or fees for any provider. Under the 2018 regime, internal medical funds existed in occupational schemes such as KPPF.

### Cited Findings
- **Imara PRMF**: "Now registered by the RBA", open to joiners aged 18 to 80. Working members pay monthly up to and including age 60; retirees (60 to 80) pay a lump sum. [SECONDARY-READ] — [Imara PRMF](https://www.imaraprmf.com/)
- Imara is jointly sponsored by CPF Financial Services and Kenbright Holdings, reported as the first stand-alone PRMF registered since the regulations were gazetted in August 2026, and open to employers and individuals. [SEARCH] — [Business Daily](https://www.businessdailyafrica.com/bd/corporate/companies/cpf-kenbright-launch-first-medical-fund-for-retirees-5683824); [Nation](https://nation.africa/kenya/business/cpf-kenbright-launch-first-medical-fund-for-retirees-5684512)
- CIC's Jipange Plus is promoted with an optional PRMF. This comes from sponsored content and is not independent. [SEARCH] — [Citizen Digital sponsored content](https://www.citizen.digital/news/with-early-planning-pension-schemes-are-key-for-peace-of-mind-after-retirement-ad-n374768)
- A 2018 Liaison Group medical cover for retirees was reported in 2018. Its current status is unknown. [SEARCH] — [Khusoko, 2018](https://khusoko.com/2018/11/01/liaison-group-unveils-medical-cover-for-retirees/)
- In 2022 the RBA formed a new entity to handle post-retirement medical schemes. [SEARCH] — [The Star, 7 Apr 2022](https://www.the-star.co.ke/news/2022-04-07-rba-forms-new-entity-to-handle-post-retirement-medical-schemes)

### Inferences
- Under the 2026 regulations, any occupational scheme may set up an internal PRMF with RBA approval. The universe of providers is therefore likely to grow during the transition window to about Aug 2027.
- Today a calculator cannot draw on any published fee or minimum. It should take them as user inputs.

### Gaps
- I did not check whether Old Mutual, Britam, Zamara, Enwealth, ICEA Lion, Sanlam or Kenbright's other umbrella funds offer a PRMF. No search result named them.
- Imara's contribution minimums and fees are not published on its home page; I saw no figures.
- The RBA scheme register could not be reached (403).

## 4. RBA statistics on PRMF uptake, and research on retirees' health spending

### Takeaway
CBK's FinAccess pension sub-sector report (Nov 2025) puts PRMF usage at **1.0% of adults in 2024**, highest among ages 46 to 55, and says health expenses dominate retiree spending. I could not read the RBA Pensioners Survey 2024 (403). Search summaries say it covered 427 recent retirees and that 30% spend 11 to 20% of their income on medical costs. I found no RBA figures on the number, membership or assets of PRMFs.

### Cited Findings
- "Uptake of new products like Post-Retirement Medical Funds (PRMFs) remains low at 1.0%." The report adds: "The survey findings also indicated a 1.0 percent access to Post-Retirement Medical Funds (PRMF) in 2024. The product was introduced in 2018…". [READ] — [CBK, Pension Sub-Sector Report: Lessons from FinAccess Surveys, Nov 2025](https://centralbank.go.ke/wp-content/uploads/documents/Pension-Sub-Sector-Report-Lessons-from-FinAccess-Surveys-November-2025.pdf)
- From the same report:
  - PRMF uptake "was highest among individuals aged 46 to 55 years";
  - usage is lower in rural areas;
  - "Health expenses dominate retiree spending, followed by education and housing";
  - "just 32.2% of pensioners say their income meets their needs".
  
  [READ] — [CBK FinAccess pension report](https://centralbank.go.ke/wp-content/uploads/documents/Pension-Sub-Sector-Report-Lessons-from-FinAccess-Surveys-November-2025.pdf)
- RBA Pensioners Survey 2024: 427 retirees from registered schemes who retired within the last five years; 30% spend 11 to 20% of their income on medical expenses; few have medical insurance. [SEARCH] — [RBA Pensioner Survey 2024 PDF](https://www.rba.go.ke/wp-content/uploads/2025/02/Pensioner-Survey-2024_Final-1.pdf). The PDF returned 403 to direct fetch.
- Earlier RBA survey (2021–22): 92.0% of pensioners pay for their own health care; 33.4% relied solely on NHIF and 29.8% solely on cash. [SEARCH] — [Nation](https://nation.africa/kenya/business/how-pensioners-spend-retirement-lump-sum-8897620)
- The RBA's recommendations reportedly include mandatory medical funds within schemes. [SEARCH] — [Khusoko, 24 Feb 2026](https://khusoko.com/2026/02/24/kenyan-retirees-struggle-with-costs-and-family-burdens/)

### Inferences
- The 1.0% figure is a FinAccess household-survey usage rate (CBK, KNBS and FSD Kenya). It is not an RBA administrative count. Cite it as "1.0% of adults (FinAccess 2024, published by CBK Nov 2025)".

### Gaps
- I found no RBA statistics on PRMF counts, members or assets under management. RBA quarterly sector reports were not reachable (403).
- I could not verify the Pensioners Survey 2024 figures from the primary PDF. Re-check them from a route that RBA does not block, or ask the owner for the PDF.
