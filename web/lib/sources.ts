/**
 * Every published figure, with the thing it came from and the date it goes stale.
 *
 * WHY THIS EXISTS
 * ---------------
 * The landing page states nine numbers about Kenya as facts. Until now they
 * lived in two places at once: a constant in kenya-stats.ts and a literal
 * inside the prose beside it. "Ksh 370 billion (7%)" was written out by hand in
 * app/page.tsx while MMF_AUM_BILLION_KSH sat in a module nothing on that page
 * imported. Correcting the constant would have changed nothing a reader sees,
 * and the correction would have looked done.
 *
 * That is the failure mode this file removes. A figure is declared once, here,
 * with its source attached, and the copy interpolates it. There is no way to
 * fix half of it.
 *
 * WHY EVERY ENTRY CARRIES A DATE
 * ------------------------------
 * A statistic about Kenya's economy is true on a date and drifts afterwards.
 * FinAccess is biennial; RBA publishes a digest a year; the CMA reports
 * quarterly. A figure with no review date is a figure that will be quietly
 * wrong on the day someone acts on it, and nothing in the codebase will notice.
 * `reviewBy` is that notice: __tests__/sources.test.ts fails the build once a
 * figure is past it. The gate is deliberately annoying. A stale number on a
 * page that tells Kenyans what to do with their money is worse than a red CI.
 *
 * WHAT IS NOT HERE
 * ----------------
 * Two figures were removed rather than corrected:
 *
 *   - "2.5% pension coverage in the informal sector." Not traceable to RBA or
 *     KIPPRA, and the published figures nearest to it disagree in both
 *     directions depending on what is being counted. Replaced by the coverage
 *     figure the RBA does publish.
 *
 *   - "Average Fuliza ticket: Ksh 254." Ksh 1.46tn over 17.7M users is a figure
 *     per USER, not per transaction — the transaction count was never in any
 *     source we hold, so no per-transaction average can be computed from what
 *     we cite. It is replaced by the division we can actually do.
 *
 * Removing a number is a legitimate outcome of checking it.
 */

export interface Figure {
  /** The number itself. Formatting belongs to the caller. */
  readonly value: number;
  /** What it counts, for the reader of this file. */
  readonly unit: string;
  /** Who published it. */
  readonly publisher: string;
  /** The specific publication, precise enough to find. */
  readonly title: string;
  /** Where it can be checked. */
  readonly url: string;
  /**
   * The date the underlying publication refers to — NOT the date we read it.
   * ISO, and always the period the data describes.
   */
  readonly asOf: string;
  /**
   * The date after which this must be re-checked against a fresh publication.
   * Set from the publisher's own cadence plus a grace period, never from
   * convenience. ISO.
   */
  readonly reviewBy: string;
  /** How the figure is derived, where that is not obvious. */
  readonly note?: string;
}

/**
 * The registry. Keys are stable; copy refers to figures by key.
 *
 * `as const satisfies` rather than a plain annotation: the annotation would
 * widen `value` to `number` and lose the literal types, and the satisfies
 * clause is what makes a missing `url` or `reviewBy` a compile error rather
 * than a runtime surprise.
 */
export const SOURCES = {
  finaccessFormalInclusionPct: {
    value: 84.8,
    unit: "% of adults with access to formal financial services",
    publisher: "CBK / KNBS / FSD Kenya",
    title: "FinAccess Household Survey 2024",
    url: "https://www.centralbank.go.ke/finaccess/",
    asOf: "2024-12-31",
    // FinAccess is biennial; the 2026 round is expected in H2 2026.
    reviewBy: "2027-03-31",
  },

  /* Figure 2.7(a), §2.5 "Access by Sex", p.15: "Access to formal financial
   * services and products between the female and male population narrowed to
   * 1.6 percentage points in 2024 from 4.2 percentage points in 2021." The
   * executive summary credits "digital technology" — not any one product, so
   * copy must not name M-Pesa as the cause. */
  finaccessGenderGapFormalPts: {
    value: 1.6,
    unit: "percentage points between men's and women's formal access",
    publisher: "CBK / KNBS / FSD Kenya",
    title: "FinAccess Household Survey 2024, §2.5",
    url: "https://www.centralbank.go.ke/finaccess/",
    asOf: "2024-12-31",
    reviewBy: "2027-03-31",
  },

  finaccessGenderGapFormalPriorPts: {
    value: 4.2,
    unit: "percentage points between men's and women's formal access, 2021",
    publisher: "CBK / KNBS / FSD Kenya",
    title: "FinAccess Household Survey 2024, §2.5",
    url: "https://www.centralbank.go.ke/finaccess/",
    asOf: "2021-12-31",
    reviewBy: "2027-03-31",
  },

  finaccessLiteracyPassPct: {
    value: 42.1,
    unit: "% of adults answering all three literacy questions correctly",
    publisher: "CBK / KNBS / FSD Kenya",
    title: "FinAccess Household Survey 2024",
    url: "https://www.centralbank.go.ke/finaccess/",
    asOf: "2024-12-31",
    reviewBy: "2027-03-31",
    // The three questions cover inflation, INTEREST RATES and risk
    // diversification. Our copy said "compound interest" for a year, which is a
    // harder question than the survey asked and made the pass rate read worse
    // than it is.
    note: "Questions cover inflation, interest rates and risk diversification.",
  },

  rbaNoPensionPct: {
    value: 81,
    unit: "% of the workforce with no active pension contribution",
    publisher: "Retirement Benefits Authority",
    title: "RBA Statistical Digest 2024",
    url: "https://www.rba.go.ke/publications/",
    asOf: "2024-12-31",
    // The digest is annual. Re-checked Dec 2026: RBA Statistical Digest 2025
    // (published Jul 2026) exists; no revised headline active-contribution %
    // was surfaced in public summaries, so 81% is carried forward pending a
    // full digest PDF read.
    reviewBy: "2027-06-30",
  },

  /* What replaced "65% of pensioners are dissatisfied".
   *
   * That sentence cited the RBA Pensioners Survey 2024 and the survey does not
   * contain it. What the survey does contain is sharper and is a measurement
   * rather than a mood: 32.2% of retirees say their retirement income meets
   * their daily needs. Two thirds say it does not.
   *
   * Worth recording how the error worked, because it is the ordinary kind.
   * Nobody invented 65%. A real finding was paraphrased into a rounder,
   * vaguer word — "dissatisfied" — and once it was vague, no reader could
   * check it against anything, including the person who wrote it down. */
  rbaIncomeMeetsNeedsPct: {
    value: 32.2,
    unit: "% of recent retirees whose retirement income meets their daily needs",
    publisher: "Retirement Benefits Authority",
    title: "Pensioners Survey 2024",
    url: "https://www.rba.go.ke/download/pensioners-survey-2024/",
    asOf: "2024-05-31",
    // Biennial series; the 2026 round is due.
    reviewBy: "2027-06-30",
    note: "427 retirees from registered schemes who retired within five years, surveyed April–May 2024.",
  },

  /* Coverage, which replaced an unsourced 2.5% informal-sector figure.
   *
   * The 2.5% could not be traced to any RBA or KIPPRA publication, and the
   * nearest published figures disagreed with it in both directions depending
   * on what was being counted. So this states the thing the RBA actually
   * publishes: coverage across the whole working-age population, ENROLLED
   * rather than actively contributing.
   *
   * It does not contradict rbaNoPensionPct below. 26.5% are enrolled in a
   * scheme; 81% make no active contribution. The gap between those two is
   * dormant membership, and it is arguably the more alarming number of the
   * pair — a great many Kenyans have a pension they have stopped paying into. */
  rbaCoverageOfWorkingAgePct: {
    value: 26.5,
    unit: "% of the working-age population enrolled in a retirement benefits scheme",
    publisher: "Retirement Benefits Authority",
    title: "Retirement benefits industry brief, half-year to 30 June 2025",
    url: "https://www.rba.go.ke/publications/",
    asOf: "2025-06-30",
    // Re-checked Dec 2026: RBA Industry Brief June 2026 confirms total AUM
    // reached KSh 3.167tn; no revised working-age enrolment % was published in
    // the release summaries, so 26.5% is carried forward pending full PDF read.
    reviewBy: "2027-06-30",
    note: "Enrolled members, active and dormant.",
  },

  informalWorkersMillions: {
    value: 18.1,
    unit: "million Kenyans working in the informal sector",
    publisher: "KNBS",
    title: "Economic Survey 2026",
    url: "https://www.knbs.or.ke/wp-content/uploads/2026/04/2026-Economic-Survey.pdf",
    asOf: "2025-12-31",
    // Re-verified Dec 2026 against Economic Survey 2026 (published 30 Apr 2026):
    // 21.6m total recorded employment excluding small-scale agriculture; 18.1m
    // informal (87.2% of the 822,100 new jobs created in 2025).
    reviewBy: "2027-06-30",
  },

  fulizaUsersMillions: {
    value: 17.7,
    unit: "million customers who used Fuliza during the financial year",
    publisher: "Safaricom PLC",
    title: "FY2026 Annual Results",
    url: "https://www.safaricom.co.ke/investor-relations",
    asOf: "2026-03-31",
    reviewBy: "2027-07-31",
  },

  fulizaVolumeTrillionKsh: {
    value: 1.46,
    unit: "Ksh trillion disbursed through Fuliza during the financial year",
    publisher: "Safaricom PLC",
    title: "FY2026 Annual Results",
    url: "https://www.safaricom.co.ke/investor-relations",
    asOf: "2026-03-31",
    reviewBy: "2027-07-31",
  },

  /* The two figures behind "Kenyans keep their money in the wrong place".
   *
   * Both were wrong, and both were wrong in the direction that flattered our
   * own argument — the page said Ksh 5tn sat in banks against Ksh 370bn in
   * money market funds, when the real figures are 6.52tn and 442.2bn. An error
   * that makes your pitch look better than the truth is the one to be most
   * suspicious of, and this one survived a year because the numbers were typed
   * into prose where nothing could check them.
   *
   * The ratio barely moves: 7.4% becomes 6.8%. The argument was sound; the
   * arithmetic supporting it was not. Both are now stated from here. */
  bankDepositsTrillionKsh: {
    value: 6.67,
    unit: "Ksh trillion of customer deposits in the Kenyan banking sector",
    publisher: "Central Bank of Kenya",
    title: "Monthly Economic Indicators, June 2026 (Kenyan Banking Sector Performance Indicators, gross deposits)",
    url: "https://centralbank.go.ke/wp-content/uploads/documents/1193178686_MEI-June-2026.pdf",
    asOf: "2026-06-30",
    // Read from CBK's PDF on 29 Dec 2026: gross deposits KSh 6,670.4bn at June 2026
    // (the April 2026 row, 6,525.6bn, is the 6.52 this replaced). The June issue,
    // posted 16 Sep 2026, was the newest MEI on CBK's site. Monthly series; a
    // two-quarter grace is generous.
    reviewBy: "2027-03-31",
  },

  mmfAumBillionKsh: {
    value: 460,
    unit: "Ksh billion of assets under management in money market funds",
    publisher: "Capital Markets Authority",
    title: "Collective Investment Schemes Quarterly Report, quarter ended 30 June 2026",
    url: "https://www.cmarcp.or.ke/images/Docs/cisreports/2026/CISReportQ2-2026.pdf",
    asOf: "2026-06-30",
    // Updated Dec 2026 from CMA Q2 2026 CIS report: MMFs reached KSh 460bn
    // (49% of the KSh 948.7bn total CIS industry as of 30 June 2026), up from
    // KSh 442.2bn (51.9% of KSh 851.7bn) in Q1 2026.
    reviewBy: "2027-03-31",
    note: "49% of the Ksh 948.7bn total CIS industry at the same date.",
  },

  /* CBK Bank Supervision Annual Report 2025 — the year to 31 December 2025.
   *
   * Read from the PDF itself (178 pages, created 21 September 2026), not from
   * press coverage of it. Two things that coverage got wrong, and one the
   * report gets wrong about itself, are why every entry below names a table:
   *
   *   - The press quoted Ksh 6.385tn as "deposits". That is Table 2's TOTAL
   *     deposits. CUSTOMER deposits — the measure bankDepositsTrillionKsh
   *     above uses — are Ksh 6.12tn (Table 17). Same report, different line.
   *   - §3.13 says gross NPLs fell "1.1 percent"; its own Table 20 has
   *     697,294 → 696,931, a 0.05% fall. Table 20 then prints "9.2" for net
   *     asset growth that is 10.3% everywhere else. Where prose and table
   *     disagree, the table is taken and the prose is not repeated.
   *
   * The report is annual and lands around September, so each entry is due
   * for review once the 2026 edition should be out. */
  cbkMortgageAvgRatePct: {
    value: 13.5,
    unit: "% average interest rate on residential mortgages, 2025 (range 7.5–19.6%)",
    publisher: "Central Bank of Kenya",
    title: "Bank Supervision Annual Report 2025 — Residential Mortgage Survey (§2.10.1)",
    url: "https://www.centralbank.go.ke/reports/bank-supervision-and-banking-sector-reports/",
    asOf: "2025-12-31",
    reviewBy: "2027-10-31",
    note: "Down from 15.2% in 2024. Average loan Ksh 10.0M over 11.5 years; 16.3% of mortgage value non-performing.",
  },
  cbkMortgageAvgRatePriorPct: {
    value: 15.2,
    unit: "% average interest rate on residential mortgages, 2024",
    publisher: "Central Bank of Kenya",
    title: "Bank Supervision Annual Report 2025 — Residential Mortgage Survey (§2.10.1)",
    url: "https://www.centralbank.go.ke/reports/bank-supervision-and-banking-sector-reports/",
    asOf: "2024-12-31",
    reviewBy: "2027-10-31",
  },
  cbkMortgageAvgTermYears: {
    value: 11.5,
    unit: "years, average mortgage maturity, 2025 (minimum 5.7, maximum 18)",
    publisher: "Central Bank of Kenya",
    title: "Bank Supervision Annual Report 2025 — Residential Mortgage Survey (§2.10.1)",
    url: "https://www.centralbank.go.ke/reports/bank-supervision-and-banking-sector-reports/",
    asOf: "2025-12-31",
    reviewBy: "2027-10-31",
  },
  cbkAvgLendingRatePct: {
    value: 14.82,
    unit: "% commercial banks' average lending rate, December 2025",
    publisher: "Central Bank of Kenya",
    title: "Bank Supervision Annual Report 2025 — Interest Rates (§3.7)",
    url: "https://www.centralbank.go.ke/reports/bank-supervision-and-banking-sector-reports/",
    asOf: "2025-12-31",
    reviewBy: "2027-10-31",
    note: "Down from 16.89% in December 2024. An average across all borrowers, corporate included — an unsecured personal loan usually prices above it.",
  },
  cbkAvgDepositRatePct: {
    value: 7.13,
    unit: "% commercial banks' average deposit rate, December 2025, before withholding tax",
    publisher: "Central Bank of Kenya",
    title: "Bank Supervision Annual Report 2025 — Interest Rates (§3.7)",
    url: "https://www.centralbank.go.ke/reports/bank-supervision-and-banking-sector-reports/",
    asOf: "2025-12-31",
    reviewBy: "2027-10-31",
    note: "Down from 10.45% in December 2024. The spread over lending rates widened to 7.08% from 5.77%.",
  },
  cbkCustomerDepositsMillionKsh: {
    value: 6_119_188,
    unit: "Ksh million of customer deposits at commercial banks, December 2025",
    publisher: "Central Bank of Kenya",
    title: "Bank Supervision Annual Report 2025 — Appendix IX, Protected Deposits",
    url: "https://www.centralbank.go.ke/reports/bank-supervision-and-banking-sector-reports/",
    asOf: "2025-12-31",
    reviewBy: "2027-10-31",
    note: "Same total as Table 17's customer deposits. Not Table 2's 6,384,556 total deposits.",
  },
  cbkInsuredDepositsMillionKsh: {
    value: 1_195_423,
    unit: "Ksh million of those deposits covered by deposit insurance, December 2025",
    publisher: "Central Bank of Kenya",
    title: "Bank Supervision Annual Report 2025 — Appendix IX, Protected Deposits",
    url: "https://www.centralbank.go.ke/reports/bank-supervision-and-banking-sector-reports/",
    asOf: "2025-12-31",
    reviewBy: "2027-10-31",
    note: "Commercial banks only. The report does not state the per-depositor cover limit, so nothing here does either.",
  },
  cbkHouseholdGrossLoansMillionKsh: {
    value: 1_176_958.3,
    unit: "Ksh million lent by banks to the Personal and Household sector, December 2025",
    publisher: "Central Bank of Kenya",
    title: "Bank Supervision Annual Report 2025 — Table 18, Sectoral Distribution of Loans",
    url: "https://www.centralbank.go.ke/reports/bank-supervision-and-banking-sector-reports/",
    asOf: "2025-12-31",
    reviewBy: "2027-10-31",
    note: "27.1% of all bank lending, across 94.2% of all loan accounts (14,849,679 of 15,759,108).",
  },
  cbkHouseholdNplMillionKsh: {
    value: 114_045.7,
    unit: "Ksh million of that household lending non-performing, December 2025",
    publisher: "Central Bank of Kenya",
    title: "Bank Supervision Annual Report 2025 — Table 18, Sectoral Distribution of Loans",
    url: "https://www.centralbank.go.ke/reports/bank-supervision-and-banking-sector-reports/",
    asOf: "2025-12-31",
    reviewBy: "2027-10-31",
  },
  cbkSectorNplRatioPct: {
    value: 16.0,
    unit: "% of all bank loans non-performing (gross), December 2025",
    publisher: "Central Bank of Kenya",
    title: "Bank Supervision Annual Report 2025 — Table 20, Asset Quality",
    url: "https://www.centralbank.go.ke/reports/bank-supervision-and-banking-sector-reports/",
    asOf: "2025-12-31",
    reviewBy: "2027-10-31",
    note: "Ksh 696,931M of Ksh 4,347,164M. Down from 17.1% in December 2024.",
  },
  cbkDigitalCreditBillionKsh: {
    value: 110.1,
    unit: "Ksh billion outstanding with licensed digital credit providers, December 2025",
    publisher: "Central Bank of Kenya",
    title: "Bank Supervision Annual Report 2025 — Digital Credit Providers (§3.24)",
    url: "https://www.centralbank.go.ke/reports/bank-supervision-and-banking-sector-reports/",
    asOf: "2025-12-31",
    reviewBy: "2027-10-31",
    note: "Up 99.6% from Ksh 55.2bn in December 2024, while licensed lenders grew from 85 to 195.",
  },
  cbkDigitalCreditPriorBillionKsh: {
    value: 55.2,
    unit: "Ksh billion outstanding with licensed digital credit providers, December 2024",
    publisher: "Central Bank of Kenya",
    title: "Bank Supervision Annual Report 2025 — Digital Credit Providers (§3.24)",
    url: "https://www.centralbank.go.ke/reports/bank-supervision-and-banking-sector-reports/",
    asOf: "2024-12-31",
    reviewBy: "2027-10-31",
  },

  cbkDigitalCreditLoansMillions: {
    value: 6.74,
    unit: "million loans outstanding with licensed digital credit providers, December 2025",
    publisher: "Central Bank of Kenya",
    title: "Bank Supervision Annual Report 2025 — Digital Credit Providers (§3.24, Chart 16)",
    url: "https://www.centralbank.go.ke/reports/bank-supervision-and-banking-sector-reports/",
    asOf: "2025-12-31",
    reviewBy: "2027-10-31",
    note: "Up 71% from 3.9 million. Chart 16 gives the average loan as Ksh 16,341; 110.1bn / 6.74M reproduces it to within rounding.",
  },
  cbkDigitalLendersLicensed: {
    value: 195,
    unit: "digital credit providers licensed by CBK, December 2025",
    publisher: "Central Bank of Kenya",
    title: "Bank Supervision Annual Report 2025 — Structure of the Banking Sector (§1.1)",
    url: "https://www.centralbank.go.ke/reports/bank-supervision-and-banking-sector-reports/",
    asOf: "2025-12-31",
    reviewBy: "2027-10-31",
    note: "85 a year earlier (§3.24).",
  },
  cbkMobileMoneySubscriptionsMillions: {
    value: 51.4,
    unit: "million mobile money subscriptions, December 2025",
    publisher: "Central Bank of Kenya",
    title: "Bank Supervision Annual Report 2025 — Table 8, Mobile Transaction Data",
    url: "https://www.centralbank.go.ke/reports/bank-supervision-and-banking-sector-reports/",
    asOf: "2025-12-31",
    reviewBy: "2027-10-31",
    note: "Up from 42.3 million. CBK compiles Table 8 from Communications Authority sector statistics; subscriptions, not people.",
  },

  /* IMF World Economic Outlook — the forward-looking layer.
   *
   * Every other entry here is a measured outturn: a survey, a digest, a
   * quarterly report. These three are PROJECTIONS from the October 2026 WEO
   * (IMF DataMapper export supplied by the owner on 15 Oct 2026),
   * and they answer a different question — not "what did Kenya look like"
   * but "what does IMF staff expect". They exist because pages that project a
   * saver's money forward need growth, inflation and debt assumptions that
   * are dated, attributed and re-checked on the WEO's own April/October
   * cadence, rather than a house guess that drifts.
   *
   * Do NOT substitute these for the KNBS/CBK readings the rates feed carries.
   * The feed's headline is the measured year-on-year for a single month; the
   * 6.0% below is a calendar-2026 annual-AVERAGE projection. Different
   * question, different number, both correct. The 2026 growth figure likewise
   * coexists with the World Bank's 4.63% outturn estimate for 2025 — one is a
   * measurement of last year, the other a projection of this one. */
  imfWeoRealGdpGrowth2026Pct: {
    value: 4.5,
    unit: "% projected real GDP growth, calendar 2026",
    publisher: "International Monetary Fund",
    title: "World Economic Outlook, October 2026",
    url: "https://www.imf.org/external/datamapper/profile/KEN",
    asOf: "2026-10-15",
    // WEO is published in April and October; re-read after the April 2027 edition.
    reviewBy: "2027-05-31",
    note: "WEO subject NGDP_RPCH for Kenya; a projection, not an outturn. Unchanged from April; 4.6% estimated for 2025, 4.7% projected for 2027.",
  },

  imfWeoInflation2026Pct: {
    value: 6.0,
    unit: "% projected annual-average consumer price inflation, calendar 2026",
    publisher: "International Monetary Fund",
    title: "World Economic Outlook, October 2026",
    url: "https://www.imf.org/external/datamapper/profile/KEN",
    asOf: "2026-10-15",
    reviewBy: "2027-05-31",
    note: "WEO subject PCPIPCH; annual average, NOT a point-in-time y/y like the KNBS monthly print. Up from 5.9% in April and from 4.1% in 2025; the IMF projects 5.0% for 2027.",
  },

  imfWeoGrossDebtPctGdp2026: {
    value: 72.9,
    unit: "% of GDP, projected general government gross debt, calendar 2026",
    publisher: "International Monetary Fund",
    title: "World Economic Outlook, October 2026",
    url: "https://www.imf.org/external/datamapper/profile/KEN",
    asOf: "2026-10-15",
    reviewBy: "2027-05-31",
    note: "WEO subject GGXWDG_NGDP. Up from 71.6% in April; 2025 revised to 71.3% (was 69.3%). The IMF projects it rising to 74.4% by 2028, with the fiscal deficit near 6% of GDP throughout.",
  },
} as const satisfies Record<string, Figure>;

export type SourceKey = keyof typeof SOURCES;

/** The figure's number. Named so a caller cannot mistake it for the record. */
export function figure(key: SourceKey): number {
  return SOURCES[key].value;
}

/** A citation line, assembled from the record so it cannot drift from it. */
export function cite(key: SourceKey): string {
  const s = SOURCES[key];
  return `${s.publisher} — ${s.title}`;
}

/**
 * Average Fuliza borrowed per user over the year.
 *
 * This replaces a stated "average ticket of Ksh 254". That figure was per
 * TRANSACTION, and no source we hold gives a transaction count — so it could
 * not be checked and could not be recomputed. What the two figures we do cite
 * support is a per-user annual total, which is the division below, and which is
 * the more useful number anyway: it describes a year of somebody's borrowing
 * rather than one tap.
 */
export function fulizaPerUserKsh(): number {
  const trillions = figure("fulizaVolumeTrillionKsh");
  const users = figure("fulizaUsersMillions");
  return (trillions * 1e12) / (users * 1e6);
}

/**
 * Share of Kenyan bank deposits that sits in money market funds instead.
 *
 * Computed rather than stated. The page previously carried "(7%)" typed beside
 * two numbers that did not produce it, and both of those numbers were also
 * wrong — so the parenthesis was right by luck. From the corrected figures the
 * true share is 6.8%, which is close enough to make the point that the point
 * was never the problem.
 */
export function mmfShareOfDepositsPct(): number {
  const mmfTrillions = figure("mmfAumBillionKsh") / 1000;
  return (mmfTrillions / figure("bankDepositsTrillionKsh")) * 100;
}

/* ── Derived from the CBK Bank Supervision Annual Report 2025 ──────────────
 * Each of these is a division of two figures the report prints, so neither
 * half can be corrected without the result following it. */

/** Share of commercial-bank customer deposits, by value, that deposit insurance covers. */
export function cbkInsuredShareOfDepositsPct(): number {
  return (figure("cbkInsuredDepositsMillionKsh") / figure("cbkCustomerDepositsMillionKsh")) * 100;
}

/**
 * Non-performing share of lending to Personal and Household borrowers.
 *
 * The report states the sector-wide ratio (16.0%) but not this one; Table 18
 * gives both halves. It is the fact the coverage missed: the households that
 * hold 94% of loan accounts repay better than the sector as a whole.
 */
export function cbkHouseholdNplRatioPct(): number {
  return (figure("cbkHouseholdNplMillionKsh") / figure("cbkHouseholdGrossLoansMillionKsh")) * 100;
}

/** Growth in digital-credit-provider lending over 2025, in percent. */
export function cbkDigitalCreditGrowthPct(): number {
  return (figure("cbkDigitalCreditBillionKsh") / figure("cbkDigitalCreditPriorBillionKsh") - 1) * 100;
}

/** Average outstanding digital loan, Ksh — the book divided by the loan count. */
export function cbkAvgDigitalLoanKsh(): number {
  return (figure("cbkDigitalCreditBillionKsh") * 1e9) / (figure("cbkDigitalCreditLoansMillions") * 1e6);
}
