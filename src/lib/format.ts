/** "8 500" — space-grouped thousands, the way prices are written in Uzbekistan. */
export function fmt(n: number): string {
  return Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

const MONTHS = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];

/** "28-noyabr, 2026" from an ISO date (YYYY-MM-DD). */
export function fmtDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d}-${MONTHS[m - 1]}, ${y}`;
}

/** Number with fixed decimals and space-grouped thousands: 12 750.25 */
export function fmtNum(n: number, decimals = 0): string {
  const [int, frac] = Math.abs(n).toFixed(decimals).split(".");
  const grouped = int.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return `${n < 0 ? "−" : ""}${grouped}${frac ? "." + frac : ""}`;
}

const SHORT = ["yan", "fev", "mar", "apr", "may", "iyn", "iyl", "avg", "sen", "okt", "noy", "dek"];

/** "28-noy" (or "28-noy, 2026" with year) from an ISO date. */
export function fmtDay(iso: string, withYear = false): string {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  return `${d}-${SHORT[m - 1]}${withYear ? `, ${y}` : ""}`;
}

const MONTHS_GEN = MONTHS;

/** "2026-10" -> "oktabr 2026" */
export function fmtMonth(ym: string): string {
  const [y, m] = ym.split("-").map(Number);
  return `${MONTHS_GEN[m - 1]} ${y}`;
}

/** "2026-10" -> "okt" (or "2026" for January, useful on chart axes) */
export function fmtMonthTick(ym: string): string {
  const [y, m] = ym.split("-").map(Number);
  return m === 1 ? String(y) : SHORT[m - 1];
}

/** "1 kg" -> "kg", "10 dona" -> "10 dona", "1 litr" -> "litr" */
export const unitLabel = (u: string) => u.replace(/^1 /, "");
