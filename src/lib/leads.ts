/** Client helper for POST /api/leads. Returns a user-facing Uzbek error, or null on success. */
export async function sendLead(data: Record<string, string>): Promise<string | null> {
  try {
    const res = await fetch("/api/leads", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ ...data, page: typeof window !== "undefined" ? window.location.pathname : "" }),
    });
    if (res.ok) return null;
    const { error } = await res.json().catch(() => ({ error: "" }));
    switch (error) {
      case "invalid_email":
        return "Email manzil noto'g'ri.";
      case "missing_fields":
        return "Iltimos, barcha maydonlarni to'ldiring.";
      case "rate_limited":
        return "Juda ko'p urinish. Birozdan keyin qayta yuboring.";
      case "not_configured":
        return "Forma hozircha sozlanmagan. Iltimos, keyinroq urinib ko'ring.";
      default:
        return "Yuborib bo'lmadi. Internet aloqasini tekshirib, qayta urinib ko'ring.";
    }
  } catch {
    return "Yuborib bo'lmadi. Internet aloqasini tekshirib, qayta urinib ko'ring.";
  }
}
