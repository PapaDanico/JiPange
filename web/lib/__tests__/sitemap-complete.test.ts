import { describe, it, expect } from "vitest";
import { existsSync, readdirSync } from "node:fs";
import sitemap from "../../app/sitemap";

/**
 * Every live tool page is in the sitemap.
 *
 * where-to-save and household-resilience were live pages missing from it until
 * 5 Dec 2026: nothing compared the list that was typed with the directories that
 * exist. The retired pages (take-home-pay and the other four) have no page file,
 * only redirects, so they are correctly absent.
 */
const APP = new URL("../../app/", import.meta.url).pathname;
const urls = sitemap().map((e) => new URL(e.url).pathname);

describe("the sitemap lists every live page", () => {
  for (const dir of ["tools", "planners"]) {
    const routes = readdirSync(`${APP}${dir}`, { withFileTypes: true })
      .filter((d) => d.isDirectory() && !d.name.startsWith("[") && existsSync(`${APP}${dir}/${d.name}/page.tsx`))
      .map((d) => `/${dir}/${d.name}`);
    it(`lists every page under /${dir}`, () => {
      const missing = routes.filter((r) => !urls.includes(r));
      expect(missing, `live pages missing from sitemap.ts: ${missing.join(", ")}`).toEqual([]);
    });
  }

  it("lists /money-map", () => {
    expect(urls).toContain("/money-map");
  });
});
