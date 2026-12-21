"use client";

import Link from "next/link";
import { ButtonLabel, buttonBase } from "./ui";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";
import { Logo } from "./Logo";
import { MorphNav } from "./MorphNav";
import { DesktopNav } from "./DesktopNav";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const active =
    nav.find((i) =>
      i.href === "/"
        ? pathname === "/"
        : pathname === i.href || pathname.startsWith(`${i.href}/`),
    )?.href ?? "";

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        scrolled && !menuOpen
          ? "border-b border-line/70 bg-bg/80 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Logo />
        <div className="flex min-w-0 flex-1 items-center justify-end gap-3">
          {/* Phones: a pill that stretches open into the menu */}
          <div className="flex h-[46px] min-w-[112px] justify-end md:hidden">
            <MorphNav active={active} onOpenChange={setMenuOpen} />
          </div>
          {/* Tablet and up: the link pill; Services stretches it open into a panel */}
          <div className="hidden min-w-0 justify-end md:flex">
            <DesktopNav active={active} />
          </div>
          <Link
            href="/contact"
            className={`${buttonBase} shrink-0 bg-accent px-5 py-2.5 text-white max-lg:hidden`}
          >
            <ButtonLabel arrow={false}>Start a Project</ButtonLabel>
          </Link>
        </div>
      </div>
    </header>
  );
}
