# EconUz

O'zbekiston bozoridagi narxlarni kuzatish platformasi: oziq-ovqat, qurilish materiallari,
tekstil va elektronika narxlari, viloyatlar bo'yicha taqqoslash, trendlar va prognozlar.

Barcha raqamlar rasmiy ochiq manbalardan:

| Ma'lumot | Manba | Davriylik |
|---|---|---|
| 41 mahsulotning bozorlardagi o'rtacha narxi (respublika + 14 hudud), 2013-yildan | Statistika agentligi, SIAT — `1.11.03.0002`, `1.11.03.0005–0018` | oylik |
| Iste'mol narxlari indeksi (yillik) | Statistika agentligi, SIAT — `1.11.01.0042` | oylik |
| Valyuta kurslari (USD, EUR, RUB, CNY, KZT) | Markaziy bank, cbu.uz | kunlik |

## Ma'lumotlarni yangilash

```bash
npm run sync-data
```

Skript `src/data/market.json` (to'liq ma'lumot, faqat serverda ishlatiladi) va
`src/data/catalog.json` (navbar, qidiruv, lenta uchun kichik ro'yxat) fayllarini qayta yozadi.
Keyin o'zgarishlarni commit qilib push qiling — Vercel saytni qayta yig'adi.
Proxy orqasida ishlasangiz: `NODE_USE_ENV_PROXY=1 npm run sync-data`.

## Formalar → Telegram

Aloqa formasi va "Ogohlantirish olish" formasi `/api/leads` ga yuboriladi, u har bir xabarni
Telegram chatga jo'natadi. Sozlash:

1. Telegramda [@BotFather](https://t.me/BotFather) → `/newbot` → bot tokenini oling.
2. Botga (yoki bot qo'shilgan guruhga) biror xabar yozing, keyin
   `https://api.telegram.org/bot<TOKEN>/getUpdates` ni oching va `chat.id` ni toping.
3. Vercel → Project → Settings → Environment Variables:
   `TELEGRAM_BOT_TOKEN` va `TELEGRAM_CHAT_ID`. Keyin qayta deploy qiling.

Sozlanmagan bo'lsa, forma foydalanuvchiga "hozircha sozlanmagan" deb javob beradi.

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
| `src/app/` | Sahifalar: bosh sahifa, `dashboard`, `category/[slug]`, `product/[slug]`, `haqida`, `aloqa` |
| `src/components/sections/` | Bosh sahifa bo'limlari, `Navbar`, `Footer` |
| `src/components/ui/` | Kichik komponentlar: `Logo`, `Sparkline`, `Change`, `SearchModal`, `ForecastChart`, `PriceTicker` |
| `src/lib/market.ts` | Rasmiy ma'lumotlar ustida hisob-kitoblar: o'zgarishlar, hududlar, prognoz |
| `src/data/` | `sync-data` skripti yaratadigan JSON fayllar |
| `scripts/sync-data.mjs` | O'zStat va Markaziy bankdan ma'lumot yuklab olish |
| `src/app/api/leads/` | Formalarni Telegram'ga yuborish |
| `src/lib/format.ts` | Narx va sana formatlash (server va brauzerda bir xil natija) |
| `src/app/globals.css` | Dizayn tokenlari (ranglar, yorug'/qorong'i mavzu) |

## Dizayn

- Ranglar `globals.css` dagi CSS o'zgaruvchilarida (`--paper`, `--ink`, `--brand`, `--apricot`, `--up`, `--down`),
  Tailwind ularni `bg-paper`, `text-ink`, `text-brand` kabi nomlar bilan beradi.
- Shriftlar: sarlavhalar — Instrument Serif (`font-display`), matn — Geist, raqamlar — Geist Mono (`font-mono`).
- Narxlar `fmt()` orqali yoziladi: `21 405`.
