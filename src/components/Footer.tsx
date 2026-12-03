import { NAV_LINKS, RESTAURANT } from "@/content/site";
import { NewsletterForm } from "./NewsletterForm";

const SOCIALS = [
  { label: "Instagram", href: RESTAURANT.social.instagram },
  { label: "Facebook", href: RESTAURANT.social.facebook },
  { label: "Xiaohongshu", href: RESTAURANT.social.xiaohongshu },
];

export function Footer() {
  return (
    <footer className="relative border-t border-hairline bg-[var(--bg-2)]" role="contentinfo">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: "url(/noise.svg)", backgroundSize: "180px 180px", opacity: 0.04, mixBlendMode: "overlay" }}
      />

      <div className="relative mx-auto max-w-[1400px] px-5 py-20 md:px-10">
        {/* top */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* brand */}
          <div className="md:col-span-5">
            <a href="#top" className="flex items-baseline gap-3">
              <span className="serif text-2xl tracking-[0.16em]">{RESTAURANT.name}</span>
              <span className="cn text-[var(--gold)]">{RESTAURANT.nameZh}</span>
            </a>
            <p className="cn-sub mt-2 text-[0.72rem]">火 · 工 · 礼</p>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-[var(--fg-muted)]">
              {RESTAURANT.description}
            </p>
            {/* newsletter */}
            <div className="mt-8 max-w-sm">
              <p className="mb-3 text-[0.66rem] font-medium uppercase tracking-[0.22em] text-[var(--gold)]">
                The Notebook · 快报
              </p>
              <NewsletterForm />
              <p className="mt-2 text-[0.7rem] text-[var(--fg-muted)]">
                Occasional invitations. Never spam. 偶尔通讯，绝不打扰。
              </p>
            </div>
          </div>

          {/* nav */}
          <nav aria-label="Footer" className="md:col-span-3">
            <h3 className="mb-4 text-[0.66rem] font-medium uppercase tracking-[0.22em] text-[var(--gold)]">
              Explore · 浏览
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="link text-[var(--fg-muted)] hover:text-[var(--fg)]">
                    {l.label.en}
                    <span className="cn ml-2 text-[0.78rem]">{l.label.zh}</span>
                  </a>
                </li>
              ))}
              <li>
                <a href="#reserve" className="link gold">Reserve a Table 预约</a>
              </li>
            </ul>
          </nav>

          {/* contact + extras */}
          <div className="md:col-span-4">
            <h3 className="mb-4 text-[0.66rem] font-medium uppercase tracking-[0.22em] text-[var(--gold)]">
              Contact · 联络
            </h3>
            <address className="not-italic space-y-2 text-sm text-[var(--fg-muted)]">
              <p>
                {RESTAURANT.address.street}
                <br />
                {RESTAURANT.address.city}, {RESTAURANT.address.region} {RESTAURANT.address.postalCode}
              </p>
              <p>
                <a href={RESTAURANT.phoneHref} className="link text-[var(--fg)]">{RESTAURANT.phone}</a>
              </p>
              <p>
                <a href={`mailto:${RESTAURANT.email}`} className="link text-[var(--fg)]">{RESTAURANT.email}</a>
              </p>
            </address>

            <ul className="mt-5 grid grid-cols-1 gap-2 text-sm">
              <li>
                <a href="#visit" className="link text-[var(--fg-muted)] hover:text-[var(--fg)]">
                  Hours &amp; Location <span className="cn ml-1 text-[0.78rem]">营业时间</span>
                </a>
              </li>
              <li>
                <a href="#private" className="link text-[var(--fg-muted)] hover:text-[var(--fg)]">
                  Private Events <span className="cn ml-1 text-[0.78rem]">私宴洽询</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${RESTAURANT.email}?subject=Gift%20Card`} className="link text-[var(--fg-muted)] hover:text-[var(--fg)]">
                  Gift Cards <span className="cn ml-1 text-[0.78rem]">礼品卡</span>
                </a>
              </li>
            </ul>

            {/* social */}
            <div className="mt-6 flex items-center gap-4">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="text-[0.7rem] uppercase tracking-[0.14em] text-[var(--fg-muted)] transition-colors hover:text-[var(--gold)]"
                >
                  {s.label.slice(0, 2)}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* bottom */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-hairline pt-8 text-[0.66rem] uppercase tracking-[0.18em] text-[var(--fg-muted)] md:flex-row md:items-center">
          <p>
            © {RESTAURANT.foundedYear}–2026 {RESTAURANT.name}
            <span className="cn ml-2 tracking-normal">{RESTAURANT.nameZh}</span>
            . All rights reserved.
          </p>
          <p className="flex items-center gap-4">
            <a href="#" className="link">Privacy</a>
            <a href="#" className="link">Terms</a>
            <a href="#" className="link">Accessibility</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
