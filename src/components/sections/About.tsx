"use client";

import Image from "next/image";
import { profile } from "@/data/profile";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

export default function About() {
  return (
    <section id="about" className="border-y border-line bg-paper-elevated py-24 sm:py-32">
      <Container>
        <SectionHeading
          sheet="Sheet A-001 / About"
          title="About"
          note="A short introduction before the drawing set — who I am and how I work."
        />

        <div className="grid gap-14 md:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <div className="relative aspect-[1/1.05] overflow-hidden border border-dashed border-line-strong bg-paper">
              {/* Replace /public/images/profile/headshot.jpg with your own photo — this
                  block will automatically switch to showing it once the file exists. */}
              <Image
                src={profile.avatar}
                alt={profile.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 420px"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center p-7 text-center font-mono text-xs leading-relaxed text-ink-faint">
                ADD PROFESSIONAL HEADSHOT
                <br />
                Recommended: square crop, 800×800px
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="text-lg leading-relaxed">{profile.bio}</p>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {profile.quickFacts.map((fact) => (
                <div key={fact.label}>
                  <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-blueprint">
                    {fact.label}
                  </div>
                  <div className="mt-1.5 text-[15.5px] font-medium">{fact.value}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
