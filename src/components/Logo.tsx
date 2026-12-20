import Link from "next/link";

export function LogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="var(--ink)" />
      <path
        d="M9.5 12.2c-2.1 0-3.7 1.7-3.7 3.8s1.6 3.8 3.7 3.8c3.3 0 5.7-7.6 9.7-7.6 2.1 0 3.7 1.7 3.7 3.8s-1.6 3.8-3.7 3.8c-4 0-6.4-7.6-9.7-7.6Z"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="2.2"
        strokeLinecap="round"
        transform="translate(1.6 0)"
      />
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight text-ink">
      <LogoMark />
      <span className="text-lg">Kodfinity</span>
    </Link>
  );
}
