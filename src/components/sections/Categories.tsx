import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories, getCategoryIndexSeries } from "@/lib/data";
import Sparkline from "@/components/ui/Sparkline";
import Change from "@/components/ui/Change";

export const CAT_COLOR: Record<string, string> = {
  "oziq-ovqat": "#C2573A",
  qurilish: "#5B6B73",
  tekstil: "#3E4F8A",
  elektronika: "#0F6E6A",
};

export default function Categories() {
  return (
    <section id="narxlar" className="scroll-mt-24 border-t border-line">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-12 gap-6 mb-12">
          <p className="kicker lg:col-span-3 pt-3">01 — Tarmoqlar</p>
          <div className="lg:col-span-9">
            <h2 className="font-display text-5xl sm:text-6xl leading-[1] text-ink max-w-3xl">
              To&apos;rt tarmoq, bitta jadval.
            </h2>
            <p className="mt-5 text-lg text-ink-2 max-w-2xl">
              Har bir tarmoq bo&apos;yicha o&apos;rtacha narx o&apos;zgarishi, mahsulotlar soni va oxirgi 90 kunlik yo&apos;nalish.
            </p>
          </div>
        </div>

        <ol className="border-t border-ink">
          {categories.map((c, i) => {
            const series = getCategoryIndexSeries(c.slug).slice(-90).map((p) => p.index);
            const signed = c.growthType === "up" ? c.avgGrowth : -c.avgGrowth;
            return (
              <li key={c.id} className="border-b border-line">
                <Link
                  href={`/category/${c.slug}`}
                  className="group grid grid-cols-12 gap-x-4 gap-y-3 items-center py-7 sm:py-8 px-1 hover:bg-paper-2/60 transition-colors"
                >
                  <span className="col-span-2 sm:col-span-1 font-mono text-sm text-muted">0{i + 1}</span>
                  <div className="col-span-10 sm:col-span-6 lg:col-span-5">
                    <h3 className="font-display text-3xl sm:text-4xl leading-tight text-ink flex items-center gap-3">
                      <span className="inline-block w-3 h-3 rounded-[3px] shrink-0" style={{ background: CAT_COLOR[c.slug] }} />
                      {c.name}
                    </h3>
                    <p className="mt-2 text-[15px] text-ink-2 max-w-md">{c.description}</p>
                  </div>
                  <div className="col-start-3 col-span-10 sm:col-start-auto sm:col-span-5 lg:col-span-6 grid grid-cols-3 lg:grid-cols-4 items-center gap-4">
                    <div>
                      <p className="kicker">Mahsulot</p>
                      <p className="font-mono text-lg tabular-nums text-ink mt-1">{c.productCount}</p>
                    </div>
                    <div>
                      <p className="kicker">Hafta</p>
                      <Change value={signed} className="text-lg mt-1 block" />
                    </div>
                    <Sparkline data={series} width={120} height={36} className="hidden lg:block col-span-1" stroke={CAT_COLOR[c.slug]} />
                    <ArrowUpRight
                      size={22}
                      className="justify-self-end text-muted group-hover:text-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition"
                    />
                  </div>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
