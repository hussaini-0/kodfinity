"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { budgets, services, site, timelines } from "@/lib/site";
import { packages } from "@/lib/packages";
import { ButtonLabel, buttonBase } from "./ui";

// Set NEXT_PUBLIC_FORMSPREE_ID (e.g. "xyzabcd") to send enquiries through Formspree.
// Without it, a valid form opens the visitor's email app with the enquiry filled in.
const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

type Status = "idle" | "sending" | "sent" | "error";
type Field = "name" | "company" | "email" | "service" | "budget" | "timeline" | "message";
type Errors = Partial<Record<Field, string>>;

const input =
  "w-full rounded-xl border bg-bg px-4 py-3.5 text-base text-text outline-none transition placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/25 aria-[invalid=true]:border-red-400/70";

function validate(data: FormData): Errors {
  const v = (k: Field) => String(data.get(k) ?? "").trim();
  const errors: Errors = {};
  if (v("name").length < 2) errors.name = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v("email"))) errors.email = "Please enter a valid email address.";
  if (!v("service")) errors.service = "Please choose a service.";
  if (!v("budget")) errors.budget = "Please choose an estimated budget.";
  if (!v("timeline")) errors.timeline = "Please choose a preferred timeline.";
  if (v("message").length > 5000) errors.message = "Please keep this under 5,000 characters.";
  else if (v("message").length < 20) errors.message = "Please tell us a little more (at least 20 characters).";
  return errors;
}

function Control({
  id,
  label,
  optional,
  error,
  children,
}: {
  id: Field;
  label: string;
  optional?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium text-text">
        {label} {optional && <span className="font-normal text-muted">(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm({ defaultService, defaultPackage }: { defaultService?: string; defaultPackage?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  const initialService = services.find((s) => s.slug === defaultService)?.title ?? "";
  // Only pre-fill for a package that really exists for that service (the value comes from the address bar).
  const chosenPackage = defaultService ? packages[defaultService]?.find((p) => p.name === defaultPackage) : undefined;
  const initialMessage = chosenPackage
    ? `I'm interested in the ${chosenPackage.name} package for ${initialService}.\n\n`
    : "";

  const a11y = (k: Field) => ({
    id: k,
    name: k,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${k}-error` : undefined,
    onChange: () => errors[k] && setErrors((e) => ({ ...e, [k]: undefined })),
  });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("_gotcha")) return; // spam trap

    const found = validate(data);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.querySelector<HTMLElement>(`#${first}`)?.focus();
      return;
    }

    if (!FORMSPREE_ID) {
      const g = (k: Field) => String(data.get(k) || "-");
      const body = [
        `Name: ${g("name")}`,
        `Company: ${g("company")}`,
        `Email: ${g("email")}`,
        `Service: ${g("service")}`,
        `Budget: ${g("budget")}`,
        `Timeline: ${g("timeline")}`,
        "",
        g("message"),
      ].join("\n");
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
        `Project enquiry from ${g("name")}`,
      )}&body=${encodeURIComponent(body)}`;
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
      <div role="status" className="rounded-3xl border border-line bg-surface p-8 sm:p-10">
        <p className="text-xl font-medium">Enquiry received</p>
        <h3 className="mt-4 text-3xl font-medium tracking-[-0.03em]">Thank you. We&apos;ll be in touch shortly.</h3>
        <p className="mt-3 text-muted">We usually reply within one to two business days, to the email you provided.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6 rounded-3xl border border-line bg-surface p-6 sm:p-9">
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid gap-6 sm:grid-cols-2">
        <Control id="name" label="Full name" error={errors.name}>
          <input {...a11y("name")} maxLength={100} autoComplete="name" className={`${input} border-line`} placeholder="Jane Doe" />
        </Control>
        <Control id="company" label="Company name" optional>
          <input
            {...a11y("company")}
            maxLength={120}
            autoComplete="organization"
            className={`${input} border-line`}
            placeholder="Company Ltd."
          />
        </Control>
      </div>
      <Control id="email" label="Email address" error={errors.email}>
        <input
          {...a11y("email")}
          maxLength={254}
          type="email"
          autoComplete="email"
          className={`${input} border-line`}
          placeholder="jane@company.com"
        />
      </Control>
      <div className="grid gap-6 sm:grid-cols-3">
        <Control id="service" label="Required service" error={errors.service}>
          <select {...a11y("service")} defaultValue={initialService} className={`${input} border-line`}>
            <option value="" disabled>
              Select…
            </option>
            {services.map((s) => (
              <option key={s.slug}>{s.title}</option>
            ))}
            <option>Not sure yet</option>
          </select>
        </Control>
        <Control id="budget" label="Estimated budget" error={errors.budget}>
          <select {...a11y("budget")} defaultValue="" className={`${input} border-line`}>
            <option value="" disabled>
              Select…
            </option>
            {budgets.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </Control>
        <Control id="timeline" label="Preferred timeline" error={errors.timeline}>
          <select {...a11y("timeline")} defaultValue="" className={`${input} border-line`}>
            <option value="" disabled>
              Select…
            </option>
            {timelines.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Control>
      </div>
      <Control id="message" label="Project description" error={errors.message}>
        <textarea
          {...a11y("message")}
          maxLength={5000}
          defaultValue={initialMessage}
          rows={6}
          className={`${input} border-line resize-y`}
          placeholder="What are you building, who is it for, and what should it achieve?"
        />
      </Control>
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <p className="max-w-sm text-sm leading-6 text-muted">
          We use these details only to reply to your enquiry. No mailing lists, no sharing. See our{" "}
          <a href="/privacy" className="underline underline-offset-2 hover:text-text">
            Privacy Policy
          </a>{" "}
          to request a copy or deletion.
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className={`${buttonBase} bg-accent px-7 py-3.5 text-white disabled:opacity-60`}
        >
          <ButtonLabel>{status === "sending" ? "Sending…" : "Send enquiry"}</ButtonLabel>
        </button>
      </div>
      {status === "error" && (
        <p role="alert" className="text-sm text-red-300">
          Something went wrong sending your enquiry. Please email us directly at {site.email}.
        </p>
      )}
    </form>
  );
}
