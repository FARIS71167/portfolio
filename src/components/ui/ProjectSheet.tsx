import Image from "next/image";
import { Github, ExternalLink } from "lucide-react";
import { Project } from "@/types";
import Reveal from "./Reveal";
import Badge from "./Badge";

/**
 * Renders ONE project as a full "drawing sheet": hero image,
 * meta row, brief/approach/outcome, three supporting figures,
 * optional results stats, and optional GitHub/Live buttons.
 *
 * This component reads 100% of its content from the `project`
 * prop — to change what's shown, edit `src/data/projects.ts`,
 * never this file.
 */
export default function ProjectSheet({ project, index }: { project: Project; index: number }) {
  return (
    <div id={project.slug} className="border-b border-line py-20 first:pt-0 last:border-b-0">
      <Reveal>
        <div className="mb-10 flex flex-wrap items-start justify-between gap-6">
          <div>
            <div className="mb-3 font-mono text-[12.5px] uppercase tracking-[0.14em] text-blueprint">
              Sheet {project.sheetNumber} / Project {String(index + 1).padStart(2, "0")}
            </div>
            <h3 className="max-w-xl font-display text-[clamp(28px,4vw,42px)] font-semibold leading-tight">
              {project.title}
            </h3>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-3 sm:grid-cols-3">
            <Meta label="Type" value={project.type} />
            {project.scale && <Meta label="Scale" value={project.scale} />}
            <Meta label="Tools" value={project.technologies.join(" · ")} />
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.05}>
        <div className="relative mb-1.5 aspect-[16/9.2] overflow-hidden border border-ink bg-paper-elevated group">
          <Image
            src={project.heroImage}
            alt={`Exterior render — ${project.title}`}
            fill
            className="object-cover transition-transform duration-500 ease-out motion-reduce:transition-none group-hover:scale-[1.04]"
            sizes="(max-width: 1024px) 100vw, 1100px"
          />
        </div>
        <div className="mb-12 flex items-center justify-between border border-t-0 border-ink px-4 py-2.5 font-mono text-[11px] text-ink-faint">
          <span>FIG. 01 — EXTERIOR RENDER</span>
          <span>SCALE NTS</span>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mb-14 grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-7">
            <div>
              <h4 className="mb-2 font-mono text-[11.5px] uppercase tracking-[0.06em] text-blueprint">
                Brief
              </h4>
              <p className="text-[15.5px] leading-relaxed text-ink-muted">{project.brief}</p>
            </div>
            <div>
              <h4 className="mb-2 font-mono text-[11.5px] uppercase tracking-[0.06em] text-blueprint">
                Approach
              </h4>
              <p className="text-[15.5px] leading-relaxed text-ink-muted">{project.approach}</p>
            </div>
          </div>
          <div>
            <p className="border-l-2 border-accent pl-5 font-display text-[22px] font-medium leading-relaxed">
              &ldquo;{project.outcome}&rdquo;
            </p>

            {project.results && project.results.length > 0 && (
              <div className="mt-7 flex flex-wrap gap-x-8 gap-y-4">
                {project.results.map((r) => (
                  <div key={r.label}>
                    <div className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-ink-faint">
                      {r.label}
                    </div>
                    <div className="mt-1 text-sm font-semibold">{r.value}</div>
                  </div>
                ))}
              </div>
            )}

            {(project.githubUrl || project.liveUrl) && (
              <div className="mt-7 flex flex-wrap gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border border-ink px-4 py-2 font-mono text-[13px] transition hover:bg-ink hover:text-paper"
                  >
                    <Github size={14} /> Code
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border border-ink bg-ink px-4 py-2 font-mono text-[13px] text-paper transition hover:bg-accent hover:border-accent"
                  >
                    <ExternalLink size={14} /> Live demo
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.15}>
        <div className="grid gap-3.5 sm:grid-cols-3">
          {project.images.map((img, i) => (
            <div key={img.src} className="border border-line-strong">
              <div className="relative aspect-[4/3.1] overflow-hidden bg-paper-elevated group">
                <Image
                  src={img.src}
                  alt={img.caption}
                  fill
                  className="object-cover transition-transform duration-500 ease-out motion-reduce:transition-none group-hover:scale-[1.04]"
                  sizes="(max-width: 768px) 100vw, 360px"
                />
              </div>
              <div className="flex items-center justify-between border-t border-line-strong px-2.5 py-2 font-mono text-[10.5px] text-ink-faint">
                <span>
                  FIG. {String(i + 2).padStart(2, "0")} — {img.caption.toUpperCase()}
                </span>
                <span>{img.tag}</span>
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      {project.technologies.length > 0 && (
        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>
      )}
    </div>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="mb-1 font-mono text-[10.5px] uppercase tracking-[0.06em] text-ink-faint">
        {label}
      </div>
      <div className="text-sm font-medium">{value}</div>
    </div>
  );
}
