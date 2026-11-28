"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Sun, Moon, Menu, X, ChevronDown, ArrowUpRight } from "lucide-react";
import { catalogGroups as categories, catalogProducts, GROUP_COLOR as CAT_COLOR, catalogPeriod } from "@/lib/catalog";
import { fmt, fmtMonth, unitLabel } from "@/lib/format";
import { useTheme } from "@/hooks/useTheme";
import Logo from "@/components/ui/Logo";
import SearchModal from "@/components/ui/SearchModal";
import Change from "@/components/ui/Change";

const links = [
  { name: "Dashboard", href: "/dashboard" },
  { name: "Tariflar", href: "/#tariflar" },
  { name: "Haqida", href: "/haqida" },
  { name: "Aloqa", href: "/aloqa" },
];

const featured = [...catalogProducts].filter((p) => p.group !== "yem").sort((a, b) => b.m1 - a.m1)[0];

export default function Navbar() {
  const pathname = usePathname();
  const { isDark, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const open = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  }, []);
  const scheduleClose = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMegaOpen(false), 160);
  }, []);

  const isActive = (href: string) => !href.includes("#") && pathname.startsWith(href);
  const inCategory = pathname.startsWith("/category") || pathname.startsWith("/product");

  return (
    <>
      {/* Announcement — honest about the data */}
      <div className="bg-[#17160F] text-[#F5F2EA]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-9 flex items-center justify-center gap-2 text-[13px]">
          <span className="font-mono text-[10px] uppercase tracking-wider bg-apricot text-ink rounded px-1.5 py-0.5">Beta</span>
          <span className="text-[#F5F2EA]/80 truncate">
            Bozor narxlari: Statistika agentligi, {fmtMonth(catalogPeriod)} · Valyuta: Markaziy bank
          </span>
          <Link href="/haqida#manbalar" className="hidden sm:inline text-[#F5F2EA] underline underline-offset-4 decoration-[#F5F2EA]/30 hover:decoration-[#F5F2EA]">
            Manbalar
          </Link>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 bg-paper/95 backdrop-blur-[6px] transition-[border-color] border-b ${
          scrolled || megaOpen ? "border-line" : "border-transparent"
        }`}
        onMouseLeave={scheduleClose}
      >
        <nav className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center gap-8" aria-label="Asosiy">
          <Logo />

          <ul className="hidden lg:flex items-center gap-1 text-[15px]">
            <li onMouseEnter={open}>
              <button
                type="button"
                onClick={() => setMegaOpen((v) => !v)}
                aria-expanded={megaOpen}
                className={`flex items-center gap-1 px-3 py-2 rounded-full transition-colors ${
                  megaOpen || inCategory ? "text-ink bg-paper-2" : "text-ink-2 hover:text-ink"
                }`}
              >
                Narxlar
                <ChevronDown size={15} className={`transition-transform ${megaOpen ? "rotate-180" : ""}`} />
              </button>
            </li>
            {links.map((l) => (
              <li key={l.href} onMouseEnter={scheduleClose}>
                <Link
                  href={l.href}
                  className={`block px-3 py-2 rounded-full transition-colors ${
                    isActive(l.href) ? "text-ink bg-paper-2" : "text-ink-2 hover:text-ink"
                  }`}
                >
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="hidden md:flex items-center gap-2 h-9 pl-3 pr-2 rounded-full border border-line text-sm text-muted hover:border-ink/30 hover:text-ink transition-colors"
            >
              <Search size={15} />
              <span className="pr-6">Mahsulot qidirish</span>
              <kbd className="font-mono text-[10px] border border-line rounded px-1.5 py-0.5">⌘K</kbd>
            </button>
            <button type="button" onClick={() => setSearchOpen(true)} className="md:hidden glass-circle w-9 h-9" aria-label="Qidirish">
              <Search size={16} />
            </button>
            <button type="button" onClick={toggle} className="glass-circle w-9 h-9" aria-label={isDark ? "Yorug' rejim" : "Qorong'i rejim"}>
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <Link href="/#ogohlantirish" className="hidden sm:inline-flex btn btn-ink !py-2.5 !px-4 !text-sm">
              Ogohlantirish olish
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden glass-circle w-9 h-9"
              aria-label="Menyuni ochish"
            >
              <Menu size={17} />
            </button>
          </div>
        </nav>

        {/* Mega menu */}
        {megaOpen && (
          <div className="hidden lg:block absolute inset-x-0 top-full border-b border-line bg-paper" onMouseEnter={open}>
            <div className="max-w-7xl mx-auto px-8 py-8 grid grid-cols-12 gap-8 rise" style={{ animationDuration: ".25s" }}>
              <div className="col-span-9 grid grid-cols-4 gap-x-8 gap-y-7">
                {categories.map((c) => (
                  <div key={c.slug}>
                    <Link href={`/category/${c.slug}`} className="group flex items-center gap-2 mb-3">
                      <span className="w-2.5 h-2.5 rounded-[3px]" style={{ background: CAT_COLOR[c.slug] }} />
                      <span className="font-medium text-ink group-hover:underline underline-offset-4">{c.name}</span>
                    </Link>
                    <ul className="space-y-1.5">
                      {catalogProducts.filter((p) => p.group === c.slug).slice(0, 5).map((p) => (
                        <li key={p.slug}>
                          <Link href={`/product/${p.slug}`} className="text-sm text-ink-2 hover:text-ink">
                            {p.name}
                          </Link>
                        </li>
                      ))}
                      {c.count > 5 && (
                        <li>
                          <Link href={`/category/${c.slug}`} className="text-sm text-muted hover:text-ink">
                            yana {c.count - 5} ta →
                          </Link>
                        </li>
                      )}
                    </ul>
                  </div>
                ))}
              </div>
              {featured && (
                <Link
                  href={`/product/${featured.slug}`}
                  className="col-span-3 group rounded-[14px] bg-paper-2 p-5 flex flex-col justify-between min-h-[220px]"
                >
                  <div>
                    <p className="kicker">{fmtMonth(catalogPeriod)} · eng ko&apos;p qimmatlagan</p>
                    <p className="font-display text-3xl mt-3 leading-tight text-ink">{featured.name}</p>
                  </div>
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="font-mono text-xl tabular-nums text-ink">{fmt(featured.price)} so&apos;m <span className="text-sm text-muted">/{unitLabel(featured.unit)}</span></p>
                      <Change value={featured.m1} className="text-sm" />
                    </div>
                    <ArrowUpRight size={20} className="text-ink-2 group-hover:text-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </Link>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Mobile full-screen menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] bg-paper flex flex-col lg:hidden" role="dialog" aria-modal="true" aria-label="Menyu">
          <div className="flex items-center justify-between px-5 h-16 border-b border-line">
            <Logo />
            <button type="button" onClick={() => setMobileOpen(false)} className="glass-circle w-9 h-9" aria-label="Yopish">
              <X size={17} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-5 py-6">
            <p className="kicker mb-3">Narxlar</p>
            <ul className="mb-8 border-t border-line">
              {categories.map((c) => (
                <li key={c.slug} className="border-b border-line">
                  <Link href={`/category/${c.slug}`} className="flex items-center gap-3 py-3.5 text-lg text-ink">
                    <span className="w-2.5 h-2.5 rounded-[3px]" style={{ background: CAT_COLOR[c.slug] }} />
                    {c.name}
                    <span className="ml-auto font-mono text-xs text-muted">{c.count}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="space-y-1">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={() => setMobileOpen(false)} className="block font-display text-4xl text-ink py-1">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="p-5 border-t border-line">
            <Link href="/#ogohlantirish" onClick={() => setMobileOpen(false)} className="btn btn-ink w-full">Ogohlantirish olish</Link>
          </div>
        </div>
      )}

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
