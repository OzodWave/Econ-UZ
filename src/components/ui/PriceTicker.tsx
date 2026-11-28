import { catalogProducts } from "@/lib/catalog";
import { fmt } from "@/lib/format";

const items = catalogProducts.filter((p) => p.group !== "yem");

export default function PriceTicker() {
  const loop = [...items, ...items, ...items];
  return (
    <div className="price-ticker-fixed glass-ticker" role="region" aria-label="Narxlar lentasi">
      <div className="flex ticker-scroll" style={{ width: "max-content" }}>
        {loop.map((item, i) => (
          <span key={i} className="flex items-center gap-2 px-5 whitespace-nowrap font-mono text-[12px] border-r border-white/10">
            <span className="text-[#F5F2EA]/70">{item.name}</span>
            <span className="text-[#F5F2EA] tabular-nums">{fmt(item.price)}</span>
            <span className={`tabular-nums ${item.m1 >= 0 ? "text-[#7fd1a5]" : "text-[#f09a86]"}`}>
              {item.m1 >= 0 ? "▲" : "▼"}
              {Math.abs(item.m1).toFixed(1)}%
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
