import { experience } from "@/data/experience";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

export default function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          sheet="Sheet A-300 / Experience"
          title="Professional experience"
          note="Internship, firm, or freelance experience."
        />

        {experience.length === 0 ? (
          <Reveal>
            <div className="border border-dashed border-line-strong p-11 text-center">
              <div className="mb-2 font-display text-lg font-semibold">
                No professional experience listed yet
              </div>
              <p className="mx-auto max-w-md font-mono text-[12.5px] leading-relaxed text-ink-faint">
                Add entries to <code className="text-accent">src/data/experience.ts</code> — each
                one follows the same format as the studio projects: role, dates, tools, and a
                short outcome-focused summary.
              </p>
            </div>
          </Reveal>
        ) : (
          <div className="space-y-8">
            {experience.map((job, i) => (
              <Reveal key={`${job.role}-${job.organization}`} delay={i * 0.05}>
                <div className="border-t border-line pt-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="font-display text-xl font-semibold">
                      {job.role} <span className="text-ink-faint">— {job.organization}</span>
                    </h3>
                    <span className="font-mono text-sm text-ink-faint">
                      {job.startDate} — {job.endDate}
                    </span>
                  </div>
                  {job.location && (
                    <div className="mt-1 font-mono text-xs text-ink-faint">{job.location}</div>
                  )}
                  <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-muted">
                    {job.summary}
                  </p>
                  {job.tools && job.tools.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {job.tools.map((t) => (
                        <span
                          key={t}
                          className="rounded-sm border border-line-strong px-2.5 py-1 text-xs"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
