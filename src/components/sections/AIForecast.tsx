import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getProductBySlug, getProductForecastSeries } from "@/lib/data";
import { fmt } from "@/lib/format";
import ForecastChart, { type ChartPoint } from "@/components/ui/ForecastChart";

const SLUG = "oziq-ovqat-guruch";

export default function AIForecast() {
  const product = getProductBySlug(SLUG);
  if (!product) return null;
  const { points, summary } = getProductForecastSeries(product);
  const today = product.history.at(-1)!.date;
  const histStart = points.findIndex((p) => p.date === today) - 270;

  // Weekly samples keep the chart light and readable.
  const data: ChartPoint[] = points
    .slice(Math.max(0, histStart), histStart + 270 + 181)
    .filter((_, i, arr) => i % 7 === 0 || i === arr.length - 1 || arr[i].date === today)
    .map((p) => ({
      date: p.date,
      price: p.price,
      forecast: p.forecast ?? (p.date === today ? p.price : undefined),
      band: p.lower && p.upper ? [p.lower, p.upper] : undefined,
    }));

  const now = product.price;
  const horizons = [
    { label: "1 oydan keyin", value: summary.oneMonth },
    { label: "5 oydan keyin", value: summary.fiveMonths },
    { label: "1 yildan keyin", value: summary.oneYear },
  ];

  return (
    <section id="prognoz" className="scroll-mt-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <p className="kicker">03 — Prognoz</p>
          <h2 className="font-display text-5xl sm:text-6xl leading-[1] text-ink mt-6">
            Guruch narxi qayerga ketyapti?
          </h2>
          <p className="mt-6 text-[17px] leading-relaxed text-ink-2">
            Har bir mahsulot uchun oxirgi bir yillik narx tarixi va mavsumiylik asosida keyingi oylarga taxmin
            chiqaramiz. Soya — ehtimoliy oraliq. Bu taxmin, kafolat emas.
          </p>
          <dl className="mt-10 border-t border-line">
            {horizons.map((h) => {
              const pct = ((h.value - now) / now) * 100;
              return (
                <div key={h.label} className="flex items-baseline justify-between py-3.5 border-b border-line">
                  <dt className="text-[15px] text-ink-2">{h.label}</dt>
                  <dd className="font-mono tabular-nums text-ink">
                    {fmt(h.value)}
                    <span className={`ml-3 text-sm ${pct >= 0 ? "text-up" : "text-down"}`}>
                      {pct >= 0 ? "+" : "−"}{Math.abs(pct).toFixed(1)}%
                    </span>
                  </dd>
                </div>
              );
            })}
          </dl>
          <Link href={`/product/${SLUG}`} className="mt-8 inline-flex items-center gap-2 link text-[15px]">
            Guruch sahifasini ochish <ArrowRight size={15} />
          </Link>
        </div>

        <figure className="lg:col-span-8 surface p-5 sm:p-7 flex flex-col">
          <figcaption className="flex flex-wrap items-baseline justify-between gap-3 mb-4">
            <div>
              <p className="font-medium text-ink">Guruch, 1 kg</p>
              <p className="font-mono text-2xl tabular-nums text-ink mt-1">{fmt(now)} so&apos;m</p>
            </div>
            <div className="flex items-center gap-5 text-xs text-ink-2">
              <span className="flex items-center gap-2"><span className="w-5 h-px bg-ink" />Tarix</span>
              <span className="flex items-center gap-2"><span className="w-5 border-t border-dashed border-brand" />Prognoz</span>
              <span className="flex items-center gap-2"><span className="w-4 h-3 bg-brand/15 rounded-sm" />Oraliq</span>
            </div>
          </figcaption>
          <div className="flex-1 min-h-[300px]">
            <ForecastChart data={data} today={today} />
          </div>
        </figure>
      </div>
    </section>
  );
}
