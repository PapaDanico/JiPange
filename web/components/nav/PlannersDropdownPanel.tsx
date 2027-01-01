import Link from "@/components/Link";
import { PLANNER_NAV_ITEMS } from "@/lib/planner-nav";
import { ArrowUpRightIcon } from "./NavIcons";

export default function PlannersDropdownPanel() {
  return (
    <div className="px-1 py-1">
      {PLANNER_NAV_ITEMS.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="flex items-start gap-2.5 rounded-xl px-2.5 py-2 text-sm transition-colors hover:bg-canvas"
        >
          <span className="text-base" aria-hidden="true">
            {item.icon}
          </span>
          <span>
            <span className="block font-medium text-primary">{item.title}</span>
            <span className="block text-xs text-ink-soft">{item.tagline}</span>
          </span>
        </Link>
      ))}
      <a
        href="https://mwangazayield.org/"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-1 flex min-h-10 items-center justify-between rounded-xl border-t border-border px-2.5 pt-2 pb-1 text-xs font-medium text-muted transition-colors hover:bg-canvas hover:text-ink"
      >
        <span>
          <span className="font-semibold text-primary">Mwangaza Yield</span>{" "}· Bonds &amp; T-bills
        </span>
        <ArrowUpRightIcon className="h-3.5 w-3.5 shrink-0" />
      </a>
    </div>
  );
}
