import Link from "next/link";
import type { ReactNode } from "react";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">{children}</p>
  );
}

export function PageIntro({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="grid-bg border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-ink sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted">{text}</p>
      </div>
    </section>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
}) {
  const styles =
    variant === "primary"
      ? "bg-accent text-accent-ink hover:bg-ink"
      : "border border-line bg-card text-ink hover:border-ink";
  const className = `inline-flex items-center gap-2 rounded-md px-5 py-3 text-sm font-medium transition ${styles}`;
  if (href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export function CtaBand() {
  return (
    <section className="bg-ink text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-16 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight">Have a project in mind?</h2>
          <p className="mt-2 text-white/70">Tell us what you need. We&apos;ll get back to you with next steps.</p>
        </div>
        <Link
          href="/contact"
          className="rounded-md bg-accent px-5 py-3 text-sm font-medium text-white transition hover:bg-white hover:text-ink"
        >
          Start a conversation →
        </Link>
      </div>
    </section>
  );
}
