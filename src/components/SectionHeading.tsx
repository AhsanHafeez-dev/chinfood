import type { Bilingual } from "@/content/site";

type SectionHeadingProps = {
  kicker: Bilingual;
  heading: Bilingual;
  /** optional lead paragraph */
  body?: Bilingual;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  kicker,
  heading,
  body,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const center = align === "center";
  return (
    <div className={[center ? "text-center" : "", className].join(" ")}>
      <div
        className={[
          "mb-5 flex items-center gap-3 text-[0.68rem] font-medium uppercase tracking-[0.28em] text-[var(--gold)]",
          center ? "justify-center" : "",
        ].join(" ")}
      >
        <span className="block h-px w-8 bg-[var(--gold)]" aria-hidden="true" />
        <span>{kicker.en}</span>
        <span className="cn tracking-[0.14em] text-[var(--fg-muted)]">
          {kicker.zh}
        </span>
        {center && (
          <span className="block h-px w-8 bg-[var(--gold)]" aria-hidden="true" />
        )}
      </div>
      <h2 className="text-[clamp(2.1rem,5.5vw,4.25rem)]">
        {heading.en}
        <span className="cn mt-2 block text-[clamp(1rem,1.6vw,1.35rem)] tracking-[0.12em] text-[var(--fg-muted)]">
          {heading.zh}
        </span>
      </h2>
      {body && (
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--fg-muted)] md:text-lg">
          {body.en}
          <span className="cn mt-3 block text-[0.92rem] leading-relaxed">
            {body.zh}
          </span>
        </p>
      )}
    </div>
  );
}
