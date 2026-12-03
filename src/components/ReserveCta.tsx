import { Reveal } from "./Reveal";
import { ReservationForm } from "./ReservationForm";

export function ReserveCta() {
  return (
    <section
      id="reserve"
      aria-labelledby="reserve-heading"
      className="section relative border-t border-hairline"
    >
      {/* atmospheric backdrop */}
      <div aria-hidden="true" className="art art-ember absolute inset-0 -z-10 opacity-[0.18]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,var(--bg),transparent_30%,transparent_70%,var(--bg))]"
      />

      <div className="mx-auto max-w-[1100px] px-5 md:px-10">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-5 flex items-center justify-center gap-3 text-[0.68rem] font-medium uppercase tracking-[0.28em] text-[var(--gold)]">
              <span className="block h-px w-8 bg-[var(--gold)]" aria-hidden="true" />
              Reservation
              <span className="cn tracking-[0.14em] text-[var(--fg-muted)]">预约</span>
              <span className="block h-px w-8 bg-[var(--gold)]" aria-hidden="true" />
            </div>
            <h2 id="reserve-heading" className="text-[clamp(2.2rem,6vw,4.5rem)]">
              Your table is waiting.
              <span className="cn mt-3 block text-lg tracking-[0.14em] text-[var(--fg-muted)]">
                您的餐桌，静候您至
              </span>
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[var(--fg-muted)] md:text-base">
              A calm invitation. Choose your evening below, or reach the maître
              d&rsquo; directly.
            </p>
          </div>
        </Reveal>

        <Reveal delay={140} className="mt-12">
          <ReservationForm />
        </Reveal>
      </div>
    </section>
  );
}
