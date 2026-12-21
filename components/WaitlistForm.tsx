"use client";

import { useState } from "react";

export default function WaitlistForm({ source = "site" }: { source?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setState("sending");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: data.get("email"), company: data.get("company"), source }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      setState("done");
      form.reset();
    } catch (err) {
      setState("error");
      setMsg(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (state === "done") {
    return (
      <p className="waitlist-done" role="status">
        <strong>You&rsquo;re on the list.</strong> We&rsquo;ll email you once, the day JetCourt goes live.
      </p>
    );
  }

  return (
    <form className="waitlist-form" onSubmit={submit} noValidate={false}>
      <label className="sr-only" htmlFor={`email-${source}`}>Email address</label>
      <input
        id={`email-${source}`}
        name="email"
        type="email"
        required
        autoComplete="email"
        inputMode="email"
        placeholder="you@example.com"
        maxLength={254}
      />
      {/* Honeypot: hidden from people, filled in by bots. */}
      <input className="hp" name="company" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn" type="submit" disabled={state === "sending"}>
        <span>{state === "sending" ? "Adding you…" : "Notify me"}</span>
      </button>
      {state === "error" && <p className="waitlist-error" role="alert">{msg}</p>}
    </form>
  );
}
