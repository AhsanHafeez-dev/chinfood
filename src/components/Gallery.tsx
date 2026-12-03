"use client";

import { useEffect, useRef } from "react";
import { GALLERY_ITEMS } from "@/content/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/** Parallax image strip + subtle image scale on scroll. */
export function Gallery() {
  const reduced = usePrefersReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) {
      if (innerRef.current) innerRef.current.style.transform = "";
      return;
    }
    const track = trackRef.current;
    const inner = innerRef.current;
    if (!track || !inner) return;

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const rect = track.getBoundingClientRect();
        const vh = window.innerHeight;
        const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
        const shift = (progress - 0.5) * 8; // %
        inner.style.transform = `translate3d(${-shift}%,0,0)`;
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduced]);

  return (
    <section
      id="room"
      aria-labelledby="room-heading"
      className="section relative border-t border-hairline"
    >
      <div className="mx-auto mb-12 max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <SectionHeading
            kicker={{ en: "The Room", zh: "环境" }}
            heading={{ en: "Dusk, in every detail.", zh: "暮色处处" }}
            body={{
              en: "Warm pools of light, deep shadow, textured stone and lacquer. The room is lit like a painting; you can almost feel the heat.",
              zh: "暖光池、深影、石材与漆面。房间如画而明，几可触火。",
            }}
          />
          <h2 id="room-heading" className="sr-only">
            The room
          </h2>
        </Reveal>
      </div>

      {/* parallax strip */}
      <div ref={trackRef} className="relative overflow-hidden">
        <div
          ref={innerRef}
          className="flex w-max snap-x snap-mandatory gap-4 px-5 transition-transform duration-150 ease-out will-change-transform md:gap-6 md:px-10"
          style={{ paddingRight: "10vw" }}
        >
          {GALLERY_ITEMS.map((item, i) => (
            <Reveal key={i} delay={i * 70} className="shrink-0 snap-start">
              <figure
                className={[
                  "art grain group relative h-[60vh] w-[78vw] max-w-[460px] overflow-hidden border border-hairline md:h-[72vh] md:w-[42vw]",
                  item.art,
                  item.span === "wide" ? "md:w-[56vw]" : "",
                ].join(" ")}
              >
                {/* subtle image scale on scroll */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 scale-110 transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
                <figcaption className="absolute bottom-0 left-0 right-0 flex items-end justify-between bg-gradient-to-t from-[#0a0a0a]/80 to-transparent p-5 pt-12">
                  <span className="serif text-lg text-[#edeae3]">{item.caption.en}</span>
                  <span className="cn text-[0.78rem] tracking-[0.12em] text-[var(--gold)]">
                    {item.caption.zh}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
