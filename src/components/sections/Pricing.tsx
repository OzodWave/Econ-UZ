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
    who: "Hozir hamma uchun ochiq",
    monthly: 0,
    yearly: 0,
    cta: "Narxlarni ko'rish",
    features: ["41 mahsulot, 14 hudud", "2013-yildan beri oylik tarix", "Markaziy bank kurslari", "Oylik email xulosa"],
  },
  {
    name: "Pro",
    who: "Tadbirkorlar va xaridorlar uchun",
    monthly: 49000,
    yearly: 39000,
    cta: "Kutish ro'yxatiga yozilish",
    featured: true,
    features: [
      "Bepul tarifdagi hamma narsa",
      "Telegram orqali narx ogohlantirishlari",
      "Viloyat bo'yicha oylik hisobot",
      "Excel / CSV eksport",
      "Prognozlar va oraliqlar",
    ],
  },
  {
    name: "Biznes",
    who: "Jamoalar va tashkilotlar uchun",
    monthly: 249000,
    yearly: 199000,
    cta: "Biz bilan bog'lanish",
    features: ["Pro'dagi hamma narsa", "5 tagacha foydalanuvchi", "API orqali ulanish", "Maxsus mahsulotlar ro'yxati", "Shaxsiy menejer"],
  },
];

const FAQ = [
  [
    "Ma'lumotlar qayerdan olinadi?",
    "Bozor narxlari va inflyatsiya — Statistika agentligining ochiq ma'lumotlar portali (siat.stat.uz), har oy yangilanadi. Valyuta kurslari — Markaziy bank (cbu.uz), har kuni.",
  ],
  ["Narxlar qanchalik yangi?", "Statistika agentligi oylik narxlarni keyingi oyning o'rtalarida e'lon qiladi. Sahifada har doim qaysi oyning ma'lumoti ekanligi yozilgan."],
  ["Pullik tariflar qachon ishga tushadi?", "Tez orada. Kutish ro'yxatiga yozilsangiz, birinchilardan bo'lib xabar beramiz va chegirma taklif qilamiz."],
  ["Bepul tarif muddatsizmi?", "Ha. Saytdagi barcha narxlar, grafiklar va hududlar bo'yicha taqqoslash bepul va ro'yxatdan o'tishsiz ochiq."],
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="tariflar" className="scroll-mt-24 border-t border-line">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-12 gap-6 mb-12 items-end">
          <div className="lg:col-span-8">
            <p className="kicker">04 — Tariflar</p>
            <h2 className="font-display text-5xl sm:text-6xl leading-[1] text-ink mt-6">Asosiysi bepul. Qo&apos;shimchasi — tez orada.</h2>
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
                  {t.monthly > 0 && (
                    <span className={`font-mono text-[10px] uppercase tracking-wider rounded px-1.5 py-0.5 ${dark ? "bg-apricot text-ink" : "bg-paper-2 text-ink-2 border border-line"}`}>
                      Tez orada
                    </span>
                  )}
                </div>
                <p className={`text-sm mt-1 ${dark ? "text-paper/60" : "text-muted"}`}>{t.who}</p>
                <p className="mt-8 flex items-baseline gap-2">
                  <span className={`font-display text-6xl leading-none ${dark ? "text-paper" : "text-ink"}`}>
                    {price === 0 ? "0" : fmt(price)}
                  </span>
                  <span className={`text-sm ${dark ? "text-paper/60" : "text-muted"}`}>so&apos;m / oy</span>
                </p>
                <p className={`text-xs mt-2 h-4 ${dark ? "text-paper/50" : "text-muted"}`}>
                  {price > 0 && yearly ? `Yiliga ${fmt(price * 12)} so'm` : price > 0 ? "Taxminiy narx" : "Ro'yxatdan o'tish shart emas"}
                </p>
                <Link
                  href={t.monthly === 0 ? "/#narxlar" : `/aloqa?mavzu=${encodeURIComponent(t.name + " tarif")}`}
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
