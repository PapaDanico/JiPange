"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "@/components/Link";
import { formatKES } from "@/lib/budget";
import { remainingCapacity, targetDateIn } from "@/lib/dashboard";
import { amountOrZero, positiveAmount } from "@/lib/money";
import {
  buildMultiGoalPlan,
  type Feasibility,
  type GoalConfig,
  type PlanItemInput,
} from "@/lib/goal-planner";
import { buildGoalStrategy } from "@/lib/native-plan";
import { inflationAdjust } from "@/lib/projections";
import { educationPrefill } from "@/lib/planner-prefill";
import { getStoredCalculations, getStoredGoals, getStoredProfile, saveStoredGoal } from "@/lib/storage";
import type { GoalStrategy } from "@/lib/types";
import { useCountUp } from "@/hooks/useCountUp";
import NumberField from "@/components/tools/NumberField";
import ResultCard from "@/components/tools/ResultCard";
import ShareResultButton from "@/components/tools/ShareResultButton";

const FEASIBILITY_BADGE: Record<
  Exclude<Feasibility, "unknown">,
  { label: string; className: string }
> = {
  comfortable: { label: "Comfortably doable", className: "bg-success-soft text-success" },
  tight: { label: "Doable but tight", className: "bg-accent-wash text-accent-ink" },
  stretch: { label: "A real stretch", className: "bg-accent-wash text-accent-ink" },
  "beyond-reach": { label: "Beyond current capacity", className: "bg-danger-soft text-danger" },
};

const DEPOSIT_PERCENTAGES = [10, 15, 20, 30];
const COVER_MONTHS = [3, 6, 9, 12];
const MAX_CHILDREN = 5;
const CHILD_TIMELINE_MAX = 18;

interface ChildGoal {
  /** Child's age today — drives the derived timeline when a stage is picked. */
  age: string;
  amount: string;
  years: string;
  stageLabel: string | null;
}

function formatYears(years: number): string {
  if (years < 1) {
    const months = Math.max(1, Math.round(years * 12));
    return `${months} ${months === 1 ? "month" : "months"}`;
  }
  const rounded = Math.round(years * 10) / 10;
  // "1 years" read as a typo on the very first slider position.
  return `${rounded % 1 === 0 ? rounded.toFixed(0) : rounded.toFixed(1)} ${rounded === 1 ? "year" : "years"}`;
}

function chipClass(selected: boolean): string {
  return `inline-flex min-h-11 items-center justify-center rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
    selected
      ? "border-accent bg-accent text-ink"
      : "border-border bg-white text-ink-soft hover:bg-canvas"
  }`;
}

export default function GoalPlanner({ config }: { config: GoalConfig }) {
  const isChildrenBuilder = config.builder === "children";
  const maxYears = config.maxYears ?? 25;

  // ── Generic target state (single-item goals) ──
  const [amount, setAmount] = useState("");
  const [years, setYears] = useState(String(config.defaultYears));

  // ── Builder-specific variables ──
  const [children, setChildren] = useState<ChildGoal[]>([
    { age: "", amount: "", years: "8", stageLabel: null },
  ]);
  const [expenses, setExpenses] = useState(""); // emergency: monthly expenses
  const [coverMonths, setCoverMonths] = useState(6); // emergency: months of cover
  const [price, setPrice] = useState(""); // home: property price
  const [depositPct, setDepositPct] = useState(20); // home: deposit %

  const [currentSavings, setCurrentSavings] = useState("");
  const [annualReturn, setAnnualReturn] = useState(config.defaultAnnualReturn * 100);
  const [capacity, setCapacity] = useState("");
  const [capacityFromProfile, setCapacityFromProfile] = useState(false);
  /** Ksh/mo already committed to the reader's OTHER goals, so unavailable to this one. */
  const [claimedByOthers, setClaimedByOthers] = useState(0);
  const [feeFromNjia, setFeeFromNjia] = useState(false);

  /* Each is stamped with the inputs it was produced for (see `inputsKey`),
   * rather than cleared by an effect when those inputs change. */
  const [strategyFor, setStrategyFor] = useState<{ key: string; value: GoalStrategy } | null>(null);
  const [savedFor, setSavedFor] = useState<string | null>(null);

  // Prefill from the onboarding journey when it exists. One-time seed into
  // hand-editable fields — every value here can be typed over afterward, so
  // this doesn't fit useSyncExternalStore's continuous-mirror model.
  useEffect(() => {
    const stored = getStoredCalculations();
    if (stored && stored.savingsCapacity > 0) {
      // NOT the full savings capacity — what is LEFT of it.
      //
      // This prefilled the whole capacity, and so did the other four planners,
      // because none of them can see the others from inside. A reader could
      // plan school fees, a home deposit, an emergency fund, retirement and
      // business capital, be told "comfortable" five times, and be committed
      // to three times what they have. The overshoot was only ever caught
      // afterwards, by MyGoals on the Pesa Picture — after they had acted on
      // five grades computed against money four other goals had claimed.
      //
      // This goal's OWN existing commitment is excluded, or reopening a saved
      // goal would grade it against a capacity it is itself consuming and
      // read as unaffordable the moment you looked at it again.
      const goals = getStoredGoals();
      const left = remainingCapacity(stored.savingsCapacity, goals, config.type);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time prefill into hand-editable fields; see comment above
      setCapacity(String(Math.round(left)));
      setCapacityFromProfile(true);
      setClaimedByOthers(Math.round(stored.savingsCapacity - left));
    }
    if (config.builder === "expenses-months" && stored) {
      // Their real spending: take-home minus what they can save.
      const spending = Math.round(stored.netMonthly - stored.savingsCapacity);
      if (spending > 0) setExpenses(String(spending));
    }
    if (isChildrenBuilder) {
      // A fee handed over in the link (Njia's course cards send one). See
      // lib/planner-prefill.ts for what is accepted and why.
      const prefill = educationPrefill(window.location.search, maxYears);
      if (prefill) {
        setChildren([{ age: "", amount: prefill.amount, years: prefill.years, stageLabel: null }]);
        setFeeFromNjia(prefill.fromNjia);
      }
    }
    if (config.retireAtAge !== undefined) {
      const profile = getStoredProfile();
      if (profile) {
        const derived = Math.min(maxYears, Math.max(1, config.retireAtAge - profile.age));
        setYears(String(derived));
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Builders derive the target amount (still hand-editable afterwards) ──
  function applyEmergency(nextExpenses: string, nextMonths: number) {
    setExpenses(nextExpenses);
    setCoverMonths(nextMonths);
    // `exp > 0` admitted Infinity, and Math.round(Infinity * n) is Infinity —
    // which String()s to the literal text "Infinity" in the amount field.
    const exp = positiveAmount(nextExpenses);
    if (exp !== null) setAmount(String(Math.round(exp * nextMonths)));
  }

  function applyHome(nextPrice: string, nextPct: number) {
    setPrice(nextPrice);
    setDepositPct(nextPct);
    const p = positiveAmount(nextPrice);
    if (p !== null) setAmount(String(Math.round((p * nextPct) / 100)));
  }

  function updateChild(index: number, patch: Partial<ChildGoal>) {
    setChildren((prev) => prev.map((c, i) => (i === index ? { ...c, ...patch } : c)));
  }

  function stageStartAge(stageLabel: string | null): number | undefined {
    return config.amountPresets.find((p) => p.label === stageLabel)?.startAge;
  }

  /** Years until the stage's typical start age, clamped to the slider range. */
  function deriveChildYears(ageValue: string, startAge: number | undefined): string | null {
    const age = Number(ageValue);
    if (ageValue.trim() === "" || !Number.isFinite(age) || age < 0 || startAge === undefined) {
      return null;
    }
    return String(Math.min(CHILD_TIMELINE_MAX, Math.max(1, Math.round(startAge - age))));
  }

  function handleChildStage(index: number, preset: { label: string; amount: number; startAge?: number }) {
    const derived = deriveChildYears(children[index].age, preset.startAge);
    updateChild(index, {
      amount: String(preset.amount),
      stageLabel: preset.label,
      ...(derived !== null ? { years: derived } : {}),
    });
  }

  function handleChildAge(index: number, ageValue: string) {
    const derived = deriveChildYears(ageValue, stageStartAge(children[index].stageLabel));
    updateChild(index, {
      age: ageValue,
      ...(derived !== null ? { years: derived } : {}),
    });
  }

  // `?? 0` rather than a null type: every use below is a `> 0` comparison, and
  // widening them to `number | null` would obscure the change rather than the
  // bug. What matters is that Infinity now collapses to 0 instead of reaching
  // buildMultiGoalPlan as a target.
  const parsedAmount = positiveAmount(amount) ?? 0;
  const parsedYears = positiveAmount(years) ?? 0;
  // Clamp: a pasted/typed negative would inflate the required monthly and be
  // rejected by the strategy endpoint's schema.
  const parsedSavings = amountOrZero(currentSavings);
  const parsedCapacity = amountOrZero(capacity);
  /**
   * A blank field means "not stated"; a typed or prefilled 0 means "nothing
   * spare". Collapsing both to undefined is what graded a fully-committed
   * reader as "unknown" — see buildGoalPlan's knownCapacity.
   */
  const statedCapacity = capacity.trim() === "" ? undefined : parsedCapacity;

  const items: PlanItemInput[] = useMemo(() => {
    if (isChildrenBuilder) {
      return children
        .filter((c) => amountOrZero(c.amount) > 0 && Number(c.years) > 0)
        .map((c) => ({ todayValue: amountOrZero(c.amount), years: Number(c.years) }));
    }
    return parsedAmount > 0 && parsedYears > 0
      ? [{ todayValue: parsedAmount, years: parsedYears }]
      : [];
  }, [isChildrenBuilder, children, parsedAmount, parsedYears]);

  const multi = useMemo(() => {
    if (items.length === 0) return null;
    return buildMultiGoalPlan(items, {
      inflates: config.inflatesWithTime,
      currentSavings: parsedSavings,
      annualReturn: annualReturn / 100,
      monthlyCapacity: statedCapacity,
    });
  }, [items, config.inflatesWithTime, parsedSavings, annualReturn, statedCapacity]);

  // The single-item view keeps the levers; multi-child totals don't have a
  // single meaningful lever, so they get a per-child breakdown instead.
  const singleItem = items.length === 1 && multi ? multi.items[0] : null;
  const displayYears = isChildrenBuilder && multi ? multi.maxYears : parsedYears;
  const nominalTarget = multi?.totalNominalTarget ?? 0;

  const animatedRequiredMonthly = useCountUp(multi ? multi.totalRequiredMonthly : null);

  // A strategy is grounded in the numbers it was generated for, and a saved
  // badge in the goal it saved. Both are stamped with the inputs they came
  // from and simply stop showing when those inputs change, so advice for a
  // different goal is never on screen — not even for the one frame a reset
  // effect used to leave it there.
  const itemsKey = items.map((i) => `${i.todayValue}:${i.years}`).join("|");
  const inputsKey = `${itemsKey}#${parsedSavings}#${statedCapacity ?? ""}`;
  const strategy = strategyFor?.key === inputsKey ? strategyFor.value : null;
  const goalSaved = savedFor === inputsKey;

  function buildContext(): string | undefined {
    if (isChildrenBuilder && items.length > 0) {
      const parts = children
        .filter((c) => amountOrZero(c.amount) > 0)
        .map(
          (c, i) =>
            `child ${i + 1}: ${c.stageLabel ?? formatKES(Number(c.amount))} in ${c.years} yrs`
        );
      return `${parts.length} ${parts.length === 1 ? "child" : "children"} — ${parts.join("; ")}`.slice(0, 240);
    }
    if (config.builder === "expenses-months" && Number(expenses) > 0) {
      return `${coverMonths} months of cover × ${formatKES(amountOrZero(expenses))} monthly expenses`;
    }
    if (config.builder === "price-deposit" && Number(price) > 0) {
      return `${depositPct}% deposit on a ${formatKES(amountOrZero(price))} property`;
    }
    return undefined;
  }

  function handleSaveGoal() {
    if (!multi) return;
    const title = isChildrenBuilder
      ? `Education (${items.length} ${items.length === 1 ? "child" : "children"})`
      : config.title.replace(" Planner", "");
    saveStoredGoal({
      goalType: config.type,
      title,
      emoji: config.emoji,
      amountToday: items.reduce((sum, i) => sum + i.todayValue, 0),
      nominalTarget,
      years: displayYears,
      // The plan's horizon anchored to a date, so it counts down.
      targetDate: targetDateIn(displayYears),
      requiredMonthly: multi.totalRequiredMonthly,
      savedAt: new Date().toISOString(),
    });
    setSavedFor(inputsKey);
  }

  /** Lever 1: adopt the timeline that fits saving the full capacity. */
  function applyTimeline() {
    if (singleItem?.yearsAtCapacity == null) return;
    setYears(String(Math.min(maxYears, Math.max(1, Math.ceil(singleItem.yearsAtCapacity)))));
  }

  /** Lever 2: adopt the target reachable by the original date. */
  function applyAmount() {
    if (singleItem?.amountAtCapacityByTargetDate == null) return;
    const reachableToday = config.inflatesWithTime
      ? inflationAdjust(singleItem.amountAtCapacityByTargetDate, parsedYears)
      : singleItem.amountAtCapacityByTargetDate;
    setAmount(String(Math.max(1000, Math.floor(reachableToday / 1000) * 1000)));
  }

  const canApplyTimeline =
    singleItem?.yearsAtCapacity != null && Math.ceil(singleItem.yearsAtCapacity) <= maxYears;

  /**
   * Computed on the device — no fetch, no request sequencing, no mid-flight
   * cancellation, because there is no flight. The strategy comes from the same
   * numbers the planner just showed the reader, through lib/native-plan.ts.
   */
  function fetchStrategy() {
    if (!multi) return;
    setStrategyFor({
      key: inputsKey,
      value: buildGoalStrategy({
        goalType: config.type,
        goalTitle: config.title,
        targetAmount: nominalTarget,
        years: displayYears,
        currentSavings: parsedSavings,
        requiredMonthly: multi.totalRequiredMonthly,
        feasibility: multi.feasibility,
        monthlyCapacity: parsedCapacity > 0 ? parsedCapacity : null,
        context: buildContext(),
      }),
    });
  }

  const badge =
    multi && multi.feasibility !== "unknown" ? FEASIBILITY_BADGE[multi.feasibility] : null;

  return (
    <div className="space-y-6">
      {/* ── Inputs ── */}
      <div className="space-y-4 rounded-2xl bg-white p-6 shadow-sm">
        {/* Children builder (education) */}
        {isChildrenBuilder && (
          <div className="space-y-4">
            {feeFromNjia && (
              <p className="rounded-xl bg-canvas p-3 text-xs text-ink-soft">
                The fee below was carried over from{" "}
                <a href="https://njiacareerpathways.work/" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">
                  Njia
                </a>
                . It is tuition only: check it against the institution&apos;s fee letter, and add
                accommodation and upkeep if the student will live away from home.
              </p>
            )}
            {!feeFromNjia && (
              <p className="text-xs text-faint">
                Planning for college or university after school? Our sister tool{" "}
                <a href="https://njiacareerpathways.work/" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">
                  Njia
                </a>{" "}
                compares courses, entry grades and sourced fees, and can bring a fee back here.
              </p>
            )}
            {children.map((child, index) => (
              <div key={index} className="rounded-xl border border-border p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-primary">Child {index + 1}</p>
                  {children.length > 1 && (
                    <button
                      type="button"
                      onClick={() => setChildren((prev) => prev.filter((_, i) => i !== index))}
                      aria-label={`Remove child ${index + 1}`}
                      className="rounded-full border border-border px-2.5 py-1 text-xs text-faint hover:bg-canvas"
                    >
                      Remove
                    </button>
                  )}
                </div>

                <div className="mt-3">
                  <NumberField
                    id={`child-${index}-age`}
                    label="Child's age today (optional)"
                    value={child.age}
                    onChange={(v) => handleChildAge(index, v)}
                    placeholder="e.g. 7"
                    suffix="yrs"
                  />
                  <p className="mt-1 text-xs text-faint">
                    With an age, we work out when fees start for the stage you pick.
                  </p>
                </div>

                <p className="mt-3 text-sm font-medium text-ink-soft">
                  What are you saving for?
                </p>
                {/* `grow` on THESE chips only.
                    Stage presets are sentence-length by nature — "Senior
                    Secondary (3 yrs, boarding)" — so at 390px not one of them
                    shares a line and the wrap row degenerates into a vertical
                    list with four different right edges: 191/221/207/211px.
                    That is the same unfinished shape the hero buttons had, and
                    the same rule applies: a control alone on its line should
                    fill the line.

                    `grow` says exactly that and nothing more. It is not a
                    breakpoint, so it keeps holding as goal configs change the
                    label lengths, and where two chips DO share a line they
                    simply finish flush instead of stopping short.

                    Deliberately not on chipClass itself. The other six chip
                    rows hold "10%", "3 months", "4%" — stretching those to
                    fill a phone row would turn a compact preset into a
                    full-width button reading "10%". The defect is long labels
                    in a wrap row, not chips in general. */}
                <div className="mt-2 flex flex-wrap gap-2">
                  {config.amountPresets.map((preset) => (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => handleChildStage(index, preset)}
                      aria-pressed={child.stageLabel === preset.label}
                      className={`${chipClass(child.stageLabel === preset.label)} grow`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
                <div className="mt-3">
                  <NumberField
                    id={`child-${index}-amount`}
                    label="Cost in today's prices"
                    value={child.amount}
                    onChange={(v) => updateChild(index, { amount: v, stageLabel: null })}
                    placeholder="e.g. 800000"
                    suffix="Ksh"
                  />
                </div>

                <div className="mt-3">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor={`child-${index}-years`}
                      className="block text-sm font-medium text-ink-soft"
                    >
                      Fees start in
                    </label>
                    <span className="text-sm font-semibold text-primary">
                      {formatYears(Number(child.years) || 0)}
                    </span>
                  </div>
                  <input
                    id={`child-${index}-years`}
                    type="range"
                    min={1}
                    max={CHILD_TIMELINE_MAX}
                    value={child.years}
                    onChange={(event) => updateChild(index, { years: event.target.value })}
                    className="mt-2 h-11 w-full cursor-pointer accent-primary"
                  />
                  {child.age.trim() !== "" && stageStartAge(child.stageLabel) !== undefined && (
                    <p className="mt-1 text-xs text-faint">
                      ≈ when they turn {stageStartAge(child.stageLabel)} — nudge the slider if
                      their path differs.
                    </p>
                  )}
                </div>
              </div>
            ))}

            {children.length < MAX_CHILDREN && (
              <button
                type="button"
                onClick={() =>
                  setChildren((prev) => [...prev, { age: "", amount: "", years: "8", stageLabel: null }])
                }
                className="h-11 w-full rounded-xl border border-dashed border-border-strong text-sm font-medium text-ink-soft hover:bg-canvas"
              >
                + Add another child
              </button>
            )}
          </div>
        )}

        {/* Emergency builder: expenses × months of cover */}
        {config.builder === "expenses-months" && (
          <div className="space-y-3">
            <NumberField
              id="goal-expenses"
              label="Your monthly expenses"
              value={expenses}
              onChange={(v) => applyEmergency(v, coverMonths)}
              placeholder="e.g. 45000"
              suffix="Ksh/mo"
            />
            <div>
              <p className="text-sm font-medium text-ink-soft">Months of cover</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {COVER_MONTHS.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => applyEmergency(expenses, m)}
                    aria-pressed={coverMonths === m}
                    className={chipClass(coverMonths === m)}
                  >
                    {m} months
                  </button>
                ))}
              </div>
              <p className="mt-1 text-xs text-faint">
                3 months is a start; 6 months is the standard cushion.
              </p>
            </div>
          </div>
        )}

        {/* Home builder: property price × deposit % */}
        {config.builder === "price-deposit" && (
          <div className="space-y-3">
            <NumberField
              id="goal-price"
              label="Property or plot price"
              value={price}
              onChange={(v) => applyHome(v, depositPct)}
              placeholder="e.g. 8000000"
              suffix="Ksh"
            />
            <div>
              <p className="text-sm font-medium text-ink-soft">Deposit</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {DEPOSIT_PERCENTAGES.map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => applyHome(price, pct)}
                    aria-pressed={depositPct === pct}
                    className={chipClass(depositPct === pct)}
                  >
                    {pct}%
                  </button>
                ))}
              </div>
              <p className="mt-1 text-xs text-faint">
                Kenyan lenders typically ask for 10-20% down; a bigger deposit means smaller
                repayments.
              </p>
            </div>
          </div>
        )}

        {/* Plain presets (business) */}
        {config.builder === "presets" && (
          <div>
            <p className="block text-sm font-medium text-ink-soft">How much do you need?</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {config.amountPresets.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setAmount(String(preset.amount))}
                  aria-pressed={amount === String(preset.amount)}
                  className={chipClass(amount === String(preset.amount))}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Target amount — hidden for the children builder (per-child costs). */}
        {!isChildrenBuilder && (
          <NumberField
            id="goal-amount"
            label={
              config.builder === "presets"
                ? "Target amount"
                : `Target amount${config.inflatesWithTime ? " (today's prices)" : ""} — auto-calculated, edit freely`
            }
            value={amount}
            onChange={(v) => setAmount(v)}
            placeholder="e.g. 800000"
            suffix="Ksh"
          />
        )}

        {/* Timeline — per-child for education, global otherwise. */}
        {!isChildrenBuilder && (
          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="goal-years" className="block text-sm font-medium text-ink-soft">
                When do you need it?
              </label>
              <span className="text-sm font-semibold text-primary">
                {formatYears(Number(years) || 0)}
              </span>
            </div>
            <input
              id="goal-years"
              type="range"
              min={1}
              max={maxYears}
              value={years}
              onChange={(event) => setYears(event.target.value)}
              className="mt-2 h-11 w-full cursor-pointer accent-primary"
            />
          </div>
        )}

        <NumberField
          id="goal-current-savings"
          label={
            isChildrenBuilder
              ? "Already saved toward education, all children (optional)"
              : "Already saved toward this goal (optional)"
          }
          value={currentSavings}
          onChange={(v) => setCurrentSavings(v)}
          placeholder="0"
          suffix="Ksh"
        />

        <div>
          <NumberField
            id="goal-capacity"
            label="Your monthly savings capacity (optional)"
            value={capacity}
            onChange={(v) => {
              setCapacity(v);
              setCapacityFromProfile(false);
            }}
            placeholder="e.g. 15000"
            suffix="Ksh/mo"
          />
          {capacityFromProfile && (
            <p className="mt-1 text-xs text-faint">
              {claimedByOthers > 0 ? (
                <>
                  Pre-filled from your Pesa Picture, less the {formatKES(claimedByOthers)}/mo your
                  other goals already claim — so this plan is graded against what is actually
                  left.{" "}
                  <Link href="/money-map" className="font-medium text-primary underline">
                    See the whole map
                  </Link>
                </>
              ) : (
                <>Pre-filled from your Pesa Picture — edit if it&apos;s changed.</>
              )}
            </p>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="goal-return" className="block text-sm font-medium text-ink-soft">
              Assumed annual return
            </label>
            <span className="text-sm font-semibold text-primary">
              {annualReturn.toFixed(0)}%
            </span>
          </div>
          <input
            id="goal-return"
            type="range"
            min={0}
            max={16}
            value={annualReturn}
            onChange={(event) => setAnnualReturn(Number(event.target.value))}
            className="mt-2 h-11 w-full cursor-pointer accent-primary"
          />
          <p className="mt-1 text-xs text-faint">
            An assumption, not a promise — bank savings sit low, money market funds and SACCO
            deposits typically higher. Check current rates before you commit.
          </p>
        </div>
      </div>

      {/* ── Results ── */}
      {multi && (
        <div className="space-y-4">
          {config.inflatesWithTime && nominalTarget > 0 && (
            <div className="grid grid-cols-2 gap-3">
              <ResultCard
                label="You'll need (future cash)"
                value={formatKES(nominalTarget)}
                sublabel={`In ${formatYears(displayYears)}, at ~6.5% inflation`}
              />
              <ResultCard
                label="Same buying power today"
                value={formatKES(items.reduce((sum, item) => sum + item.todayValue, 0))}
                tone="warning"
              />
            </div>
          )}
          {config.inflatesWithTime && !isChildrenBuilder && nominalTarget > parsedAmount * 1.01 && (
            <p className="text-xs text-ink-soft">
              {formatKES(parsedAmount)} today will cost about{" "}
              <span className="font-semibold">{formatKES(nominalTarget)}</span> in{" "}
              {formatYears(parsedYears)} — the gap is why your monthly saving rate has to rise
              faster than a flat plan would suggest.
            </p>
          )}
          {config.inflatesWithTime && isChildrenBuilder && (
            <p className="text-xs text-ink-soft">
              School costs inflate ~6.5% a year — each child&apos;s target above is already
              planned at the price it will actually be when their fees start.
            </p>
          )}

          <ResultCard
            label={
              isChildrenBuilder && items.length > 1
                ? `Save this every month (all ${items.length} children)`
                : `Save this every month for ${formatYears(displayYears)}`
            }
            value={`${formatKES(animatedRequiredMonthly)}/mo`}
            sublabel={
              multi.totalRequiredMonthly === 0
                ? "Your current savings already cover this goal. Well done!"
                : undefined
            }
            tone={
              multi.feasibility === "beyond-reach"
                ? "danger"
                : multi.feasibility === "comfortable" || multi.feasibility === "unknown"
                  ? "success"
                  : "warning"
            }
          />

          {/* Per-child breakdown */}
          {isChildrenBuilder && items.length > 1 && (
            <div className="rounded-2xl bg-white p-5 shadow-sm">
              <h3 className="text-sm font-semibold text-primary">Per child</h3>
              <ul className="mt-2 space-y-2 text-sm">
                {multi.items.map((item, i) => {
                  const child = children.filter(
                    (c) => amountOrZero(c.amount) > 0 && Number(c.years) > 0
                  )[i];
                  return (
                    <li key={i} className="flex items-center justify-between gap-2">
                      <span className="min-w-0 truncate text-ink-soft">
                        Child {i + 1}
                        {child?.stageLabel ? ` — ${child.stageLabel}` : ""} · in{" "}
                        {formatYears(item.years)}
                      </span>
                      <span className="shrink-0 font-semibold text-primary">
                        {formatKES(item.requiredMonthly)}/mo
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {/* Gated on the VERDICT, not on the percentage.
            *
            * This was `badge && multi.capacityShare !== null`, which hid the
            * whole card whenever the share was unavailable — including the
            * "beyond current capacity" verdict for a reader whose capacity is
            * a known zero, since a ratio to zero is not a percentage. The
            * reader with nothing spare saw no badge at all. The share and the
            * bar are now the optional part; the verdict always shows. */}
          {badge && (
            <div className="rounded-2xl bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${badge.className}`}
                >
                  {badge.label}
                </span>
                <span className="text-xs text-ink-soft">
                  {multi.capacityShare !== null
                    ? `${Math.round(multi.capacityShare * 100)}% of your capacity`
                    : "you have nothing spare each month"}
                </span>
              </div>
              {multi.capacityShare !== null && (
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-canvas">
                  <div
                    className={`h-full rounded-full ${
                      multi.feasibility === "beyond-reach" ? "bg-danger" : "bg-success"
                    }`}
                    style={{ width: `${Math.min(100, multi.capacityShare * 100)}%` }}
                  />
                </div>
              )}

              {multi.feasibility === "beyond-reach" && singleItem && (
                <div className="mt-4 space-y-3 text-sm text-ink-soft">
                  <p className="font-medium text-primary">
                    The goal doesn&apos;t fit the timeline — but you have two levers:
                  </p>
                  {singleItem.yearsAtCapacity !== null && (
                    <div className="flex items-start justify-between gap-3">
                      <p>
                        🕐 <span className="font-medium">Extend the timeline:</span> saving your
                        full {formatKES(parsedCapacity)}/mo, you reach it in{" "}
                        <span className="font-semibold">
                          {formatYears(singleItem.yearsAtCapacity)}
                        </span>
                        .
                      </p>
                      {canApplyTimeline && (
                        <button
                          type="button"
                          onClick={applyTimeline}
                          className="shrink-0 rounded-full border border-primary px-3 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary hover:text-white"
                        >
                          Use it
                        </button>
                      )}
                    </div>
                  )}
                  {singleItem.amountAtCapacityByTargetDate !== null && (
                    <div className="flex items-start justify-between gap-3">
                      <p>
                        🎯 <span className="font-medium">Shrink the target:</span>{" "}by your
                        original date you&apos;d have{" "}
                        <span className="font-semibold">
                          {formatKES(singleItem.amountAtCapacityByTargetDate)}
                        </span>{" "}
                        —{" "}
                        {Math.round(
                          (singleItem.amountAtCapacityByTargetDate / nominalTarget) * 100
                        )}
                        % of the goal.
                      </p>
                      <button
                        type="button"
                        onClick={applyAmount}
                        className="shrink-0 rounded-full border border-primary px-3 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary hover:text-white"
                      >
                        Use it
                      </button>
                    </div>
                  )}
                </div>
              )}

              {multi.feasibility === "beyond-reach" && !singleItem && (
                <p className="mt-4 text-sm text-ink-soft">
                  The combined amount doesn&apos;t fit your capacity. Try extending a
                  child&apos;s timeline, choosing a more affordable stage, or building the fund
                  one child at a time — the breakdown above shows where each shilling goes.
                </p>
              )}
            </div>
          )}

          {/* ── AI strategy ── */}
          <div aria-live="polite">
          {!strategy && (
            <button
              type="button"
              onClick={fetchStrategy}
              className="h-12 w-full rounded-full bg-primary text-base font-medium text-white transition-colors hover:bg-primary-deep"
            >
              Where is this kind of money often kept? See an example →
            </button>
          )}

          {strategy && (
            <div className="space-y-4">
              <div className="rounded-2xl border-2 border-accent bg-accent-soft p-5">
                <h3 className="text-sm font-semibold text-accent-ink">
                  Where this kind of money is often kept
                </h3>
                <p className="mt-1 text-lg font-semibold text-primary">{strategy.vehicle}</p>
                <p className="mt-1 text-sm text-ink-soft">{strategy.why}</p>
              </div>

              {strategy.steps.map((step) => (
                <div key={step.step} className="rounded-2xl bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-sm font-semibold text-ink">
                      {step.step}
                    </span>
                    <h3 className="text-base font-semibold text-primary">{step.title}</h3>
                  </div>
                  <p className="mt-2 text-sm text-ink-soft">{step.description}</p>
                </div>
              ))}

              <div className="rounded-2xl bg-danger-soft p-5">
                <h3 className="text-sm font-semibold text-danger">⚠️ Watch out</h3>
                <p className="mt-1 text-sm text-ink-soft">{strategy.watchOut}</p>
              </div>

              <button
                type="button"
                onClick={() => void fetchStrategy()}
                className="h-11 w-full rounded-full border border-border text-sm font-medium text-ink-soft"
              >
                Try a different strategy
              </button>
            </div>
          )}
          </div>

          {multi.totalRequiredMonthly > 0 && (
            <>
              <button
                type="button"
                onClick={handleSaveGoal}
                disabled={goalSaved}
                className={`h-11 w-full rounded-full text-sm font-medium transition-colors ${
                  goalSaved
                    ? "bg-success-soft text-success"
                    : "border border-primary text-primary hover:bg-primary hover:text-white"
                }`}
              >
                {goalSaved ? "✓ Saved — see it on your Pesa Picture" : "Save this goal to my plan"}
              </button>
              <ShareResultButton
                message={`${config.emoji} *My JiPange ${config.title.replace(" Planner", "")} Goal*\n\nTarget: ${formatKES(nominalTarget)} in ${formatYears(displayYears)}${buildContext() ? `\n(${buildContext()})` : ""}\nMonthly saving needed: ${formatKES(multi.totalRequiredMonthly)}${strategy ? `\nWhere it lives: ${strategy.vehicle}` : ""}\n\nPlan yours → jipangefinance.org/planners`}
              />
            </>
          )}
        </div>
      )}

      <p className="text-xs text-ink-soft">
        For guidance only, not financial advice. Projections use your assumed return compounded
        monthly{config.inflatesWithTime ? " and ~6.5% annual inflation (Kenya CPI average)" : ""};
        actual returns vary. Verify product terms and current rates with the institution before
        committing money.
      </p>
    </div>
  );
}
