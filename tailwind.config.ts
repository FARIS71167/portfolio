import type { Config } from "tailwindcss";

/**
 * ============================================================
 *  THEME / DESIGN TOKENS
 * ------------------------------------------------------------
 *  Want to restyle the whole site? Start here.
 *
 *  Colors are read from CSS variables defined in
 *  `src/app/globals.css` (one set for light mode, one for dark
 *  mode) — so changing a hex value in ONE place updates the
 *  entire site instantly, in both themes.
 *
 *  Fonts are configured in `src/app/layout.tsx` (next/font).
 * ============================================================
 */
const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "rgb(var(--color-paper) / <alpha-value>)",
        "paper-elevated": "rgb(var(--color-paper-elevated) / <alpha-value>)",
        ink: "rgb(var(--color-ink) / <alpha-value>)",
        "ink-muted": "rgb(var(--color-ink) / 0.6)",
        "ink-faint": "rgb(var(--color-ink) / 0.4)",
        line: "rgb(var(--color-ink) / 0.14)",
        "line-strong": "rgb(var(--color-ink) / 0.28)",
        accent: "rgb(var(--color-accent) / <alpha-value>)",
        "accent-deep": "rgb(var(--color-accent-deep) / <alpha-value>)",
        blueprint: "rgb(var(--color-blueprint) / <alpha-value>)",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      maxWidth: {
        content: "1240px",
      },
      backgroundImage: {
        grid:
          "linear-gradient(rgb(var(--color-ink) / 0.08) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--color-ink) / 0.08) 1px, transparent 1px)",
      },
      backgroundSize: {
        grid: "64px 64px",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.7s ease forwards",
      },
    },
  },
  plugins: [],
};

export default config;
