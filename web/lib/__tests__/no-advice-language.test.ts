import { describe, it, expect } from "vitest";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

/**
 * Wording that holds the site out as an investment adviser.
 *
 * Kenya's 2025 capital-markets licensing regulations (LN 197 of 2025) bar
 * holding out as an investment adviser without a licence and define the term
 * to include automated platforms. This site publishes calculators and dated
 * figures; it does not tell a reader what to buy. The phrases below were all
 * in the product once and were reworded on 5 December 2026. Comments are
 * stripped before matching, so a note explaining the rule does not trip it.
 *
 * This guards wording only. Whether a feature approaches advice is a question
 * for counsel, not for a regex.
 */
const ROOT = new URL("../../", import.meta.url).pathname;
const FORBIDDEN: RegExp[] = [
  /\bRecommended for you\b/i,
  /\bRecommended home for\b/i,
  /\bmatched you with\b/i,
  /\bGet my strategy\b/i,
  /\bWhere should this money live\b/i,
  /\bRecommended (private )?top-up\b/i,
];

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    if (n === "node_modules" || n === ".next" || n === "__tests__") return [];
    const p = join(dir, n);
    return statSync(p).isDirectory() ? files(p) : /\.(tsx?|mdx?)$/.test(n) ? [p] : [];
  });
}
const strip = (s: string) => s.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");

describe("no wording that holds the site out as an adviser", () => {
  for (const re of FORBIDDEN) {
    it(`${re} does not appear in shipped code`, () => {
      const hits = ["app", "components", "lib"]
        .flatMap((d) => files(join(ROOT, d)))
        .filter((f) => re.test(strip(readFileSync(f, "utf8"))));
      expect(hits, `reword: ${hits.join(", ")}`).toEqual([]);
    });
  }
});
