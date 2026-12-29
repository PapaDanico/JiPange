import { describe, expect, it } from "vitest";
import { calculateDebtStack } from "../debt";
import { planKenyanRetirement } from "../retirement-kenya";
import { futureValueWithStepUp } from "../projections";
import { calculateChamaInvestment, calculateMerryGoRound } from "../chama";
import { calculateLandPurchase } from "../land";
import { calculateShaHealth } from "../sha";
import { nextAuctionDate } from "../rates-feed";

describe("audit sweep regression tests", () => {
  it("preserves original monthlyRatePct and aprPct in calculateDebtStack when settlementFee > 0", () => {
    const res = calculateDebtStack(
      [{ id: "1", name: "Digital loan", balance: 10_000, monthlyRatePct: 5, settlementFee: 500 }],
      4_000,
    );
    expect(res).not.toBeNull();
    const loan = res!.loans[0];
    expect(loan.monthlyRatePct).toBeCloseTo(5, 6);
    expect(loan.aprPct).toBeCloseTo(79.6, 1);
    expect(loan.settlementFeePaid).toBe(500);
  });

  it("bounds planningHorizonAge and insane escalation rates in planKenyanRetirement", () => {
    const res = planKenyanRetirement({
      currentAge: 35,
      retirementAge: 60,
      planningHorizonAge: 1_000_000,
      currentMonthlyExpenses: 50_000,
      currentMonthlyMedical: 5_000,
      medicalRealEscalation: 500,
      livingRealDecline: 500,
    });
    expect(res.years.length).toBeLessThanOrEqual(120);
    expect(Number.isFinite(res.capitalRequiredKes)).toBe(true);
  });

  it("guards futureValueWithStepUp against non-finite or excessive years", () => {
    expect(futureValueWithStepUp(10_000, 1_000, 0.1, NaN, 0.05)).toEqual({
      total: 0,
      totalContributed: 0,
    });
    const capped = futureValueWithStepUp(10_000, 1_000, 0.05, 10_000, 0.02);
    expect(Number.isFinite(capped.total)).toBe(true);
  });

  it("handles NaN and fractional memberCount safely in chama calculators", () => {
    expect(calculateMerryGoRound(NaN, 5_000, 10).cycleMonths).toBe(0);
    expect(calculateChamaInvestment(NaN, 5_000, 10).monthlyPool).toBe(0);
    expect(calculateChamaInvestment(0.5, 5_000, 10).monthlyPool).toBe(0);
    const inv = calculateChamaInvestment(3.9, 1_000, 10);
    expect(inv.monthlyPool).toBe(3_000);
  });

  it("returns zeroed transaction costs for zero or invalid plot prices", () => {
    const r = calculateLandPurchase({
      plotPriceKes: 0,
      landType: "urban_residential",
      usesAgent: true,
    });
    expect(r.totalTransactionCosts).toBe(0);
    expect(r.grandTotal).toBe(0);
  });

  it("guards NaN familySize in calculateShaHealth", () => {
    const r = calculateShaHealth({
      grossMonthlyIncome: 50_000,
      familySize: NaN,
      wantsPrivateCare: false,
      employmentType: "employed",
    });
    expect(Number.isFinite(r.monthlyContribution)).toBe(true);
    expect(r.monthlyContribution).toBeGreaterThan(0);
  });

  it("exposes nextAuctionDate from the synced snapshot", () => {
    const d = nextAuctionDate();
    expect(d === null || /^\d{4}-\d{2}-\d{2}$/.test(d)).toBe(true);
  });
});
