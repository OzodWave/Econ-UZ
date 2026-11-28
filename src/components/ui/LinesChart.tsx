"use client";

import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ReferenceLine } from "recharts";
import { fmt, fmtNum, fmtMonth, fmtMonthTick, fmtDay } from "@/lib/format";

export type Series = { key: string; label: string; color: string };
type Row = Record<string, string | number | undefined> & { date: string };
type Format = "price" | "rate" | "index";

const valueFmt = (f: Format, v: number) => (f === "price" ? fmt(v) : f === "rate" ? fmtNum(v, 2) : fmtNum(v, 1));
const dateFmt = (d: string) => (d.length === 7 ? fmtMonth(d) : fmtDay(d, true));
const tickFmt = (d: string) => (d.length === 7 ? fmtMonthTick(d) : fmtDay(d));

export default function LinesChart({
  data,
  series,
  format = "price",
  height = 300,
  baseline,
}: {
  data: Row[];
  series: Series[];
  format?: Format;
  height?: number;
  baseline?: number;
}) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 12, right: 8, bottom: 0, left: 0 }}>
        <CartesianGrid vertical={false} stroke="rgb(var(--line))" />
        <XAxis
          dataKey="date"
          tickFormatter={tickFmt}
          tick={{ fill: "rgb(var(--muted))", fontSize: 11, fontFamily: "var(--font-mono)" }}
          axisLine={false}
          tickLine={false}
          minTickGap={28}
        />
        <YAxis
          orientation="right"
          tickFormatter={(v: number) => valueFmt(format, v)}
          tick={{ fill: "rgb(var(--muted))", fontSize: 11, fontFamily: "var(--font-mono)" }}
          axisLine={false}
          tickLine={false}
          width={64}
          domain={["auto", "auto"]}
        />
        {baseline !== undefined && <ReferenceLine y={baseline} stroke="rgb(var(--ink) / 0.3)" strokeDasharray="2 3" />}
        <Tooltip
          cursor={{ stroke: "rgb(var(--ink) / 0.3)", strokeWidth: 1 }}
          content={({ active, payload, label }) =>
            active && payload?.length ? (
              <div className="surface px-3 py-2 text-xs shadow-sm">
                <p className="text-muted mb-1">{dateFmt(String(label))}</p>
                {payload.map((p) => (
                  <p key={String(p.dataKey)} className="flex items-center gap-2 text-ink">
                    <span className="w-2 h-2 rounded-full" style={{ background: String(p.color) }} />
                    <span className="text-ink-2">{series.find((s) => s.key === p.dataKey)?.label}</span>
                    <span className="font-mono ml-auto pl-3">{valueFmt(format, Number(p.value))}</span>
                  </p>
                ))}
              </div>
            ) : null
          }
        />
        {series.map((s) => (
          <Line key={s.key} dataKey={s.key} stroke={s.color} strokeWidth={1.75} dot={false} isAnimationActive={false} connectNulls={false} />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}
