"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CALCULATOR_GROUPS } from "@/lib/tool-groups";
import { PLANNER_NAV_ITEMS } from "@/lib/planner-nav";
import { ArrowUpRightIcon, SearchIcon } from "./NavIcons";

interface PaletteItem {
  id: string;
  label: string;
  description?: string;
  category: string;
  external?: boolean;
  href: string;
}

export const JIPANGE_OPEN_PALETTE_EVENT = "jipange:open-palette";

function normalize(s: string) {
  return s.toLowerCase().replace(/\s+/g, " ").trim();
}

function fuzzyMatch(query: string, target: string): boolean {
  const q = normalize(query);
  const t = normalize(target);
  if (!q) return true;
  if (t.includes(q)) return true;
  let qi = 0;
  for (let ti = 0; ti < t.length && qi < q.length; ti++) {
    if (t[ti] === q[qi]) qi++;
  }
  return qi === q.length;
}

export default function CommandPalette({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const allItems = useMemo<PaletteItem[]>(() => {
    const planners: PaletteItem[] = PLANNER_NAV_ITEMS.map((item) => ({
      id: `planner-${item.href}`,
      label: item.title,
      description: item.tagline,
      category: "Planners",
      href: item.href,
    }));

    const calculators: PaletteItem[] = CALCULATOR_GROUPS.flatMap((group) =>
      group.calculators.map((tool) => ({
        id: `calc-${tool.href}`,
        label: tool.title,
        description: group.label,
        category: "Calculators",
        href: tool.href,
      })),
    );

    const pages: PaletteItem[] = [
      { id: "page-money-map", label: "Money Map", description: "How Kenya's money tools fit together", category: "Explore", href: "/money-map" },
      { id: "page-partners", label: "Partners", description: "Directory of Kenyan providers", category: "Explore", href: "/partners" },
      { id: "page-glossary", label: "Glossary", description: "Plain-English money terms", category: "Explore", href: "/glossary" },
      { id: "page-faq", label: "FAQ", description: "Common questions answered", category: "Explore", href: "/faq" },
      {
        id: "sister-mwangaza",
        label: "Mwangaza Yield (Sister App)",
        description: "CBK Treasury bills, bonds, auctions & research",
        category: "Sister App",
        href: "https://mwangazayield.org/",
        external: true,
      },
    ];

    return [...planners, ...calculators, ...pages];
  }, []);

  const filtered = useMemo(
    () =>
      allItems.filter((item) =>
        fuzzyMatch(query, `${item.label} ${item.description ?? ""} ${item.category}`),
      ),
    [allItems, query],
  );

  const grouped = useMemo(() => {
    const map: Record<string, PaletteItem[]> = {};
    for (const item of filtered) {
      (map[item.category] ??= []).push(item);
    }
    return map;
  }, [filtered]);

  const activate = useCallback(
    (item: PaletteItem) => {
      if (item.external) {
        window.open(item.href, "_blank", "noopener,noreferrer");
      } else {
        router.push(item.href);
      }
      onClose();
    },
    [onClose, router],
  );

  useEffect(() => {
    const el = listRef.current?.querySelector(`[data-idx="${selected}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [selected]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelected((s) => Math.min(s + 1, Math.max(0, filtered.length - 1)));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelected((s) => Math.max(0, s - 1));
      } else if (e.key === "Enter" && filtered[selected]) {
        e.preventDefault();
        activate(filtered[selected]);
      }
    },
    [activate, filtered, onClose, selected],
  );

  let globalIdx = 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-ink/40 px-4 pt-[10vh] backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Search planners and calculators"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="flex w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-2xl"
        onKeyDown={handleKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <SearchIcon className="h-4 w-4 shrink-0 text-muted" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelected(0);
            }}
            placeholder="Search planners, calculators & guides…"
            className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-faint"
            aria-label="Quick search"
            role="combobox"
            aria-expanded="true"
            aria-autocomplete="list"
            aria-controls="jipange-palette-results"
          />
          <kbd className="hidden shrink-0 rounded-md border border-border px-1.5 py-0.5 text-xs text-faint sm:block">
            Esc
          </kbd>
        </div>

        <ul
          ref={listRef}
          id="jipange-palette-results"
          role="listbox"
          className="max-h-80 overflow-y-auto py-1"
          aria-label="Search results"
        >
          {Object.entries(grouped).map(([category, items]) => (
            <li key={category} role="presentation">
              <p className="px-4 pb-1 pt-2 text-xs font-semibold uppercase tracking-wider text-faint">
                {category}
              </p>
              <ul role="group" aria-label={category}>
                {items.map((item) => {
                  const idx = globalIdx++;
                  const isSelected = idx === selected;
                  return (
                    <li
                      key={item.id}
                      data-idx={idx}
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => activate(item)}
                      className={`flex cursor-pointer items-center justify-between gap-3 px-4 py-2.5 text-sm transition-colors ${
                        isSelected ? "bg-canvas text-primary" : "text-ink hover:bg-canvas/70"
                      }`}
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium">{item.label}</span>
                        {item.description && (
                          <span className="block truncate text-xs text-faint">
                            {item.description}
                          </span>
                        )}
                      </span>
                      {item.external && (
                        <ArrowUpRightIcon className="h-3.5 w-3.5 shrink-0 text-muted" />
                      )}
                    </li>
                  );
                })}
              </ul>
            </li>
          ))}
          {filtered.length === 0 && (
            <li className="px-4 py-6 text-center text-sm text-muted">
              No results for <span className="font-medium text-ink">{query}</span>
            </li>
          )}
        </ul>

        <div className="flex items-center gap-3 border-t border-border bg-canvas/70 px-4 py-2 text-xs text-faint">
          <span>↑↓ navigate</span>
          <span>↵ open</span>
          <span className="ml-auto">⌘K / Ctrl+K to toggle</span>
        </div>
      </div>
    </div>
  );
}

export function CommandPaletteHost() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    }
    function onOpen() {
      setOpen(true);
    }
    window.addEventListener("keydown", onKey);
    document.addEventListener(JIPANGE_OPEN_PALETTE_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener(JIPANGE_OPEN_PALETTE_EVENT, onOpen);
    };
  }, []);

  if (!open) return null;
  return <CommandPalette onClose={() => setOpen(false)} />;
}
