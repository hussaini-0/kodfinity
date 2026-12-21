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

/**
 * Type scale below the hero (four sizes):
 * display  text-5xl / sm:text-7xl   page titles and the closing call to action
 * heading  text-3xl / sm:text-5xl   section titles
 * title    text-xl                  card and list titles, lead paragraphs
 * body     text-base (text-sm for fine print)
 */
export const headingClass = "text-3xl font-medium leading-[1.05] tracking-[-0.035em] text-balance sm:text-5xl";

/** Section heading: a title and optional lead text. No eyebrow, no numbering. */
export function SectionHead({ title, lead, className = "" }: { title: ReactNode; lead?: ReactNode; className?: string }) {
  return (
    <Reveal className={className}>
      <h2 className={`max-w-4xl ${headingClass}`}>{title}</h2>
      {lead && <p className="mt-5 max-w-2xl text-xl leading-8 text-muted">{lead}</p>}
    </Reveal>
  );
}

export function PageIntro({ title, text, children }: { title: ReactNode; text: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="grid-lines absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-20 sm:px-8 sm:pb-24 sm:pt-28">
        <h1 className="rise max-w-5xl text-5xl font-medium leading-[0.98] tracking-[-0.045em] text-balance sm:text-7xl">
          {title}
        </h1>
        <p className="rise mt-6 max-w-2xl text-xl leading-8 text-muted [animation-delay:100ms]">{text}</p>
        {children && <div className="rise mt-8 [animation-delay:180ms]">{children}</div>}
      </div>
    </section>
  );
}

/**
 * Button hover: a light fill sweeps up from the bottom while the label rolls up and a copy rolls in.
 * The second copy is hidden from screen readers. Reduced-motion users get a plain colour change.
 */
export const buttonBase =
  "group relative isolate inline-flex overflow-hidden rounded-full text-sm font-medium transition-colors duration-500 hover:text-bg";
const sweep =
  "pointer-events-none absolute inset-0 -z-10 origin-bottom scale-y-0 rounded-[inherit] bg-text transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100 motion-reduce:transition-none";
const roll = "flex items-center gap-2.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

export function ButtonLabel({ children, arrow = true }: { children: ReactNode; arrow?: boolean }) {
  const content = (
    <>
      {children}
      {arrow && <span aria-hidden="true">→</span>}
    </>
  );
  return (
    <>
      <span aria-hidden="true" className={sweep} />
      <span className="relative block overflow-hidden">
        <span className={`${roll} group-hover:-translate-y-full motion-reduce:group-hover:translate-y-0`}>{content}</span>
        <span aria-hidden="true" className={`${roll} absolute inset-0 translate-y-full group-hover:translate-y-0 motion-reduce:hidden`}>
          {content}
        </span>
      </span>
    </>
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
  const styles = variant === "primary" ? "bg-accent text-white" : "border border-line text-text hover:border-text";
  const cls = `${buttonBase} px-6 py-3.5 ${styles} ${className}`;
  const inner = <ButtonLabel>{children}</ButtonLabel>;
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
          <h2 className="text-5xl font-medium leading-[0.98] tracking-[-0.045em] sm:text-7xl">
            Let&apos;s build what
            <br />
            comes next.
          </h2>
          <div className="mt-8 flex flex-wrap items-center gap-3">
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
