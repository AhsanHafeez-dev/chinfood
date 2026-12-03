"use client";

import { useCallback, useRef, useState, type KeyboardEvent } from "react";
import type { MenuCategory, MenuItem } from "@/content/menuTypes";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

type MenuProps = { categories: MenuCategory[] };

function DotLeaderRow({ item }: { item: MenuItem }) {
  return (
    <li className="group py-4">
      <div className="flex items-baseline gap-3">
        {/* name */}
        <span className="flex min-w-0 items-baseline gap-2">
          <span className="serif text-[clamp(1.05rem,1.5vw,1.3rem)] leading-tight text-[var(--fg)] transition-colors group-hover:text-[var(--gold)]">
            {item.name.en}
          </span>
          <span className="cn text-[0.82rem] tracking-[0.1em] text-[var(--fg-muted)]">
            {item.name.zh}
          </span>
          {item.badge && (
            <span className="ml-1 border border-[var(--gold)] px-1.5 py-px text-[0.55rem] uppercase tracking-[0.16em] text-[var(--gold)]">
              {item.badge}
            </span>
          )}
        </span>
        {/* dot leader */}
        <span
          aria-hidden="true"
          className="mb-1 flex-1 border-b border-dotted border-hairline"
        />
        {/* price */}
        <span className="gold serif shrink-0 tabular-nums text-[clamp(1rem,1.4vw,1.2rem)]">
          {item.price.startsWith("$") ? item.price : `$${item.price}`}
        </span>
      </div>
      {/* evocative description */}
      <p className="mt-1.5 max-w-2xl text-[0.86rem] leading-relaxed text-[var(--fg-muted)]">
        {item.description.en}
        <span className="cn ml-2 text-[0.8rem] tracking-[0.06em]">
          {item.description.zh}
        </span>
      </p>
    </li>
  );
}

function ItemList({ items }: { items: MenuItem[] }) {
  return (
    <ul className="border-t border-hairline">
      {items.map((item) => (
        <DotLeaderRow key={item.name.en} item={item} />
      ))}
    </ul>
  );
}

export function Menu({ categories }: MenuProps) {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const onTabKeyDown = useCallback(
    (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
      let next: number | null = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (index + 1) % categories.length;
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (index - 1 + categories.length) % categories.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = categories.length - 1;
      if (next !== null) {
        e.preventDefault();
        setActive(next);
        tabRefs.current[next]?.focus();
      }
    },
    [categories.length],
  );

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="section relative border-t border-hairline"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <SectionHeading
            kicker={{ en: "The Menu", zh: "菜单" }}
            heading={{ en: "Yum Cha · Dinner · Wine · Dessert", zh: "点心 · 正餐 · 酒单 · 甜品" }}
            body={{
              en: "A considered, bilingual menu — every dish with a name in both tongues and a clear price. Never a PDF.",
              zh: "双语精选菜单——中英并列，价格清晰。非 PDF。",
            }}
          />
          <p className="mt-3 text-[0.7rem] uppercase tracking-[0.2em] text-[var(--fg-muted)]">
            <span id="menu-heading" className="sr-only">
              The menu
            </span>
            Content sourced from a CMS · editable without code
          </p>
        </Reveal>

        {/* ---------- Desktop: tabbed, CMS-driven ---------- */}
        <div className="mt-12 hidden md:block">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex flex-wrap gap-px border border-hairline bg-hairline"
          >
            {categories.map((c, i) => {
              const selected = active === i;
              return (
                <button
                  key={c.id}
                  role="tab"
                  type="button"
                  id={`tab-${c.id}`}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  aria-selected={selected}
                  aria-controls={`panel-${c.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onTabKeyDown(e, i)}
                  className={[
                    "flex-1 bg-[var(--bg)] px-5 py-5 text-left transition-colors duration-300",
                    selected
                      ? "bg-[var(--surface)] shadow-[inset_0_-2px_0_0_var(--gold)]"
                      : "hover:bg-[var(--surface)]",
                  ].join(" ")}
                >
                  <span
                    className={[
                      "serif block text-lg",
                      selected ? "gold" : "text-[var(--fg)]",
                    ].join(" ")}
                  >
                    {c.label.en}
                  </span>
                  <span className="cn-sub block text-[0.72rem]">{c.label.zh}</span>
                </button>
              );
            })}
          </div>

          {categories.map((c, i) => (
            <div
              key={c.id}
              role="tabpanel"
              id={`panel-${c.id}`}
              aria-labelledby={`tab-${c.id}`}
              hidden={active !== i}
              className={active === i ? "fade-enter" : ""}
              tabIndex={0}
            >
              <div className="grid grid-cols-1 gap-x-16 lg:grid-cols-2">
                <div className="py-8 pr-4">
                  <p className="text-[0.66rem] font-medium uppercase tracking-[0.24em] text-[var(--gold)]">
                    {c.kicker.en}
                    <span className="cn ml-2 tracking-[0.1em] text-[var(--fg-muted)]">
                      {c.kicker.zh}
                    </span>
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">
                    {c.note.en}
                    <span className="cn mt-1.5 block text-[0.82rem]">{c.note.zh}</span>
                  </p>
                  {c.id === "wine" && (
                    <div className={`art art-jade grain mt-6 aspect-[4/3] w-full max-w-sm`} aria-hidden="true" />
                  )}
                  {c.id === "yum-cha" && (
                    <div className={`art art-steam grain mt-6 aspect-[4/3] w-full max-w-sm`} aria-hidden="true" />
                  )}
                </div>
                {/* split items across two columns on large screens via CSS */}
                <div className="lg:col-span-1">
                  <ItemList items={c.items} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ---------- Mobile: clean accordion, large touch targets ---------- */}
        <div className="mt-10 space-y-px border border-hairline bg-hairline md:hidden">
          {categories.map((c, i) => (
            <details
              key={c.id}
              className="group bg-[var(--bg)]"
              open={i === 0}
            >
              <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-5 text-left [&::-webkit-details-marker]:hidden">
                <span>
                  <span className="serif block text-xl">{c.label.en}</span>
                  <span className="cn-sub block text-[0.72rem]">{c.label.zh}</span>
                </span>
                <span
                  aria-hidden="true"
                  className="relative block h-4 w-4 shrink-0 transition-transform duration-300 group-open:rotate-45"
                >
                  <span className="absolute left-1/2 top-0 h-4 w-px -translate-x-1/2 bg-[var(--gold)]" />
                  <span className="absolute left-0 top-1/2 h-px w-4 -translate-y-1/2 bg-[var(--gold)]" />
                </span>
              </summary>
              <div className="px-5 pb-5">
                <p className="mb-2 text-[0.66rem] font-medium uppercase tracking-[0.24em] text-[var(--gold)]">
                  {c.kicker.en}
                </p>
                <p className="mb-4 text-sm leading-relaxed text-[var(--fg-muted)]">
                  {c.note.en}
                </p>
                <ItemList items={c.items} />
              </div>
            </details>
          ))}
        </div>

        <p className="mt-8 text-[0.72rem] uppercase tracking-[0.2em] text-[var(--fg-muted)]">
          Chef&rsquo;s seasonal tasting available · ask your server · 季节性料理请询问主厨
        </p>
      </div>
    </section>
  );
}
