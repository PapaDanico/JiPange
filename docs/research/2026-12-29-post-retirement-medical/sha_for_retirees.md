# SHA / SHIF for Kenyan retirees and people outside salaried employment (as of December 2026)

Researcher notes, 29 Dec 2026. Every line carries a label: **[READ]** means I read the primary document text myself; **[SEARCH]** means a search-engine summary or secondary page that I did not read in full. Confidence is given per finding.

**Access log (hosts and routes):**
- **Kenya Law (new.kenyalaw.org):** document pages and `source.pdf` returned HTTP 202 with an empty body, which looks like a bot challenge. Its search API answered once, then stopped. Retrying with a browser user-agent and fetching through a third-party extractor were both refused by the session's permission system, so I did not pursue Kenya Law further. The Act text was read instead from the Kenya Law-published PDF that WHO mirrors. Consolidated versions on Kenya Law that I could not open:
  - Act No. 16 of 2023 has a version dated 2024-12-27, so it was amended in December 2024.
  - LN 49 of 2024 has a version dated 2025-02-28.
  - LN 56 of 2025 (tariffs) has a version dated 2026-05-08.
- **sha.go.ke:** redirects (301) to www.sha.go.ke, which returns 404. I could not read SHA's own FAQ or premium pages.
- **rba.go.ke:** 403.
- **health.go.ke and kra.go.ke:** 200. Documents read from both.
- **cmsuat.icta.go.ke:** connection reset. This host carries an April 2026 copy of the Act that I could not get.
- **nation.africa:** 403 to WebFetch.

## 1. What the statute and regulations say about contributions by pensioners and persons not in salaried employment

### Takeaway
Neither the Act nor the General Regulations mention pensioners or pension income anywhere. The law has two routes only:
- **Salaried households** pay 2.75% of gross salary or wage, monthly, minimum KSh 300.
- **Non-salaried households** pay an **annual** contribution of 2.75% of household income **as estimated by the Means Testing Instrument (a proxy means test)**, minimum KSh 300 a month.

A retiree living on a pension is therefore, on the text, a household "whose income is not derived from salaried employment". The 2.75% applies to the income the proxy means test estimates, not to the pension figure. That classification is my inference, not a stated rule.

### Cited Findings
- **[READ, high] Act s.27(1):** "every Kenyan household" is liable to contribute, along with non-Kenyan residents of more than 12 months, the national and county governments and employers. — [Social Health Insurance Act No. 16 of 2023, Kenya Law PDF mirrored by WHO](https://extranet.who.int/cpcd/sites/default/files/public_file_repository/KEN_Kenya_Social-Health-Insurance-Act_2023.pdf)
- **[READ, high] Act s.27(2)(a):** salaried households pay "by a monthly statutory deduction from the wages or salary by the employer at a rate prescribed". — [Act, WHO mirror](https://extranet.who.int/cpcd/sites/default/files/public_file_repository/KEN_Kenya_Social-Health-Insurance-Act_2023.pdf)
- **[READ, high] Act s.27(2)(b):** a household "whose income is not derived from salaried employment" pays "an annual contribution of a proportion of household income as determined by the means testing instrument". — [Act, WHO mirror](https://extranet.who.int/cpcd/sites/default/files/public_file_repository/KEN_Kenya_Social-Health-Insurance-Act_2023.pdf)
- **[READ, high] Act s.27(2)(c) and (f):** (c) households in need of financial assistance, as the means test determines, are paid for by government. (f) "Any other person" pays "out of his own funds".
- **[READ, high] Proviso to s.27(2):** contributions "shall be paid at the time of registration".
- **[READ, high] Act s.27(3):** (2)(b) persons "shall pay their contributions on an annual basis". — [Act, WHO mirror](https://extranet.who.int/cpcd/sites/default/files/public_file_repository/KEN_Kenya_Social-Health-Insurance-Act_2023.pdf)
- **[READ, high] The Act text (2023 as enacted) sets no rate.** The 2.75% and the KSh 300 floor are in the Regulations.
- **[READ, high] Reg 16 (salaried):** 2.75% "of the gross salary or wage of the household", paid by the 9th of each month, minimum "Kshs. 300 per month". National and county treasuries deduct for public servants. — [Social Health Insurance (General) Regulations, 2024, MoH copy (unnumbered "LEGAL NOTICE NO. …", uploaded Nov 2024)](https://health.go.ke/sites/default/files/2024-11/Social%20Health%20Insurance%20(General)%20Regulations,%202024_0.pdf)
- **[READ, high] Reg 17 (non-salaried):**
  - 17(1): "an annual contribution … at a rate of 2.75% of the proportion of household income as determined by the means testing instrument".
  - 17(2): "The amount payable every month … shall not, in any case, be less than Kenya shillings three hundred (Kshs. 300) per month". The wording is internally inconsistent: the contribution is annual but the floor is stated per month, which implies at least KSh 3,600 a year.
  - 17(3): payment is due "fourteen days before the lapse of the annual contribution".
  - 17(4)–(6): premium financing is to be provided so non-salaried persons can pay "within the intervals under which their income becomes available".
  - Source: [General Regulations 2024, MoH copy](https://health.go.ke/sites/default/files/2024-11/Social%20Health%20Insurance%20(General)%20Regulations,%202024_0.pdf)
- **[READ, high] Reg 21 (means testing):** SHA uses a proxy means testing instrument built by MoH and Social Protection. It draws on housing characteristics, access to basic services, household composition "and any other socio-economic aspects", which "shall be used to determine and estimate the household income" for regs 17–18. Reviews are periodic. — [General Regulations 2024](https://health.go.ke/sites/default/files/2024-11/Social%20Health%20Insurance%20(General)%20Regulations,%202024_0.pdf)
- **[READ, high] Reg 18 (indigent households):** government pays a "base premium calculated using statistical data and actuarial models". The same document sets no figure for it. — [General Regulations 2024](https://health.go.ke/sites/default/files/2024-11/Social%20Health%20Insurance%20(General)%20Regulations,%202024_0.pdf)
- **[READ, high] Reg 20:** a person aged 25 or over with no income of their own, or living with the contributor, is a separate household and pays a flat KSh 300 a month. A retired dependant living with a working child may fall here, but the regulation does not say so. — [General Regulations 2024](https://health.go.ke/sites/default/files/2024-11/Social%20Health%20Insurance%20(General)%20Regulations,%202024_0.pdf)
- **[READ, high] Pension payers:**
  - "Pension" and "pensioner" appear nowhere in the General Regulations text I searched.
  - In the Act, "pensions" appears only in s.39, the Authority's own staff budget.
  - Reg 22 places the deduction duty on an "employer" of a "salaried contributor". There is no corresponding duty on a pension scheme or pension payer.
  - Sources: [General Regulations 2024](https://health.go.ke/sites/default/files/2024-11/Social%20Health%20Insurance%20(General)%20Regulations,%202024_0.pdf); [Act](https://extranet.who.int/cpcd/sites/default/files/public_file_repository/KEN_Kenya_Social-Health-Insurance-Act_2023.pdf)
- **[SEARCH, medium] September 2024 Amendment Regulations:**
  - Gazetted 20 Sep 2024.
  - Membership deemed from 1 July 2024. Contributions start 1 Oct 2024.
  - A contributor with more than one spouse pays "a single premium determined by a means testing instrument".
  - All NHIF members transition upon data verification.
  - Tariffs were issued as LN 146 of 2024.
  - Source: [Oraro & Co., Amendment Regulations highlights](https://www.oraro.co.ke/highlights-of-the-social-health-insurance-amendment-regulations-2024/)
- **[SEARCH, low] Secondary guides disagree on pensioners.** One lists them at a flat KSh 300. One says pension income carries no SHIF. One says 2.75% of the pension amount where the pension is "formal". None is official. — [ksh.co.ke SHIF calculator](https://ksh.co.ke/calculators/shif-deductions-calculator/); [salarycalculator.co.ke](https://salarycalculator.co.ke/statutory-deductions-kenya.html); [payecalculator.co.ke](https://www.payecalculator.co.ke/blog/understanding-shif-deductions-in-kenya-and-what-replaced-nhif)
- **[SEARCH, low] Secondary sources say SHA's premium page states** "2.75% of gross monthly income, minimum KSh 300, no upper limit" for salaried and non-salaried alike. I could not verify this because sha.go.ke returned 404. — [Business Radar, SHA rates/means testing](https://businessradar.co.ke/sha-contribution-rates-means-testing/)
- **[SEARCH, low] Annual vs monthly payment has moved in practice:**
  - The Nation headline says government "changes tune on SHA premiums for informal workers to allow monthly payments" (date not seen; article 403).
  - The Standard, around June 2025, reports SHA "halts monthly payments for millions".
  - The Star (27 Jun 2025) quotes a PS saying annual contributions ensure uninterrupted service.
  - People Daily describes an appeal route for members who think their assessed amount is too high.
  - Sources: [Nation](https://nation.africa/kenya/health/government-changes-tune-on-sha-premiums-for-informal-workers-to-allow-monthly-payments-4813398); [Standard](https://www.standardmedia.co.ke/health/amp/health-science/article/2001521887/health-crisis-brews-as-sha-halts-monthly-payments-for-millions); [The Star](https://www.the-star.co.ke/counties/central/2025-06-27-annual-sha-contributions-will-ensure-uninterrupted-services-says-ps); [People Daily](https://peopledaily.digital/news/how-to-appeal-your-sha-contributions-if-you-believe-the-amount-is-too-high)

### Inferences
- **A calculator cannot compute a retiree's SHA bill from the pension amount alone.** Under reg 17/21 the base is SHA's proxy-means-test estimate of household income, and only SHA knows it. The defensible model:
  - Take the retiree's SHA-assessed annual premium as an input.
  - Apply a floor of KSh 300 × 12 = KSh 3,600 a year (reading reg 17(2) literally).
  - Optionally show "2.75% × annual household income" as an illustrative upper reference, labelled as not SHA's assessment.
- **The "2.75% of pension" claim has no textual basis I could find.** It may describe pension payers (for example the civil service Pensions Department) choosing to deduct as though the pension were a salary. That is unverified practice, not law.
- **Reg 20 may cover a retiree with no income of their own who lives with a contributing child:** flat KSh 300 a month. Inferred.

### Gaps
- **No primary source found on how SHA treats pensioners specifically.** I looked for an SHA FAQ, a circular, a National Treasury Pensions Department notice or an RBA guidance note. Each was either unreachable (sha.go.ke 404, rba.go.ke 403) or not found.
- **Not established:**
  - Whether pension schemes or the Pensions Department deduct SHIF at source.
  - At what rate they deduct.
  - Under what authority they deduct.
- **Not read:** the Kenya Law consolidated texts.
  - The Act as amended to 27 Dec 2024. That amendment may have changed s.27.
  - LN 49 of 2024 as at 28 Feb 2025.
  - Any 2025–2026 amendment regulations.
- **The figures above are only as current as the MoH copy (Nov 2024) and the 2023 Act.**
- **Parliament annulment unresolved:** a committee report found by search said it "resolved to annul the General Regulations of 2024". The outcome is unknown.
- **Not found:** the actual means-test formula and the base premium for indigent households.

## 2. How pensioners' contributions are collected in practice, and court rulings

### Takeaway
I found no primary evidence of how pension payers collect SHIF. The statute provides only employer deduction (salaried) and self-payment (non-salaried, annual). Payment is by M-Pesa paybill 200222 or *147#, according to secondary sources.

The litigation has not removed the contribution scheme. Two High Court rulings matter here:
- **July 2024:** the High Court struck parts of the Act, including the access-conditionality provisions as they affect emergency care. The Court of Appeal stayed that judgment.
- **19 March 2026:** the High Court (Mwamuye J) upheld the SHIF framework. It found the 1 Oct 2024 rollout premature and issued a supervised structural interdict.

### Cited Findings
- **[SEARCH, medium] July 2024 High Court:** held ss.26(5) and 27(4) unconstitutional "to the extent that they violated the right to not be denied emergency medical treatment". — [Cliffe Dekker Hofmeyr, 22 July 2024](https://www.cliffedekkerhofmeyr.com/en/news/publications/2024/Practice/Employment/combined-employment-law-and-tax-and-exchange-control-alert-22-July-the-kenyan-high-court-delivers-a-judgment-on-the-social-health-insurance-act-2023-and-the-related-acts)
- **[SEARCH, medium] Court of Appeal (2024):** stayed the July 2024 judgment pending its review, which let SHIF roll out on 1 Oct 2024. — [Afriwise](https://www.afriwise.com/blog/court-of-appeal-greenlights-operationalisation-of-shif); [Eastleigh Voice](https://eastleighvoice.co.ke/health/76953/court-of-appeal-grants-stay-order-allowing-rollout-of-shif-on-october-1)
- **[SEARCH, medium] High Court, 19 March 2026 (Mwamuye J, Omtatah and others):**
  - Upheld the legal framework and the validity of the funds.
  - Found the 1 Oct 2024 rollout "premature, unreasonable" and that it resulted in denial of services.
  - Did not nullify SHIF; issued a structural interdict with quarterly progress reports.
  - Sources: [allAfrica, 25 Mar 2026](https://allafrica.com/stories/202603250104.html); [Willow Health Media](https://willowhealthmedia.org/social-health-insurance-fund-is-legal-emergency-care-a-must-for-all-high-court-rules/)
- **[SEARCH, low] A High Court judge reportedly opined that 2.75% of gross salary is "illegal" and "double taxation".** The date is about mid-2025 and the operative effect is unclear. — [Kenya Times](https://thekenyatimes.com/latest-kenya-times-news/high-court-declares-shif-deductions-illegal/)
- **[SEARCH, low] Payment channels** for self-payers: *147#, afyayangu.go.ke STK push, and M-Pesa paybill 200222 with ID number as the account. — [Business Radar](https://businessradar.co.ke/how-to-pay-sha-contributions-mpesa/)
- **[SEARCH, low] Employer compliance:** SHA says it will block employers with unremitted SHIF from filing monthly returns from 9 Jan 2027. This concerns employers, not pension payers. — [Kenyans.co.ke](https://kenyans.co.ke/news/130003-sha-rolls-out-new-system-track-unpaid-health-contributions-january)

### Inferences
- Unless a pension payer is shown to deduct at source, a calculator should treat a retiree's SHA premium as a self-paid annual (or instalment) outflow.

### Gaps
- No Court of Appeal merits judgment or Supreme Court decision found.
- Not known whether the March 2026 judgment was appealed.
- No court ruling found that specifically addresses pension income.
- No Pensions Department or RBA document found on SHIF deduction from pensions.

## 3. What SHA covers for an older person; limits, tariffs, waiting period and arrears

### Takeaway
Cover runs through three funds:
- **Primary Healthcare Fund (PHC):** outpatient care at levels 2–4.
- **SHIF:** inpatient care, outpatient chronic-disease care at levels 4–6, dialysis and oncology.
- **ECCIF:** continues chronic, cancer and critical care once SHIF limits are exhausted, and covers emergencies.

Access depends on contributions being "up to date and active". A defaulter must clear arrears plus a 2% penalty before resuming access. I found **no fixed waiting period** in the Act or in the General Regulations text I read.

### Cited Findings
- **[READ, high] Act s.27(4):** "A person shall only access healthcare services under this Act where their contributions … are up to date and active." — [Act](https://extranet.who.int/cpcd/sites/default/files/public_file_repository/KEN_Kenya_Social-Health-Insurance-Act_2023.pdf)
- **[READ, high] Act s.27(6):** late payment attracts "a penalty equal to two percent of the amount due for contribution for the period which the contribution remains unpaid and the total annual contributions". The wording is ambiguous and could be read as 2% of the amount due, or 2% of the total annual contributions as well. — [Act](https://extranet.who.int/cpcd/sites/default/files/public_file_repository/KEN_Kenya_Social-Health-Insurance-Act_2023.pdf)
- **[READ, high] Act s.27(7):** "A person shall pay all outstanding contributions and penalties accrued before resuming access to the healthcare services."
- **[READ, high] Act s.26(5):** proof of registration and contribution is a precondition for public services. As noted in section 2, it was read down in July 2024 for emergencies, and that judgment was stayed. — [Act](https://extranet.who.int/cpcd/sites/default/files/public_file_repository/KEN_Kenya_Social-Health-Insurance-Act_2023.pdf)
- **[READ, high] Act s.28:** ECCIF exists to "(a) defray the costs of management of chronic illnesses after depletion of the social health insurance cover; and (b) to cover the costs of emergency treatment". — [Act](https://extranet.who.int/cpcd/sites/default/files/public_file_repository/KEN_Kenya_Social-Health-Insurance-Act_2023.pdf)
- **[READ, high] Reg 15(5):** when the contributing member is deregistered (for example on death), other beneficiaries keep access "until the end of the period for which the contributions have been paid". — [General Regulations 2024](https://health.go.ke/sites/default/files/2024-11/Social%20Health%20Insurance%20(General)%20Regulations,%202024_0.pdf)
- **[READ, high] Regulations schedules list services but carry no shilling tariffs.** Services include management of acute and chronic ailments, cancer screening, palliative care, and oncology-limited MRI and CT. Tariffs are a separate instrument. — [General Regulations 2024](https://health.go.ke/sites/default/files/2024-11/Social%20Health%20Insurance%20(General)%20Regulations,%202024_0.pdf)
- **[SEARCH, medium] Tariff instrument history:** LN 146 of 2024 (20 Sep 2024) was revoked by LN 56 of 2025 ("Tariffs for Healthcare Services", consolidated on Kenya Law to 8 May 2026). I could not read LN 56 itself: the pesaflow PDF did not download and Kenya Law was blocked. — [Kenya Law LN 146/2024 record](https://new.kenyalaw.org/akn/ke/act/ln/2024/146/eng@2024-09-20); [LN 56 PDF (not retrieved)](https://mgr.ctnt.pesaflow.com/cms/assets/uploads/2024/10/L.-N.-56-SHA-Tariffs-For-Healthcare-Services-under-SHA-March-25.pdf)
- **[READ, medium] Package table in the MoH Regulatory Impact Assessment (Feb 2026) for the amended tariffs.** It describes the 2026 tariff amendment as proposed, so treat it as "proposed or current as of Feb 2026", not as the gazetted text. — [MoH RIA, Feb 2026](https://health.go.ke/sites/default/files/2026-04/RIA%20-SHA%20Tariffs%202026%205TH%20FEB%202026%20%281%29.pdf)

  | Benefit | Fund and facility level | Tariff | Limit or condition |
  |---|---|---|---|
  | Outpatient chronic care | SHIF, levels 4–6 | Diabetes KSh 4,300; cardiovascular disease KSh 2,850; sickle cell KSh 6,800; COPD/asthma (amount not printed in the extract) | Once per year per person |
  | Medical inpatient | SHIF, levels 3–6 | KSh 2,240 (L3), 3,360 (L4), 3,920 (L5), 4,480 (L6) per day | 180 days per household per year. Mental-health admissions fall within the same limit |
  | Renal care (dialysis) | SHIF, levels 3–6 | KSh 10,650 per session | 2 sessions per week for haemodiafiltration |
  | Surgical services | SHIF | — | 3 minor, 2 major and 1 specialised procedure per household per year |
  | Haematology and oncology | SHIF | — | KSh 400,000 per person per year |
  | Oncology beyond the SHIF limit | ECCIF | — | Additional KSh 400,000 |
  | Chronic care beyond the SHIF limit | ECCIF | Dialysis, pre-transplant evaluation and post-renal therapy at the SHIF renal tariff | "Must be a paid-up SHIF member"; "comprehensively" covered subject to budget |
  | Critical illness | ECCIF | KSh 28,000 per day | 12 days; further days need authorisation |
  | Emergency ambulance | ECCIF | KSh 4,500 within 25 km; KSh 75 per km beyond | "Accessible to all Kenyans regardless of registration or payment status" |
  | Overseas treatment | SHIF | — | KSh 500,000 per person per year |
  | Imaging | SHIF | — | Up to 2 of each imaging service per household per year |

  Exclusions: cosmetic procedures, IVF, private wards and alternative therapies.
- **[SEARCH, low] Waiting period:** a consumer guide says no single waiting-period figure is plainly set out on sha.go.ke. Arrears plus penalty must be cleared before reactivation, and arrears cannot lawfully block emergency treatment. — [paybillke.com](https://paybillke.com/guides/sha-waiting-period-before-you-can-claim-kenya)

### Inferences
- **For a calculator, the relevant over-60 parameters are:**
  - inpatient up to KSh 4,480 a day, capped at 180 days per household;
  - dialysis KSh 10,650 per session, twice a week;
  - oncology KSh 400,000 per person per year from SHIF plus KSh 400,000 from ECCIF;
  - chronic outpatient on a once-a-year tariff.
- The 180-day inpatient cap and the surgical limits are **per household**. A retired couple shares them.
- A retiree who lapses loses access until arrears plus penalty are paid (s.27(7)). The practical risk is the annual lump sum falling due. Under reg 17(3) it is payable 14 days before the year's cover lapses.

### Gaps
- LN 56 of 2025 as in force (and its May 2026 amendment) was not read. Every shilling tariff above comes from the Feb 2026 MoH RIA.
- PHC per-household limits for outpatient care were not extracted. The RIA shows an optical limit of KSh 1,000 per household, and refractive-error treatment only for under-18s.
- No statutory waiting period for late registrants found. Any waiting period in 2025–2026 amendment regulations was not checked because Kenya Law was blocked.

## 4. Tax treatment of SHA contributions (Income Tax Act as amended)

### Takeaway
From **27 December 2024** (Tax Laws (Amendment) Act, 2024), SHIF contributions are **deductible in arriving at taxable employment income**. They do **not** qualify for insurance relief: KRA ruled on 8 Nov 2024 that the relief refers to the repealed NHIF.

The same Act made post-retirement medical fund contributions deductible up to KSh 15,000 a month, and abolished the PRMF relief and the Affordable Housing relief. The Finance Act 2025 obliges employers to apply these deductions (KRA notice, 6 Oct 2025).

### Cited Findings
- **[READ, high] KRA public notice, 19 Dec 2024.** Under the Tax Laws (Amendment) Act, 2024, "which comes into force on 27th December 2024":
  - Amounts "deductible in determining the taxable employment income" include "Contributions made to the Social Health Insurance Fund (SHIF)".
  - They also include "Contribution to a post-retirement medical fund subject to a limit of Kshs. 15,000 per month".
  - They also include Affordable Housing Levy and registered pension contributions up to KSh 30,000 a month.
  - "Affordable Housing Relief" and "Post-Retirement Medical Fund Relief" "shall cease to apply".
  - Source: [KRA, Amendments to PAYE Computation…, 19/12/2024](https://www.kra.go.ke/news-center/public-notices/2157-amendments-to-paye-computation-pursuant-to-the-tax-laws-amendment-act%2C-2024)
- **[READ, high] KRA public notice, 6 Oct 2025:** "the Finance Act, 2025, amended the Income Tax Act … to mandate employers to apply all relevant tax deductions, reliefs, and exemptions". Employers must "Deduct statutory levies and contributions paid by employees, such as the Affordable Housing Levy and contributions to the Social Health Insurance Fund". — [KRA, Guidance on Employer Obligations…, 06/10/2025](https://www.kra.go.ke/news-center/public-notices/2307-guidance-on-employer-obligations-in-applying-income-tax-deductions%2C-reliefs-and-exemptions)
- **[SEARCH, high, consistent across sources] KRA notice, 8 Nov 2024:** insurance relief does not apply to SHIF contributions because the provision refers to the NHIF Act, which the SHI Act repealed. — [KRA notice 2152](https://kra.go.ke/news-center/public-notices/2152-applicability-of-insurance-relief-to-contributions-made-to-the-social-health-insurance-fund-shif); [The Star, 8 Nov 2024](https://www.the-star.co.ke/news/2024-11-08-income-tax-relief-does-not-apply-to-shif-kra)

### Inferences
- KRA's notice frames the SHIF deduction against "taxable employment income". Whether a retiree can deduct a self-paid SHIF premium from **pension** income is not stated in either notice. If the retiree's pension is already tax-exempt, the deduction has no value.
- For a working-age saver, the KSh 15,000-a-month PRMF deduction is the relevant tax lever for pre-funding retirement medical cover. The SHIF deduction is automatic for salaried contributors.

### Gaps
- Not read: the Income Tax Act section text as amended (the s.15 deduction provisions) to confirm whether the SHIF deduction extends to pension or other non-employment income.
- Not verified here: the status of the over-65 pension exemption.
- No 2026 Finance Act change to SHIF deductibility found. Not exhaustively searched.
