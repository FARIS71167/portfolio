import Image from "next/image";
import { projects, concepts } from "@/data/projects";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import ProjectSheet from "../ui/ProjectSheet";
import Reveal from "../ui/Reveal";

export default function Projects() {
  return (
    <>
      <section id="projects" className="border-y border-line bg-paper-elevated py-24 sm:py-32">
        <Container>
          <SectionHeading
            sheet="Sheet A-100 / Selected Work"
            title="Selected work"
            note="Residential to institutional scale, each carried from concept through documentation."
          />

          {/* Jump list — auto-generated from src/data/projects.ts */}
          <Reveal>
            <div className="mb-20 border-t border-ink">
              {projects.map((p, i) => (
                <a
                  key={p.slug}
                  href={`#${p.slug}`}
                  className="flex items-center gap-5 border-b border-line py-5 transition hover:bg-paper"
                >
                  <span className="w-16 flex-none font-mono text-[13px] text-accent">
                    {p.sheetNumber}
                  </span>
                  <span className="flex-1 font-display text-lg font-semibold">{p.title}</span>
                  <span className="hidden font-mono text-xs text-ink-faint sm:block">
                    {p.type.toUpperCase()}
                  </span>
                  <span className="text-lg text-ink-faint transition group-hover:translate-x-1">→</span>
                </a>
              ))}
            </div>
          </Reveal>

          {projects.map((project, i) => (
            <ProjectSheet key={project.slug} project={project} index={i} />
          ))}
        </Container>
      </section>

      {concepts.length > 0 && (
        <section id="concepts" className="py-24 sm:py-32">
          <Container>
            <SectionHeading
              sheet="Sheet A-200 / Additional Concepts"
              title="Exploratory work"
              note="Further studio studies. Full documentation is still being organized."
            />
            <div className="grid gap-4 sm:grid-cols-3">
              {concepts.map((c) => (
                <Reveal key={c.title}>
                  <div className="border border-line-strong">
                    <div className="relative aspect-[4/3.4] overflow-hidden bg-paper-elevated">
                      <Image src={c.image} alt={c.title} fill className="object-cover" sizes="360px" />
                    </div>
                    <div className="border-t border-line-strong p-4">
                      <div className="font-display text-[15px] font-semibold">{c.title}</div>
                      <div className="mt-1.5 font-mono text-[12.5px] text-ink-faint">
                        {c.description}
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
