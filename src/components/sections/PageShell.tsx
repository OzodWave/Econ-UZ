import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import PriceTicker from "@/components/ui/PriceTicker";

export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 pb-20">{children}</main>
      <Footer />
      <div className="h-[34px]" />
      <PriceTicker />
    </>
  );
}

export function Crumbs({ items }: { items: [string, string?][] }) {
  return (
    <nav aria-label="Yo'l" className="text-sm text-muted mb-8 flex flex-wrap items-center gap-2">
      {items.map(([label, href], i) => (
        <span key={label} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden>/</span>}
          {href ? (
            <a href={href} className="hover:text-ink">{label}</a>
          ) : (
            <span className="text-ink">{label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function Source({ children }: { children: React.ReactNode }) {
  return <p className="mt-3 text-xs text-muted">{children}</p>;
}
