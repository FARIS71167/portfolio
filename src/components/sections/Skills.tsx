import { skills } from "@/data/skills";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";

export default function Skills() {
  const software = skills.filter((s) => s.category === "software");
  const focus = skills.filter((s) => s.category === "focus");

  return (
    <section id="skills" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          sheet="Sheet A-003 / Skills"
          title="Tools & design focus"
          note="Software I use daily, and the design priorities behind every project."
        />

        <div className="grid gap-14 md:grid-cols-2">
          <Reveal>
            <h4 className="mb-1 font-mono text-[11.5px] uppercase tracking-[0.06em] text-blueprint">
              Software proficiency
            </h4>
            {software.map((s, i) => (
              <div
                key={s.name}
                className={`flex items-center gap-5 py-5 ${i === 0 ? "border-t border-ink" : "border-t border-line"}`}
              >
                <div className="flex h-11 w-11 flex-none items-center justify-center border border-ink bg-paper-elevated font-display text-[12px] font-bold">
                  {s.name
                    .split(" ")
                    .map((w) => w[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <div>
                  <div className="text-base font-semibold">{s.name}</div>
                  <div className="mt-0.5 text-[13.5px] text-ink-faint">{s.description}</div>
                </div>
              </div>
            ))}
          </Reveal>

          <Reveal delay={0.1}>
            <h4 className="mb-1 font-mono text-[11.5px] uppercase tracking-[0.06em] text-blueprint">
              Design priorities
            </h4>
            <ul>
              {focus.map((s, i) => (
                <li
                  key={s.name}
                  className={`flex gap-4 py-4 ${i === 0 ? "border-t border-ink" : "border-t border-line"}`}
                >
                  <span className="pt-0.5 font-mono text-xs text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <strong className="block font-semibold">{s.name}</strong>
                    <span className="text-sm text-ink-faint">{s.description}</span>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
