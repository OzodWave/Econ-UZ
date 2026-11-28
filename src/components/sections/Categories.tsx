import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { groups, productsInGroup, groupChange, groupIndex, period } from "@/lib/market";
import { GROUP_COLOR } from "@/lib/catalog";
import { fmtMonth } from "@/lib/format";
import Sparkline from "@/components/ui/Sparkline";
import Change from "@/components/ui/Change";

export default function Categories() {
  return (
    <section id="narxlar" className="scroll-mt-24 border-t border-line">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-12 gap-6 mb-12">
          <p className="kicker lg:col-span-3 pt-3">01 — Guruhlar</p>
          <div className="lg:col-span-9">
            <h2 className="font-display text-5xl sm:text-6xl leading-[1] text-ink max-w-3xl">
              Yetti guruh, qirq bitta mahsulot.
            </h2>
            <p className="mt-5 text-lg text-ink-2 max-w-2xl">
              Har bir guruh bo&apos;yicha o&apos;rtacha narx o&apos;zgarishi — {fmtMonth(period)} holatiga, oldingi oy va
              o&apos;tgan yilga nisbatan. Chiziq — oxirgi uch yil.
            </p>
          </div>
        </div>

        <ol className="border-t border-ink">
          {groups.map((g, i) => {
            const list = productsInGroup(g.slug);
            const series = groupIndex(g.slug, 36);
            return (
              <li key={g.slug} className="border-b border-line">
                <Link
                  href={`/category/${g.slug}`}
                  className="group grid grid-cols-12 gap-x-4 gap-y-3 items-center py-6 sm:py-7 px-1 hover:bg-paper-2/60 transition-colors"
                >
                  <span className="col-span-2 sm:col-span-1 font-mono text-sm text-muted">0{i + 1}</span>
                  <div className="col-span-10 sm:col-span-6 lg:col-span-5">
                    <h3 className="font-display text-3xl sm:text-4xl leading-tight text-ink flex items-center gap-3">
                      <span className="inline-block w-3 h-3 rounded-[3px] shrink-0" style={{ background: GROUP_COLOR[g.slug] }} />
                      {g.name}
                    </h3>
                    <p className="mt-1.5 text-[15px] text-ink-2 truncate">{list.map((p) => p.name).join(", ")}</p>
                  </div>
                  <div className="col-start-3 col-span-10 sm:col-start-auto sm:col-span-5 lg:col-span-6 grid grid-cols-4 items-center gap-4">
                    <div>
                      <p className="kicker">1 oy</p>
                      <Change value={groupChange(g.slug, 1)} className="text-base mt-1 block" />
                    </div>
                    <div>
                      <p className="kicker">1 yil</p>
                      <Change value={groupChange(g.slug, 12)} className="text-base mt-1 block" />
                    </div>
                    <Sparkline data={series} width={120} height={36} className="hidden lg:block" stroke={GROUP_COLOR[g.slug]} />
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
