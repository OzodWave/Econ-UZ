"use client";

import { useState, useCallback, useEffect } from "react";
import { sendLead } from "@/lib/leads";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Send,
  Clock,
  ChevronDown,
  CheckCircle,
} from "lucide-react";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import PriceTicker from "@/components/ui/PriceTicker";
import ScrollToTop from "@/components/ui/ScrollToTop";
import GlassInput from "@/components/ui/GlassInput";
import { useInView } from "@/hooks/useInView";

// Add real contact details here once they exist (email, Telegram, phone).
const contactInfo: { icon: React.ElementType; label: string; value: string; href: string }[] = [];

const mavzuOptions = [
  "Umumiy savol",
  "Pro tarif",
  "Biznes tarif",
  "Ma'lumotlardagi xato",
  "Texnik yordam",
  "Hamkorlik",
  "Reklama",
  "Boshqa",
];

const faqItems = [
  {
    q: "EconUz nima?",
    a: "EconUz — O'zbekiston bozoridagi narxlarni kuzatadigan mustaqil loyiha. Narxlar, trendlar va prognozlarni bir joyda, tushunarli shaklda ko'rsatamiz.",
  },
  {
    q: "Narxlar qayerdan olinadi?",
    a: "Bozor narxlari va inflyatsiya — Statistika agentligining ochiq ma'lumotlar portali (siat.stat.uz): 14 hudud bozorlaridagi o'rtacha narxlar, har oy. Valyuta kurslari — Markaziy bank (cbu.uz), har kuni.",
  },
  {
    q: "Prognozlar qanchalik aniq?",
    a: "Prognoz — bu statistik taxmin, kafolat emas. U oxirgi olti yillik mavsumiylik va bir yillik trendga asoslanadi va har doim 90% ehtimoliy oraliq bilan ko'rsatiladi. Mavsumi juda beqaror mahsulotlar (tarvuz, qovun) uchun prognoz ko'rsatilmaydi.",
  },
  {
    q: "Platforma bepulmi?",
    a: "Ha. Barcha narxlar, grafiklar va hududlar bo'yicha taqqoslash bepul va ro'yxatdan o'tishsiz ochiq. Pullik tariflar (ogohlantirishlar, eksport, API) tez orada.",
  },
  {
    q: "Mobil ilova bormi?",
    a: "Hozircha yo'q. Sayt telefonda to'liq ishlaydi — uni bosh ekranga qo'shib, ilova kabi ochishingiz mumkin.",
  },
  {
    q: "Hamkorlik qanday qilish mumkin?",
    a: "Ushbu sahifadagi formada \"Hamkorlik\" mavzusini tanlab yozing. Barcha takliflarni ko'rib chiqamiz.",
  },
];

export default function AloqaPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Umumiy savol",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [toast, setToast] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  // /aloqa?mavzu=Pro%20tarif preselects the subject (used by the pricing cards)
  useEffect(() => {
    const m = new URLSearchParams(window.location.search).get("mavzu");
    if (m && mavzuOptions.includes(m)) setFormData((prev) => ({ ...prev, subject: m }));
  }, []);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const { ref: faqRef, inView: faqInView } = useInView(0.1);

  const validate = useCallback(() => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = "Ismingizni kiriting";
    if (!formData.email.trim()) errs.email = "Email kiriting";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      errs.email = "Email formati noto'g'ri";
    if (!formData.message.trim()) errs.message = "Xabar kiriting";
    return errs;
  }, [formData]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const errs = validate();
      setErrors(errs);
      if (Object.keys(errs).length > 0) return;

      const honeypot = String(new FormData(e.currentTarget).get("website") ?? "");
      setSending(true);
      setSendError(null);
      const err = await sendLead({ type: "contact", ...formData, website: honeypot });
      setSending(false);
      if (err) {
        setSendError(err);
        return;
      }
      setToast(true);
      setFormData({ name: "", email: "", subject: "Umumiy savol", message: "" });
      setTimeout(() => setToast(false), 4000);
    },
    [validate, formData],
  );

  const updateField = useCallback(
    (field: string, value: string) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
      if (errors[field]) setErrors((prev) => { const n = { ...prev }; delete n[field]; return n; });
    },
    [errors],
  );

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-[100] glass-card !border-success/30 px-6 py-3 flex items-center gap-3"
          >
            <CheckCircle size={18} className="text-success" />
            <span className="text-sm text-foreground dark:text-white">
              Xabaringiz qabul qilindi! Tez orada javob beramiz.
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.main
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="pt-10 pb-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <section className="text-center py-12 sm:py-16">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-display text-6xl sm:text-7xl lg:text-8xl text-ink"
            >
              Biz bilan{" "}
              <em className="italic text-brand">aloqa</em>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-4 text-lg text-muted max-w-xl mx-auto"
            >
              Savol, taklif yoki hamkorlik — biz doimo aloqadamiz.
            </motion.p>
          </section>

          {/* Form + Info */}
          <section className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-20">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: 0.1 }}
              className="lg:col-span-3"
            >
              <form onSubmit={handleSubmit} className="glass-card p-6 sm:p-8">
                <h2 className="font-heading text-xl font-bold text-foreground dark:text-white mb-6">
                  Xabar yuborish
                </h2>
                <div className="space-y-4">
                  <div>
                    <GlassInput
                      placeholder="Ismingiz"
                      value={formData.name}
                      onChange={(e) => updateField("name", e.target.value)}
                    />
                    {errors.name && <p className="text-xs text-danger mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <GlassInput
                      type="email"
                      placeholder="Email"
                      icon={<Mail size={16} />}
                      value={formData.email}
                      onChange={(e) => updateField("email", e.target.value)}
                    />
                    {errors.email && <p className="text-xs text-danger mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <div className="glass-input-wrapper" data-glass-glow="">
                      <select
                        className="glass-input bg-transparent outline-none cursor-pointer"
                        value={formData.subject}
                        onChange={(e) => updateField("subject", e.target.value)}
                      >
                        {mavzuOptions.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <div className="glass-input-wrapper !h-auto" data-glass-glow="">
                      <textarea
                        className="glass-input !h-auto resize-none"
                        rows={5}
                        placeholder="Xabaringiz..."
                        value={formData.message}
                        onChange={(e) => updateField("message", e.target.value)}
                      />
                    </div>
                    {errors.message && <p className="text-xs text-danger mt-1">{errors.message}</p>}
                  </div>
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
                  {sendError && (
                    <p className="text-sm text-danger" role="alert">{sendError}</p>
                  )}
                  <button
                    type="submit"
                    disabled={sending}
                    className="glass-btn-accent w-full !py-3 !text-base"
                    data-glass-glow=""
                  >
                    <span className="glass-btn-content flex items-center justify-center gap-2">
                      <Send size={16} />
                      {sending ? "Yuborilmoqda…" : "Yuborish"}
                    </span>
                    <span className="glass-shine-sweep" />
                  </button>
                </div>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: 0.2 }}
              className="lg:col-span-2 space-y-4"
            >
              {contactInfo.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className="glass-card p-5 block hover:-translate-y-0.5 transition-transform"
                    data-glass-glow=""
                  >
                    <div className="flex items-start gap-4">
                      <div className="glass-circle w-10 h-10 text-accent shrink-0">
                        <Icon size={18} />
                      </div>
                      <div>
                        <p className="text-xs text-muted">{item.label}</p>
                        <p className="text-sm font-medium text-foreground dark:text-white mt-0.5">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  </a>
                );
              })}

              <div className="glass-card p-5">
                <p className="text-sm font-medium text-foreground">Xabaringiz qayerga boradi?</p>
                <p className="text-sm text-muted mt-1.5 leading-relaxed">
                  Forma orqali yuborilgan har bir xabar to&apos;g&apos;ridan-to&apos;g&apos;ri EconUz jamoasining Telegram chatiga
                  tushadi. Odatda bir ish kuni ichida email orqali javob beramiz.
                </p>
              </div>

              <div className="glass-card p-5" data-glass-glow="">
                <div className="flex items-start gap-4">
                  <div className="glass-circle w-10 h-10 text-accent shrink-0">
                    <Clock size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-muted">Ish vaqti</p>
                    <p className="text-sm font-medium text-foreground dark:text-white mt-0.5">
                      Dush-Jum: 9:00 - 18:00
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </section>

          {/* FAQ */}
          <motion.section
            ref={faqRef}
            initial={{ opacity: 0, y: 18 }}
            animate={faqInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4 }}
          >
            <h2 className="font-display text-5xl sm:text-6xl text-foreground dark:text-white text-center mb-10">
              Ko&apos;p so&apos;raladigan savollar
            </h2>
            <div className="max-w-3xl mx-auto space-y-3">
              {faqItems.map((item, i) => {
                const isOpen = openFaq === i;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 12 }}
                    animate={faqInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: i * 0.06, duration: 0.3 }}
                  >
                    <div className="glass-card overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : i)}
                        className="w-full flex items-center justify-between p-5 text-left"
                      >
                        <span className="font-heading font-semibold text-foreground dark:text-white pr-4">
                          {item.q}
                        </span>
                        <motion.span
                          animate={{ rotate: isOpen ? 180 : 0 }}
                          transition={{ duration: 0.25 }}
                          className="text-muted shrink-0"
                        >
                          <ChevronDown size={18} />
                        </motion.span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
                          >
                            <div className="px-5 pb-5 text-sm text-muted leading-relaxed border-t border-white/10 pt-4">
                              {item.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.section>
        </div>
      </motion.main>

      <Footer />
      <PriceTicker />
      <ScrollToTop />
    </div>
  );
}
