/**
 * Real market data, produced by `node scripts/sync-data.mjs`.
 * Server-side use only (the JSON is ~275 KB); client components use
 * src/data/catalog.json instead.
 */
import raw from "@/data/market.json";

export type Point = [string, number]; // ["2026-10", 15156.2]

export interface Product {
  code: string;
  slug: string;
  name: string;
  unit: string;
  group: string;
  series: Point[];
  regions: Record<string, Point[]>;
}

export interface Group {
  slug: string;
  name: string;
}

export interface Region {
  slug: string;
  name: string;
}

export interface FxRate {
  ccy: string;
  name: string;
  nominal: number;
  rate: number;
  diff: number;
  date: string;
}

interface MarketData {
  generatedAt: string;
  period: string;
  sources: {
    prices: { name: string; dataset: string; url: string; updated: string };
    cpi: { name: string; dataset: string };
    fx: { name: string; url: string };
  };
  regions: Region[];
  groups: Group[];
  products: Product[];
  cpi: { all: Point[]; food: Point[]; nonFood: Point[]; services: Point[] };
  fx: { now: FxRate[]; history: [string, number, number, number][] };
}

const data = raw as unknown as MarketData;

export const period = data.period;
export const sources = data.sources;
export const regions = data.regions;
export const groups = data.groups;
export const products = data.products;
export const cpi = data.cpi;
export const fx = data.fx;
export const generatedAt = data.generatedAt;

const bySlug = new Map(products.map((p) => [p.slug, p]));
export const getProduct = (slug: string) => bySlug.get(slug);
export const getGroup = (slug: string) => groups.find((g) => g.slug === slug);
export const productsInGroup = (slug: string) => products.filter((p) => p.group === slug);

/* ---------- small numeric helpers ---------- */

export const addMonths = (ym: string, k: number) => {
  const [y, m] = ym.split("-").map(Number);
  const t = y * 12 + (m - 1) + k;
  return `${Math.floor(t / 12)}-${String((t % 12) + 1).padStart(2, "0")}`;
};

export const latest = (p: Product) => p.series[p.series.length - 1][1];

/** % change over `months` months (1 = month-on-month, 12 = year-on-year). */
export function change(p: Product | Point[], months: number): number {
  const s = Array.isArray(p) ? p : p.series;
  const last = s[s.length - 1];
  if (!last) return 0;
  const target = addMonths(last[0], -months);
  const prev = s.find(([d]) => d === target);
  if (!prev) return 0;
  return Math.round(((last[1] - prev[1]) / prev[1]) * 1000) / 10;
}

export const lastN = (p: Product, n: number) => p.series.slice(-n).map(([, v]) => v);

/** True if the product has a price for the latest published month. */
export const isCurrent = (p: Product) => p.series[p.series.length - 1][0] === period;

/** Average month-on-month change of a group of products. */
export function groupChange(slug: string, months = 1): number {
  const list = productsInGroup(slug);
  if (!list.length) return 0;
  return Math.round((list.reduce((acc, p) => acc + change(p, months), 0) / list.length) * 10) / 10;
}

/** Equal-weighted index of a group, last value = 100 a year ago. */
export function groupIndex(slug: string, months = 36): number[] {
  const list = productsInGroup(slug);
  const out: number[] = [];
  for (let i = months; i >= 0; i--) {
    const date = addMonths(period, -i);
    let sum = 0;
    let n = 0;
    for (const p of list) {
      const map = new Map(p.series);
      const v = map.get(date);
      const base = map.get(addMonths(period, -12));
      if (v && base) {
        sum += (v / base) * 100;
        n++;
      }
    }
    if (n) out.push(Math.round((sum / n) * 10) / 10);
  }
  return out;
}

export function movers(limit = 6, months = 1) {
  const scored = products.map((p) => ({ slug: p.slug, name: p.name, unit: p.unit, price: latest(p), change: change(p, months) }));
  return {
    up: scored.filter((s) => s.change > 0).sort((a, b) => b.change - a.change).slice(0, limit),
    down: scored.filter((s) => s.change < 0).sort((a, b) => a.change - b.change).slice(0, limit),
  };
}

/** Latest price of a product in each region, cheapest first. */
export function regionalPrices(p: Product) {
  const national = latest(p);
  return regions
    .map((r) => {
      const s = p.regions[r.slug];
      if (!s?.length) return null;
      const price = s[s.length - 1][1];
      return { slug: r.slug, name: r.name, price, vsNational: Math.round(((price - national) / national) * 1000) / 10, yoy: change(s, 12) };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)
    .sort((a, b) => a.price - b.price);
}

/** How expensive each region is on average vs. the national average (all products). */
export function regionCostIndex() {
  return regions
    .map((r) => {
      const ratios = products
        .map((p) => {
          const s = p.regions[r.slug];
          return s?.length ? s[s.length - 1][1] / latest(p) : null;
        })
        .filter((x): x is number => x !== null);
      const avg = ratios.reduce((a, b) => a + b, 0) / (ratios.length || 1);
      return { ...r, index: Math.round((avg - 1) * 1000) / 10 };
    })
    .sort((a, b) => a.index - b.index);
}

/* ---------- forecast ---------- */

export type ForecastPoint = { date: string; price?: number; forecast?: number; band?: [number, number] };

/**
 * Transparent seasonal-trend projection:
 *   price(t+h) = last × (1+g)^h × S[month(t+h)] / S[month(t)]
 * g  = average monthly growth over the past 12 months,
 * S  = average seasonal factor per calendar month over the past 5 years,
 * band = ±1.64σ of past seasonal-adjusted monthly changes × √h  (~90%).
 */
export function forecast(p: Product, horizon = 6) {
  const map = new Map(p.series);
  const [lastDate, last] = p.series[p.series.length - 1];
  const yearAgo = map.get(addMonths(lastDate, -12));
  const g = yearAgo ? Math.pow(last / yearAgo, 1 / 12) - 1 : 0;
  const month = (d: string) => Number(d.slice(5)) - 1;

  // Seasonal factor = price / centred 12-month average, averaged per calendar month
  // over the past 6 years. Only months with a complete window count.
  const sums = Array(12).fill(0);
  const counts = Array(12).fill(0);
  for (let k = 6; k < 72; k++) {
    const d = addMonths(lastDate, -k);
    const v = map.get(d);
    if (!v) continue;
    let total = 0;
    let ok = true;
    for (let j = -6; j < 6; j++) {
      const w = map.get(addMonths(d, j));
      if (!w) { ok = false; break; }
      total += w;
    }
    if (!ok) continue;
    sums[month(d)] += v / (total / 12);
    counts[month(d)]++;
  }
  const S = sums.map((v, i) => (counts[i] ? v / counts[i] : NaN));
  const seasonalOk = S.every((v) => Number.isFinite(v));
  const SF = seasonalOk ? S : S.map(() => 1);

  // Volatility of seasonally adjusted monthly changes over the past 3 years
  const res: number[] = [];
  for (let k = 0; k < 36; k++) {
    const d1 = addMonths(lastDate, -k);
    const d0 = addMonths(d1, -1);
    const v1 = map.get(d1);
    const v0 = map.get(d0);
    if (!v1 || !v0) continue;
    res.push(Math.log(v1 / v0) - Math.log(SF[month(d1)] / SF[month(d0)]) - Math.log(1 + g));
  }
  const mean = res.reduce((a, b) => a + b, 0) / (res.length || 1);
  const sigma = Math.sqrt(res.reduce((a, b) => a + (b - mean) ** 2, 0) / (res.length || 1));

  const points: ForecastPoint[] = [];
  for (let h = 1; h <= horizon; h++) {
    const date = addMonths(lastDate, h);
    const value = last * Math.pow(1 + g, h) * (SF[month(date)] / SF[month(lastDate)]);
    const spread = Math.exp(1.64 * sigma * Math.sqrt(h));
    points.push({ date, forecast: Math.round(value), band: [Math.round(value / spread), Math.round(value * spread)] });
  }
  // A product that isn't sold in some months (watermelon in spring) has no
  // reliable seasonal pattern — callers should not show a forecast for it.
  const sixMonthSpread = Math.exp(1.64 * sigma * Math.sqrt(6)) - 1;
  const reliable = seasonalOk && res.length >= 24 && sixMonthSpread < 0.8;
  return { points, monthlyGrowth: g, seasonal: SF, reliable };
}

/** History (last `months`) + forecast, joined at the last real point. */
export function forecastSeries(p: Product, months = 24, horizon = 6): ForecastPoint[] {
  const hist: ForecastPoint[] = p.series.slice(-months).map(([date, price]) => ({ date, price }));
  const lastPt = hist[hist.length - 1];
  lastPt.forecast = lastPt.price;
  lastPt.band = [lastPt.price!, lastPt.price!];
  return [...hist, ...forecast(p, horizon).points];
}
