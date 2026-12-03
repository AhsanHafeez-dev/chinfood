"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { RESTAURANT } from "@/content/site";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function Hero() {
  const reduced = usePrefersReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [slowConnection, setSlowConnection] = useState(false);

  // Hero video swaps to poster on slow connections / save-data.
  useEffect(() => {
    const conn = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    if (conn && (conn.saveData || /(^|-)2g/.test(conn.effectiveType ?? ""))) {
      queueMicrotask(() => setSlowConnection(true));
    }
  }, []);

  const renderVideo = !slowConnection && !reduced;

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (reduced) {
      v.pause();
      v.removeAttribute("autoplay");
    } else {
      const p = v.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    }
  }, [reduced, renderVideo]);

  return (
    <section
      id="top"
      aria-label="Cinematic introduction"
      className="grain relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden"
    >
      {/* poster fallback layer (always present for LCP + reduced motion) */}
      <Image
        src="/hero-poster.jpg"
        alt=""
        aria-hidden="true"
        fill
        priority
        unoptimized
        sizes="100vw"
        className="absolute inset-0 -z-10 object-cover"
      />

      {/* cinematic video */}
      {renderVideo && (
        <video
          ref={videoRef}
          className="absolute inset-0 -z-10 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/hero-poster.jpg"
          aria-hidden="true"
          tabIndex={-1}
          disablePictureInPicture
          disableRemotePlayback
        >
          <source src="/hero.mp4" type="video/mp4" />
          {/* the original clip, kept as a secondary source */}
          <source src="/chinese.mp4" type="video/mp4" />
        </video>
      )}

      {/* dark gradient scrim — works in both modes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,10,10,0.62) 0%, rgba(10,10,10,0.30) 38%, rgba(10,10,10,0.45) 72%, rgba(10,10,10,0.85) 100%)",
        }}
      />
      {/* extra vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 50%, transparent 40%, rgba(10,10,10,0.55) 100%)",
        }}
      />

      {/* vertical Chinese accent */}
      <div
        aria-hidden="true"
        className="vtext pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 select-none text-[0.7rem] text-[#edeae3]/70 md:block"
      >
        {RESTAURANT.nameZh} · 火玉之道
      </div>

      {/* content */}
      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-5 pt-24 pb-20 text-center md:px-10">
        <p
          className="rise text-[0.7rem] font-medium uppercase tracking-[0.34em] text-[var(--gold)]"
          style={{ animationDelay: "0.1s" }}
        >
          {RESTAURANT.subtitle.en}
          <span className="cn mx-2 text-[#edeae3]/60">/</span>
          <span className="cn tracking-[0.18em]">{RESTAURANT.subtitle.zh}</span>
        </p>

        {/* massive serif, staggered fade-up */}
        <h1 className="mt-7 text-[clamp(3rem,11vw,9.5rem)] leading-[0.92] text-[#edeae3]">
          <span className="rise block" style={{ animationDelay: "0.22s" }}>
            {RESTAURANT.tagline.en.split(". ")[0].replace(/\.$/, "")}.
          </span>
          <span
            className="rise block italic"
            style={{ animationDelay: "0.38s", color: "var(--gold)" }}
          >
            {RESTAURANT.tagline.en.split(". ")[1]?.replace(/\.$/, "")}.
          </span>
          <span className="rise block" style={{ animationDelay: "0.54s" }}>
            {RESTAURANT.tagline.en.split(". ")[2]}
          </span>
        </h1>

        <p
          className="cn rise mt-6 text-[0.95rem] tracking-[0.18em] text-[#edeae3]/80"
          style={{ animationDelay: "0.7s" }}
        >
          {RESTAURANT.tagline.zh}
        </p>

        <div
          className="rise mt-10 flex flex-wrap items-center justify-center gap-4"
          style={{ animationDelay: "0.86s" }}
        >
          {/* single unobtrusive gold outline CTA */}
          <a href="#reserve" className="btn btn-hero">
            Reserve a Table
            <span className="cn tracking-[0.1em] text-[var(--gold)]">预约座位</span>
          </a>
        </div>

        {/* Mobile-first micro access: Menu · Hours · Reserve on first screen */}
        <div
          className="rise mx-auto mt-9 flex max-w-md items-center justify-center gap-px border border-[#edeae3]/20 text-[0.62rem] uppercase tracking-[0.18em] sm:hidden"
          style={{ animationDelay: "1s" }}
        >
          <a
            href="#menu"
            className="flex-1 bg-[#0a0a0a]/40 py-3 text-[#edeae3] transition-colors hover:text-[var(--gold)]"
          >
            Menu 菜单
          </a>
          <a
            href="#visit"
            className="flex-1 border-x border-[#edeae3]/20 bg-[#0a0a0a]/40 py-3 text-[#edeae3] transition-colors hover:text-[var(--gold)]"
          >
            Hours 时间
          </a>
          <a
            href="#reserve"
            className="flex-1 bg-[#0a0a0a]/40 py-3 text-[var(--gold)]"
          >
            Reserve 预约
          </a>
        </div>
      </div>

      {/* minimal scroll indicator — thin gold line pulse */}
      <a
        href="#philosophy"
        aria-label="Scroll to content"
        className="rise absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3"
        style={{ animationDelay: "1.1s" }}
      >
        <span className="text-[0.55rem] uppercase tracking-[0.3em] text-[#edeae3]/60">
          Scroll
        </span>
        <span className="relative block h-10 w-px bg-[#edeae3]/20">
          <span className="scroll-line absolute inset-0 block bg-[var(--gold)]" />
        </span>
      </a>
    </section>
  );
}
