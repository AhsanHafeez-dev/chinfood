import { SIGNATURE_DISHES, type Bilingual } from "@/content/site";
import { Reveal } from "./Reveal";

export function SignatureDishes() {
  return (
    <section
      id="dishes"
      aria-labelledby="dishes-heading"
      className="section relative border-t border-hairline"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <div className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mb-4 flex items-center gap-3 text-[0.68rem] font-medium uppercase tracking-[0.28em] text-[var(--gold)]">
                <span className="block h-px w-8 bg-[var(--gold)]" aria-hidden="true" />
                Signature Dishes
                <span className="cn tracking-[0.14em] text-[var(--fg-muted)]">精选</span>
              </div>
              <h2 id="dishes-heading" className="text-[clamp(2.1rem,5.5vw,4rem)]">
                Four, to begin.
                <span className="cn mt-2 block text-lg tracking-[0.12em] text-[var(--fg-muted)]">
                  始于四道
                </span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--fg-muted)] md:text-right">
              A curated taste of what the kitchen does best — close-up, one line
              each, then the full menu.
            </p>
          </div>
        </Reveal>

        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {SIGNATURE_DISHES.map((dish, i) => (
            <li key={dish.name.en}>
              <Reveal delay={(i % 2) * 120 + Math.floor(i / 2) * 60}>
                <article className="group grid grid-cols-1 overflow-hidden border border-hairline bg-[var(--surface)] transition-colors duration-500 hover:border-[var(--gold)] sm:grid-cols-2">
                  {/* macro art */}
                  <div className={`art ${dish.art} grain aspect-[4/3] w-full sm:aspect-auto sm:min-h-full`}>
                    <span className="sr-only">{dish.name.en}</span>
                  </div>
                  {/* copy */}
                  <div className="flex flex-col justify-center p-7 md:p-9">
                    <p className="text-[0.62rem] font-medium uppercase tracking-[0.24em] text-[var(--fg-muted)]">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-3 text-[clamp(1.5rem,3vw,2.2rem)]">
                      {dish.name.en}
                      <span className="cn mt-1.5 block text-[1rem] tracking-[0.14em] text-[var(--gold)]">
                        {dish.name.zh}
                      </span>
                    </h3>
                    <p className="serif mt-4 italic leading-snug text-[var(--fg-muted)]">
                      {(dish.poetic as Bilingual).en}
                      <span className="cn mt-1.5 block not-italic text-[0.85rem] tracking-[0.08em]">
                        {(dish.poetic as Bilingual).zh}
                      </span>
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[var(--fg-muted)]">
                      {dish.detail}
                    </p>
                    <span className="mt-6 inline-block h-px w-10 bg-[var(--gold)] transition-all duration-500 group-hover:w-16" />
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
