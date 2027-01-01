"use client";

import { useEffect, useRef } from "react";
import Link from "@/components/Link";
import { ArrowUpRightIcon, CloseIcon, SearchIcon } from "./NavIcons";
import { JIPANGE_OPEN_PALETTE_EVENT } from "./CommandPalette";

interface MobileMoreDrawerProps {
  open: boolean;
  onClose: () => void;
  pathname: string;
}

const SECONDARY_LINKS = [
  { href: "/money-map", label: "Money Map", desc: "Visual guide to Kenyan money tools" },
  { href: "/partners", label: "Partners", desc: "Banks, SACCOs, MMFs & providers" },
  { href: "/glossary", label: "Glossary", desc: "Plain-English financial terms" },
  { href: "/faq", label: "FAQ", desc: "Common questions answered" },
  { href: "/about", label: "About", desc: "Why we built JiPange" },
  { href: "/support", label: "Support", desc: "Get help or share feedback" },
];

export default function MobileMoreDrawer({ open, onClose, pathname }: MobileMoreDrawerProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeBtnRef.current?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-end bg-ink/40 backdrop-blur-sm sm:hidden print:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="More navigation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[85vh] flex-col rounded-t-3xl border-t border-border bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
          <div>
            <p className="font-display text-base font-bold text-ink">Explore JiPange</p>
            <p className="text-xs text-muted">Guides, directory &amp; sister tools</p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-muted transition-colors hover:bg-canvas hover:text-ink"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              document.dispatchEvent(new CustomEvent(JIPANGE_OPEN_PALETTE_EVENT));
            }}
            className="mb-4 flex min-h-11 w-full items-center gap-2.5 rounded-xl border border-border bg-canvas px-3.5 text-left text-sm text-muted transition-colors hover:text-ink"
          >
            <SearchIcon className="h-4 w-4 shrink-0" />
            <span>Search planners &amp; calculators…</span>
          </button>

          <p className="mb-1.5 px-2 text-xs font-semibold uppercase tracking-wider text-faint">
            More pages
          </p>
          <div className="flex flex-col gap-1">
            {SECONDARY_LINKS.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-11 flex-col justify-center rounded-xl px-3 py-2.5 transition-colors ${
                    active ? "bg-primary text-background" : "text-ink hover:bg-canvas"
                  }`}
                >
                  <span className="text-sm font-medium">{item.label}</span>
                  <span className={`text-xs ${active ? "text-background/80" : "text-faint"}`}>
                    {item.desc}
                  </span>
                </Link>
              );
            })}
          </div>

          <a
            href="https://mwangazayield.org/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="mt-4 flex min-h-11 items-center justify-between rounded-2xl border border-border bg-canvas px-4 py-3 transition-colors hover:border-accent"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-accent-ink">
                Sister app
              </p>
              <p className="text-sm font-semibold text-ink">Mwangaza Yield — bonds &amp; T-bills</p>
              <p className="text-xs text-muted">CBK rates, auctions, yield curve &amp; research</p>
            </div>
            <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-accent-ink" />
          </a>
        </div>
      </div>
    </div>
  );
}
