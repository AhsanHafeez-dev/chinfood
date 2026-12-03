import { RESTAURANT } from "@/content/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Philosophy() {
  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-heading"
      className="section relative mx-auto max-w-[1400px] px-5 md:px-10"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* text */}
        <div className="lg:col-span-6 lg:pt-10">
          <Reveal>
            <SectionHeading
              kicker={RESTAURANT.philosophy.kicker}
              heading={RESTAURANT.philosophy.heading}
              body={RESTAURANT.philosophy.body}
            />
          </Reveal>

          <Reveal delay={140}>
            <figure className="mt-12 border-l border-[var(--gold)] pl-6">
              <blockquote className="serif text-[clamp(1.3rem,2.4vw,1.9rem)] italic leading-snug text-[var(--fg)]">
                “{RESTAURANT.chef.pullquote.en}”
                <span className="cn mt-3 block text-base not-italic tracking-[0.1em] text-[var(--fg-muted)]">
                  {RESTAURANT.chef.pullquote.zh}
                </span>
              </blockquote>
            </figure>
          </Reveal>
        </div>

        {/* broken-grid image + text overlap */}
        <div className="relative lg:col-span-6">
          <Reveal delay={120} className="lg:ml-12">
            <div className="art art-room grain aspect-[4/5] w-full shadow-[var(--shadow-deep)] lg:aspect-[3/4]" />
          </Reveal>

          {/* floating overlap card */}
          <Reveal delay={240}>
            <div className="relative z-10 -mt-16 mr-4 border border-hairline bg-[var(--surface)] p-7 shadow-[var(--shadow-deep)] md:-mt-20 lg:absolute lg:-bottom-12 lg:-left-12 lg:mr-0 lg:w-[78%]">
              <p className="text-[0.66rem] font-medium uppercase tracking-[0.28em] text-[var(--gold)]">
                {RESTAURANT.chef.title}
                <span className="cn ml-2 tracking-[0.1em] text-[var(--fg-muted)]">
                  {RESTAURANT.chef.nameZh}
                </span>
              </p>
              <p className="serif mt-3 text-2xl text-[var(--fg)]">
                {RESTAURANT.chef.name}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[var(--fg-muted)]">
                {RESTAURANT.chef.note.en}
              </p>
              <p className="cn mt-3 text-[0.85rem] leading-relaxed text-[var(--fg-muted)]">
                {RESTAURANT.chef.note.zh}
              </p>
            </div>
          </Reveal>

          {/* kanji watermark */}
          <span
            aria-hidden="true"
            className="kanji-mark pointer-events-none absolute -right-2 -top-6 hidden select-none text-[10rem] lg:block"
          >
            火
          </span>
        </div>
      </div>
    </section>
  );
}
