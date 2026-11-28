import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { groups, period, getGroup, productsInGroup, groupChange, latest, change, lastN, regionalPrices } from "@/lib/market";
import { GROUP_COLOR } from "@/lib/catalog";
import { fmt, fmtMonth, unitLabel } from "@/lib/format";
import PageShell, { Crumbs, Source } from "@/components/sections/PageShell";
import Sparkline from "@/components/ui/Sparkline";
import Change from "@/components/ui/Change";

export function generateStaticParams() {
  return groups.map((g) => ({ slug: g.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const g = getGroup(params.slug);
  return g ? { title: `${g.name} narxlari`, description: `${g.name}: bozorlardagi o'rtacha narxlar, ${fmtMonth(period)}.` } : {};
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const g = getGroup(params.slug);
  if (!g) notFound();
  const list = productsInGroup(g.slug);

  return (
    <PageShell>
      <Crumbs items={[["Bosh sahifa", "/"], ["Narxlar", "/#narxlar"], [g.name]]} />

      <header className="grid lg:grid-cols-12 gap-8 items-end pb-10 border-b border-line">
        <div className="lg:col-span-8">
          <p className="kicker flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-[3px]" style={{ background: GROUP_COLOR[g.slug] }} />
            {list.length} mahsulot · {fmtMonth(period)}
          </p>
          <h1 className="font-display text-6xl sm:text-7xl leading-none text-ink mt-4">{g.name}</h1>
        </div>
        <dl className="lg:col-span-4 grid grid-cols-2">
          <div>
            <dt className="kicker">O&apos;rtacha, 1 oyda</dt>
            <dd className="mt-2 text-2xl"><Change value={groupChange(g.slug, 1)} /></dd>
          </div>
          <div>
            <dt className="kicker">O&apos;rtacha, 1 yilda</dt>
            <dd className="mt-2 text-2xl"><Change value={groupChange(g.slug, 12)} /></dd>
          </div>
        </dl>
      </header>

      <div className="overflow-x-auto">
        <table className="w-full text-left mt-6 min-w-[640px]">
          <thead>
            <tr className="kicker border-b border-ink">
              <th className="font-normal py-3">Mahsulot</th>
              <th className="font-normal py-3 text-right">Narx, so&apos;m</th>
              <th className="font-normal py-3 text-right">1 oy</th>
              <th className="font-normal py-3 text-right">1 yil</th>
              <th className="font-normal py-3 pl-6">Eng arzon hudud</th>
              <th className="font-normal py-3 text-right">2 yil</th>
            </tr>
          </thead>
          <tbody>
            {list.map((p) => {
              const cheapest = regionalPrices(p)[0];
              return (
                <tr key={p.slug} className="border-b border-line hover:bg-paper-2/60 transition-colors">
                  <td className="py-4">
                    <Link href={`/product/${p.slug}`} className="text-[17px] text-ink hover:underline underline-offset-4">
                      {p.name}
                    </Link>
                    <span className="text-xs text-muted ml-1.5">/ {unitLabel(p.unit)}</span>
                  </td>
                  <td className="py-4 text-right font-mono tabular-nums text-ink">{fmt(latest(p))}</td>
                  <td className="py-4 text-right text-sm"><Change value={change(p, 1)} /></td>
                  <td className="py-4 text-right text-sm"><Change value={change(p, 12)} /></td>
                  <td className="py-4 pl-6 text-sm text-ink-2">
                    {cheapest ? (
                      <>
                        {cheapest.name} <span className="font-mono text-muted">{fmt(cheapest.price)}</span>
                      </>
                    ) : "—"}
                  </td>
                  <td className="py-4">
                    <Sparkline data={lastN(p, 24)} width={96} height={26} className="ml-auto" />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <Source>Manba: Statistika agentligi, bozorlardagi o&apos;rtacha narxlar (1.11.03.0002 va hududiy jadvallar).</Source>

      <section className="mt-16">
        <p className="kicker mb-4">Boshqa guruhlar</p>
        <div className="flex flex-wrap gap-2">
          {groups.filter((x) => x.slug !== g.slug).map((x) => (
            <Link key={x.slug} href={`/category/${x.slug}`} className="glass-pill hover:border-ink/40 hover:text-ink">
              <span className="w-2 h-2 rounded-[2px]" style={{ background: GROUP_COLOR[x.slug] }} />
              {x.name}
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
