import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { products, regions, groups, period, sources, generatedAt } from "@/lib/market";
import { fmtMonth } from "@/lib/format";
import PageShell from "@/components/sections/PageShell";

export const metadata: Metadata = {
  title: "Loyiha haqida",
  description: "EconUz nima, ma'lumotlar qayerdan olinadi va prognozlar qanday hisoblanadi.",
};

const timeline = [
  ["2025-yil, dekabr", "G'oya tug'ildi", "O'zbekiston bozor narxlarini bir joyda, tushunarli ko'rsatadigan platforma g'oyasi shakllandi."],
  ["2026-yil, yanvar", "Tadqiqot", "Jahon va mahalliy analitika platformalari o'rganildi, texnologiyalar tanlandi."],
  ["2026-yil, fevral", "Birinchi versiya", "Sayt, dashboard va mahsulot sahifalari qurildi."],
  ["2026-yil, aprel", "Beta", "Platforma Vercel'da ishga tushdi, birinchi foydalanuvchilar bilan sinov boshlandi."],
  ["2026-yil, noyabr", "Rasmiy ma'lumotlar", "Statistika agentligi va Markaziy bankning ochiq ma'lumotlari ulandi. Namunaviy raqamlar olib tashlandi."],
  ["Keyingi qadamlar", "Rejalar", "Narx ogohlantirishlari, Excel eksport, ochiq API va onlayn do'kon narxlari."],
];

export default function HaqidaPage() {
  const firstYear = Math.min(...products.map((p) => Number(p.series[0][0].slice(0, 4))));
  const stats = [
    [String(products.length), "mahsulot"],
    [String(regions.length), "hudud"],
    [String(groups.length), "guruh"],
    [String(firstYear), "yildan beri tarix"],
  ];

  return (
    <PageShell>
      <header className="max-w-4xl pt-6 pb-14">
        <p className="kicker">Loyiha haqida</p>
        <h1 className="font-display text-6xl sm:text-8xl leading-[0.95] text-ink mt-6">
          Bozor narxlari — <em className="italic text-brand">ochiq</em> va tushunarli.
        </h1>
        <p className="mt-8 text-xl leading-relaxed text-ink-2 max-w-2xl">
          EconUz — O&apos;zbekiston bozoridagi narxlarni kuzatadigan mustaqil loyiha. Davlat statistikasi juda ko&apos;p foydali
          raqamlarni e&apos;lon qiladi, lekin ularni topish va solishtirish qiyin. Biz ularni bir joyga yig&apos;ib, oddiy
          xaridor, tadbirkor va jurnalist uchun tushunarli qilamiz.
        </p>
      </header>

      <dl className="grid grid-cols-2 md:grid-cols-4 border-y border-line">
        {stats.map(([n, l], i) => (
          <div key={l} className={`py-6 ${i ? "md:border-l" : ""} ${i % 2 ? "border-l md:pl-6" : "md:pl-6 md:first:pl-0"} border-line pl-5 first:pl-0`}>
            <dd className="font-display text-5xl text-ink leading-none">{n}</dd>
            <dt className="text-sm text-muted mt-2">{l}</dt>
          </div>
        ))}
      </dl>

      {/* Sources */}
      <section id="manbalar" className="scroll-mt-24 py-16 border-b border-line grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <p className="kicker">Manbalar</p>
          <h2 className="font-display text-5xl text-ink mt-4 leading-none">Raqamlar qayerdan?</h2>
          <p className="mt-5 text-[15px] text-ink-2 leading-relaxed">
            Faqat rasmiy, ochiq manbalar. Har bir grafik ostida manba ko&apos;rsatilgan. Ma&apos;lumotlar oxirgi marta{" "}
            {new Date(generatedAt).toLocaleDateString("ru-RU", { timeZone: "Asia/Tashkent" })} kuni yangilangan.
          </p>
        </div>
        <ol className="lg:col-span-8 border-t border-ink">
          {[
            {
              who: sources.prices.name,
              what: `Bozorlardagi ayrim tovarlarning o'rtacha narxlari — respublika va 14 hudud bo'yicha, oylik. Oxirgi davr: ${fmtMonth(period)}.`,
              code: "1.11.03.0002, 1.11.03.0005–0018",
              href: "https://siat.stat.uz",
            },
            {
              who: sources.cpi.name,
              what: "Iste'mol narxlari indeksi — o'tgan yilning mos oyiga nisbatan, umumiy, oziq-ovqat, nooziq-ovqat va xizmatlar.",
              code: "1.11.01.0042",
              href: "https://siat.stat.uz",
            },
            {
              who: sources.fx.name,
              what: "Xorijiy valyutalarning so'mga nisbatan rasmiy kursi — har kuni.",
              code: "cbu.uz",
              href: sources.fx.url,
            },
          ].map((s) => (
            <li key={s.code} className="border-b border-line py-6 grid sm:grid-cols-[1fr_auto] gap-4">
              <div>
                <p className="text-lg text-ink">{s.who}</p>
                <p className="text-[15px] text-ink-2 mt-1.5 leading-relaxed">{s.what}</p>
                <p className="kicker mt-2">{s.code}</p>
              </div>
              <a href={s.href} target="_blank" rel="noreferrer" className="link text-sm self-start inline-flex items-center gap-1">
                Manbani ochish <ArrowUpRight size={14} />
              </a>
            </li>
          ))}
        </ol>
      </section>

      {/* Method */}
      <section className="py-16 border-b border-line grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <p className="kicker">Uslubiyat</p>
          <h2 className="font-display text-5xl text-ink mt-4 leading-none">Prognoz qanday hisoblanadi?</h2>
        </div>
        <div className="lg:col-span-8 space-y-4 text-[17px] leading-relaxed text-ink-2 max-w-2xl">
          <p>
            Hech qanday &quot;sun&apos;iy intellekt&quot; sehrgarligi yo&apos;q — oddiy va tekshirib bo&apos;ladigan hisob. Har bir
            mahsulot uchun ikki narsani o&apos;lchaymiz: oxirgi bir yildagi o&apos;rtacha oylik o&apos;sish (trend) va oxirgi olti
            yilda har bir oy odatda qanchalik qimmat yoki arzon bo&apos;lishini (mavsumiylik).
          </p>
          <p>
            Keyingi oy narxi = bugungi narx × trend × mavsumiy farq. Soya bilan ko&apos;rsatilgan oraliq o&apos;tgan uch yildagi
            kutilmagan tebranishlardan hisoblanadi va taxminan 90% ehtimollikni bildiradi.
          </p>
          <p>
            Mavsumi juda beqaror yoki ayrim oylarda bozorda bo&apos;lmaydigan mahsulotlar (masalan, tarvuz, qovun) uchun prognoz
            ko&apos;rsatilmaydi. Prognoz — bu taxmin, kafolat emas.
          </p>
        </div>
      </section>

      {/* Founder + timeline */}
      <section className="py-16 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <p className="kicker">Jamoa</p>
          <div className="mt-6 flex items-center gap-4">
            <span className="w-14 h-14 rounded-full bg-ink text-paper font-display text-2xl flex items-center justify-center">OX</span>
            <div>
              <p className="text-lg text-ink">Ozodbek Xasanboyev</p>
              <p className="text-sm text-muted">Asoschi va dasturchi</p>
            </div>
          </div>
          <p className="mt-5 text-[15px] text-ink-2 leading-relaxed">
            EconUz platformasining asoschisi va bosh dasturchisi. Frontend, backend va ma&apos;lumotlar tizimini mustaqil
            ravishda ishlab chiqadi.
          </p>
          <Link href="/aloqa" className="link text-[15px] inline-block mt-5">Bog&apos;lanish</Link>
        </div>
        <ol className="lg:col-span-8 border-t border-ink">
          {timeline.map(([date, title, text]) => (
            <li key={title} className="grid sm:grid-cols-[11rem_1fr] gap-2 sm:gap-6 py-5 border-b border-line">
              <p className="kicker pt-1">{date}</p>
              <div>
                <p className="text-lg text-ink">{title}</p>
                <p className="text-[15px] text-ink-2 mt-1">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </PageShell>
  );
}
