"use client";

import { useState, type FormEvent } from "react";
import { services, site } from "@/lib/site";

// Set NEXT_PUBLIC_FORMSPREE_ID (e.g. "xyzabcd") to send the form through Formspree.
// Without it, the form opens the visitor's email app with the message filled in.
const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

type Status = "idle" | "sending" | "sent" | "error";

const inputClass =
  "w-full rounded-md border border-line bg-card px-3.5 py-2.5 text-sm text-ink outline-none transition placeholder:text-muted/70 focus:border-accent focus:ring-2 focus:ring-accent/20";

export function ContactForm({ defaultTopic }: { defaultTopic?: string }) {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (!FORMSPREE_ID) {
      const subject = `New project enquiry from ${data.get("name")}`;
      const body = [
        `Name: ${data.get("name")}`,
        `Email: ${data.get("email")}`,
        `Company: ${data.get("company") || "-"}`,
        `Interested in: ${data.get("topic")}`,
        "",
        String(data.get("message")),
      ].join("\n");
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-xl border border-line bg-card p-8">
        <h3 className="text-xl font-semibold text-ink">Thanks, your message is on its way.</h3>
        <p className="mt-2 text-muted">We&apos;ll reply to the email you gave us.</p>
      </div>
    );
  }

  const topics = [...services.map((s) => ({ value: s.slug, label: s.title })), { value: "frame-designer", label: "Frame Designer demo" }, { value: "other", label: "Something else" }];

  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-xl border border-line bg-card p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block space-y-1.5 text-sm font-medium text-ink">
          <span>Name</span>
          <input name="name" required autoComplete="name" className={inputClass} placeholder="Your name" />
        </label>
        <label className="block space-y-1.5 text-sm font-medium text-ink">
          <span>Email</span>
          <input name="email" type="email" required autoComplete="email" className={inputClass} placeholder="you@company.com" />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block space-y-1.5 text-sm font-medium text-ink">
          <span>
            Company <span className="font-normal text-muted">(optional)</span>
          </span>
          <input name="company" autoComplete="organization" className={inputClass} placeholder="Company name" />
        </label>
        <label className="block space-y-1.5 text-sm font-medium text-ink">
          <span>Interested in</span>
          <select name="topic" defaultValue={(topics.find((t) => t.value === defaultTopic) ?? topics[0]).label} className={inputClass}>
            {topics.map((t) => (
              <option key={t.value} value={t.label}>
                {t.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="block space-y-1.5 text-sm font-medium text-ink">
        <span>Tell us about your project</span>
        <textarea
          name="message"
          required
          rows={5}
          className={inputClass}
          placeholder="What do you want to build, and what problem should it solve?"
        />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="rounded-md bg-accent px-5 py-3 text-sm font-medium text-accent-ink transition hover:bg-ink disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send message →"}
        </button>
        {status === "error" && (
          <p className="text-sm text-red-600">
            Something went wrong. Please email us at {site.email}.
          </p>
        )}
      </div>
    </form>
  );
}
