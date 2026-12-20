import Link from "next/link";

const LOOP =
  "M16 16c-2.6-3.4-4.6-5.2-7-5.2a5.2 5.2 0 0 0 0 10.4c2.4 0 4.4-1.8 7-5.2s4.6-5.2 7-5.2a5.2 5.2 0 0 1 0 10.4c-2.4 0-4.4-1.8-7-5.2Z";

export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="var(--accent)" />
      <path d={LOOP} fill="none" stroke="var(--bg)" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label="Kodfinity home">
      <LogoMark className="h-8 w-8 transition-transform duration-500 group-hover:rotate-180" />
      <span className="text-[17px] font-semibold tracking-tight text-text">
        Kodfinity<span className="text-accent">.</span>
      </span>
    </Link>
  );
}
