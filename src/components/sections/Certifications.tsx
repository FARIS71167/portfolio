import { certificates } from "@/data/certificates";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import { BadgeCheck } from "lucide-react";

export default function Certifications() {
  if (certificates.length === 0) return null;

  return (
    <section id="certifications" className="border-t border-line bg-paper-elevated py-24 sm:py-32">
      <Container>
        <SectionHeading
          sheet="Sheet A-003b / Certifications"
          title="Training & certifications"
        />
        <Reveal>
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((c) => (
              <div
                key={c.name}
                className="flex items-start gap-3 border border-line-strong bg-paper p-5"
              >
                <BadgeCheck size={18} className="mt-0.5 flex-none text-accent" />
                <div>
                  <div className="text-sm font-semibold leading-snug">{c.name}</div>
                  <div className="mt-1 font-mono text-xs text-ink-faint">
                    {c.issuer}
                    {c.year ? ` · ${c.year}` : ""}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
