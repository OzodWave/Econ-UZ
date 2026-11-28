#!/usr/bin/env node
/**
 * Downloads official data and writes src/data/market.json.
 *
 *   - O'zStat (SIAT open data, api.siat.stat.uz):
 *       1.11.03.0002  average bazaar prices of selected goods, monthly, national
 *       1.11.03.0005–0018  the same series for each of the 14 regions
 *       1.11.01.0042  consumer price index vs. same month of previous year
 *   - Central Bank of Uzbekistan (cbu.uz): official exchange rates.
 *
 * Run:  node scripts/sync-data.mjs
 */
import { writeFile, mkdir } from "node:fs/promises";

const SIAT = "https://api.siat.stat.uz/sdmx";
const CBU = "https://cbu.uz/uz/arkhiv-kursov-valyut/json";

const NATIONAL_PRICES = 1327;
const CPI_YOY = 4689;
const REGIONS = [
  [3780, "toshkent-shahri", "Toshkent shahri"],
  [3781, "toshkent-viloyati", "Toshkent viloyati"],
  [3771, "andijon", "Andijon"],
  [3772, "buxoro", "Buxoro"],
  [3773, "jizzax", "Jizzax"],
  [3774, "qashqadaryo", "Qashqadaryo"],
  [3775, "navoiy", "Navoiy"],
  [3776, "namangan", "Namangan"],
  [3777, "samarqand", "Samarqand"],
  [3778, "surxondaryo", "Surxondaryo"],
  [3779, "sirdaryo", "Sirdaryo"],
  [3782, "fargona", "Farg'ona"],
  [3783, "xorazm", "Xorazm"],
  [3784, "qoraqalpogiston", "Qoraqalpog'iston"],
];

const GROUPS = [
  ["don-va-un", "Don, un va non", ["Guruch", "Arpa", "Bug'doy", "Jo'hori", "Oliy navli bug'doy uni", "1-navli bug'doy uni", "1-nav bug'doy unidan non"]],
  ["gosht-va-baliq", "Go'sht va baliq", ["Mol go'shti", "Qo'y go'shti", "Tovuq go'shti", "Turli baliqlar"]],
  ["sut-tuxum-yog", "Sut, tuxum va yog'", ["Yangi sog'ilgan sut", "Tuxum", "Paxta yog'i", "Kungaboqar yog'i", "Sariyog'"]],
  ["sabzavotlar", "Sabzavotlar", ["Kartoshka", "Piyoz", "Sabzi", "Karam", "Pomidor", "Bodring", "Baqlajon", "Bulg'or qalampiri", "Qovoq", "Sarimsoq"]],
  ["mevalar", "Mevalar va poliz", ["Olma", "Nok", "Uzum", "Limon", "Tarvuz", "Qovun", "Mayiz"]],
  ["dukkakli-va-shakar", "Dukkaklilar va shakar", ["Loviya", "No'xot", "Mosh", "Shakar"]],
  ["yem", "Chorva uchun yem", ["Kepak", "Shrot", "Shulxa", "Kombikorm"]],
];

/** Normalise the several apostrophe characters O'zStat uses. */
const norm = (s) => s.replace(/[‘’ʻʼ`ʻ]/g, "'").replace(/\s+/g, " ").trim();

function slugify(s) {
  return norm(s)
    .toLowerCase()
    .replace(/'/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** "Tuxum (10 dona)" -> { name: "Tuxum", unit: "10 dona" }; default unit is kg. */
function splitUnit(raw) {
  const m = norm(raw).match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  return m ? { name: m[1], unit: m[2] } : { name: norm(raw), unit: "1 kg" };
}

async function getJson(url, tries = 3) {
  for (let i = 1; ; i++) {
    try {
      const res = await fetch(url, { headers: { accept: "application/json" } });
      if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
      return await res.json();
    } catch (err) {
      if (i >= tries) throw new Error(`${url}: ${err.message}`);
      await new Promise((r) => setTimeout(r, 1000 * i));
    }
  }
}

/** SIAT table rows -> Map(name -> [[YYYY-MM, value], ...]) */
function parseTable(rows) {
  const out = new Map();
  for (const row of rows) {
    const series = [];
    for (const cell of row.data) {
      const [period, value] = Object.entries(cell)[0];
      const m = period.match(/^(\d{4})-M(\d{2})$/);
      if (m && typeof value === "number" && value > 0) series.push([`${m[1]}-${m[2]}`, value]);
    }
    out.set(norm(row.name_uz), { code: row.code, series });
  }
  return out;
}

const round = (v) => Math.round(v * 10) / 10;

async function main() {
  console.log("O'zStat: national bazaar prices…");
  const meta = await getJson(`${SIAT}/${NATIONAL_PRICES}/`);
  const national = parseTable(await getJson(`${SIAT}/${NATIONAL_PRICES}/table/`));

  console.log("O'zStat: regional bazaar prices…");
  const regional = {};
  for (const [id, slug] of REGIONS) {
    regional[slug] = parseTable(await getJson(`${SIAT}/${id}/table/`));
  }

  const groupOf = new Map();
  for (const [slug, , names] of GROUPS) for (const n of names) groupOf.set(n, slug);

  const products = [];
  for (const [rawName, { code, series }] of national) {
    const { name, unit } = splitUnit(rawName);
    const group = groupOf.get(name);
    if (!group) {
      console.warn(`  ! no group for "${name}" — skipped`);
      continue;
    }
    const regions = {};
    for (const [, rslug] of REGIONS) {
      const r = regional[rslug].get(rawName);
      // last 13 months per region is enough for comparisons and year-on-year change
      if (r?.series.length) regions[rslug] = r.series.slice(-13).map(([d, v]) => [d, round(v)]);
    }
    products.push({
      code,
      slug: slugify(name),
      name,
      unit,
      group,
      series: series.map(([d, v]) => [d, round(v)]),
      regions,
    });
  }

  console.log("O'zStat: consumer price index…");
  const cpiRows = parseTable(await getJson(`${SIAT}/${CPI_YOY}/table/`));
  const pick = (label) => {
    const hit = [...cpiRows.entries()].find(([n]) => n.startsWith(label));
    return hit ? hit[1].series.slice(-37) : [];
  };
  const cpi = {
    all: pick("Yig'ma indeks"),
    food: pick("Oziq-ovqat mahsulotlari"),
    nonFood: pick("Nooziq-ovqat"),
    services: pick("Xizmatlar"),
  };

  console.log("CBU: exchange rates…");
  const today = await getJson(`${CBU}/`);
  const want = ["USD", "EUR", "RUB", "CNY", "KZT"];
  const fxNow = today
    .filter((r) => want.includes(r.Ccy))
    .map((r) => ({ ccy: r.Ccy, name: r.CcyNm_UZ, nominal: Number(r.Nominal), rate: Number(r.Rate), diff: Number(r.Diff), date: r.Date }));

  // Weekly USD/EUR/RUB history for the past year.
  const history = [];
  const end = new Date();
  for (let w = 52; w >= 0; w--) {
    const d = new Date(end);
    d.setUTCDate(d.getUTCDate() - w * 7);
    const iso = d.toISOString().slice(0, 10);
    const rows = await getJson(`${CBU}/all/${iso}/`);
    const get = (c) => Number(rows.find((r) => r.Ccy === c)?.Rate ?? NaN);
    history.push([iso, get("USD"), get("EUR"), get("RUB")]);
  }

  const latest = products.reduce((m, p) => (p.series.at(-1)[0] > m ? p.series.at(-1)[0] : m), "0000-00");
  const out = {
    generatedAt: new Date().toISOString(),
    period: latest,
    sources: {
      prices: {
        name: "O'zbekiston Respublikasi Prezidenti huzuridagi Statistika agentligi",
        dataset: `${meta.code} — ${norm(meta.name_uz)}`,
        url: `https://siat.stat.uz/reports-filed/${NATIONAL_PRICES}/table/`,
        updated: meta.updated_xlsx,
      },
      cpi: { name: "Statistika agentligi", dataset: "1.11.01.0042 — Iste'mol narxlari indeksi (o'tgan yilning mos oyiga nisbatan)" },
      fx: { name: "O'zbekiston Respublikasi Markaziy banki", url: "https://cbu.uz/uz/arkhiv-kursov-valyut/" },
    },
    regions: REGIONS.map(([, slug, name]) => ({ slug, name })),
    groups: GROUPS.map(([slug, name]) => ({ slug, name })),
    products,
    cpi,
    fx: { now: fxNow, history },
  };

  await mkdir(new URL("../src/data/", import.meta.url), { recursive: true });
  await writeFile(new URL("../src/data/market.json", import.meta.url), JSON.stringify(out));
  // Small catalogue for client components (navbar, search, ticker) so they
  // don't have to ship the full dataset to the browser.
  const pct = (a, b) => (b ? Math.round(((a - b) / b) * 1000) / 10 : 0);
  const catalog = {
    period: latest,
    groups: out.groups.map((g) => ({ ...g, count: products.filter((p) => p.group === g.slug).length })),
    products: products.map((p) => {
      const s = p.series;
      return { slug: p.slug, name: p.name, unit: p.unit, group: p.group, price: s.at(-1)[1], m1: pct(s.at(-1)[1], s.at(-2)?.[1]) };
    }),
  };
  await writeFile(new URL("../src/data/catalog.json", import.meta.url), JSON.stringify(catalog));
  console.log(`Done: ${products.length} products, period ${latest}, USD ${fxNow.find((r) => r.ccy === "USD")?.rate}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
