"use client";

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

        <Reveal delay={0.1}>
          <div className="max-w-4xl">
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
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
