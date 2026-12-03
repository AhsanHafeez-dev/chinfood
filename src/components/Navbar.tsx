"use client";

import { useEffect, useState } from "react";
import { NAV_LINKS, RESTAURANT } from "@/content/site";
import { ThemeToggle } from "./ThemeToggle";
import { MobileMenu } from "./MobileMenu";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={[
          "fixed inset-x-0 top-0 z-[110] transition-colors duration-500",
          scrolled || open
            ? "border-b border-hairline bg-[var(--bg)]/80 backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
        ].join(" ")}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 md:px-10">
          {/* logo */}
          <a
            href="#top"
            className="group flex items-baseline gap-2.5"
            aria-label={`${RESTAURANT.name} home`}
          >
            <span className="serif text-[1.05rem] tracking-[0.16em] md:text-lg">
              {RESTAURANT.name}
            </span>
            <span className="cn text-[0.8rem] text-[var(--gold)]">
              {RESTAURANT.nameZh}
            </span>
            <span className="hidden h-px w-0 bg-[var(--gold)] transition-all duration-500 group-hover:w-6 sm:inline-block" />
          </a>

          {/* desktop nav */}
          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="link group flex items-baseline gap-1.5 text-[0.72rem] uppercase tracking-[0.16em] text-[var(--fg-muted)] hover:text-[var(--fg)]"
              >
                <span>{link.label.en}</span>
                <span className="cn text-[0.62rem] tracking-normal text-[var(--gold)] opacity-70">
                  {link.label.zh}
                </span>
              </a>
            ))}
          </nav>

          {/* actions */}
          <div className="flex items-center gap-2 md:gap-3">
            <a
              href="#reserve"
              className="btn btn-ghost hidden sm:inline-flex"
              style={{ padding: "0.7rem 1.4rem" }}
            >
              Reserve · 预约
            </a>
            <ThemeToggle />
            {/* mobile menu toggle */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center border border-hairline transition-colors hover:border-[var(--gold)] lg:hidden"
            >
              <span className="relative block h-3 w-4">
                <span
                  className={[
                    "absolute left-0 top-0 block h-px w-4 bg-current transition-transform duration-300",
                    open ? "translate-y-1.5 rotate-45" : "",
                  ].join(" ")}
                />
                <span
                  className={[
                    "absolute left-0 top-1.5 block h-px w-4 bg-current transition-opacity duration-300",
                    open ? "opacity-0" : "",
                  ].join(" ")}
                />
                <span
                  className={[
                    "absolute left-0 top-3 block h-px w-4 bg-current transition-transform duration-300",
                    open ? "-translate-y-1.5 -rotate-45" : "",
                  ].join(" ")}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
