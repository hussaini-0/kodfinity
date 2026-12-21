import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";

export function Label({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`font-mono text-[11px] uppercase tracking-[0.22em] text-muted ${className}`}>
      <span className="mr-2 inline-block h-1.5 w-1.5 translate-y-[-1px] rounded-full bg-accent" />
      {children}
    </p>
  );
}

export function PageIntro({ label, title, text }: { label: string; title: ReactNode; text: string }) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="grid-lines absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-20 sm:px-8 sm:pb-20 sm:pt-28">
        <Label>{label}</Label>
        <h1 className="rise mt-6 max-w-4xl text-5xl font-medium leading-[1.02] tracking-[-0.035em] sm:text-7xl">
          {title}
        </h1>
        <p className="rise mt-6 max-w-2xl text-lg leading-8 text-muted [animation-delay:120ms]">{text}</p>
      </div>
    </section>
  );
}

export function Accent({ children }: { children: ReactNode }) {
  return <em className="font-serif font-normal italic tracking-[-0.01em] text-accent">{children}</em>;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
}) {
  const styles =
    variant === "primary"
      ? "bg-accent text-white hover:bg-text hover:text-bg"
      : "border border-line text-text hover:border-text/60 hover:bg-raise";
  const className = `group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-medium transition ${styles}`;
  const inner = (
    <>
      {children}
      <span className="transition-transform group-hover:translate-x-0.5">→</span>
    </>
  );
  if (href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <a href={href} className={className}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {inner}
    </Link>
  );
}

export function CtaBand() {
  return (
    <section className="relative overflow-hidden border-t border-line">
      <div className="grid-lines absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <Label>Start a project</Label>
        <h2 className="mt-6 text-6xl font-medium leading-[0.95] tracking-[-0.045em] sm:text-8xl lg:text-9xl">
          Let&apos;s build <Accent>it.</Accent>
        </h2>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <ButtonLink href="/contact">Tell us about your project</ButtonLink>
          <a href={`mailto:${site.email}`} className="text-sm text-muted underline-offset-4 hover:text-text hover:underline">
            or email {site.email}
          </a>
        </div>
      </div>
    </section>
  );
}
