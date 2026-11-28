import Link from "next/link";
import { movers, period } from "@/lib/market";
import { fmt, fmtMonth, unitLabel } from "@/lib/format";

function MoverTable({ title, note, rows, up }: {
  title: string;
  note: string;
  rows: { name: string; slug: string; change: number; price: number; unit: string }[];
  up: boolean;
}) {
  const max = Math.max(...rows.map((r) => Math.abs(r.change)), 1);
  return (
    <div>
      <div className="flex items-baseline justify-between border-b border-ink pb-3">
        <h3 className="font-display text-3xl text-ink">{title}</h3>
        <span className="kicker">{note}</span>
      </div>
      <ul>
        {rows.map((r, i) => (
          <li key={r.slug} className="border-b border-line">
            <Link href={`/product/${r.slug}`} className="grid grid-cols-[1.5rem_1fr_auto] sm:grid-cols-[1.5rem_1fr_8rem_5rem] items-center gap-3 py-3 group">
              <span className="font-mono text-xs text-muted">{i + 1}</span>
              <span className="text-[15px] text-ink truncate group-hover:underline underline-offset-4">{r.name}</span>
              <span className="hidden sm:block font-mono text-sm tabular-nums text-ink-2 text-right">{fmt(r.price)}<span className="text-muted text-xs">/{unitLabel(r.unit)}</span></span>
              <span className="relative text-right">
                <span
                  className={`absolute right-0 top-1/2 -translate-y-1/2 h-5 rounded-sm ${up ? "bg-up/10" : "bg-down/10"}`}
                  style={{ width: `${(Math.abs(r.change) / max) * 100}%` }}
                  aria-hidden
                />
                <span className={`relative font-mono text-sm tabular-nums pr-1 ${up ? "text-up" : "text-down"}`}>
                  {up ? "+" : "−"}{Math.abs(r.change).toFixed(1)}%
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function MarketOverview() {
  const { up: gainers, down: losers } = movers(6, 1);
  return (
    <section className="bg-paper-2 border-y border-line">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-12 gap-6 mb-14">
          <p className="kicker lg:col-span-3 pt-3">02 — {fmtMonth(period)}</p>
          <h2 className="lg:col-span-9 font-display text-5xl sm:text-6xl leading-[1] text-ink max-w-3xl">
            Nima qimmatladi, <em className="italic">nima arzonladi</em>.
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          <MoverTable title="Qimmatlaganlar" note="oldingi oyga nisbatan" rows={gainers} up />
          <MoverTable title="Arzonlaganlar" note="oldingi oyga nisbatan" rows={losers} up={false} />
        </div>
      </div>
    </section>
  );
}
