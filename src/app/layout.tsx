import type { Metadata } from "next";
import localFont from "next/font/local";
import { Instrument_Serif } from "next/font/google";
import "./globals.css";

const sans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-sans",
  weight: "100 900",
  display: "swap",
});

const mono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-mono",
  weight: "100 900",
  display: "swap",
});

const display = Instrument_Serif({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "EconUz — O'zbekiston bozor narxlari",
    template: "%s | EconUz",
  },
  description:
    "O'zbekiston bozoridagi narxlar: oziq-ovqat, qurilish, tekstil va elektronika. Viloyatlar bo'yicha taqqoslash, trendlar va prognozlar.",
  keywords: ["O'zbekiston", "bozor", "narxlar", "analytika", "bashorat", "EconUz"],
  authors: [{ name: "EconUz" }],
  openGraph: {
    type: "website",
    locale: "uz_UZ",
    siteName: "EconUz",
    title: "EconUz — O'zbekiston bozor narxlari",
    description: "Viloyatlar bo'yicha narxlar, trendlar va prognozlar — bir joyda.",
  },
  twitter: {
    card: "summary_large_image",
    title: "EconUz — O'zbekiston bozor narxlari",
    description: "Viloyatlar bo'yicha narxlar, trendlar va prognozlar — bir joyda.",
  },
  robots: { index: true, follow: true },
};

// Applies the saved theme before first paint so there is no flash.
const themeScript = `try{if(localStorage.getItem('uz-theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="uz"
      className={`${sans.variable} ${mono.variable} ${display.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
