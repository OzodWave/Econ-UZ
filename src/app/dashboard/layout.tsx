import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bozor dashboard",
  description: "O'zbekiston bozor narxlari paneli: inflyatsiya, valyuta kurslari, 41 mahsulot narxlari va hududlar taqqoslovi — rasmiy ma'lumotlar asosida.",
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return children;
}
