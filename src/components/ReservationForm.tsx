"use client";

import { useState, type FormEvent } from "react";
import { RESTAURANT } from "@/content/site";

type Status = "idle" | "submitting" | "success" | "error";

const TIMES = [
  "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM",
  "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM", "10:00 PM",
];

export function ReservationForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    // basic validation
    if (!data.name || !data.email || !data.date || !data.time || !data.party) {
      setStatus("error");
      setMessage("Please complete name, email, date, time, and party size.");
      return;
    }

    setStatus("submitting");
    setMessage(null);

    try {
      const res = await fetch("/api/reserve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setMessage(
        `Thank you, ${String(data.name).split(" ")[0]}. We've noted your request for ${data.party} on ${data.date} at ${data.time}. A confirmation will follow at ${data.email}.`,
      );
      form.reset();
    } catch {
      setStatus("error");
      setMessage(
        `We couldn't reach our reservation system. Please call ${RESTAURANT.phone} or try again.`,
      );
    }
  }

  const field =
    "w-full border border-hairline bg-[var(--surface)] px-4 py-3 text-sm text-[var(--fg)] outline-none transition-colors focus:border-[var(--gold)]";

  return (
    <form onSubmit={onSubmit} noValidate className="w-full" aria-label="Reservation request">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-1">
          <label htmlFor="r-name" className="mb-2 block text-[0.66rem] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
            Name · 姓名
          </label>
          <input id="r-name" name="name" type="text" autoComplete="name" required className={field} />
        </div>

        <div className="sm:col-span-1">
          <label htmlFor="r-email" className="mb-2 block text-[0.66rem] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
            Email · 邮箱
          </label>
          <input id="r-email" name="email" type="email" autoComplete="email" required className={field} />
        </div>

        <div>
          <label htmlFor="r-date" className="mb-2 block text-[0.66rem] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
            Date · 日期
          </label>
          <input id="r-date" name="date" type="date" required className={field} />
        </div>

        <div>
          <label htmlFor="r-time" className="mb-2 block text-[0.66rem] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
            Time · 时间
          </label>
          <select id="r-time" name="time" required defaultValue="" className={field}>
            <option value="" disabled>Select…</option>
            {TIMES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="r-party" className="mb-2 block text-[0.66rem] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
            Party · 人数
          </label>
          <select id="r-party" name="party" required defaultValue="2" className={field}>
            {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>{n} {n === 1 ? "guest" : "guests"}</option>
            ))}
            <option value="13">13+ · private</option>
          </select>
        </div>

        <div>
          <label htmlFor="r-occasion" className="mb-2 block text-[0.66rem] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
            Occasion · 缘由
          </label>
          <select id="r-occasion" name="occasion" defaultValue="" className={field}>
            <option value="">—</option>
            <option value="dinner">Dinner</option>
            <option value="yum-cha">Yum Cha</option>
            <option value="chef-table">Chef&rsquo;s Table</option>
            <option value="private">Private Dining</option>
            <option value="celebration">Celebration</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="r-notes" className="mb-2 block text-[0.66rem] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
            Notes · 备注
          </label>
          <textarea id="r-notes" name="notes" rows={3} placeholder="Dietary needs, accessibility, seating preference…" className={field} />
        </div>
      </div>

      <div className="mt-6 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn btn-gold disabled:opacity-60"
        >
          {status === "submitting" ? "Sending…" : "Request Reservation · 预约"}
        </button>
        <p className="text-[0.72rem] leading-relaxed text-[var(--fg-muted)]">
          Or call <a href={RESTAURANT.phoneHref} className="link gold text-[var(--fg)]">{RESTAURANT.phone}</a>
          {" "}· no fee, no deposit for parties under 8.
        </p>
      </div>

      <div aria-live="polite" role="status" className="mt-4 min-h-[1.25rem] text-sm">
        {message && (
          <p className={status === "error" ? "text-[var(--lacquer)]" : "text-[var(--gold)]"}>
            {message}
          </p>
        )}
      </div>
    </form>
  );
}
