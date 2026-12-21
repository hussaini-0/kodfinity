import Link from "next/link";
import { nav, services, site } from "@/lib/site";
import { Logo } from "./Logo";

const heading = "text-sm font-medium text-text";
const link = "block text-sm text-muted transition-colors hover:text-mint";

export function Footer() {
  const socials = site.socials.filter((s) => s.href);
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.3fr_1.2fr]">
        <div className="space-y-5">
          <Logo />
          <p className="max-w-xs text-sm leading-6 text-muted">
            A product engineering and launch partner. We turn ideas into scalable digital products and bring them to
            market.
          </p>
          <div>
            <p className="text-xl font-medium tracking-[-0.02em]">{site.tagline}</p>
            <p className="mt-1 text-sm text-muted">{site.positioning}</p>
          </div>
        </div>

        <nav aria-label="Footer" className="space-y-3">
          <p className={heading}>Company</p>
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className={link}>
              {item.label}
            </Link>
          ))}
          <Link href="/contact" className={link}>
            Start a Project
          </Link>
        </nav>

        <div className="space-y-3">
          <p className={heading}>Services</p>
          {services.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className={link}>
              {s.title}
            </Link>
          ))}
        </div>

        <div className="space-y-3">
          <p className={heading}>Contact</p>
          <a href={`mailto:${site.email}`} className={link}>
            {site.email}
          </a>
          {site.phone && (
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className={link}>
              {site.phone}
            </a>
          )}
          {site.location && <p className="text-sm text-text/75">{site.location}</p>}
          {socials.length > 0 && (
            <div className="flex flex-wrap gap-x-4 gap-y-2 pt-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-muted transition-colors hover:text-mint"
                >
                  {s.label} ↗
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-6 text-sm text-muted sm:px-8">
          <span>
            © 2026 {site.legalName}. All rights reserved. · Updated {site.updated}
          </span>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/privacy" className="hover:text-mint">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-mint">
              Terms &amp; Conditions
            </Link>
            <Link href="/cookies" className="hover:text-mint">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
