import Link from "next/link";
import { products, groups, period, cpi, fx, sources, productsInGroup, change, latest, movers, regionCostIndex } from "@/lib/market";
import { GROUP_COLOR } from "@/lib/catalog";
import { fmt, fmtMonth, fmtNum } from "@/lib/format";
import PageShell, { Source } from "@/components/sections/PageShell";
import LinesChart from "@/components/ui/LinesChart";
import Sparkline from "@/components/ui/Sparkline";

/** Colour for a month-on-month % change, same convention as the rest of the site: rising green, falling red. */
function heat(v: number) {
  const a = Math.min(Math.abs(v) / 12, 1);
  if (Math.abs(v) < 0.5) return { background: "rgb(var(--paper-2))" };
  return { background: v > 0 ? `rgb(var(--up) / ${0.12 + a * 0.5})` : `rgb(var(--down) / ${0.12 + a * 0.5})` };
}

export default function DashboardPage() {
  const usd = fx.now.find((r) => r.ccy === "USD")!;
  const eur = fx.now.find((r) => r.ccy === "EUR")!;
  const lastCpi = cpi.all[cpi.all.length - 1];
  const lastFood = cpi.food[cpi.food.length - 1];
  const yearMovers = movers(5, 12);
  const regionIdx = regionCostIndex();
  const maxAbs = Math.max(...regionIdx.map((r) => Math.abs(r.index)), 1);

  const cpiRows = cpi.all.map(([date, all], i) => ({
    date,
    all: Math.round((all - 100) * 10) / 10,
    food: cpi.food[i] ? Math.round((cpi.food[i][1] - 100) * 10) / 10 : undefined,
    services: cpi.services[i] ? Math.round((cpi.services[i][1] - 100) * 10) / 10 : undefined,
  }));
  const fxRows = fx.history.map(([date, u, e]) => ({ date, usd: u, eur: e }));

  const kpis = [
    { label: "Yillik inflyatsiya", value: `${fmtNum(lastCpi[1] - 100, 1)}%`, note: fmtMonth(lastCpi[0]), spark: cpi.all.slice(-24).map(([, v]) => v) },
    { label: "Oziq-ovqat inflyatsiyasi", value: `${fmtNum(lastFood[1] - 100, 1)}%`, note: fmtMonth(lastFood[0]), spark: cpi.food.slice(-24).map(([, v]) => v) },
    { label: "AQSH dollari", value: fmtNum(usd.rate, 2), note: `${usd.date} · ${usd.diff >= 0 ? "+" : "−"}${fmtNum(Math.abs(usd.diff), 2)}`, spark: fx.history.map((r) => r[1]) },
    { label: "Yevro", value: fmtNum(eur.rate, 2), note: `${eur.date} · ${eur.diff >= 0 ? "+" : "−"}${fmtNum(Math.abs(eur.diff), 2)}`, spark: fx.history.map((r) => r[2]) },
  ];

  return (
    <PageShell>
      <header className="flex flex-wrap items-end justify-between gap-6 pb-8 border-b border-line">
        <div>
          <p className="kicker">Narxlar: {fmtMonth(period)} · Valyuta: {usd.date}</p>
          <h1 className="font-display text-6xl sm:text-7xl leading-none text-ink mt-4">Bozor dashboard</h1>
        </div>
        <p className="text-sm text-muted max-w-sm">
          Barcha raqamlar rasmiy ochiq manbalardan: Statistika agentligi (narxlar, inflyatsiya) va Markaziy bank (kurslar).
        </p>
      </header>

      {/* KPIs */}
      <section className="grid grid-cols-2 lg:grid-cols-4 border-b border-line">
        {kpis.map((k, i) => (
          <div key={k.label} className={`py-6 ${i % 2 ? "pl-5" : "pr-5"} lg:px-6 ${i ? "lg:border-l" : "lg:pl-0"} border-line ${i % 2 ? "border-l" : ""}`}>
            <p className="kicker">{k.label}</p>
            <p className="font-display text-5xl text-ink mt-3 leading-none">{k.value}</p>
            <div className="flex items-end justify-between mt-3 gap-3">
              <p className="text-xs text-muted">{k.note}</p>
              <Sparkline data={k.spark} width={80} height={24} stroke="rgb(var(--ink) / 0.6)" />
            </div>
          </div>
        ))}
      </section>

      {/* Charts */}
      <section className="grid lg:grid-cols-2 gap-10 py-12 border-b border-line">
        <div>
          <h2 className="font-display text-4xl text-ink">Inflyatsiya</h2>
          <p className="text-sm text-muted mt-1 mb-5">O&apos;tgan yilning mos oyiga nisbatan, %</p>
          <LinesChart
            data={cpiRows}
            format="index"
            series={[
              { key: "all", label: "Umumiy", color: "rgb(var(--ink))" },
              { key: "food", label: "Oziq-ovqat", color: "#C2573A" },
              { key: "services", label: "Xizmatlar", color: "rgb(var(--brand))" },
            ]}
          />
          <div className="flex gap-5 text-xs text-ink-2 mt-3">
            <span className="flex items-center gap-2"><span className="w-4 h-0.5 bg-ink" />Umumiy</span>
            <span className="flex items-center gap-2"><span className="w-4 h-0.5 bg-[#C2573A]" />Oziq-ovqat</span>
            <span className="flex items-center gap-2"><span className="w-4 h-0.5 bg-brand" />Xizmatlar</span>
          </div>
          <Source>Manba: {sources.cpi.name}, {sources.cpi.dataset}.</Source>
        </div>
        <div>
          <h2 className="font-display text-4xl text-ink">Valyuta kurslari</h2>
          <p className="text-sm text-muted mt-1 mb-5">So&apos;m, haftalik, oxirgi bir yil</p>
          <LinesChart
            data={fxRows}
            format="rate"
            series={[
              { key: "usd", label: "USD", color: "rgb(var(--ink))" },
              { key: "eur", label: "EUR", color: "rgb(var(--brand))" },
            ]}
          />
          <div className="flex gap-5 text-xs text-ink-2 mt-3">
            <span className="flex items-center gap-2"><span className="w-4 h-0.5 bg-ink" />USD</span>
            <span className="flex items-center gap-2"><span className="w-4 h-0.5 bg-brand" />EUR</span>
          </div>
          <Source>Manba: {sources.fx.name}, rasmiy kurs.</Source>
        </div>
      </section>

      {/* Heatmap */}
      <section className="py-12 border-b border-line">
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
          <h2 className="font-display text-4xl text-ink">{products.length} mahsulot, bir qarashda</h2>
          <div className="flex items-center gap-3 text-xs text-ink-2">
            <span>Arzonladi</span>
            <span className="flex">
              {[-12, -6, -2, 0, 2, 6, 12].map((v) => (
                <span key={v} className="w-5 h-3" style={heat(v)} />
              ))}
            </span>
            <span>Qimmatladi</span>
            <span className="kicker ml-2">1 oyda</span>
          </div>
        </div>
        <div className="space-y-6">
          {groups.map((g) => (
            <div key={g.slug} className="grid md:grid-cols-[13rem_1fr] gap-3 items-start">
              <Link href={`/category/${g.slug}`} className="flex items-center gap-2 text-sm text-ink hover:underline underline-offset-4 pt-2">
                <span className="w-2.5 h-2.5 rounded-[3px]" style={{ background: GROUP_COLOR[g.slug] }} />
                {g.name}
              </Link>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-1.5">
                {productsInGroup(g.slug).map((p) => {
                  const m1 = change(p, 1);
                  return (
                    <Link key={p.slug} href={`/product/${p.slug}`} className="rounded-lg px-3 py-2.5 hover:ring-1 hover:ring-ink/40 transition" style={heat(m1)}>
                      <p className="text-[13px] text-ink truncate">{p.name}</p>
                      <p className="flex items-baseline justify-between font-mono text-xs tabular-nums mt-0.5">
                        <span className="text-ink-2">{fmt(latest(p))}</span>
                        <span className={m1 > 0 ? "text-up" : m1 < 0 ? "text-down" : "text-muted"}>
                          {m1 > 0 ? "+" : m1 < 0 ? "−" : ""}
                          {Math.abs(m1).toFixed(1)}%
                        </span>
                      </p>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        <Source>{fmtMonth(period)}, oldingi oyga nisbatan.</Source>
      </section>

      {/* Year movers + regions */}
      <section className="grid lg:grid-cols-2 gap-12 pt-12">
        <div>
          <h2 className="font-display text-4xl text-ink mb-6">Bir yilda eng ko&apos;p o&apos;zgarganlar</h2>
          {[
            ["Qimmatlaganlar", yearMovers.up, true],
            ["Arzonlaganlar", yearMovers.down, false],
          ].map(([title, rows, up]) => (
            <div key={String(title)} className="mb-8">
              <p className="kicker border-b border-ink pb-2">{String(title)}</p>
              <ul>
                {(rows as typeof yearMovers.up).map((r) => (
                  <li key={r.slug} className="border-b border-line">
                    <Link href={`/product/${r.slug}`} className="flex items-center justify-between py-2.5 text-[15px] text-ink hover:underline underline-offset-4">
                      {r.name}
                      <span className={`font-mono text-sm ${up ? "text-up" : "text-down"}`}>
                        {up ? "+" : "−"}
                        {Math.abs(r.change).toFixed(1)}%
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div>
          <h2 className="font-display text-4xl text-ink">Qayerda bozor arzonroq?</h2>
          <p className="text-sm text-muted mt-1 mb-6">
            Har bir hududda {products.length} mahsulot narxining respublika o&apos;rtachasidan o&apos;rtacha farqi, {fmtMonth(period)}
          </p>
          <ul>
            {regionIdx.map((r) => (
              <li key={r.slug} className="grid grid-cols-[9rem_1fr_4rem] items-center gap-3 py-1.5">
                <span className="text-[15px] text-ink">{r.name}</span>
                <span className="relative h-3">
                  <span className="absolute left-1/2 top-0 bottom-0 w-px bg-line" />
                  <span
                    className={`absolute top-0 bottom-0 rounded-sm ${r.index > 0 ? "bg-down/60" : "bg-up/60"}`}
                    style={
                      r.index > 0
                        ? { left: "50%", width: `${(r.index / maxAbs) * 50}%` }
                        : { right: "50%", width: `${(-r.index / maxAbs) * 50}%` }
                    }
                  />
                </span>
                <span className={`font-mono text-sm text-right tabular-nums ${r.index > 0 ? "text-down" : "text-up"}`}>
                  {r.index > 0 ? "+" : "−"}
                  {Math.abs(r.index).toFixed(1)}%
                </span>
              </li>
            ))}
          </ul>
          <Source>Manba: Statistika agentligi, hududlar bo&apos;yicha bozorlardagi o&apos;rtacha narxlar.</Source>
        </div>
      </section>
    </PageShell>
  );
}
