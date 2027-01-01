import Link from "@/components/Link";
import { CALCULATOR_GROUPS } from "@/lib/tool-groups";
import ToolIcon from "@/components/tools/ToolIcon";

export default function CalculatorsDropdownPanel() {
  return (
    <div>
      <div className="grid max-h-[70vh] grid-cols-1 gap-x-3 gap-y-2 overflow-y-auto p-1 sm:grid-cols-2">
        {CALCULATOR_GROUPS.map((group) => (
          <div key={group.label} className="px-1 py-1">
            <p className="mb-1 px-2 text-xs font-semibold uppercase tracking-wider text-faint">
              {group.label}
            </p>
            <div className="flex flex-col gap-0.5">
              {group.calculators.map((tool) => (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="flex min-h-9 items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-ink-soft transition-colors hover:bg-canvas hover:text-primary"
                >
                  <ToolIcon href={tool.href} fallback={tool.icon} className="h-4 w-4 shrink-0 text-primary" />
                  <span className="truncate">{tool.title}</span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-1 flex items-center justify-between border-t border-border px-3 pt-2 pb-1">
        <Link
          href="/tools"
          className="text-sm font-medium text-primary hover:underline"
        >
          See all calculators →
        </Link>
        <a
          href="https://mwangazayield.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-medium text-muted hover:text-primary"
        >
          Bonds &amp; T-bills ↗
        </a>
      </div>
    </div>
  );
}
