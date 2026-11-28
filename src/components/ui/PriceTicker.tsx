import { tickerData } from "@/lib/data";
import { fmt } from "@/lib/format";

export default function PriceTicker() {
  const items = [...tickerData, ...tickerData, ...tickerData];
  return (
    <div className="price-ticker-fixed glass-ticker" role="region" aria-label="Narxlar lentasi">
      <div className="flex ticker-scroll" style={{ width: "max-content" }}>
        {items.map((item, i) => (
          <span key={i} className="flex items-center gap-2 px-5 whitespace-nowrap font-mono text-[12px] border-r border-white/10">
            <span className="text-[#F5F2EA]/70">{item.name}</span>
            <span className="text-[#F5F2EA] tabular-nums">{fmt(item.price)}</span>
            <span className={`tabular-nums ${item.changeType === "up" ? "text-[#7fd1a5]" : "text-[#f09a86]"}`}>
              {item.changeType === "up" ? "▲" : "▼"}
              {item.change}%
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
