import snapshot from "./rates-snapshot.json";

/**
 * Rates published by Mwangaza Yield, our sister tool.
 *
 * WHY WE DO NOT COMPUTE THESE OURSELVES
 * -------------------------------------
 * CBK quotes Treasury bills as a rate that is neither the return nor close to
 * it. A 91-day bill quoted at 8.7882% can be rolled four times a year, so the
 * true gross yield is 9.08% — and 15% withholding tax then pulls the net to
 * 7.68%. Multiplying capital by 0.0879 is wrong twice in opposite directions
 * and lands roughly 1.1 percentage points high.
 *
 * Those figures were themselves wrong until 30 July 2026, on the pricing
 * convention rather than the arithmetic: the quote is a simple yield on the
 * price paid, not a discount on face value, and treating it as the latter
 * overstated every bill yield — by 84bps at 364 days. Which is the argument
 * for this file, made against the file itself. One side derives the answer and
 * publishes it; when that side is wrong, it is wrong in one place and corrected
 * in one place.
 *
 * This file exists because we were doing precisely that. The DhowCSD ladder
 * held three hardcoded quoted rates and projected income straight from them,
 * overstating a Ksh 300,000 ladder by about Ksh 2,300 a year. The temptation
 * was to port the formula. We didn't: two copies of a convention drift, and
 * the copy that drifts is never the one that gets corrected. Mwangaza Yield
 * derives these conventions from CBK data and verifies them against real
 * broker contract notes, so it publishes the answer and we read it.
 *
 * WHY A COMMITTED SNAPSHOT RATHER THAN A LIVE FETCH
 * -------------------------------------------------
 * A calculator that waits on someone else's server is a calculator that fails
 * when they deploy. The snapshot below is refreshed by scripts/sync-rates.mjs
 * in CI, so the figures move daily while the app itself has no runtime
 * dependency, works offline, and renders instantly. It also means the rate a
 * user saw is in version control — when someone asks why a number changed,
 * the answer is a diff.
 *
 * Freshness is surfaced, never assumed: `isStale()` drives the notice in the
 * UI, because a rate quoted without its date is how a stale figure becomes a
 * confident wrong claim.
 *
 * Source: https://mwangazayield.org/data/rates.json — contract documented at
 * https://mwangazayield.org/data/RATES-FEED.md
 *
 * That link used to point at the GitHub repo, from this PUBLIC file into a
 * PRIVATE one, so every outside reader of the feed hit a 404 on the document
 * describing it. The contract is now served beside the feed, under the same
 * CORS headers, and is reachable by anyone who can reach the data.
 */

/** The only schema this reader understands. A bump means stop, not guess. */
export const SUPPORTED_SCHEMA = 1;

/** Past this, the UI says the figures are old rather than quoting them plainly. */
export const STALE_AFTER_DAYS = 14;

/**
 * How the publisher says a figure arrived (Mwangaza's recorded `via`). Optional
 * and validated at sync time against scripts/route-field.mjs, which a test keeps
 * equal to this union. ABSENT means unknown: never default it, never infer it
 * from `source`, and show nothing rather than a guess.
 */
export type RateRoute = "supplied-document" | "search-corroborated" | "imf-weo" | "cbk-home";

export interface TBillRate {
  tenorDays: number;
  /** CBK's published quote. NOT a return — see netEAY. */
  quotedDiscountRate: number;
  /** Effective annual yield before tax. */
  grossEAY: number;
  /** What you actually keep, after 15% withholding tax. Project income from this. */
  netEAY: number;
  whtRate: number;
  pricePer100: number;
  auctionDate: string;
  nextAuctionDate: string | null;
  minInvestmentKES: number | null;
  source: string | null;
  via?: RateRoute;
}

export interface MacroReading {
  value: number;
  unit: string;
  date: string;
  source: string;
  /**
   * True when this is a STAND-IN, not the primary source.
   *
   * KNBS publishes Kenya's official CPI. When it cannot be reached, Mwangaza
   * falls back to CBK, which republishes the same headline figure — a sound
   * substitution, and one the reader is entitled to know about.
   *
   * Mwangaza's own scraper is explicit about why this is a separate field:
   * "`fallback` is carried as its own field rather than smuggled into the
   * source string: the UI cannot branch on prose, and 'CBK (KNBS unavailable)'
   * was being rendered as though it were an ordinary citation."
   *
   * The feed has always carried it. This interface never declared it, so
   * JiPange rendered exactly the citation that warning describes — while
   * Mwangaza, reading the same field, told the reader it was a stand-in. Two
   * products, one number, one of them disclosing.
   */
  fallback?: boolean;
  via?: RateRoute;
}

/**
 * A bond-yield band, bucketed by REMAINING term at the auction date.
 *
 * Mwangaza buckets by remaining term rather than by the tenor in the issue
 * code, because most recent auctions are re-openings whose label overstates
 * how long the paper actually has left to run.
 *
 * `medianClearingRate` is null when too few auctions fell in the band to quote
 * one. That is a deliberate refusal rather than missing data, so a caller must
 * skip the band rather than borrow a neighbour's figure.
 */
export interface BondBand {
  label: string;
  fromYears: number;
  toYears: number;
  auctions: number;
  medianClearingRate: number | null;
  lowClearingRate: number | null;
  highClearingRate: number | null;
  latestAuctionDate: string | null;
}

export interface RatesFeed {
  schema: number;
  generatedAt: string;
  publisher: string;
  tbills: TBillRate[];
  macro: {
    centralBankRate: MacroReading | null;
    inflation: MacroReading | null;
    /* OPTIONAL, and optional on purpose. Mwangaza added these after schema 1
     * shipped, so a snapshot synced before that change carries neither and the
     * schema did not move — which is the contract working as documented. Every
     * reader below therefore has to cope with their absence rather than assume
     * a fresh sync. */
    inflationCore?: MacroReading | null;
    inflationNonCore?: MacroReading | null;
    usdKes: MacroReading | null;
  };
  /* Published by Mwangaza since the feed's first release, but missing from
   * this interface until something needed it — so any reader wanting a bond
   * yield had to reach past the type. Declared here rather than cast at the
   * call site: a shape asserted in one consumer is a shape nothing checks.
   * Optional, because a snapshot generated before the field existed is still
   * valid under schema 1. */
  bondAuctionBenchmarks?: {
    windowDays: number;
    minSample: number;
    bands: BondBand[];
  };
}

const feed = snapshot as unknown as RatesFeed;

/**
 * A schema we don't know is not a rate we can read. Fail loudly at module load
 * rather than quietly rendering fields that may have changed meaning.
 */
if (feed.schema !== SUPPORTED_SCHEMA) {
  throw new Error(
    `rates-snapshot.json declares schema ${feed.schema}; this build understands ${SUPPORTED_SCHEMA}. ` +
      `Re-run scripts/sync-rates.mjs and update lib/rates-feed.ts together.`,
  );
}

export const RATES = feed;

/** The 91/182/364-day bills, shortest first. */
export const TBILL_RATES: TBillRate[] = [...feed.tbills].sort((a, b) => a.tenorDays - b.tenorDays);

export function tbillRate(tenorDays: number): TBillRate | null {
  return TBILL_RATES.find((r) => r.tenorDays === tenorDays) ?? null;
}

/** When the underlying CBK figures were last refreshed. */
export function generatedOn(): Date {
  return new Date(feed.generatedAt);
}

export function daysSinceRefresh(now: Date = new Date()): number {
  return Math.floor((now.getTime() - generatedOn().getTime()) / 86_400_000);
}

export function isStale(now: Date = new Date()): boolean {
  return daysSinceRefresh(now) > STALE_AFTER_DAYS;
}

/**
 * The published inflation rate, as a fraction (0.0641, not 6.41).
 *
 * Three different figures used to be hardcoded across this app — 6.7% in the
 * journey funnel, 6.4% in the FIRE calculator, 6.5% in the projection engine —
 * and each was rendered to the reader as "inflation runs at X%". A reader who
 * visited two pages was told two different things about the same month, and
 * none of the three was sourced or dated.
 *
 * All three predate this feed. Inflation is not a house assumption: it is a
 * published figure with a date and a publisher, and the feed already carries
 * it. Same argument as the T-bill rates above — the side that tracks the
 * number publishes it, and we read it.
 *
 * Throws if it is missing. A financial app that quietly substitutes a
 * plausible inflation rate for a real one is worse than a build that fails.
 */
export function currentInflation(): number {
  const reading = feed.macro.inflation;
  if (!reading || !Number.isFinite(reading.value)) {
    throw new Error(
      "rates-snapshot.json carries no inflation reading. Re-run scripts/sync-rates.mjs; " +
        "do not substitute an estimate.",
    );
  }
  return reading.value / 100;
}

/** e.g. "KNBS CPI, 25 Jul 2026". Shown wherever the inflation rate is quoted. */
export function inflationAttribution(): string {
  const r = feed.macro.inflation;
  if (!r) return "no published reading";
  const when = new Date(r.date).toLocaleDateString("en-KE", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  /* The stand-in is named, not implied.
   *
   * This figure is load-bearing: the real-yield board, the planning-rate
   * premise check and the early-start multiple all deflate by it. A reader
   * weighing whether to trust a real return should know whether the inflation
   * behind it came from the body that publishes it or from a substitute. */
  const via = r.fallback
    ? `${r.source} standing in for KNBS, which publishes the official CPI but could not be reached`
    : r.source;
  return `${via}, ${when}, via Mwangaza Yield`;
}

/**
 * The core / non-core inflation split, or null when the snapshot predates it.
 *
 * WHY THIS APP IN PARTICULAR NEEDS IT
 *
 * Every plan here is deflated by the HEADLINE rate, and the retirement planner
 * compounds that assumption over thirty years. The headline is a weighted
 * average of two baskets that are not moving together: KNBS put core at 3.2%
 * and non-core — food and energy, about a fifth of the basket — at 15.0% in
 * July 2026.
 *
 * A household whose spending is mostly food and transport is therefore not
 * experiencing the headline rate, and the real return this app shows them is
 * overstated. Over one year that is a rounding error; over a thirty-year
 * retirement plan it is the difference between arriving and not.
 *
 * NULL RATHER THAN A GUESS, AND NULL RATHER THAN HALF
 *
 * Returns null when either leg is missing, for the same reason Mwangaza does:
 * "core inflation is 3.2%" without the other number beside it reads as
 * reassurance, and it is the half a reader would most like to believe. Null is
 * also the honest state for a snapshot synced before these fields existed —
 * the caveat simply does not render, rather than rendering with a made-up
 * number.
 */
export interface InflationBaskets {
  headline: number;
  core: number;
  nonCore: number;
  date: string;
  source: string;
}

export function inflationBaskets(): InflationBaskets | null {
  const headline = feed.macro.inflation;
  const core = feed.macro.inflationCore;
  const nonCore = feed.macro.inflationNonCore;
  if (!headline || !core || !nonCore) return null;
  if (![headline.value, core.value, nonCore.value].every((v) => Number.isFinite(v))) return null;
  /* Readings from different months would make the comparison meaningless. */
  if (core.date !== nonCore.date) return null;
  return {
    headline: headline.value,
    core: core.value,
    nonCore: nonCore.value,
    date: core.date,
    source: core.source,
  };
}

/**
 * The reader-facing words for each route. Same labels as Mwangaza's route badge
 * so the two products say the same thing about the same figure. `primary` is
 * true when the figure was read from the publisher's own document.
 */
export const ROUTE_LABELS: Record<RateRoute, { label: string; detail: string; primary: boolean }> = {
  "supplied-document": {
    label: "Official notice",
    detail: "Transcribed from the publisher's own document and cross-checked against figures already held.",
    primary: true,
  },
  "search-corroborated": {
    label: "Corroborated",
    detail: "Not read from the primary document: agreed across independent reports and reconciled arithmetically.",
    primary: false,
  },
  "imf-weo": {
    label: "IMF",
    detail: "IMF World Economic Outlook series, corroborated against independent reports of the same vintage.",
    primary: true,
  },
  "cbk-home": {
    label: "CBK site",
    detail: "Read from the Central Bank of Kenya's published figures.",
    primary: true,
  },
};

/**
 * How the newest T-bill figures arrived, or null when the publisher did not
 * say. Absent or unrecognised is null: the badge then shows nothing, never a
 * guess. Uses the same row `attribution()` dates, so the two always agree.
 */
export function tbillRoute(): { label: string; detail: string; primary: boolean } | null {
  const via = TBILL_RATES[0]?.via;
  return via && Object.hasOwn(ROUTE_LABELS, via) ? ROUTE_LABELS[via] : null;
}

/** e.g. "CBK auction of 16 Jul 2026". Always shown next to a rate. */
export function attribution(): string {
  const auction = TBILL_RATES[0]?.auctionDate;
  const when = auction
    ? new Date(auction).toLocaleDateString("en-KE", { day: "numeric", month: "short", year: "numeric" })
    : "the latest CBK auction";
  return `CBK auction of ${when}, via Mwangaza Yield`;
}

/**
 * The tenor with the highest NET yield, derived rather than assumed.
 *
 * The shape of the bill curve is a market fact that changes, and this app has
 * already been caught stating it as a constant: a ladder preset shipped the
 * hint "the 364-day rung, which pays most" for as long as that happened to be
 * true, and kept shipping it after Mwangaza's 30 July 2026 pricing correction
 * dropped the one-year bill below both shorter rungs. A one-year bill is
 * bought once; a 91-day bill is rolled four times and compounds. Nothing about
 * "longer" implies "pays more", and on 20 Aug 2026 the best-paying rung is the
 * 182-day one.
 *
 * So no copy anywhere names a best-paying tenor in prose. It asks here, and
 * the answer moves when the snapshot does — the same argument this file makes
 * about the rates themselves, applied to a claim ABOUT them.
 */
export function bestPayingTenor(): TBillRate {
  return TBILL_RATES.reduce((best, r) => (r.netEAY > best.netEAY ? r : best));
}

/** Next scheduled CBK T-bill auction date from the snapshot, or null if absent. */
export function nextAuctionDate(): string | null {
  return TBILL_RATES.find((r) => Boolean(r.nextAuctionDate))?.nextAuctionDate ?? null;
}

/** Recent Treasury bond auction bands (bucketed by remaining term) with enough auctions to quote. */
export function bondAuctionBands(): { windowDays: number; bands: BondBand[] } | null {
  const raw = feed.bondAuctionBenchmarks;
  if (!raw || !Array.isArray(raw.bands)) return null;
  const bands = raw.bands.filter((b) => typeof b.medianClearingRate === "number" && b.auctions > 0);
  return bands.length > 0 ? { windowDays: raw.windowDays, bands } : null;
}
