import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products, regions, period, fx, getProduct, latest, change, lastN } from "@/lib/market";
import { fmt, fmtMonth, fmtNum, unitLabel } from "@/lib/format";
import Sparkline from "@/components/ui/Sparkline";
import Change from "@/components/ui/Change";

const BOARD = [
  "guruch",
  "mol-goshti",
  "kartoshka",
  "piyoz",
  "yangi-sogilgan-sut",
  "tuxum",
  "oliy-navli-bugdoy-uni",
  "kungaboqar-yogi",
];

export default function Hero() {
  const rows = BOARD.map(getProduct).filter((p): p is NonNullable<typeof p> => Boolean(p));
  const firstYear = Math.min(...products.map((p) => Number(p.series[0][0].slice(0, 4))));
  const rates = ["USD", "EUR", "RUB"].map((c) => fx.now.find((r) => r.ccy === c)).filter(Boolean);

  return (
    <section className="relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-16 lg:pb-24 grid lg:grid-cols-12 gap-12 lg:gap-10 items-start">
        {/* Copy */}
        <div className="lg:col-span-6 lg:pt-6">
          <p className="kicker flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-up" />
            O&apos;zbekiston bozor narxlari · {fmtMonth(period)}
          </p>
          <h1 className="font-display text-[3.4rem] leading-[0.95] sm:text-7xl xl:text-[5.6rem] mt-6 text-ink">
            Bozorda nima qancha turadi&nbsp;— <em className="italic text-brand">har oy</em>, har viloyatda.
          </h1>
          <p className="mt-7 text-lg leading-relaxed text-ink-2 max-w-[34rem]">
            Statistika agentligi 14 hudud bozorlaridan yig&apos;adigan o&apos;rtacha narxlar, Markaziy bank kurslari va
            inflyatsiya — <span className="scribble text-ink">tushunarli</span> ko&apos;rinishda.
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
              [String(regions.length), "hudud"],
              [String(firstYear), "yildan beri tarix"],
            ].map(([n, l]) => (
              <div key={l} className="pt-4 pr-4">
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-4xl text-ink leading-none">{n}</dd>
                <dd className="text-sm text-muted mt-1.5">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Price board */}
        <div className="lg:col-span-6 space-y-3">
          <div className="surface overflow-hidden shadow-[0_1px_0_rgb(var(--line)),0_30px_60px_-30px_rgb(var(--ink)/0.25)]">
            <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-line">
              <div>
                <p className="font-medium text-ink">Bozorlardagi o&apos;rtacha narx</p>
                <p className="text-xs text-muted mt-0.5">{fmtMonth(period)} · so&apos;mda · manba: O&apos;zStat</p>
              </div>
              <span className="kicker hidden sm:block">oylik</span>
            </div>
            <table className="w-full text-left">
              <thead>
                <tr className="kicker border-b border-line">
                  <th className="font-normal px-5 sm:px-6 py-2.5">Mahsulot</th>
                  <th className="font-normal py-2.5 text-right">Narx</th>
                  <th className="font-normal py-2.5 text-right pl-4">1 oy</th>
                  <th className="font-normal py-2.5 text-right pl-4 hidden md:table-cell">1 yil</th>
                  <th className="font-normal py-2.5 pr-5 sm:pr-6 text-right hidden sm:table-cell">2 yil</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((p) => (
                  <tr key={p.slug} className="border-b border-line last:border-0 hover:bg-paper-2/70 transition-colors">
                    <td className="px-5 sm:px-6 py-3">
                      <Link href={`/product/${p.slug}`} className="block">
                        <span className="text-[15px] text-ink">{p.name.replace(" bug'doy uni", " un")}</span>
                        <span className="text-xs text-muted ml-1.5">/ {unitLabel(p.unit)}</span>
                      </Link>
                    </td>
                    <td className="py-3 text-right font-mono text-[15px] tabular-nums text-ink whitespace-nowrap">{fmt(latest(p))}</td>
                    <td className="py-3 pl-4 text-right text-[13px] whitespace-nowrap">
                      <Change value={change(p, 1)} />
                    </td>
                    <td className="py-3 pl-4 text-right text-[13px] whitespace-nowrap hidden md:table-cell">
                      <Change value={change(p, 12)} />
                    </td>
                    <td className="py-3 pr-5 sm:pr-6 hidden sm:table-cell">
                      <Sparkline data={lastN(p, 24)} className="ml-auto" width={80} height={24} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Link
              href="/dashboard"
              className="flex items-center justify-between px-5 sm:px-6 py-3.5 bg-paper-2 text-sm text-ink-2 hover:text-ink border-t border-line"
            >
              Barcha {products.length} ta mahsulot va 14 hudud
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="surface px-5 sm:px-6 py-3.5 flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="kicker">Markaziy bank · {rates[0]?.date}</span>
            {rates.map((r) => (
              <span key={r!.ccy} className="font-mono text-sm tabular-nums text-ink whitespace-nowrap">
                {r!.ccy} {fmtNum(r!.rate, 2)}
                <span className={`ml-1.5 text-xs ${r!.diff >= 0 ? "text-up" : "text-down"}`}>
                  {r!.diff >= 0 ? "+" : "−"}
                  {fmtNum(Math.abs(r!.diff), 2)}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
