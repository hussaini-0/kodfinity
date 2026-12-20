import Link from "next/link";
import { nav, site } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-[1.4fr_1fr_1fr] sm:px-8">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-xs text-sm leading-6 text-muted">{site.tagline}</p>
        </div>
        <div className="space-y-2.5 text-sm">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Pages</p>
          {[...nav, { href: "/contact", label: "Contact" }].map((item) => (
            <Link key={item.href} href={item.href} className="block text-text/80 hover:text-accent">
              {item.label}
            </Link>
          ))}
        </div>
        <div className="space-y-2.5 text-sm">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Contact</p>
          <a href={`mailto:${site.email}`} className="block text-text/80 hover:text-accent">
            {site.email}
          </a>
          <a href={site.portfolio} target="_blank" rel="noreferrer" className="block text-text/80 hover:text-accent">
            Founder portfolio ↗
          </a>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-2 px-5 py-5 font-mono text-[11px] uppercase tracking-[0.15em] text-muted sm:px-8">
          <span>© Kodfinity</span>
          <span>Build · Verify · Ship</span>
        </div>
      </div>
    </footer>
  );
}
