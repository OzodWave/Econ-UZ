"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  const [sent, setSent] = useState(false);

  return (
    <section className="px-3 sm:px-5 pb-6">
      <div className="max-w-[88rem] mx-auto rounded-[28px] bg-brand text-paper overflow-hidden relative">
        <div className="grid lg:grid-cols-12 gap-12 px-6 sm:px-12 lg:px-16 py-16 sm:py-24">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-paper/60">Narx ogohlantirishlari</p>
            <h2 className="font-display text-5xl sm:text-7xl leading-[0.98] mt-6 !text-paper">
              Narx o&apos;zgarsa — <em className="italic">birinchi</em> bo&apos;lib siz bilasiz.
            </h2>
            <p className="mt-6 text-lg text-paper/75 max-w-xl">
              Mahsulotni tanlang, chegarani belgilang. Narx undan oshsa yoki tushsa, Telegram yoki email orqali yozamiz.
            </p>

            {sent ? (
              <p className="mt-10 text-lg text-paper">Rahmat! Ogohlantirishlar ishga tushishi bilan sizga xabar beramiz.</p>
            ) : (
              <form
                className="mt-10 flex flex-col sm:flex-row gap-3 max-w-lg"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
              >
                <label htmlFor="cta-email" className="sr-only">Email</label>
                <input
                  id="cta-email"
                  type="email"
                  required
                  placeholder="email@manzil.uz"
                  className="flex-1 h-12 px-5 rounded-full bg-paper/10 border border-paper/25 text-paper placeholder:text-paper/50 outline-none focus:border-paper focus:bg-paper/15"
                />
                <button type="submit" className="h-12 px-6 rounded-full bg-apricot text-ink font-medium inline-flex items-center justify-center gap-2 hover:bg-paper transition-colors">
                  Ro&apos;yxatga yozilish <ArrowRight size={16} />
                </button>
              </form>
            )}
          </div>

          {/* What an alert actually looks like */}
          <div className="lg:col-span-5 flex flex-col justify-center gap-3" aria-hidden>
            {[
              ["Piyoz", "8 000 → 7 440", "−7.0%", "bugun, 09:12"],
              ["Sement M400", "72 000 → 75 600", "+5.0%", "kecha, 18:40"],
              ["Guruch", "21 400 → 22 050", "+3.0%", "dushanba"],
            ].map(([name, move, pct, when], i) => (
              <div
                key={name}
                className="rounded-2xl bg-paper text-ink p-4 sm:p-5 shadow-[0_20px_40px_-24px_rgb(0_0_0/0.5)]"
                style={{ transform: `translateX(${i * 18}px) rotate(${i === 1 ? -1.2 : i === 2 ? 0.8 : 0}deg)`, opacity: 1 - i * 0.12 }}
              >
                <div className="flex items-center justify-between text-xs text-muted">
                  <span className="font-mono uppercase tracking-wider">EconUz bot</span>
                  <span>{when}</span>
                </div>
                <p className="mt-2 text-[15px] text-ink">
                  <b className="font-medium">{name}</b> narxi chegaradan o&apos;tdi
                </p>
                <p className="mt-1 font-mono text-sm tabular-nums text-ink-2">
                  {move} so&apos;m{" "}
                  <span className={pct.startsWith("−") ? "text-down" : "text-up"}>{pct}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
