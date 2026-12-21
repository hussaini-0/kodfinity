"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";
import { Logo } from "./Logo";
import PillNav from "./reactbits/PillNav";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const active =
    nav.find((i) => (i.href === "/" ? pathname === "/" : pathname === i.href || pathname.startsWith(`${i.href}/`)))?.href ?? "";

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled ? "border-b border-line/70 bg-bg/80 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Logo />
        <div className="flex min-w-0 flex-1 items-center justify-end gap-3">
          <PillNav
            items={nav}
            activeHref={active}
            linkComponent={Link}
            theme="dark"
            size="md"
            surface="glass"
            itemStyle="plain"
            hoverEffect="glide"
            indicator="dot"
            highlightColor="#7545ff"
            intro
            collapse="auto"
            ariaLabel="Main"
            className="max-w-full justify-end!"
          />
          <Link
            href="/contact"
            className="hidden shrink-0 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-text hover:text-bg md:inline-flex"
          >
            Start a Project
          </Link>
        </div>
      </div>
    </header>
  );
}
