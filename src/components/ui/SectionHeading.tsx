import Reveal from "./Reveal";

/**
 * Every section uses the same heading pattern: a small mono
 * "sheet number" eyebrow, a large title, and an optional note
 * aligned to the right (hidden on mobile). This mirrors a
 * real architectural drawing sheet's title block.
 */
export default function SectionHeading({
  sheet,
  title,
  note,
}: {
  sheet: string;
  title: string;
  note?: string;
}) {
  return (
    <Reveal>
      <div className="mb-14 flex flex-col gap-4 border-b border-line pb-7 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
        <div>
          <div className="mb-4 flex items-center gap-2.5 font-mono text-[12.5px] uppercase tracking-[0.14em] text-blueprint">
            <span className="inline-block h-px w-5 bg-blueprint" />
            {sheet}
          </div>
          <h2 className="font-display text-[clamp(30px,4vw,46px)] font-semibold leading-none">
            {title}
          </h2>
        </div>
        {note && (
          <p className="max-w-[260px] font-mono text-xs leading-relaxed text-ink-faint sm:text-right">
            {note}
          </p>
        )}
      </div>
    </Reveal>
  );
}
