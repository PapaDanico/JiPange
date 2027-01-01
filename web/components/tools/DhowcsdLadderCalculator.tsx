"use client";

import CrossAppHandoffCard from "./CrossAppHandoffCard";

import { amountOrZero } from "@/lib/money";
import RouteBadge from "@/components/data/RouteBadge";
import { useMemo } from "react";
import {
  BANK_SAVINGS_BASELINE,
  DHOWCSD_BILL_MINIMUM,
  DHOWCSD_MINIMUM,
  EVEN_WEIGHTS,
  dhowcsdLadder,
  type TenorWeights,
} from "@/lib/market-2026";
import { formatKES } from "@/lib/budget";
import { useStickyState, useScrollIntoView } from "@/lib/hooks";
import CalculatorDisclaimer from "./CalculatorDisclaimer";
import ExportCardButton from "./ExportCardButton";
import NumberField from "./NumberField";
import ProductLinks from "./ProductLinks";
import ResetLink from "./ResetLink";
import ResultCard from "./ResultCard";
import ShareResultButton from "./ShareResultButton";
import { TBILL_LINKS, MMF_LINKS } from "@/lib/affiliate-links";
import { verdictFor } from "@/lib/mmf-vs-tbill";
import { attribution, bestPayingTenor, bondAuctionBands, daysSinceRefresh, isStale, nextAuctionDate } from "@/lib/rates-feed";

/**
 * DhowCSD T-Bill laddering: capital split evenly across the 91/182/364-day
 * tenors so a tranche matures every quarter while the blend beats bank savings.
 *
 * Every figure shown is NET of the 15% withholding tax, and the card makes the
 * gap between CBK's quote and that net figure explicit. It used to project
 * income from the quoted discount rate, which flattered the ladder by about
 * 0.8 percentage points — see lib/rates-feed.ts. Showing the three numbers
 * side by side is better than silently fixing one of them: the gap is the
 * single most useful thing a first-time bidder can learn here.
 */
/**
 * Named for the question a reader is answering, not for the split.
 *
 * "60/20/20" tells somebody nothing about whether it suits them. "I may need
 * this in a hurry" does, and the weights follow from it.
 */
const TENORS = [91, 182, 364] as const;

/**
 * Which rung actually pays most today, read from the feed rather than stated.
 *
 * The hint on the "locked away for a year" preset used to read "the 364-day
 * rung, which pays most". That was true when it was written and false by the
 * time a reader saw it: a one-year bill is bought once, a 91-day bill is
 * rolled four times and compounds, and since Mwangaza's 30 July 2026 pricing
 * correction the longest rung has not been the best-paying one. The tool was
 * telling somebody placing real money to lock up for a year to earn less.
 *
 * A claim about the curve is as perishable as the curve. This one is derived,
 * so it cannot outlive the snapshot it came from.
 */
const BEST_PAYING = bestPayingTenor();
const LONGEST_IS_BEST_PAYING = BEST_PAYING.tenorDays === 364;
const BOND_BANDS = bondAuctionBands();

const PRESETS: { id: string; label: string; hint: string; weights: TenorWeights }[] = [
  { id: "even", label: "Even ladder", hint: "A third in each — steady quarterly maturities", weights: { 91: 1, 182: 1, 364: 1 } },
  { id: "liquid", label: "I may need it soon", hint: "Weighted to the 91-day rung", weights: { 91: 3, 182: 1, 364: 1 } },
  { id: "yield", label: "Locked away for a year", hint: `Weighted to the 364-day rung — the longest lock${LONGEST_IS_BEST_PAYING ? ", and currently the best-paying" : `, though the ${BEST_PAYING.tenorDays}-day rung currently pays more`}`, weights: { 91: 1, 182: 1, 364: 3 } },
  { id: "single", label: "One tenor only", hint: "All of it in the 364-day bill", weights: { 91: 0, 182: 0, 364: 1 } },
];

export default function DhowcsdLadderCalculator() {
  const [capital, setCapital] = useStickyState("jipange:tool:dhowcsd:capital", "");
  /**
   * How the reader wants capital split across the three tenors.
   *
   * Equal thirds is a reasonable default and a poor answer to most real
   * questions: a deposit you might need in a hurry belongs mostly in the
   * 91-day rung, and a bonus parked for a year belongs mostly in the 364-day
   * one — for the certainty of the lock, which is not the same as the best
   * yield and currently is not it. Forcing thirds on both was the tool deciding a
   * trade-off that is the reader's to make.
   *
   * Sticky, like the capital field — somebody who has told us they want a
   * liquidity-heavy ladder should not have to say it twice.
   */
  const [weights, setWeights] = useStickyState<TenorWeights>(
    "jipange:tool:dhowcsd:weights",
    EVEN_WEIGHTS,
  );

  const parsed = useMemo(() => amountOrZero(capital), [capital]);
  // A single bill is buyable well below the three-rung ladder minimum, and a
  // reader who has weighted everything into one tenor is entitled to see it.
  // Gating on the full ladder minimum hid a plan they could actually place.
  const belowMinimum = parsed > 0 && parsed < DHOWCSD_BILL_MINIMUM;
  // Against the 364-day bill: the longest lock the ladder builds, and so the
  // hardest case for a fund that pays out in a day.
  const crossover = verdictFor(parsed, 364);
  const ladder = useMemo(
    () => (parsed >= DHOWCSD_BILL_MINIMUM ? dhowcsdLadder(parsed, weights) : null),
    [parsed, weights],
  );

  const resultsRef = useScrollIntoView<HTMLDivElement>(ladder !== null);

  return (
    <div className="space-y-4">
      <NumberField
        id="ladderCapital"
        label="Capital to allocate (Ksh)"
        value={capital}
        onChange={setCapital}
        placeholder={`Minimum ${DHOWCSD_MINIMUM.toLocaleString("en-KE")}`}
      />
      <ResetLink
        show={Boolean(capital)}
        onReset={() => {
          setCapital("");
          setWeights(EVEN_WEIGHTS);
        }}
      />

      {/* Allocation. Shown before the result because it changes it, and a
          control that only appears after an answer reads as a correction. */}
      <fieldset className="rounded-2xl border border-border bg-white p-4">
        <legend className="px-1 text-sm font-semibold text-accent-ink">
          How should it be split?
        </legend>
        <div className="mt-1 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {PRESETS.map((preset) => {
            const active = TENORS.every((d) => (weights[d] ?? 0) === preset.weights[d]);
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => setWeights(preset.weights)}
                aria-pressed={active}
                className={`rounded-xl border px-3 py-2.5 text-left transition-colors ${
                  active
                    ? "border-primary bg-primary/[0.06]"
                    : "border-border hover:bg-canvas"
                }`}
              >
                <span className="block text-sm font-medium text-ink">{preset.label}</span>
                <span className="mt-0.5 block text-xs leading-snug text-ink-soft">
                  {preset.hint}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 space-y-3">
          <p className="text-xs text-ink-soft">
            Or set the weights yourself. These are shares, not shillings — drag one to zero to
            drop that tenor entirely.
          </p>
          {TENORS.map((days) => {
            const total = TENORS.reduce((sum, d) => sum + (weights[d] ?? 0), 0);
            const share = total > 0 ? ((weights[days] ?? 0) / total) * 100 : 0;
            return (
              <div key={days}>
                <label
                  htmlFor={`weight-${days}`}
                  className="flex items-baseline justify-between text-xs font-medium text-ink-soft"
                >
                  <span>{days}-day</span>
                  <span className="tabular-nums text-accent-ink">{share.toFixed(0)}%</span>
                </label>
                <input
                  id={`weight-${days}`}
                  type="range"
                  min={0}
                  max={10}
                  step={1}
                  value={weights[days] ?? 0}
                  onChange={(e) =>
                    setWeights({ ...weights, [days]: Number(e.target.value) })
                  }
                  className="mt-1 h-11 w-full cursor-pointer accent-primary"
                />
              </div>
            );
          })}
        </div>
      </fieldset>
      {belowMinimum && (
        <div className="space-y-3">
          <p className="text-sm text-danger">
            A single T-Bill bid starts at {formatKES(DHOWCSD_BILL_MINIMUM)}, and this ladder holds
            three of them — so {formatKES(DHOWCSD_MINIMUM)} is the least that builds the full
            structure. Park smaller amounts in an MMF, or bid one tenor at a time, until you cross
            the threshold.
          </p>
          <ProductLinks
            products={MMF_LINKS.slice(0, 2)}
            heading={`MMFs to park in while building to ${formatKES(DHOWCSD_BILL_MINIMUM)}`}
          />
        </div>
      )}

      {/* THE QUESTION THIS TOOL RAISES AND NEVER ANSWERED.
          A reader here is deciding between locking money in bills and leaving
          it in a fund. The tool told them to "park smaller amounts in an MMF"
          without ever saying which pays more — and the honest answer today is
          that nobody can tell them, because the gap is smaller than the
          assumption underneath it. Saying so is more useful than a ranking. */}
      {crossover && (
        <div className="rounded-xl border border-line bg-surface-sub p-4 text-sm">
          <p className="font-semibold text-ink">MMF or T-Bill?</p>
          {crossover.kind === "below-minimum" ? (
            <p className="mt-1 leading-relaxed text-ink-soft">
              At this amount there is no choice to weigh. A Treasury bill cannot be bought for
              less than <strong>{formatKES(crossover.minimumKES)}</strong>, so a money market fund
              is not the better option — it is the only one. No yield estimate is involved in
              that.
            </p>
          ) : crossover.kind === "too-close" ? (
            <p className="mt-1 leading-relaxed text-ink-soft">
              Too close to call on yield, and worth knowing why. A fund holds Treasury bills, so
              its return is the short bill plus a thin spread — we assume{" "}
              <strong>{crossover.comparison.assumedSpreadPp.toFixed(2)}pp</strong>. That assumption
              is bigger than the{" "}
              <strong>{Math.abs(crossover.comparison.edgePp).toFixed(2)}pp</strong> difference it
              produces, and the two would tie at a spread of{" "}
              <strong>{crossover.comparison.breakEvenSpreadPp.toFixed(2)}pp</strong>. Decide on the
              things that are certain instead: the bill locks your money for{" "}
              {crossover.comparison.billTenorDays} days, the fund pays out in about a day.
            </p>
          ) : (
            <p className="mt-1 leading-relaxed text-ink-soft">
              On current rates the{" "}
              {crossover.kind === "mmf-ahead" ? "fund" : `${crossover.comparison.billTenorDays}-day bill`}{" "}
              is ahead by{" "}
              <strong>{Math.abs(crossover.comparison.edgePp).toFixed(2)}pp</strong> after
              withholding tax — but the fund side rests on an assumed spread of{" "}
              {crossover.comparison.assumedSpreadPp.toFixed(2)}pp, and the two tie at{" "}
              {crossover.comparison.breakEvenSpreadPp.toFixed(2)}pp.
            </p>
          )}
        </div>
      )}

      {ladder && ladder.buckets.length === 0 && (
        <p className="text-sm text-danger">
          {TENORS.every((d) => (weights[d] ?? 0) === 0)
            ? "Every tenor is weighted to zero — give at least one of them a share."
            : `At this split no single rung reaches the ${formatKES(DHOWCSD_BILL_MINIMUM)} minimum for one bill. Raise the amount, or put more weight on fewer tenors.`}
        </p>
      )}

      {ladder && ladder.buckets.length > 0 && (
        <>
        <div ref={resultsRef} className="animate-rise space-y-4" aria-live="polite">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {ladder.buckets.map((bucket) => (
              <div key={bucket.days} className="rounded-2xl border border-border bg-white p-4">
                <p className="text-sm font-semibold text-accent-ink">
                  {bucket.days}-day
                </p>
                <p className="mt-0.5 text-sm font-semibold text-primary">{bucket.label}</p>
                <p className="mt-2 text-lg font-semibold text-ink">
                  {formatKES(bucket.allocation)}
                </p>
                <p className="text-xs text-ink-soft">
                  at {(bucket.yieldRate * 100).toFixed(2)}% net →{" "}
                  <span className="font-medium text-success">
                    +{formatKES(bucket.annualYieldKes)}/yr
                  </span>
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink-soft/80">
                  CBK quotes {(bucket.quotedRate * 100).toFixed(2)}%; that is a discount rate worth{" "}
                  {(bucket.grossRate * 100).toFixed(2)}% before tax.
                </p>
              </div>
            ))}
          </div>

          <ResultCard headline
            label={`Blended ladder yield: ${(ladder.blendedYield * 100).toFixed(2)}% p.a. net of tax`}
            value={`${ladder.advantageKes >= 0 ? "+" : ""}${formatKES(ladder.advantageKes)}/yr`}
            sublabel={`vs the same ${formatKES(parsed)} at the average bank deposit rate, ${(BANK_SAVINGS_BASELINE * 100).toFixed(2)}% after tax: ${formatKES(ladder.ladderAnnualKes)} vs ${formatKES(ladder.bankAnnualKes)} a year — and a tranche matures every ~13 weeks for liquidity.`}
            tone={ladder.advantageKes >= 0 ? "success" : "warning"}
          />

          {ladder.unallocatedKes > 0 && (
            <p className="text-xs text-ink-soft">
              <strong className="text-ink">{formatKES(ladder.unallocatedKes)}</strong> is left
              unplaced: CBK bids go in Ksh 50,000 steps from a {formatKES(DHOWCSD_BILL_MINIMUM)}{" "}
              minimum, so each rung is rounded down to an amount you could actually bid. Keep it
              liquid, or nudge the amount up to absorb it.
            </p>
          )}

          <div className="rounded-2xl border border-border bg-accent-soft/40 p-4">
            <p className="text-sm font-semibold text-accent-ink">
              Why these differ from the rate you saw advertised
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">
              CBK quotes T-Bills as a <strong>discount rate</strong>, which is not what you earn.
              You pay less than face value, so the discount is earned on a smaller outlay and the
              true yield is <em>higher</em> than the quote — then 15% withholding tax pulls it
              back <em>below</em> the quote. Every figure above is the net, after tax. Rates come
              from the {attribution()}, and reset at each auction. <RouteBadge />
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-soft">
              Where that tax comes from, and what the Central Bank deducts on bonds:{" "}
              <a
                href="https://mwangazayield.org/insights/withholding-tax/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent-ink underline underline-offset-2"
              >
                read the research paper on Mwangaza Yield
              </a>
              . To see what bills and money funds pay after tax and inflation, there is{" "}
              <a
                href="https://mwangazayield.org/insights/what-you-really-earn/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent-ink underline underline-offset-2"
              >
                a second paper
              </a>
              , and{" "}
              <a
                href="https://mwangazayield.org/insights/bond-auctions-2026/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent-ink underline underline-offset-2"
              >
                a review of every 2026 Treasury bond auction
              </a>{" "}
              for what longer money paid. For deeper market context, see{" "}
              <a
                href="https://mwangazayield.org/insights/yield-curve-regimes/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent-ink underline underline-offset-2"
              >
                yield curve regimes (2008–2026)
              </a>{" "}
              and{" "}
              <a
                href="https://mwangazayield.org/insights/auction-microstructure/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent-ink underline underline-offset-2"
              >
                auction demand regimes &amp; net IFB spreads
              </a>
              .
            </p>
          </div>

          {BOND_BANDS && (
            <div className="rounded-2xl border border-border bg-white p-4">
              <p className="text-sm font-semibold text-ink">
                Looking past 1 year? Recent Treasury bond auctions
              </p>
              <p className="mt-1 text-xs text-ink-soft">
                Median gross clearing rates by remaining term over the last {BOND_BANDS.windowDays}{" "}
                days (FXD bonds lose 10–15% WHT on coupons; IFBs are 0%).
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {BOND_BANDS.bands.map((b) => (
                  <div key={b.label} className="rounded-xl bg-canvas p-2.5 text-center">
                    <p className="text-xs font-medium text-ink-soft">{b.label}</p>
                    <p className="mt-0.5 text-base font-semibold text-primary">
                      {b.medianClearingRate!.toFixed(2)}%
                    </p>
                    <p className="text-[11px] text-faint">
                      {b.auctions} auction{b.auctions === 1 ? "" : "s"}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <CrossAppHandoffCard
            title="Build a multi-year bond ladder with recent CBK issues"
            description="Step past 1-year T-bills to compare FXD &amp; tax-free IFB ladders, coupon calendars, and after-tax cash flows."
            href={parsed > 0 ? `https://mwangazayield.org/ladder/?capital=${Math.round(parsed)}` : "https://mwangazayield.org/ladder/"}
            ctaLabel="Open bond ladder"
            secondaryHref="https://mwangazayield.org/tbills/"
            secondaryLabel="T-bill rates"
          />

          <CalculatorDisclaimer payroll={false}
            extraNotes={[
              isStale()
                ? `These rates were last refreshed ${daysSinceRefresh()} days ago — check the current CBK auction before bidding.`
                : "Rates reset at each weekly CBK auction; yours will differ.",
              ...(nextAuctionDate()
                ? [`Next scheduled CBK T-bill auction: ${nextAuctionDate()}.`]
                : []),
              "Yields shown are net of 15% withholding tax.",
            ]}
          />
          <ProductLinks
            products={TBILL_LINKS}
            heading="Register on DhowCSD to start bidding"
          />

          <ShareResultButton
            message={`🏦 *My DhowCSD T-Bill Ladder*\n\n${formatKES(parsed)} across ${ladder.buckets.map((b) => b.days + "d").join("/")} T-Bills earns ~${formatKES(ladder.ladderAnnualKes)}/yr (${(ladder.blendedYield * 100).toFixed(2)}% blended, net of tax) — ${ladder.advantageKes >= 0 ? `${formatKES(ladder.advantageKes)} more` : `${formatKES(-ladder.advantageKes)} less`} than the average bank deposit after tax, with quarterly liquidity.\n\nBuild yours → jipangefinance.org/tools/dhowcsd`}
          />
        </div>
        <ExportCardButton containerRef={resultsRef} filename="dhowcsd-ladder" />
        </>
      )}
    </div>
  );
}
