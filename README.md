# EconUz

O'zbekiston bozoridagi narxlarni kuzatish platformasi: oziq-ovqat, qurilish materiallari,
tekstil va elektronika narxlari, viloyatlar bo'yicha taqqoslash, trendlar va prognozlar.

> **Beta.** Sayt hozircha namunaviy (generatsiya qilingan) ma'lumotlarni ko'rsatadi —
> `src/lib/data.ts`. Haqiqiy manbalar ulanishi bilan bu fayl API bilan almashtiriladi.

## Ishga tushirish

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (TypeScript va ESLint tekshiruvi bilan)
npm run lint
```

## Tuzilma

| Yo'l | Nima |
|---|---|
| `src/app/` | Sahifalar: bosh sahifa, `dashboard`, `category/[slug]`, `product/[slug]`, `haqida`, `aloqa`, `kirish` |
| `src/components/sections/` | Bosh sahifa bo'limlari, `Navbar`, `Footer` |
| `src/components/ui/` | Kichik komponentlar: `Logo`, `Sparkline`, `Change`, `SearchModal`, `ForecastChart`, `PriceTicker` |
| `src/lib/data.ts` | Namunaviy ma'lumotlar va hisob-kitoblar |
| `src/lib/format.ts` | Narx va sana formatlash (server va brauzerda bir xil natija) |
| `src/app/globals.css` | Dizayn tokenlari (ranglar, yorug'/qorong'i mavzu) |

## Dizayn

- Ranglar `globals.css` dagi CSS o'zgaruvchilarida (`--paper`, `--ink`, `--brand`, `--apricot`, `--up`, `--down`),
  Tailwind ularni `bg-paper`, `text-ink`, `text-brand` kabi nomlar bilan beradi.
- Shriftlar: sarlavhalar — Instrument Serif (`font-display`), matn — Geist, raqamlar — Geist Mono (`font-mono`).
- Narxlar `fmt()` orqali yoziladi: `21 405`.
