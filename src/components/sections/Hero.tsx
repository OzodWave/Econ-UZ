import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products, categories, getProductBySlug, getProductChangePercent } from "@/lib/data";
import { fmt, fmtDate } from "@/lib/format";
import Sparkline from "@/components/ui/Sparkline";
import Change from "@/components/ui/Change";

const BOARD = [
  "oziq-ovqat-guruch",
  "oziq-ovqat-mol-goshti",
  "oziq-ovqat-kartoshka",
  "oziq-ovqat-piyoz",
  "oziq-ovqat-sut",
  "qurilish-sement-m400",
  "tekstil-paxta-tolasi",
  "elektronika-muzlatgich",
];

const UNIT: Record<string, string> = { kg: "kg", l: "litr", "50kg": "qop, 50 kg", m: "metr", dona: "dona" };

export default function Hero() {
  const rows = BOARD.map((slug) => getProductBySlug(slug)).filter(Boolean).map((p) => ({
    ...p!,
    week: getProductChangePercent(p!, 7),
  }));
  const asOf = products[0]?.history.at(-1)?.date ?? "";

  return (
    <section className="relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-16 lg:pb-24 grid lg:grid-cols-12 gap-12 lg:gap-10 items-start">
        {/* Copy */}
        <div className="lg:col-span-6 lg:pt-6">
          <p className="kicker flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-up" />
            O&apos;zbekiston bozor narxlari · {asOf && fmtDate(asOf)}
          </p>
          <h1 className="font-display text-[3.4rem] leading-[0.95] sm:text-7xl xl:text-[5.6rem] mt-6 text-ink">
            Bozorda nima qancha turadi&nbsp;— <em className="italic text-brand">har kuni</em>, bir joyda.
          </h1>
          <p className="mt-7 text-lg leading-relaxed text-ink-2 max-w-[34rem]">
            Oziq-ovqat, qurilish materiallari, tekstil va texnika narxlarini kuzatamiz. Nima
            qimmatlashayotganini va qayerda <span className="scribble text-ink">arzonroq</span> ekanini bir qarashda ko&apos;ring.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link href="#narxlar" className="btn btn-ink !px-6 !py-3.5">
              Narxlarni ko&apos;rish
              <ArrowRight size={16} />
            </Link>
            <Link href="/dashboard" className="link text-[15px]">
              Dashboardni ochish
            </Link>
          </div>

          <dl className="mt-14 grid grid-cols-3 max-w-md border-t border-line">
            {[
              [String(products.length), "mahsulot"],
              [String(categories.length), "tarmoq"],
              ["365", "kunlik tarix"],
            ].map(([n, l]) => (
              <div key={l} className="pt-4 pr-4">
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-4xl text-ink leading-none">{n}</dd>
                <dd className="text-sm text-muted mt-1.5">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Price board — the product itself, not a decoration */}
        <div className="lg:col-span-6 surface overflow-hidden shadow-[0_1px_0_rgb(var(--line)),0_30px_60px_-30px_rgb(var(--ink)/0.25)]">
          <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-line">
            <div>
              <p className="font-medium text-ink">Bugungi narxlar</p>
              <p className="text-xs text-muted mt-0.5">Namunaviy ma&apos;lumot · so&apos;mda</p>
            </div>
            <span className="kicker">kunlik yangilanadi</span>
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="kicker border-b border-line">
                <th className="font-normal px-5 sm:px-6 py-2.5">Mahsulot</th>
                <th className="font-normal py-2.5 text-right">Narx</th>
                <th className="font-normal py-2.5 text-right pl-4">7 kun</th>
                <th className="font-normal py-2.5 pr-5 sm:pr-6 text-right hidden sm:table-cell">30 kun</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((p) => (
                <tr key={p.slug} className="border-b border-line last:border-0 hover:bg-paper-2/70 transition-colors">
                  <td className="px-5 sm:px-6 py-3">
                    <Link href={`/product/${p.slug}`} className="block">
                      <span className="text-[15px] text-ink">{p.name}</span>
                      <span className="text-xs text-muted ml-1.5">/ {UNIT[p.unit] ?? p.unit}</span>
                    </Link>
                  </td>
                  <td className="py-3 text-right font-mono text-[15px] tabular-nums text-ink whitespace-nowrap">{fmt(p.price)}</td>
                  <td className="py-3 pl-4 text-right text-[13px] whitespace-nowrap">
                    <Change value={p.week} />
                  </td>
                  <td className="py-3 pr-5 sm:pr-6 hidden sm:table-cell">
                    <Sparkline data={p.sparkline} className="ml-auto" width={84} height={24} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <Link
            href="/dashboard"
            className="flex items-center justify-between px-5 sm:px-6 py-3.5 bg-paper-2 text-sm text-ink-2 hover:text-ink border-t border-line"
          >
            Barcha {products.length} ta mahsulot
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
