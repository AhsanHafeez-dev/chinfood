"use client";

import { useEffect } from "react";
import { NAV_LINKS, RESTAURANT } from "@/content/site";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  // scroll lock + Esc
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      aria-hidden={!open}
      className={[
        "fixed inset-0 z-[120] flex flex-col bg-[var(--bg)] transition-opacity duration-500",
        open ? "opacity-100" : "pointer-events-none opacity-0",
      ].join(" ")}
    >
      {/* grain */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: "url(/noise.svg)",
          backgroundSize: "180px 180px",
          opacity: 0.05,
          mixBlendMode: "overlay",
        }}
      />

      {/* header */}
      <div className="flex items-center justify-between px-6 pt-6">
        <a
          href="#top"
          onClick={onClose}
          className="flex items-baseline gap-2"
        >
          <span className="serif text-lg tracking-[0.18em]">{RESTAURANT.name}</span>
          <span className="cn text-sm text-[var(--gold)]">{RESTAURANT.nameZh}</span>
        </a>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="inline-flex h-10 w-10 items-center justify-center border border-hairline transition-colors hover:border-[var(--gold)]"
        >
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            className="h-4 w-4 stroke-current"
            fill="none"
            strokeWidth="1.4"
            strokeLinecap="round"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>

      {/* links */}
      <nav className="relative flex flex-1 flex-col justify-center px-8">
        <ul className="space-y-1">
          {NAV_LINKS.map((link, i) => (
            <li key={link.href} className="overflow-hidden">
              <a
                href={link.href}
                onClick={onClose}
                className={[
                  "menu-item flex items-baseline gap-4 py-2",
                  open ? "" : "opacity-0",
                ].join(" ")}
                style={{ animationDelay: open ? `${0.15 + i * 0.07}s` : "0s" }}
              >
                <span className="serif text-[clamp(2rem,9vw,3.25rem)] leading-none tracking-[0.01em]">
                  {link.label.en}
                </span>
                <span className="cn-sub text-sm">{link.label.zh}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* footer */}
      <div className="relative space-y-4 border-t border-hairline px-8 py-8">
        <a
          href="#reserve"
          onClick={onClose}
          className="btn btn-gold w-full"
          style={{ animationDelay: "0.55s" }}
        >
          Reserve a Table · 预约
        </a>
        <div className="flex flex-wrap items-center justify-between gap-3 text-[0.72rem] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
          <a href={RESTAURANT.phoneHref} className="link gold">
            {RESTAURANT.phone}
          </a>
          <span className="cn tracking-normal">{RESTAURANT.hours[0].hours}</span>
        </div>
      </div>
    </div>
  );
}
