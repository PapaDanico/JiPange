"use client";

import Link from "@/components/Link";
import { usePathname } from "next/navigation";
import { getStoredJourneyAnswers, getStoredProfile } from "@/lib/storage";
import { useStorageValue } from "@/lib/hooks";
import { CalculatorIcon, ChartIcon, HomeIcon, TargetIcon } from "./NavIcons";

/**
 * Mobile-only bottom tab bar — the navigation pattern Kenyan users already
 * know from M-Pesa and local savings apps. Hidden from sm: upward, where the
 * header links take over.
 */
export default function BottomNav() {
  const pathname = usePathname();
  const hasProfile = useStorageValue(() => Boolean(getStoredProfile()), () => false);
  const hasJourney = useStorageValue(() => Boolean(getStoredJourneyAnswers()), () => false);

  const planTab = hasProfile
    ? { href: "/picture", label: "My Plan" }
    : hasJourney
      ? { href: "/dashboard", label: "My Plan" }
      : { href: "/profile", label: "Get Plan" };

  const tabs = [
    { href: "/", label: "Home", Icon: HomeIcon, exact: true },
    { href: "/planners", label: "Planners", Icon: TargetIcon, exact: false },
    { href: "/tools", label: "Tools", Icon: CalculatorIcon, exact: false },
    {
      href: planTab.href,
      label: planTab.label,
      Icon: ChartIcon,
      // The plan journey spans three routes; highlight the tab on any of them.
      activePaths: ["/profile", "/picture", "/plan", "/dashboard"],
      exact: false,
    },
  ];

  // Segment-aware prefix match: "/plan" must match "/plan/x" but not "/planners".
  const underPath = (base: string) => pathname === base || pathname.startsWith(`${base}/`);

  const isActive = (tab: (typeof tabs)[number]) => {
    if ("activePaths" in tab && tab.activePaths) {
      return tab.activePaths.some(underPath);
    }
    return tab.exact ? pathname === tab.href : underPath(tab.href);
  };

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white pb-[env(safe-area-inset-bottom)] sm:hidden print:hidden"
    >
      <div className="mx-auto flex h-16 max-w-md items-stretch">
        {tabs.map((tab) => {
          const active = isActive(tab);
          return (
            <Link
              key={tab.label}
              href={tab.href}
              aria-current={active ? "page" : undefined}
              className={`flex flex-1 flex-col items-center justify-center gap-0.5 text-xs font-medium transition-colors ${
                active ? "text-primary" : "text-faint"
              }`}
            >
              <tab.Icon className={`h-[22px] w-[22px] ${active ? "" : "opacity-70"}`} />
              {tab.label}
              <span
                aria-hidden="true"
                className={`h-0.5 w-8 rounded-full ${active ? "bg-accent" : "bg-transparent"}`}
              />
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
