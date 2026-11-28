"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Plus } from "lucide-react";
import { fmt } from "@/lib/format";

type Tier = {
  name: string;
  who: string;
  monthly: number;
  yearly: number;
  cta: string;
  features: string[];
  featured?: boolean;
};

const TIERS: Tier[] = [
  {
    name: "Bepul",
    who: "Narxlarni kuzatib borish uchun",
    monthly: 0,
    yearly: 0,
    cta: "Bepul boshlash",
    features: ["20 ta mahsulotni kuzatish", "Kunlik narxlar", "30 kunlik tarix", "Haftalik email xulosa"],
  },
  {
    name: "Pro",
    who: "Tadbirkorlar va xaridorlar uchun",
    monthly: 49000,
    yearly: 39000,
    cta: "Pro'ni sinab ko'rish",
    featured: true,
    features: [
      "Barcha mahsulotlar",
      "1 yillik narx tarixi",
      "Viloyatlar bo'yicha taqqoslash",
      "Telegram orqali narx ogohlantirishlari",
      "Prognozlar va oraliqlar",
    ],
  },
  {
    name: "Biznes",
    who: "Jamoalar va tashkilotlar uchun",
    monthly: 249000,
    yearly: 199000,
    cta: "Biz bilan bog'lanish",
    features: ["Pro'dagi hamma narsa", "5 tagacha foydalanuvchi", "Excel / CSV eksport", "API orqali ulanish", "Shaxsiy menejer"],
  },
];

const FAQ = [
  [
    "Ma'lumotlar qayerdan olinadi?",
    "Hozir sayt beta rejimida va namunaviy ma'lumotlarni ko'rsatadi. Rasmiy statistika hamda bozorlardagi muntazam kuzatuvlar ulanmoqda — har bir narx yonida manba va sana ko'rsatiladi.",
  ],
  ["Qanday to'lash mumkin?", "Click, Payme yoki Uzcard/Humo kartasi orqali. Biznes tarifi uchun bank o'tkazmasi ham mumkin."],
  ["Obunani bekor qilsam nima bo'ladi?", "Istalgan vaqtda bekor qilasiz, to'langan davr oxirigacha hamma imkoniyatlar ochiq qoladi."],
  ["Bepul tarif muddatsizmi?", "Ha. Bepul tarif vaqt bilan cheklanmagan, faqat kuzatiladigan mahsulotlar soni cheklangan."],
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="tariflar" className="scroll-mt-24 border-t border-line">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-12 gap-6 mb-12 items-end">
          <div className="lg:col-span-8">
            <p className="kicker">04 — Tariflar</p>
            <h2 className="font-display text-5xl sm:text-6xl leading-[1] text-ink mt-6">Oddiy narxlar. Yashirin to&apos;lovsiz.</h2>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <div role="group" aria-label="To'lov davri" className="inline-flex p-1 rounded-full border border-line bg-card text-sm">
              {[
                ["Oylik", false],
                ["Yillik", true],
              ].map(([label, val]) => (
                <button
                  key={String(label)}
                  type="button"
                  aria-pressed={yearly === val}
                  onClick={() => setYearly(val as boolean)}
                  className={`px-4 py-2 rounded-full transition-colors ${yearly === val ? "bg-ink text-paper" : "text-ink-2 hover:text-ink"}`}
                >
                  {label as string}
                  {val && <span className={`ml-2 font-mono text-[11px] ${yearly ? "text-apricot" : "text-up"}`}>−20%</span>}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {TIERS.map((t) => {
            const price = yearly ? t.yearly : t.monthly;
            const dark = t.featured;
            return (
              <div
                key={t.name}
                className={`rounded-[18px] p-7 flex flex-col border ${
                  dark ? "bg-ink border-ink text-paper" : "bg-card border-line"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className={`text-lg font-medium ${dark ? "text-paper" : "text-ink"}`}>{t.name}</h3>
                  {dark && <span className="font-mono text-[10px] uppercase tracking-wider bg-apricot text-ink rounded px-1.5 py-0.5">Ko&apos;p tanlanadi</span>}
                </div>
                <p className={`text-sm mt-1 ${dark ? "text-paper/60" : "text-muted"}`}>{t.who}</p>
                <p className="mt-8 flex items-baseline gap-2">
                  <span className={`font-display text-6xl leading-none ${dark ? "text-paper" : "text-ink"}`}>
                    {price === 0 ? "0" : fmt(price)}
                  </span>
                  <span className={`text-sm ${dark ? "text-paper/60" : "text-muted"}`}>so&apos;m / oy</span>
                </p>
                <p className={`text-xs mt-2 h-4 ${dark ? "text-paper/50" : "text-muted"}`}>
                  {price > 0 && yearly ? `Yiliga ${fmt(price * 12)} so'm` : price > 0 ? "Oyma-oy to'lov" : "Har doim bepul"}
                </p>
                <Link
                  href={t.name === "Biznes" ? "/aloqa" : "/kirish"}
                  className={`btn mt-7 !w-full ${dark ? "bg-paper text-ink border border-paper hover:bg-apricot hover:border-apricot" : "btn-line"}`}
                >
                  {t.cta}
                </Link>
                <ul className={`mt-8 pt-6 space-y-3 border-t ${dark ? "border-paper/15" : "border-line"}`}>
                  {t.features.map((f) => (
                    <li key={f} className={`flex gap-3 text-[15px] ${dark ? "text-paper/85" : "text-ink-2"}`}>
                      <Check size={17} className={`shrink-0 mt-0.5 ${dark ? "text-apricot" : "text-brand"}`} />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-20 grid lg:grid-cols-12 gap-6">
          <h3 className="lg:col-span-4 font-display text-4xl text-ink">Ko&apos;p beriladigan savollar</h3>
          <div className="lg:col-span-8 border-t border-line">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group border-b border-line">
                <summary className="flex items-center justify-between gap-6 py-5 cursor-pointer list-none text-[17px] text-ink [&::-webkit-details-marker]:hidden">
                  {q}
                  <Plus size={18} className="shrink-0 text-muted transition-transform group-open:rotate-45" />
                </summary>
                <p className="pb-6 -mt-1 text-[15px] leading-relaxed text-ink-2 max-w-2xl">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
