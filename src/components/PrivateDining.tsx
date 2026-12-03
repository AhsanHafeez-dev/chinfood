import { RESTAURANT } from "@/content/site";
import { Reveal } from "./Reveal";

export function PrivateDining() {
  const pd = RESTAURANT.privateDining;

  return (
    <section
      id="private"
      aria-labelledby="private-heading"
      className="section relative border-t border-hairline bg-deep"
    >
      {/* grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: "url(/noise.svg)", backgroundSize: "180px 180px", opacity: 0.04, mixBlendMode: "overlay" }}
      />

      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="mb-5 flex items-center gap-3 text-[0.68rem] font-medium uppercase tracking-[0.28em] text-[var(--gold)]">
                <span className="block h-px w-8 bg-[var(--gold)]" aria-hidden="true" />
                {pd.kicker.en}
                <span className="cn tracking-[0.14em] text-[var(--fg-muted)]">{pd.kicker.zh}</span>
              </div>
              <h2 id="private-heading" className="text-[clamp(2.1rem,5.5vw,4rem)]">
                {pd.heading.en}
                <span className="cn mt-2 block text-lg tracking-[0.12em] text-[var(--fg-muted)]">
                  {pd.heading.zh}
                </span>
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-[var(--fg-muted)]">
                {pd.body.en}
                <span className="cn mt-3 block text-[0.9rem] leading-relaxed">{pd.body.zh}</span>
              </p>

              <a
                href={`mailto:${pd.inquiryEmail}`}
                className="btn btn-gold mt-9 inline-flex"
              >
                Inquire for Events · 洽询私宴
              </a>
              <p className="mt-4 text-[0.72rem] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                {pd.inquiryEmail}
              </p>
            </Reveal>
          </div>

          <ul className="lg:col-span-7">
            {pd.options.map((opt, i) => (
              <Reveal key={opt.title.en} delay={i * 110}>
                <li className="group grid grid-cols-[auto_1fr] items-start gap-6 border-t border-hairline py-8 transition-colors hover:border-[var(--gold)]">
                  <span className="serif gold text-2xl leading-none">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="serif text-[clamp(1.4rem,2.6vw,2rem)]">
                      {opt.title.en}
                      <span className="cn ml-3 text-[0.95rem] tracking-[0.14em] text-[var(--fg-muted)]">
                        {opt.title.zh}
                      </span>
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">
                      {opt.detail.en}
                      <span className="cn ml-2 text-[0.82rem]">{opt.detail.zh}</span>
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
            <li aria-hidden="true" className="border-t border-hairline" />
          </ul>
        </div>
      </div>
    </section>
  );
}
