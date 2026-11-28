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
