"use client";

import { siteConfig } from "@/config/site.config";
import ThemeToggle from "./ThemeToggle";

/**
 * Reads its links from `src/config/site.config.ts` — to add,
 * remove, or reorder nav items, edit `navLinks` there, not here.
 */
export default function Navbar() {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-content items-center justify-between px-5 py-4 sm:px-10">
        <a href="#top" className="flex items-center gap-2.5 font-display text-[17px] font-bold tracking-tight">
          <span className="h-2.5 w-2.5 rotate-45 bg-accent" />
          Fares Al‑Malki
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {siteConfig.navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-mono text-[13.5px] tracking-wide text-ink-muted transition hover:text-accent"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href="#contact"
            className="hidden rounded-sm bg-ink px-4 py-2 font-mono text-[12.5px] text-paper transition hover:bg-accent sm:inline-block"
          >
            Get in touch
          </a>
        </div>
      </div>
    </nav>
  );
}
