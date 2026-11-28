import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Categories from "@/components/sections/Categories";
import MarketOverview from "@/components/sections/MarketOverview";
import AIForecast from "@/components/sections/AIForecast";
import Pricing from "@/components/sections/Pricing";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";
import PriceTicker from "@/components/ui/PriceTicker";
import { getProduct, latest, period } from "@/lib/market";
import { fmt, fmtMonth } from "@/lib/format";

function alertExamples() {
  return ["pomidor", "limon", "mol-goshti"]
    .map(getProduct)
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .map((p) => {
      const prev = p.series[p.series.length - 2][1];
      const now = latest(p);
      return { name: p.name, from: fmt(prev), to: fmt(now), pct: ((now - prev) / prev) * 100, when: fmtMonth(period) };
    });
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <MarketOverview />
        <AIForecast />
        <Pricing />
        <CTA examples={alertExamples()} />
      </main>
      <Footer />
      <div className="h-[34px]" />
      <PriceTicker />
    </>
  );
}
