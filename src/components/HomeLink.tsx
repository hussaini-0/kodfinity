"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import type { ReactNode } from "react";

/**
 * Link to the home page. Already on the home page (even scrolled down or on a #section),
 * it glides back to the top and clears the hash instead of doing nothing.
 */
export function HomeLink({ className, children }: { className?: string; children: ReactNode }) {
  const pathname = usePathname();
  const lenis = useLenis();
  return (
    <Link
      href="/"
      className={className}
      aria-label="Kodfinity home"
      onClick={(e) => {
        if (pathname !== "/") return;
        e.preventDefault();
        if (location.hash) history.replaceState(null, "", "/");
        if (lenis) lenis.scrollTo(0);
        else window.scrollTo({ top: 0, behavior: "smooth" });
      }}
    >
      {children}
    </Link>
  );
}
