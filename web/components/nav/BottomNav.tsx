"use client";

import { useState } from "react";
import Link from "@/components/Link";
import { usePathname } from "next/navigation";
import { getStoredJourneyAnswers, getStoredProfile } from "@/lib/storage";
import { useStorageValue } from "@/lib/hooks";
import { CalculatorIcon, ChartIcon, HomeIcon, MenuIcon, TargetIcon } from "./NavIcons";
import MobileMoreDrawer from "./MobileMoreDrawer";

/**
 * Mobile-only bottom tab bar — 5 spacious tabs matching Kenyan mobile-money
 * apps and Mwangaza Yield's navigation grammar. Hidden from sm: upward.
 */
export default function BottomNav() {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);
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
      activePaths: ["/profile", "/picture", "/plan", "/dashboard"],
      exact: false,
    },
  ];

  const underPath = (base: string) => pathname === base || pathname.startsWith(`${base}/`);

  const isActive = (tab: (typeof tabs)[number]) => {
    if ("activePaths" in tab && tab.activePaths) {
      return tab.activePaths.some(underPath);
    }
    return tab.exact ? pathname === tab.href : underPath(tab.href);
  };

  return (
    <>
      <nav
        aria-label="Mobile navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur sm:hidden print:hidden"
      >
        <div className="mx-auto flex h-16 max-w-md items-stretch">
          {tabs.map((tab) => {
            const active = isActive(tab);
            return (
              <Link
                key={tab.label}
                href={tab.href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-11 flex-1 flex-col items-center justify-center gap-0.5 text-xs font-medium transition-colors ${
                  active ? "text-primary" : "text-faint"
                }`}
              >
                <tab.Icon className={`h-[21px] w-[21px] ${active ? "" : "opacity-70"}`} />
                {tab.label}
                <span
                  aria-hidden="true"
                  className={`h-0.5 w-6 rounded-full ${active ? "bg-accent" : "bg-transparent"}`}
                />
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() => setMoreOpen(true)}
            aria-expanded={moreOpen}
            aria-label="More navigation"
            className={`flex min-h-11 flex-1 flex-col items-center justify-center gap-0.5 text-xs font-medium transition-colors ${
              moreOpen ? "text-primary" : "text-faint"
            }`}
          >
            <MenuIcon className={`h-[21px] w-[21px] ${moreOpen ? "" : "opacity-70"}`} />
            More
            <span
              aria-hidden="true"
              className={`h-0.5 w-6 rounded-full ${moreOpen ? "bg-accent" : "bg-transparent"}`}
            />
          </button>
        </div>
      </nav>

      <MobileMoreDrawer
        open={moreOpen}
        onClose={() => setMoreOpen(false)}
        pathname={pathname}
      />
    </>
  );
}
