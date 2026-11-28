"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Search, CornerDownLeft } from "lucide-react";
import { catalogProducts as products, catalogGroups } from "@/lib/catalog";
import { fmt, unitLabel } from "@/lib/format";

const catName = Object.fromEntries(catalogGroups.map((c) => [c.slug, c.name]));

// Shown before the user types: everyday staples, not alphabetical order.
const POPULAR = ["guruch", "mol-goshti", "kartoshka", "piyoz", "pomidor", "tuxum", "yangi-sogilgan-sut", "oliy-navli-bugdoy-uni"]
  .map((slug) => products.find((p) => p.slug === slug))
  .filter((p): p is (typeof products)[number] => Boolean(p));

export default function SearchModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q ? products.filter((p) => p.name.toLowerCase().includes(q)) : POPULAR;
    return list.slice(0, 8);
  }, [query]);

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setActive(0);
      requestAnimationFrame(() => inputRef.current?.focus());
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => setActive(0), [query]);

  if (!isOpen) return null;

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") onClose();
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, results.length - 1));
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    }
    if (e.key === "Enter" && results[active]) {
      (listRef.current?.querySelectorAll("a")[active] as HTMLAnchorElement | undefined)?.click();
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[12vh]" onKeyDown={onKey}>
      <button type="button" aria-label="Yopish" className="absolute inset-0 bg-ink/30" onClick={onClose} />
      <div role="dialog" aria-modal="true" aria-label="Mahsulot qidirish" className="relative w-full max-w-xl surface shadow-[0_24px_60px_-20px_rgb(0_0_0/0.35)] overflow-hidden rise">
        <div className="flex items-center gap-3 px-5 border-b border-line">
          <Search size={18} className="text-muted shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Mahsulot nomi: guruch, piyoz, mol go'shti…"
            className="w-full bg-transparent py-4 text-[15px] text-ink placeholder:text-muted outline-none"
          />
          <kbd className="kicker border border-line rounded px-1.5 py-0.5">esc</kbd>
        </div>
        <p className="kicker px-5 pt-4 pb-2">{query ? `${results.length} ta natija` : "Ommabop"}</p>
        <ul ref={listRef} className="pb-2 max-h-[50vh] overflow-y-auto">
          {results.map((p, i) => (
            <li key={p.slug}>
              <Link
                href={`/product/${p.slug}`}
                onClick={onClose}
                onMouseEnter={() => setActive(i)}
                className={`flex items-center justify-between gap-4 px-5 py-2.5 ${i === active ? "bg-paper-2" : ""}`}
              >
                <span className="min-w-0">
                  <span className="block text-[15px] text-ink truncate">{p.name}</span>
                  <span className="block text-xs text-muted">{catName[p.group]}</span>
                </span>
                <span className="flex items-center gap-3 shrink-0">
                  <span className="font-mono text-sm tabular-nums text-ink">{fmt(p.price)} <span className="text-muted text-xs">/{unitLabel(p.unit)}</span></span>
                  {i === active && <CornerDownLeft size={14} className="text-muted" />}
                </span>
              </Link>
            </li>
          ))}
          {results.length === 0 && (
            <li className="px-5 py-8 text-center text-sm text-muted">Hech narsa topilmadi. Boshqa nom bilan urinib ko&apos;ring.</li>
          )}
        </ul>
      </div>
    </div>
  );
}
