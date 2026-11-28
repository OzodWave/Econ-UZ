import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getProduct, forecast, forecastSeries, latest } from "@/lib/market";
import { fmt, fmtMonth } from "@/lib/format";
import ForecastChart from "@/components/ui/ForecastChart";

const SLUG = "pomidor";

export default function AIForecast() {
  const product = getProduct(SLUG);
  if (!product) return null;
  const { points } = forecast(product, 6);
  const data = forecastSeries(product, 36, 6);
  const lastDate = product.series[product.series.length - 1][0];
  const now = latest(product);
  const peak = points.reduce((a, b) => ((b.forecast ?? 0) > (a.forecast ?? 0) ? b : a));
  const horizons = [points[0], points[2], points[5]];

  return (
    <section id="prognoz" className="scroll-mt-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4">
          <p className="kicker">03 — Prognoz</p>
          <h2 className="font-display text-5xl sm:text-6xl leading-[1] text-ink mt-6">Pomidor qishda qancha turadi?</h2>
          <p className="mt-6 text-[17px] leading-relaxed text-ink-2">
            Har yili bir xil: kuzda arzon, qishda issiqxona pomidori bir necha baravar qimmat. Oxirgi olti yillik
            mavsumiylik va bir yillik trend asosida {fmtMonth(peak.date)}da taxminan{" "}
            <b className="font-medium text-ink">{fmt(peak.forecast!)} so&apos;m</b> kutiladi. Soya — 90% ehtimoliy oraliq.
          </p>
          <dl className="mt-10 border-t border-line">
            {horizons.map((h) => {
              const pct = ((h.forecast! - now) / now) * 100;
              return (
                <div key={h.date} className="flex items-baseline justify-between py-3.5 border-b border-line">
                  <dt className="text-[15px] text-ink-2 capitalize">{fmtMonth(h.date)}</dt>
                  <dd className="font-mono tabular-nums text-ink">
                    {fmt(h.forecast!)}
                    <span className={`ml-3 text-sm ${pct >= 0 ? "text-up" : "text-down"}`}>
                      {pct >= 0 ? "+" : "−"}
                      {Math.abs(pct).toFixed(0)}%
                    </span>
                  </dd>
                </div>
              );
            })}
          </dl>
          <p className="mt-4 text-xs text-muted">Bu statistik taxmin, kafolat emas.</p>
          <Link href={`/product/${SLUG}`} className="mt-6 inline-flex items-center gap-2 link text-[15px]">
            Pomidor sahifasini ochish <ArrowRight size={15} />
          </Link>
        </div>

        <figure className="lg:col-span-8 surface p-5 sm:p-7 flex flex-col">
          <figcaption className="flex flex-wrap items-baseline justify-between gap-3 mb-4">
            <div>
              <p className="font-medium text-ink">Pomidor, 1 kg · bozorlardagi o&apos;rtacha narx</p>
              <p className="font-mono text-2xl tabular-nums text-ink mt-1">
                {fmt(now)} so&apos;m <span className="text-sm text-muted">{fmtMonth(lastDate)}</span>
              </p>
            </div>
            <div className="flex items-center gap-5 text-xs text-ink-2">
              <span className="flex items-center gap-2"><span className="w-5 h-px bg-ink" />Haqiqiy</span>
              <span className="flex items-center gap-2"><span className="w-5 border-t border-dashed border-brand" />Taxmin</span>
              <span className="flex items-center gap-2"><span className="w-4 h-3 bg-brand/15 rounded-sm" />Oraliq</span>
            </div>
          </figcaption>
          <div className="flex-1 min-h-[320px]">
            <ForecastChart data={data} lastDate={lastDate} />
          </div>
          <p className="mt-3 text-xs text-muted">Manba: Statistika agentligi, 1.11.03.0002. Taxmin — EconUz hisobi.</p>
        </figure>
      </div>
    </section>
  );
}
