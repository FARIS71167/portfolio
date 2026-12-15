"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { education } from "@/data/education";
import Container from "../ui/Container";

/**
 * The hero pulls its copy from `src/data/profile.ts`. The
 * preview image below can point at any project hero — change
 * the `src` path if you'd like a different opening shot.
 */
export default function Hero() {
  return (
    <header id="top" className="pt-[150px] sm:pt-[172px]">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-5 flex items-center gap-2.5 font-mono text-[12.5px] uppercase tracking-[0.14em] text-blueprint">
            <span className="inline-block h-px w-5 bg-blueprint" />
            Portfolio — Sheet A-000 / Cover
          </div>

          <h1 className="font-display text-[clamp(46px,9vw,116px)] font-bold leading-[0.96]">
            {profile.name}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-2">
            <span className="font-display text-xl font-medium">{profile.role}</span>
            <span className="font-mono text-sm text-ink-faint">{profile.location}</span>
          </div>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-muted">
            {profile.tagline}
          </p>

          <div className="mt-9 flex flex-wrap gap-3.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-ink px-6 py-3.5 font-mono text-[13px] text-paper transition hover:bg-accent"
            >
              View selected work ↓
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-ink px-6 py-3.5 font-mono text-[13px] transition hover:bg-ink hover:text-paper"
            >
              Get in touch
            </a>
                        <a
              href="/Fares_AlMalki_CV.pdf"
              download="Fares_AlMalki_CV.pdf"
              className="inline-flex items-center gap-2 border border-ink px-6 py-3.5 font-mono text-[13px] transition hover:bg-ink hover:text-paper"
            >
              Download CV ↓
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-16 aspect-[16/8.2] overflow-hidden border border-line-strong"
        >
          <Image
            src="/images/projects/p6-hero.jpg"
            alt="Featured architectural render"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <span className="absolute left-4 top-4 border border-ink bg-paper-elevated px-2.5 py-1.5 font-mono text-[11px] tracking-wide">
            FIG. 00 — SELECTED WORK PREVIEW
          </span>
        </motion.div>

        {/* Title block — a nod to the title block on a real drawing sheet */}
        <div className="grid grid-cols-2 border border-t-0 border-ink font-mono text-[11.5px] sm:grid-cols-5">
          <TitleCell k="Project" v="Architecture Portfolio" first />
          <TitleCell k="Drawn by" v={profile.name} />
          <TitleCell k="Institution" v={education[0]?.institution.split("—")[0].trim() ?? "—"} />
          <TitleCell k="Accreditation" v="Saudi Council of Engineers" />
          <TitleCell k="Rev." v="01" />
        </div>
      </Container>
    </header>
  );
}

function TitleCell({ k, v, first }: { k: string; v: string; first?: boolean }) {
  return (
    <div className={`border-line px-4 py-3 ${first ? "" : "border-l"}`}>
      <span className="mb-1 block text-[10px] tracking-[0.06em] text-ink-faint">{k}</span>
      <span className="font-medium text-ink">{v}</span>
    </div>
  );
}
