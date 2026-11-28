"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { catalogProducts } from "@/lib/catalog";
import { sendLead } from "@/lib/leads";

export type AlertExample = { name: string; from: string; to: string; pct: number; when: string };

export default function CTA({ examples }: { examples: AlertExample[] }) {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setState("sending");
    setError(null);
    const err = await sendLead({
      type: "subscribe",
      email: String(form.get("email") ?? ""),
      product: String(form.get("product") ?? ""),
      website: String(form.get("website") ?? ""),
    });
    if (err) {
      setError(err);
      setState("idle");
    } else {
      setState("sent");
    }
  }

  return (
    <section id="ogohlantirish" className="px-3 sm:px-5 pb-6 scroll-mt-24">
      <div className="max-w-[88rem] mx-auto rounded-[28px] bg-brand text-paper overflow-hidden relative">
        <div className="grid lg:grid-cols-12 gap-12 px-6 sm:px-12 lg:px-16 py-16 sm:py-24">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-paper/60">Narx ogohlantirishlari</p>
            <h2 className="font-display text-5xl sm:text-7xl leading-[0.98] mt-6 !text-paper">
              Narx o&apos;zgarsa — <em className="italic">birinchi</em> bo&apos;lib siz bilasiz.
            </h2>
            <p className="mt-6 text-lg text-paper/75 max-w-xl">
              Statistika agentligi yangi oylik narxlarni e&apos;lon qilganda, siz kuzatayotgan mahsulot bo&apos;yicha qisqa
              xulosa yuboramiz.
            </p>

            {state === "sent" ? (
              <p className="mt-10 text-lg text-paper" role="status">
                Rahmat! Ro&apos;yxatga qo&apos;shildingiz — keyingi oylik narxlar chiqishi bilan yozamiz.
              </p>
            ) : (
              <form className="mt-10 max-w-xl" onSubmit={onSubmit} noValidate={false}>
                <div className="flex flex-col sm:flex-row gap-3">
                  <label htmlFor="cta-email" className="sr-only">Email</label>
                  <input
                    id="cta-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="email@manzil.uz"
                    className="flex-1 h-12 px-5 rounded-full bg-paper/10 border border-paper/25 text-paper placeholder:text-paper/50 outline-none focus:border-paper focus:bg-paper/15"
                  />
                  <label htmlFor="cta-product" className="sr-only">Mahsulot</label>
                  <select
                    id="cta-product"
                    name="product"
                    defaultValue=""
                    className="h-12 px-4 rounded-full bg-paper/10 border border-paper/25 text-paper outline-none focus:border-paper sm:w-48 [&>option]:text-ink"
                  >
                    <option value="">Barcha mahsulotlar</option>
                    {catalogProducts.map((p) => (
                      <option key={p.slug} value={p.name}>{p.name}</option>
                    ))}
                  </select>
                </div>
                {/* honeypot */}
                <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
                <button
                  type="submit"
                  disabled={state === "sending"}
                  className="mt-3 h-12 px-6 rounded-full bg-apricot text-ink font-medium inline-flex items-center justify-center gap-2 hover:bg-paper transition-colors disabled:opacity-60"
                >
                  {state === "sending" ? "Yuborilmoqda…" : "Ro'yxatga yozilish"} <ArrowRight size={16} />
                </button>
                {error && <p className="mt-3 text-sm text-paper bg-ink/25 rounded-lg px-3 py-2" role="alert">{error}</p>}
              </form>
            )}
          </div>

          {/* What an alert looks like — real October movements */}
          <div className="lg:col-span-5 flex flex-col justify-center gap-3" aria-hidden>
            {examples.map((a, i) => (
              <div
                key={a.name}
                className="rounded-2xl bg-paper text-ink p-4 sm:p-5 shadow-[0_20px_40px_-24px_rgb(0_0_0/0.5)]"
                style={{ transform: `translateX(${i * 18}px) rotate(${i === 1 ? -1.2 : i === 2 ? 0.8 : 0}deg)`, opacity: 1 - i * 0.12 }}
              >
                <div className="flex items-center justify-between text-xs text-muted">
                  <span className="font-mono uppercase tracking-wider">EconUz bot</span>
                  <span>{a.when}</span>
                </div>
                <p className="mt-2 text-[15px] text-ink">
                  <b className="font-medium">{a.name}</b> {a.pct >= 0 ? "qimmatladi" : "arzonladi"}
                </p>
                <p className="mt-1 font-mono text-sm tabular-nums text-ink-2">
                  {a.from} → {a.to} so&apos;m{" "}
                  <span className={a.pct < 0 ? "text-down" : "text-up"}>
                    {a.pct >= 0 ? "+" : "−"}
                    {Math.abs(a.pct).toFixed(1)}%
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
