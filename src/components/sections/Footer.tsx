import Link from "next/link";
import { catalogGroups as categories } from "@/lib/catalog";

const COLS: { title: string; links: [string, string][] }[] = [
  { title: "Narxlar", links: categories.map((c) => [c.name, `/category/${c.slug}`] as [string, string]) },
  {
    title: "Platforma",
    links: [
      ["Dashboard", "/dashboard"],
      ["Prognozlar", "/#prognoz"],
      ["Tariflar", "/#tariflar"],
    ],
  },
  {
    title: "Kompaniya",
    links: [
      ["Loyiha haqida", "/haqida"],
      ["Aloqa", "/aloqa"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-line overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 grid grid-cols-2 md:grid-cols-12 gap-10">
        <div className="col-span-2 md:col-span-5">
          <p className="text-[17px] leading-relaxed text-ink-2 max-w-sm">
            EconUz — O&apos;zbekiston bozoridagi narxlarni kuzatadigan mustaqil loyiha. Toshkentda qilingan.
          </p>
          <p className="text-sm text-muted mt-4 max-w-sm">
            Narxlar va inflyatsiya: Statistika agentligi (siat.stat.uz). Valyuta kurslari: Markaziy bank (cbu.uz).
          </p>
          <p className="kicker mt-6">Savol yoki taklif:</p>
          <Link href="/aloqa" className="link text-[17px] mt-1 inline-block">Bizga yozing</Link>
        </div>
        {COLS.map((col) => (
          <div key={col.title} className="md:col-span-2 last:md:col-span-3">
            <p className="kicker mb-4">{col.title}</p>
            <ul className="space-y-2.5">
              {col.links.map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="footer-link text-[15px] text-ink-2">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-16 flex flex-col sm:flex-row justify-between gap-2 text-xs text-muted border-t border-line pt-5">
        <span>© {new Date().getFullYear()} EconUz</span>
        <span>Rasmiy ochiq ma&apos;lumotlar asosida. Investitsiya maslahati emas.</span>
      </div>

      {/* Oversized wordmark, cropped by the page edge */}
      <div className="select-none pointer-events-none px-3 sm:px-5 -mb-[0.22em] mt-4" aria-hidden>
        <p className="font-display text-ink leading-[0.8] tracking-[-0.04em] whitespace-nowrap text-[clamp(6rem,27vw,26rem)]">
          Econ<span className="italic text-brand">uz</span>
        </p>
      </div>
    </footer>
  );
}
