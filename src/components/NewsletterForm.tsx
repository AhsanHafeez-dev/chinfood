"use client";

import { useState, type FormEvent } from "react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email) return;
    // demo; wire to your ESP (e.g. Resend, Klaviyo, Buttondown) in production
    setDone(true);
    setEmail("");
  }

  return (
    <form onSubmit={onSubmit} className="flex items-stretch" aria-label="Newsletter">
      <label htmlFor="nl-email" className="sr-only">Email address</label>
      <input
        id="nl-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="you@email.com"
        disabled={done}
        className="w-full min-w-0 border border-hairline border-r-0 bg-[var(--bg)] px-4 py-3 text-sm text-[var(--fg)] outline-none transition-colors focus:border-[var(--gold)]"
      />
      <button type="submit" disabled={done} className="btn btn-gold shrink-0 px-5 py-3 text-[0.62rem]">
        {done ? "Subscribed" : "Join"}
      </button>
    </form>
  );
}
