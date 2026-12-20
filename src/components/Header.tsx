"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";
import { Logo } from "./Logo";
import PillNav from "./reactbits/PillNav";

const items = [...nav, { href: "/contact", label: "Contact" }];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const active = items.find((i) => pathname === i.href || pathname.startsWith(`${i.href}/`))?.href ?? "";

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled ? "border-b border-line/70 bg-bg/75 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Logo />
        <div className="relative flex min-w-0 flex-1 justify-end">
          <PillNav
            items={items}
            activeHref={active}
            linkComponent={Link}
            theme="dark"
            size="md"
            surface="glass"
            itemStyle="plain"
            hoverEffect="glide"
            indicator="dot"
            highlightColor="#ff6b2c"
            intro
            collapse="auto"
            ariaLabel="Main"
            className="max-w-full justify-end!"
          />
        </div>
      </div>
    </header>
  );
}
