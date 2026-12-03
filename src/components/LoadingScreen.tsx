"use client";

import { useEffect, useState } from "react";
import { RESTAURANT } from "@/content/site";
import { prefersReducedMotion } from "@/lib/utils";

/**
 * Minimal cinematic loading sequence: a thin gold line drawing across the
 * screen + a single character fading in. Plays once per session.
 */
export function LoadingScreen() {
  const [done, setDone] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const reduced = prefersReducedMotion();

    // only play once per session
    let already = false;
    try {
      already = sessionStorage.getItem("ej-loaded") === "1";
    } catch {
      /* ignore */
    }

    if (already || reduced) {
      queueMicrotask(() => {
        if (cancelled) return;
        setDone(true);
        setHidden(true);
      });
      return () => {
        cancelled = true;
      };
    }

    const dwell = 1100;
    const t1 = window.setTimeout(() => setDone(true), dwell);
    const t2 = window.setTimeout(() => {
      setHidden(true);
      try {
        sessionStorage.setItem("ej-loaded", "1");
      } catch {
        /* ignore */
      }
    }, dwell + 450);

    return () => {
      cancelled = true;
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      aria-hidden="true"
      className={[
        "fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[var(--bg)] transition-opacity duration-500",
        done ? "pointer-events-none opacity-0" : "opacity-100",
      ].join(" ")}
    >
      <div className="flex flex-col items-center gap-5">
        <span
          className={[
            "cn serif text-4xl gold transition-opacity duration-700",
            done ? "opacity-100" : "opacity-0",
          ].join(" ")}
          style={{ transitionDelay: "120ms" }}
        >
          {RESTAURANT.nameZh.charAt(0)}
        </span>
        <span className="relative block h-px w-44 overflow-hidden bg-[var(--line)]">
          <span className="load-line absolute inset-0 block origin-left bg-[var(--gold)]" />
        </span>
        <span className="text-[0.62rem] uppercase tracking-[0.32em] text-[var(--fg-muted)]">
          {RESTAURANT.name}
        </span>
      </div>
    </div>
  );
}
