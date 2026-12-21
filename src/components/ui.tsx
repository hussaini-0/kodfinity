import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { Reveal } from "./Reveal";

export function Accent({ children }: { children: ReactNode }) {
  return <em className="font-serif font-normal italic tracking-[-0.01em] text-accent">{children}</em>;
}

export function Label({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`font-mono text-[11px] uppercase tracking-[0.24em] text-muted ${className}`}>
      <span className="mr-2.5 inline-block h-px w-6 translate-y-[-3px] bg-accent align-middle" />
      {children}
    </p>
  );
}

/** Section heading: small index + label, then a large title and optional lead text. */
export function SectionHead({
  index,
  label,
  title,
  lead,
  className = "",
}: {
  index?: string;
  label: string;
  title: ReactNode;
  lead?: ReactNode;
  className?: string;
}) {
  return (
    <Reveal className={className}>
      <div className="flex items-center gap-4">
        {index && <span className="font-mono text-[11px] text-accent-ink">{index}</span>}
        <Label>{label}</Label>
      </div>
      <h2 className="mt-6 max-w-4xl text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-balance sm:text-6xl">
        {title}
      </h2>
      {lead && <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">{lead}</p>}
    </Reveal>
  );
}

export function PageIntro({ label, title, text, children }: { label: string; title: ReactNode; text: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="grid-lines absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-20 sm:px-8 sm:pb-24 sm:pt-28">
        <Label className="rise">{label}</Label>
        <h1 className="rise mt-7 max-w-5xl text-5xl font-medium leading-[0.98] tracking-[-0.045em] text-balance [animation-delay:60ms] sm:text-7xl lg:text-8xl">
          {title}
        </h1>
        <p className="rise mt-8 max-w-2xl text-lg leading-8 text-muted [animation-delay:140ms]">{text}</p>
        {children && <div className="rise mt-10 [animation-delay:220ms]">{children}</div>}
      </div>
    </section>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  className?: string;
}) {
  const styles =
    variant === "primary"
      ? "bg-accent text-white hover:bg-text hover:text-bg"
      : "border border-line text-text hover:border-text/50 hover:bg-raise";
  const cls = `group inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-medium transition-colors duration-300 ${styles} ${className}`;
  const inner = (
    <>
      {children}
      <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </>
  );
  if (href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

/** Booking link: the configured scheduler, or an email asking for a call. */
export function bookingHref() {
  return (
    site.bookingUrl ||
    `mailto:${site.email}?subject=${encodeURIComponent("Consultation request")}&body=${encodeURIComponent(
      "Hi Kodfinity,\n\nI'd like to book a consultation. A few times that suit me:\n\n- \n- \n\nAbout the project:\n",
    )}`
  );
}

export function CtaBand() {
  return (
    <section className="relative overflow-hidden border-t border-line">
      <div className="grid-lines absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <Reveal>
          <Label>Start a project</Label>
          <h2 className="mt-6 text-5xl font-medium leading-[0.95] tracking-[-0.05em] sm:text-8xl">
            Let&apos;s build what
            <br />
            comes <span className="text-accent">next.</span>
          </h2>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <ButtonLink href="/contact">Start a Project</ButtonLink>
            <ButtonLink href={bookingHref()} variant="ghost">
              Book a consultation
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
