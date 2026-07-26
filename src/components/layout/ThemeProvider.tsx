"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ThemeProviderProps } from "next-themes/dist/types";

/**
 * Wraps next-themes so dark/light mode works with Tailwind's
 * `darkMode: "class"` setting (see tailwind.config.ts). The
 * actual color values for each theme live in globals.css.
 */
export default function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
