import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  products,
  period,
  sources,
  getProduct,
  getGroup,
  productsInGroup,
  latest,
  change,
  lastN,
  forecast,
  forecastSeries,
  regionalPrices,
} from "@/lib/market";
import { GROUP_COLOR } from "@/lib/catalog";
import { fmt, fmtMonth, unitLabel } from "@/lib/format";
import PageShell, { Crumbs, Source } from "@/components/sections/PageShell";
import PriceHistory from "@/components/ui/PriceHistory";
import ForecastChart from "@/components/ui/ForecastChart";
import Sparkline from "@/components/ui/Sparkline";
import Change from "@/components/ui/Change";

const MONTHS = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProduct(params.slug);
  if (!p) return {};
  return {
    title: `${p.name} narxi`,
    description: `${p.name}: bozorlardagi o'rtacha narx ${fmt(latest(p))} so'm/${unitLabel(p.unit)} (${fmtMonth(period)}). Hududlar bo'yicha taqqoslash, tarix va prognoz.`,
  };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const p = getProduct(params.slug);
  if (!p) notFound();
  const group = getGroup(p.group)!;
  const price = latest(p);
  const lastDate = p.series[p.series.length - 1][0];
  const stale = lastDate !== period;
  const fc = forecast(p, 6);
  const regional = regionalPrices(p);
  const maxRegional = Math.max(...regional.map((r) => r.price));
  const related = productsInGroup(p.group).filter((x) => x.slug !== p.slug);
  const S = fc.seasonal;
  const cheapest = S.indexOf(Math.min(...S));
  const dearest = S.indexOf(Math.max(...S));
  const seasonalSwing = (Math.max(...S) / Math.min(...S) - 1) * 100;

  return (
    <PageShell>
      <Crumbs items={[["Bosh sahifa", "/"], [group.name, `/category/${group.slug}`], [p.name]]} />

      {/* Header */}
      <header className="grid lg:grid-cols-12 gap-8 items-end pb-10 border-b border-line">
        <div className="lg:col-span-7">
          <p className="kicker flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-[3px]" style={{ background: GROUP_COLOR[p.group] }} />
            {group.name}
          </p>
          <h1 className="font-display text-6xl sm:text-7xl leading-none text-ink mt-4">{p.name}</h1>
          <p className="mt-6 font-mono text-4xl sm:text-5xl tabular-nums text-ink">
            {fmt(price)} <span className="text-xl text-muted">so&apos;m / {unitLabel(p.unit)}</span>
          </p>
          <p className="mt-3 text-sm text-muted">
            Bozorlardagi o&apos;rtacha narx, {fmtMonth(lastDate)}
            {stale && " — bu mahsulot oxirgi oyda sotuvda bo'lmagan"}
          </p>
        </div>
        <dl className="lg:col-span-5 grid grid-cols-3 border-t border-line lg:border-t-0">
          {[
            ["1 oyda", change(p, 1)],
            ["1 yilda", change(p, 12)],
            ["3 yilda", change(p, 36)],
          ].map(([label, v]) => (
            <div key={String(label)} className="pt-4 lg:pt-0 lg:pl-6 lg:border-l border-line">
              <dt className="kicker">{label}</dt>
              <dd className="mt-2 text-xl">
                <Change value={Number(v)} />
              </dd>
            </div>
          ))}
        </dl>
      </header>

      {/* History */}
      <section className="py-12 border-b border-line">
        <h2 className="font-display text-4xl text-ink mb-6">Narx tarixi</h2>
        <PriceHistory series={p.series} />
        <Source>
          Manba: {sources.prices.name}, {sources.prices.dataset}.
        </Source>
      </section>

      {/* Seasonality + forecast */}
      <section className="py-12 border-b border-line grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <h2 className="font-display text-4xl text-ink">Mavsumiylik</h2>
          <p className="mt-4 text-[15px] leading-relaxed text-ink-2">
            Oxirgi olti yil bo&apos;yicha {p.name.toLowerCase()} odatda <b className="font-medium text-ink">{MONTHS[cheapest]}</b>da eng
            arzon, <b className="font-medium text-ink">{MONTHS[dearest]}</b>da eng qimmat. Farq — taxminan{" "}
            <b className="font-medium text-ink">{Math.round(seasonalSwing)}%</b>.
          </p>
          <div className="mt-6 flex items-end gap-1.5 h-28" aria-label="Oylar bo'yicha mavsumiy omil">
            {S.map((v, i) => {
              const min = Math.min(...S);
              const max = Math.max(...S);
              const h = 18 + ((v - min) / (max - min || 1)) * 82;
              return (
                <div key={i} className="flex-1 h-full flex flex-col items-center justify-end gap-1.5">
                  <div
                    className={`w-full rounded-sm ${i === cheapest ? "bg-up" : i === dearest ? "bg-down" : "bg-ink/20"}`}
                    style={{ height: `${h}%` }}
                    title={`${MONTHS[i]}: ${((v - 1) * 100).toFixed(1)}%`}
                  />
                  <span className="font-mono text-[10px] text-muted">{MONTHS[i].slice(0, 1).toUpperCase()}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="flex items-baseline justify-between gap-4 mb-4">
            <h2 className="font-display text-4xl text-ink">Keyingi 6 oy</h2>
            {fc.reliable && <span className="kicker">taxmin · 90% oraliq</span>}
          </div>
          {fc.reliable ? (
            <>
              <div className="surface p-4 sm:p-6">
                <div className="h-[280px]">
                  <ForecastChart data={forecastSeries(p, 24, 6)} lastDate={lastDate} />
                </div>
              </div>
              <div className="grid grid-cols-3 mt-4 border-t border-line">
                {[0, 2, 5].map((i) => {
                  const pt = fc.points[i];
                  const pct = ((pt.forecast! - price) / price) * 100;
                  return (
                    <div key={pt.date} className="pt-3 pr-3">
                      <p className="kicker">{fmtMonth(pt.date)}</p>
                      <p className="font-mono tabular-nums text-ink mt-1">
                        {fmt(pt.forecast!)}{" "}
                        <span className={`text-sm ${pct >= 0 ? "text-up" : "text-down"}`}>
                          {pct >= 0 ? "+" : "−"}
                          {Math.abs(pct).toFixed(0)}%
                        </span>
                      </p>
                      <p className="text-xs text-muted font-mono">
                        {fmt(pt.band![0])}–{fmt(pt.band![1])}
                      </p>
                    </div>
                  );
                })}
              </div>
              <Source>Taxmin — EconUz hisobi: bir yillik trend × oylik mavsumiy omil. Kafolat emas.</Source>
            </>
          ) : (
            <div className="surface p-6 text-[15px] text-ink-2 leading-relaxed">
              {p.name} narxi mavsumga qarab juda keskin o&apos;zgaradi yoki ayrim oylarda bozorda bo&apos;lmaydi, shuning uchun
              ishonchli prognoz chiqarib bo&apos;lmaydi. Yuqoridagi mavsumiylik grafigi qaysi oylarda arzonroq bo&apos;lishini
              ko&apos;rsatadi.
            </div>
          )}
        </div>
      </section>

      {/* Regions */}
      <section className="py-12 border-b border-line">
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
          <h2 className="font-display text-4xl text-ink">Hududlar bo&apos;yicha</h2>
          <span className="kicker">{fmtMonth(lastDate)} · arzonidan qimmatiga</span>
        </div>
        <table className="w-full text-left">
          <thead>
            <tr className="kicker border-b border-ink">
              <th className="font-normal py-2.5">Hudud</th>
              <th className="font-normal py-2.5 text-right">Narx</th>
              <th className="font-normal py-2.5 pl-6 hidden md:table-cell w-[40%]" />
              <th className="font-normal py-2.5 text-right">O&apos;rtachadan</th>
              <th className="font-normal py-2.5 text-right hidden sm:table-cell">1 yilda</th>
            </tr>
          </thead>
          <tbody>
            {regional.map((r) => (
              <tr key={r.slug} className="border-b border-line">
                <td className="py-2.5 text-[15px] text-ink">{r.name}</td>
                <td className="py-2.5 text-right font-mono tabular-nums text-ink">{fmt(r.price)}</td>
                <td className="py-2.5 pl-6 hidden md:table-cell">
                  <div className="h-2 rounded-full bg-paper-2 overflow-hidden">
                    <div className="h-full rounded-full bg-ink/70" style={{ width: `${(r.price / maxRegional) * 100}%` }} />
                  </div>
                </td>
                <td className={`py-2.5 text-right font-mono text-sm tabular-nums ${r.vsNational > 0 ? "text-down" : "text-up"}`}>
                  {r.vsNational > 0 ? "+" : r.vsNational < 0 ? "−" : ""}
                  {Math.abs(r.vsNational).toFixed(1)}%
                </td>
                <td className="py-2.5 text-right text-sm hidden sm:table-cell">
                  <Change value={r.yoy} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <Source>Manba: Statistika agentligi, hududlar bo&apos;yicha bozorlardagi o&apos;rtacha narxlar (1.11.03.0005–0018).</Source>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="pt-12">
          <h2 className="font-display text-4xl text-ink mb-6">{group.name}: boshqa mahsulotlar</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {related.map((r) => (
              <Link key={r.slug} href={`/product/${r.slug}`} className="glass-card p-4 block">
                <p className="text-[15px] text-ink">{r.name}</p>
                <p className="font-mono tabular-nums text-ink mt-2">
                  {fmt(latest(r))} <span className="text-xs text-muted">/{unitLabel(r.unit)}</span>
                </p>
                <div className="flex items-center justify-between mt-2">
                  <Change value={change(r, 1)} className="text-xs" />
                  <Sparkline data={lastN(r, 12)} width={56} height={18} />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </PageShell>
  );
}
