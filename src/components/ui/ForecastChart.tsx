"use client";

import { ComposedChart, Area, Line, XAxis, YAxis, Tooltip, ReferenceLine, ResponsiveContainer, CartesianGrid } from "recharts";
import { fmt, fmtDate } from "@/lib/format";

export type ChartPoint = { date: string; price?: number; forecast?: number; band?: [number, number] };

const SHORT = ["yan", "fev", "mar", "apr", "may", "iyn", "iyl", "avg", "sen", "okt", "noy", "dek"];
const tick = (iso: string) => {
  const [y, m] = iso.split("-").map(Number);
  return m === 1 ? String(y) : SHORT[m - 1];
};

function Tip({ active, payload }: { active?: boolean; payload?: Array<{ payload: ChartPoint }> }) {
  if (!active || !payload?.length) return null;
  const p = payload[0].payload;
  const value = p.price ?? p.forecast;
  return (
    <div className="surface px-3 py-2 text-xs shadow-sm">
      <p className="text-muted">{fmtDate(p.date)}</p>
      <p className="font-mono text-sm text-ink mt-0.5">
        {value ? fmt(value) : "—"} so&apos;m {p.forecast && !p.price ? <span className="text-brand">· prognoz</span> : null}
      </p>
    </div>
  );
}

export default function ForecastChart({ data, today }: { data: ChartPoint[]; today: string }) {
  return (
    <ResponsiveContainer width="100%" height="100%" minHeight={260}>
      <ComposedChart data={data} margin={{ top: 16, right: 8, bottom: 0, left: 0 }}>
        <CartesianGrid vertical={false} stroke="rgb(var(--line))" />
        <XAxis
          dataKey="date"
          tickFormatter={tick}
          tick={{ fill: "rgb(var(--muted))", fontSize: 11, fontFamily: "var(--font-mono)" }}
          axisLine={false}
          tickLine={false}
          minTickGap={36}
        />
        <YAxis
          orientation="right"
          tickFormatter={(v: number) => fmt(v)}
          tick={{ fill: "rgb(var(--muted))", fontSize: 11, fontFamily: "var(--font-mono)" }}
          axisLine={false}
          tickLine={false}
          width={64}
          domain={["auto", "auto"]}
        />
        <Tooltip content={<Tip />} cursor={{ stroke: "rgb(var(--ink) / 0.3)", strokeWidth: 1 }} />
        <Area dataKey="band" stroke="none" fill="rgb(var(--brand))" fillOpacity={0.1} isAnimationActive={false} />
        <Line dataKey="price" stroke="rgb(var(--ink))" strokeWidth={1.75} dot={false} isAnimationActive={false} />
        <Line dataKey="forecast" stroke="rgb(var(--brand))" strokeWidth={1.75} strokeDasharray="5 4" dot={false} isAnimationActive={false} />
        <ReferenceLine
          x={today}
          stroke="rgb(var(--ink) / 0.35)"
          strokeDasharray="2 3"
          label={{ value: "bugun", position: "insideTopLeft", fill: "rgb(var(--muted))", fontSize: 11, fontFamily: "var(--font-mono)" }}
        />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
