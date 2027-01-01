import { ArrowUpRightIcon } from "@/components/nav/NavIcons";

interface CrossAppHandoffCardProps {
  eyebrow?: string;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}

/**
 * Editorial sister-app handoff card connecting JiPange calculators with
 * live CBK auction tools and research on Mwangaza Yield.
 */
export default function CrossAppHandoffCard({
  eyebrow = "Mwangaza Yield · Sister app",
  title,
  description,
  href,
  ctaLabel,
  secondaryHref,
  secondaryLabel,
}: CrossAppHandoffCardProps) {
  return (
    <aside className="rounded-2xl border border-border bg-canvas/70 p-4 sm:p-5 print:hidden">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent-ink">
            {eyebrow}
          </p>
          <p className="mt-1 font-display text-base font-semibold text-ink">{title}</p>
          <p className="mt-0.5 text-xs leading-relaxed text-ink-soft">{description}</p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-primary px-4 text-xs font-semibold text-background transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {ctaLabel}
            <ArrowUpRightIcon className="h-3.5 w-3.5" />
          </a>
          {secondaryHref && secondaryLabel && (
            <a
              href={secondaryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-full border border-border bg-white px-4 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {secondaryLabel}
            </a>
          )}
        </div>
      </div>
    </aside>
  );
}
