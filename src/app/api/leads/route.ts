/**
 * Receives the site's forms (contact + price-alert signup) and forwards each
 * submission to a Telegram chat through a bot.
 *
 * Required environment variables (Vercel → Project → Settings → Environment Variables):
 *   TELEGRAM_BOT_TOKEN  token from @BotFather
 *   TELEGRAM_CHAT_ID    chat/channel/group id that should receive the messages
 */
import { NextResponse } from "next/server";

type Lead = {
  type?: string;
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  product?: string;
  page?: string;
  website?: string; // honeypot — real users never fill it
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const clip = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Best-effort rate limit per instance: 5 submissions per IP per 10 minutes.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

export async function POST(req: Request) {
  let body: Lead;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  // Bots that fill the hidden field get a fake success and nothing is sent.
  if (clip(body.website, 200)) return NextResponse.json({ ok: true });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });

  const type = body.type === "contact" ? "contact" : "subscribe";
  const email = clip(body.email, 200);
  const name = clip(body.name, 120);
  const subject = clip(body.subject, 120);
  const message = clip(body.message, 3000);
  const product = clip(body.product, 120);
  const page = clip(body.page, 200);

  if (!EMAIL.test(email)) return NextResponse.json({ ok: false, error: "invalid_email" }, { status: 400 });
  if (type === "contact" && (!name || !message)) {
    return NextResponse.json({ ok: false, error: "missing_fields" }, { status: 400 });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.error("[leads] TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not set");
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const when = new Date().toLocaleString("ru-RU", { timeZone: "Asia/Tashkent" });
  const lines =
    type === "contact"
      ? [
          `<b>✉️ Yangi xabar</b> — ${esc(subject || "Umumiy savol")}`,
          `<b>Ism:</b> ${esc(name)}`,
          `<b>Email:</b> ${esc(email)}`,
          "",
          esc(message),
        ]
      : [
          `<b>🔔 Narx ogohlantirishiga yozilish</b>`,
          `<b>Email:</b> ${esc(email)}`,
          product ? `<b>Mahsulot:</b> ${esc(product)}` : "",
          subject ? `<b>Izoh:</b> ${esc(subject)}` : "",
        ];
  lines.push("", `<i>${esc(when)} · ${esc(page || "econuz")}</i>`);

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: lines.filter((l, i, a) => l !== "" || a[i - 1] !== "").join("\n"),
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error("[leads] telegram error", res.status, await res.text());
      return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
    }
  } catch (err) {
    console.error("[leads] telegram request failed", err);
    return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
