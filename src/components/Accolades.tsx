import { RESTAURANT } from "@/content/site";
import { Reveal } from "./Reveal";

export function Accolades() {
  return (
    <section
      id="accolades"
      aria-labelledby="accolades-heading"
      className="section relative mx-auto max-w-[1400px] px-5 md:px-10"
    >
      <Reveal>
        <div className="mb-12 flex items-center gap-3 text-[0.68rem] font-medium uppercase tracking-[0.28em] text-[var(--gold)]">
          <span className="block h-px w-8 bg-[var(--gold)]" aria-hidden="true" />
          Accolades &amp; Press
          <span className="cn tracking-[0.14em] text-[var(--fg-muted)]">荣誉</span>
        </div>
        <h2 id="accolades-heading" className="sr-only">
          Accolades and press
        </h2>
      </Reveal>

      <ul className="grid grid-cols-1 gap-px border border-hairline bg-hairline md:grid-cols-2 lg:grid-cols-4">
        {RESTAURANT.accolades.map((a, i) => (
          <Reveal key={i} delay={i * 90} as="li">
            <blockquote className="flex h-full flex-col justify-between bg-[var(--bg)] p-8">
              <div>
                <p className="mb-4 text-[0.6rem] font-medium uppercase tracking-[0.24em] text-[var(--gold)]">
                  {a.kicker.en}
                  <span className="cn ml-1.5 tracking-[0.1em] text-[var(--fg-muted)]">{a.kicker.zh}</span>
                </p>
                <p className="serif text-[clamp(1.05rem,1.6vw,1.3rem)] italic leading-snug text-[var(--fg)]">
                  {a.text.en}
                </p>
                <p className="cn mt-3 text-[0.82rem] tracking-[0.08em] text-[var(--fg-muted)]">
                  {a.text.zh}
                </p>
              </div>
              <footer className="mt-6 border-t border-hairline pt-4 text-[0.66rem] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                {a.source}
                <span className="gold"> · {a.year}</span>
              </footer>
            </blockquote>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
