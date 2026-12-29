"use client";

import { useState } from "react";
import { MAX_AMOUNT, typedNumber } from "@/lib/money";

export default function NumberField({
  id,
  label,
  value,
  onChange,
  placeholder,
  suffix,
  currency,
  min = 0,
  max,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  suffix?: string;
  currency?: boolean;
  min?: number;
  /**
   * Upper bound, where one is meaningful.
   *
   * Not decoration. Every field here was unbounded, and "85000" in a box
   * labelled "Investment period (years)" is one fat-fingered keystroke away.
   * The projection then compounds to ~1e38, the chart's path data overflows,
   * and the browser logs 174 errors while the reader looks at a broken graph
   * with no idea what they did. A calculator that cannot say "that cannot be
   * right" will confidently draw nonsense instead.
   */
  max?: number;
}) {
  const [touched, setTouched] = useState(false);
  const num = typedNumber(value);
  // Reject hostile but finite magnitudes as well as Infinity/NaN. A field
  // without a custom max must still respect the global arithmetic bound.
  const maxAllowed = Math.min(max ?? MAX_AMOUNT, MAX_AMOUNT);
  const invalidNumber = !Number.isFinite(num);
  const tooLow = num < min;
  const tooHigh = num > maxAllowed;
  const hasError =
    value !== "" &&
    (invalidNumber || tooHigh || (touched && tooLow));
  const showsCurrency = currency ?? /\(Ksh(?:\/month)?\)/i.test(label);

  return (
    <div className="print:hidden">
      <label htmlFor={id} className="block text-sm font-medium text-ink-soft">
        {label}
      </label>
      <div className="relative mt-1">
        <input
          id={id}
          data-export-label={label}
          data-export-suffix={suffix}
          type="number"
          inputMode="decimal"
          min={min}
          max={maxAllowed}
          value={value}
          onBlur={() => setTouched(true)}
          onChange={(event) => onChange(event.target.value)}
          onPaste={(e) => {
            // Preserve the sign: the former digit-only filter silently changed
            // a pasted debt of -5000 into a positive 5000.
            const pasted = e.clipboardData.getData("text").trim()
              // A leading or trailing currency word ("KSh 50,000", "50,000 /=") is
              // dropped; whatever remains must still be a plain number.
              .replace(/^[a-z]{2,4}[. ]*/i, "")
              .replace(/[ ]*(?:[a-z]{2,4}|\/=)[.]?$/i, "")
              .replace(/[\s,]+/g, "");
            if (/^-?[0-9]+(?:[.][0-9]+)?$/.test(pasted)) {
              e.preventDefault();
              onChange(pasted);
            }
          }}
          placeholder={placeholder}
          aria-describedby={hasError ? `${id}-error` : undefined}
          aria-invalid={hasError || undefined}
          className={`h-12 w-full rounded-lg border bg-white text-base focus:outline-none focus:ring-1 ${showsCurrency ? "pl-14" : "pl-4"} ${suffix ? "pr-20" : "pr-4"} ${
            hasError
              ? "border-danger focus:border-danger focus:ring-danger"
              : "border-border focus:border-primary focus:ring-primary"
          }`}
        />
        {showsCurrency && (
          <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-sm font-semibold text-muted">
            Ksh
          </span>
        )}
        {suffix && (
          <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-sm text-ink-soft">
            {suffix}
          </span>
        )}
      </div>
      {hasError && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-xs text-danger">
          {invalidNumber
            ? "Enter a valid number"
            : tooHigh
              ? `That looks too high — enter ${maxAllowed.toLocaleString()} or less`
              : min > 0
              ? `Must be at least ${min.toLocaleString()}`
              : "Enter 0 or more"}
        </p>
      )}
    </div>
  );
}
