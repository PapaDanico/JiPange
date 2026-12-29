import { tbillRate } from "./rates-feed";
import { assumedMmfYield, MMF_SPREAD_OVER_TBILL_PCT } from "./mmf-assumption";

/**
 * Money market fund or Treasury bill — and how much the answer is worth.
 *
 * The obvious version of this comparison prints two net yields and declares a
 * winner. When this was written that would have said the MMF wins by 31 basis
 * points, and publishing it would have been irresponsible, because:
 *
 *     assumed MMF gross      10.30%   = 91-day bill + 1.00 assumed spread
 *     364-day bill gross      9.94%
 *     gap between the bills   0.63pp  (91-day 9.30 -> 364-day 9.94)
 *
 * The verdict rested entirely on a spread this project ASSUMES. That assumption
 * is worth 1.00pp; the answer it produced was worth 0.31pp. Move the assumption
 * by two thirds of itself and the winner changes. A confident ranking built on
 * that is a number pretending to be a fact.
 *
 * THE FIGURES ABOVE ARE NO LONGER THE MARKET, AND THAT IS THE POINT
 * ------------------------------------------------------------------
 * Mwangaza was pricing bills on a bank-discount basis when CBK prices them on
 * a true-discount basis, and correcting it on 30 July 2026 cut the 364-day
 * gross from 9.94% to about 9.02% while barely moving the 91-day.
 *
 * The example is kept rather than restated because it is the argument for the
 * THRESHOLD, not a claim about current rates: it shows what an assumption-led
 * verdict looks like.
 *
 * NOTHING HERE STATES WHERE THE COMPARISON CURRENTLY LANDS, DELIBERATELY.
 * This block used to, twice, and both sentences went false without anything
 * failing. It said the curve was "INVERTED in effective-annual terms — rolling
 * 91-day paper beats locking in for a year", and it said "the current gap is
 * 0.91pp against a 0.35pp threshold, so the card does now name a winner." By
 * the 3 September 2026 auction the 91-day rung had become the LOWEST-paying of
 * the three, and the gap had closed to about a hundredth of a point — inside
 * the threshold, so the card refuses a verdict. Two confident claims, both
 * backwards, in the file whose entire subject is not overstating what we know.
 *
 * The tripwire in mmf-vs-tbill.test.ts is what caught it, which is the only
 * reason to write a test that asserts today's market: not to specify it, but
 * so prose like this cannot quietly rot. Where the comparison lands is
 * computed below and rendered; it is not narrated here.
 *
 * So this returns the comparison AND the assumption's leverage over it, and the
 * card says plainly when the two are too close to separate on yield. When they
 * are, that is genuinely useful, because it moves the decision to the things
 * that are actually known: the lock-up and the minimum.
 *
 * WHAT IS ACTUALLY CERTAIN
 * ------------------------
 * Below the bill's minimum there is no comparison to make. A non-competitive
 * Treasury bill bid on DhowCSD cannot be less than Ksh 50,000, so under that
 * figure the MMF is not the better option — it is the only one. That fact needs
 * no assumption and is the single most useful thing to tell most readers.
 */

/** Withholding tax on interest, both instruments. Kenya, Income Tax Act. */
export const WHT_ON_INTEREST = 0.15;

/**
 * How far the assumed spread can move before the ranking flips.
 * Below this, the comparison is decided by an assumption rather than by data.
 */
export const SPREAD_CONFIDENCE_PP = 0.35;

export interface Comparison {
  /** Net of withholding tax, in percent. */
  mmfNetPct: number;
  billNetPct: number;
  billGrossPct: number;
  billTenorDays: number;
  billMinimumKES: number;
  /** mmfNet - billNet, in percentage points. Positive means the MMF is ahead. */
  edgePp: number;
  /**
   * The spread this comparison assumed, and the spread at which the two would
   * tie. The distance between them is how much the verdict is worth.
   */
  assumedSpreadPp: number;
  breakEvenSpreadPp: number;
  /** True when the edge is smaller than the assumption is reliable to. */
  tooCloseToCall: boolean;
}

/**
 * The whole decision, as one pure function of the gap.
 *
 * It lived inline in two places — a boolean in `compareAt` and a branch in
 * `verdictFor` — and could only be exercised through the published feed. That
 * made it untestable in the case that matters: with the assumed spread
 * corrected to zero the MMF *is* the 91-day bill, so every tenor the feed
 * publishes sits inside the threshold, and replacing the rule with a literal
 * `true` changed no observable behaviour and broke no test.
 *
 * A rule that cannot be shown to have two outcomes is indistinguishable from a
 * constant. Pulling it out gives it one home and lets both sides of the
 * boundary be asserted directly, instead of a test re-implementing it and then
 * checking its own copy.
 */
export type VerdictKind = "too-close" | "mmf-ahead" | "bill-ahead";

export function rankByEdge(edgePp: number): VerdictKind {
  if (Math.abs(edgePp) < SPREAD_CONFIDENCE_PP) return "too-close";
  return edgePp > 0 ? "mmf-ahead" : "bill-ahead";
}

export function compareAt(tenorDays: number): Comparison | null {
  const bill = tbillRate(tenorDays);
  const anchor = tbillRate(91);
  if (!bill || !anchor) return null;

  const mmfGrossPct = assumedMmfYield() * 100;
  const mmfNetPct = mmfGrossPct * (1 - WHT_ON_INTEREST);
  const billNetPct = bill.netEAY;

  /* The spread at which the two instruments tie.
   *
   * MMF gross is the 91-day bill plus the spread, so the MMF's NET equals this
   * bill's NET exactly when the spread closes the gap between the two bills.
   * Both are taxed at the same rate, so the tax cancels and the break-even is
   * simply the difference in gross yields. */
  const breakEvenSpreadPp = bill.grossEAY - anchor.grossEAY;

  const edgePp = mmfNetPct - billNetPct;
  return {
    mmfNetPct,
    billNetPct,
    billGrossPct: bill.grossEAY,
    billTenorDays: tenorDays,
    billMinimumKES: bill.minInvestmentKES ?? 50_000,
    edgePp,
    assumedSpreadPp: MMF_SPREAD_OVER_TBILL_PCT,
    breakEvenSpreadPp,
    tooCloseToCall: rankByEdge(edgePp) === "too-close",
  };
}

/**
 * What to tell a reader holding this much money.
 *
 * Ordered by how certain the reason is. The minimum is a rule; the lock-up is a
 * fact about the instrument; the yield is an estimate. A reader deserves the
 * certain reasons first, and most readers never need to reach the third.
 */
export type Verdict =
  | { kind: "below-minimum"; minimumKES: number }
  | { kind: "too-close"; comparison: Comparison }
  | { kind: "mmf-ahead"; comparison: Comparison }
  | { kind: "bill-ahead"; comparison: Comparison };

export function verdictFor(amountKES: number, tenorDays = 364): Verdict | null {
  const c = compareAt(tenorDays);
  if (!c) return null;
  if (amountKES > 0 && amountKES < c.billMinimumKES) {
    return { kind: "below-minimum", minimumKES: c.billMinimumKES };
  }
  return { kind: rankByEdge(c.edgePp), comparison: c };
}
