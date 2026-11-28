"use client";

import { useMemo, useState } from "react";
import LinesChart from "@/components/ui/LinesChart";

const RANGES = [
  ["1 yil", 13],
  ["3 yil", 37],
  ["5 yil", 61],
  ["Hammasi", 0],
] as const;

export default function PriceHistory({ series }: { series: [string, number][] }) {
  const [range, setRange] = useState<number>(37);
  const data = useMemo(
    () => (range ? series.slice(-range) : series).map(([date, price]) => ({ date, price })),
    [series, range],
  );
  return (
    <div>
      <div role="group" aria-label="Davr" className="inline-flex p-1 rounded-full border border-line bg-paper-2 text-sm mb-4">
        {RANGES.map(([label, n]) => (
          <button
            key={label}
            type="button"
            aria-pressed={range === n}
            onClick={() => setRange(n)}
            className={`px-3.5 py-1.5 rounded-full transition-colors ${range === n ? "bg-ink text-paper" : "text-ink-2 hover:text-ink"}`}
          >
            {label}
          </button>
        ))}
      </div>
      <LinesChart data={data} series={[{ key: "price", label: "Narx", color: "rgb(var(--ink))" }]} format="price" height={320} />
    </div>
  );
}
