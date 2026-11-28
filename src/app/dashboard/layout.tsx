import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bozor dashboard",
  description: "O'zbekiston bozor narxlari paneli: bozor indeksi, tarmoqlar bo'yicha dinamika, heatmap va narx o'zgarishlari.",
};

// Demo data is derived from today's date; rebuild hourly.
export const revalidate = 3600;

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return children;
}
