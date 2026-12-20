import Link from "next/link";
import { nav, site } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:grid-cols-3">
        <div className="space-y-3">
          <Logo />
          <p className="max-w-xs text-sm text-muted">{site.tagline}</p>
        </div>
        <div className="space-y-2 text-sm">
          <p className="font-medium text-ink">Pages</p>
          {[...nav, { href: "/contact", label: "Contact" }].map((item) => (
            <Link key={item.href} href={item.href} className="block text-muted hover:text-ink">
              {item.label}
            </Link>
          ))}
        </div>
        <div className="space-y-2 text-sm">
          <p className="font-medium text-ink">Get in touch</p>
          <a href={`mailto:${site.email}`} className="block text-muted hover:text-ink">
            {site.email}
          </a>
          <a href={site.portfolio} target="_blank" rel="noreferrer" className="block text-muted hover:text-ink">
            Founder portfolio ↗
          </a>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-muted">
          © Kodfinity. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
