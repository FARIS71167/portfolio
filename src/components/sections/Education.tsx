import { education } from "@/data/education";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

export default function Education() {
  return (
    <section id="education" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          sheet="Sheet A-002 / Education"
          title="Education & training"
          note="Academic foundation, studio projects, and software training."
        />

        {education.map((edu) => (
          <Reveal key={edu.institution}>
            <div className="border border-line-strong bg-paper-elevated p-8 sm:p-10">
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl font-semibold">{edu.institution}</h3>
                <span className="font-mono text-sm text-ink-faint">
                  {edu.startYear} — {edu.endYear}
                </span>
              </div>

              {edu.accreditation && (
                <div className="mb-7 inline-flex items-center gap-2 border border-blueprint px-3 py-1.5 font-mono text-xs text-blueprint">
                  ✓ {edu.accreditation}
                </div>
              )}

              <div className="grid gap-8 sm:grid-cols-2">
                {edu.coursework && edu.coursework.length > 0 && (
                  <div>
                    <h4 className="mb-3 font-mono text-[13px] uppercase tracking-[0.05em] text-ink-faint">
                      Coursework
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {edu.coursework.map((c) => (
                        <span
                          key={c}
                          className="rounded-sm border border-line-strong bg-paper px-3 py-1.5 text-[13.5px]"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {edu.studioProjects && edu.studioProjects.length > 0 && (
                  <div>
                    <h4 className="mb-3 font-mono text-[13px] uppercase tracking-[0.05em] text-ink-faint">
                      Key studio projects
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {edu.studioProjects.map((c) => (
                        <span
                          key={c}
                          className="rounded-sm border border-accent bg-accent/10 px-3 py-1.5 text-[13.5px] text-accent-deep"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </Container>
    </section>
  );
}
