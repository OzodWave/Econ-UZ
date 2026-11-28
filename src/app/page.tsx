import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Categories from "@/components/sections/Categories";
import MarketOverview from "@/components/sections/MarketOverview";
import AIForecast from "@/components/sections/AIForecast";
import Pricing from "@/components/sections/Pricing";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";
import PriceTicker from "@/components/ui/PriceTicker";

// Demo data is derived from today's date; rebuild the page hourly.
export const revalidate = 3600;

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
        <CTA />
      </main>
      <Footer />
      <div className="h-[34px]" />
      <PriceTicker />
    </>
  );
}
