import type { Config } from "tailwindcss";

// Colours are CSS variables holding "R G B" channels so opacity
// modifiers (bg-brand/10, border-ink/20 …) keep working in both themes.
const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        paper: { DEFAULT: v("paper"), 2: v("paper-2") },
        card: { DEFAULT: v("card"), light: v("card"), dark: v("card") },
        ink: { DEFAULT: v("ink"), 2: v("ink-2") },
        line: v("line"),
        brand: { DEFAULT: v("brand"), ink: v("brand-ink") },
        apricot: v("apricot"),
        up: v("up"),
        down: v("down"),
        // Legacy names still used across pages, mapped onto the new palette
        foreground: v("ink"),
        accent: { DEFAULT: v("brand"), hover: v("brand-ink") },
        success: v("up"),
        danger: v("down"),
        warning: v("apricot"),
        muted: v("muted"),
        surface: { light: v("paper-2"), dark: v("paper-2") },
        border: { light: v("line"), dark: v("line") },
        primary: v("ink"),
        secondary: v("paper"),
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        heading: ["var(--font-sans)", "system-ui", "sans-serif"],
        body: ["var(--font-sans)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        card: "14px",
        btn: "999px",
        container: "20px",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.4, 0, 0.2, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
