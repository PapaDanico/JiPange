"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { ChevronDownIcon } from "./NavIcons";

/**
 * Header nav disclosure: a button that reveals a panel of links below it.
 * Deliberately not role="menu"/"menuitem" — that ARIA pattern implies
 * arrow-key roving-tabindex menu behavior meant for action menus, and is a
 * common misuse for what's really just a collapsible list of navigation
 * links (see the ARIA APG's "Disclosure Navigation Menu" pattern). Plain
 * links inside a labelled, conditionally-rendered panel are simpler, robust
 * with screen readers, and need no custom keyboard model beyond Escape.
 */
export default function NavDropdown({
  label,
  active,
  panelClassName = "w-80",
  children,
}: {
  label: string;
  active?: boolean;
  panelClassName?: string;
  children: ReactNode;
}) {
  const [openPath, setOpenPath] = useState<string | null>(null);
  const pathname = usePathname();
  const open = openPath === pathname;
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpenPath(null);
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenPath(null);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={wrapperRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
        className={`inline-flex min-h-11 items-center gap-1 whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
          active
            ? "bg-primary text-background"
            : open
              ? "bg-canvas text-ink"
              : "text-muted hover:bg-canvas hover:text-ink"
        }`}
      >
        {label}
        <ChevronDownIcon className={`h-3.5 w-3.5 transition-transform duration-150 ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div
          id={panelId}
          className={`absolute left-1/2 top-full z-50 mt-2.5 max-w-[92vw] -translate-x-1/2 rounded-2xl border border-border bg-white p-2 shadow-xl ${panelClassName}`}
          onClick={(e) => {
            if ((e.target as HTMLElement).closest("a")) setOpenPath(null);
          }}
        >
          {children}
        </div>
      )}
    </div>
  );
}
