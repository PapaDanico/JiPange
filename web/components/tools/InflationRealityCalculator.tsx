"use client";

import { positiveAmount } from "@/lib/money";
import { useMemo } from "react";
import { inflateToFutureCost, inflationAdjust } from "@/lib/projections";
import { formatKES } from "@/lib/budget";
import { useStickyState, useScrollIntoView } from "@/lib/hooks";
import { inflationBaskets } from "@/lib/rates-feed";
import CalculatorDisclaimer from "./CalculatorDisclaimer";
import ExportCardButton from "./ExportCardButton";
import NumberField from "./NumberField";
import ResetLink from "./ResetLink";
import ProductLinks from "./ProductLinks";
import ResultCard from "./ResultCard";
import ShareResultButton from "./ShareResultButton";
import { MMF_AND_TBILL_LINKS } from "@/lib/affiliate-links";

type BasketMode = "historical" | "headline" | "core" | "nonCore";

const HISTORICAL_RATE_PCT = 6.5;

export default function InflationRealityCalculator() {
  const [salary, setSalary] = useStickyState("jipange:tool:inflation-reality:salary", "");
  const [years, setYears] = useStickyState("jipange:tool:inflation-reality:years", "5");
  const [basket, setBasket] = useStickyState<BasketMode>("jipange:tool:inflation-reality:basket", "historical");

  const baskets = useMemo(() => inflationBaskets(), []);

  const activeRate = useMemo(() => {
    if (!baskets || basket === "historical") {
      return {
        pct: HISTORICAL_RATE_PCT,
        note: "Kenya CPI historical average: 6.5% per annum — source: Kenya National Bureau of Statistics (KNBS).",
      };
    }
    if (basket === "core") {
      return {
        pct: baskets.core,
        note: `Core CPI (excluding food & fuel): ${baskets.core}% (${baskets.date}) — source: ${baskets.source}, via Mwangaza Yield.`,
      };
    }
    if (basket === "nonCore") {
      return {
        pct: baskets.nonCore,
        note: `Non-core CPI (food & energy heavy): ${baskets.nonCore}% (${baskets.date}) — source: ${baskets.source}, via Mwangaza Yield.`,
      };
    }
    return {
      pct: baskets.headline,
      note: `Headline CPI: ${baskets.headline}% (${baskets.date}) — source: ${baskets.source}, via Mwangaza Yield.`,
    };
  }, [basket, baskets]);

  const result = useMemo(() => {
    const salaryValue = positiveAmount(salary);
    const yearsValue = positiveAmount(years);
    if (salaryValue === null || yearsValue === null) return null;

    const rate = activeRate.pct / 100;
    const realValue = inflationAdjust(salaryValue, yearsValue, rate);
    const salaryNeeded = inflateToFutureCost(salaryValue, yearsValue, rate);
    const purchasingPowerLost = salaryNeeded - salaryValue;

    return { salaryValue, yearsValue, realValue, salaryNeeded, purchasingPowerLost };
  }, [salary, years, activeRate.pct]);

  const resultsRef = useScrollIntoView<HTMLDivElement>(result !== null);

  const isDirty = salary !== "" || years !== "5" || basket !== "historical";

  function handleReset() {
    setSalary("");
    setYears("5");
    setBasket("historical");
  }

  return (
    <div className="space-y-4">
      <NumberField
        id="salary"
        label="Current monthly salary (Ksh)"
        value={salary}
        onChange={setSalary}
        placeholder="e.g. 80000"
      />
      <NumberField
        id="years"
        label="Years ahead (1–20)"
        value={years}
        onChange={setYears}
        placeholder="e.g. 5"
      />
      {baskets && (
        <div>
          <p className="mb-1.5 text-sm font-medium text-ink-soft">Inflation basket</p>
          <div className="grid grid-cols-2 gap-1.5 rounded-lg border border-border bg-white p-1 sm:grid-cols-4">
            {([
              ["historical", `Avg (${HISTORICAL_RATE_PCT}%)`],
              ["headline", `Headline (${baskets.headline}%)`],
              ["core", `Core (${baskets.core}%)`],
              ["nonCore", `Food/Fuel (${baskets.nonCore}%)`],
            ] as const).map(([key, label]) => (
              <button
                key={key}
                type="button"
                aria-pressed={basket === key}
                onClick={() => setBasket(key)}
                className={`min-h-11 rounded-md px-2 text-xs font-medium transition-colors ${
                  basket === key
                    ? "bg-primary text-white"
                    : "text-ink-soft hover:bg-canvas"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
      <ResetLink show={isDirty} onReset={handleReset} />

      {result && (
        <>
          <div ref={resultsRef} className="animate-rise space-y-4" aria-live="polite">
            <ResultCard headline
              label="Your salary will feel like"
              value={formatKES(result.realValue)}
              sublabel={`At ${activeRate.pct}%/yr, in ${result.yearsValue} years your ${formatKES(result.salaryValue)} salary will only buy what ${formatKES(result.realValue)} buys today.`}
              tone="warning"
            />
            <ResultCard
              label="To maintain your standard of living, your salary needs to reach"
              value={formatKES(result.salaryNeeded)}
              tone="success"
            />
            <ResultCard
              label="The raise you need just to keep up"
              value={formatKES(result.purchasingPowerLost)}
            />
            <p className="text-xs text-ink-soft">{activeRate.note}</p>

            <CalculatorDisclaimer payroll={false} />

            <ShareResultButton
              message={`📉 *Inflation Reality Check* (${activeRate.pct}%/yr)\n\nIn ${result.yearsValue} year${result.yearsValue === 1 ? "" : "s"}, my ${formatKES(result.salaryValue)} salary will feel like ${formatKES(result.realValue)} today.\nTo keep up, I need my salary to reach ${formatKES(result.salaryNeeded)}.\n\nCalculate yours → jipangefinance.org/tools/inflation-reality`}
            />
          </div>
          <ExportCardButton containerRef={resultsRef} filename="inflation-reality" />
          <ProductLinks products={MMF_AND_TBILL_LINKS} heading="Outrun inflation with these instruments" />
          <p className="text-xs leading-relaxed text-ink-soft">
            See how inflation erodes long-term pensions and real T-bill returns using RBA survey evidence and exact
            Fisher arithmetic:{" "}
            <a
              href="https://mwangazayield.org/insights/retirement-in-real-terms/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-accent-ink underline underline-offset-2"
            >
              read the Kenyan pensions in real terms paper on Mwangaza Yield
            </a>
            .
          </p>
        </>
      )}
    </div>
  );
}
