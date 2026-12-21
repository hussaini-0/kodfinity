"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { nav, site } from "@/lib/site";
import { ButtonLabel, buttonBase } from "./ui";

// A little overshoot so the pill "lands" as it opens and closes.
const MORPH = { type: "spring" as const, bounce: 0.22, duration: 0.6 };
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Phone and tablet menu: a small pill in the header that stretches open into the full menu.
 * The pill and the open panel are the same element, so motion's layout animation morphs one into the other.
 */
export function MorphNav({ active, onOpenChange }: { active: string; onOpenChange?: (open: boolean) => void }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const lenis = useLenis();
  const panelId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Close whenever the page changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Let the header know (it drops its blur while the menu is open).
  useEffect(() => {
    onOpenChange?.(open);
  }, [open, onOpenChange]);

  // While open: stop the page scrolling, close on Escape, keep Tab inside the menu.
  useEffect(() => {
    if (!open) return undefined;
    lenis?.stop();
    const html = document.documentElement;
    const previous = html.style.overflow;
    html.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === "Tab" && panelRef.current) {
        const items = panelRef.current.querySelectorAll<HTMLElement>("a[href], button");
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      html.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, lenis]);

  return (
    <>
      {/* Dim the page behind the open menu; tapping it closes the menu. */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="scrim"
            aria-hidden="true"
            className="fixed inset-0 z-40 bg-bg/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>

      <motion.div
        ref={panelRef}
        layout
        transition={MORPH}
        style={{ borderRadius: open ? 28 : 999 }}
        className={`z-50 overflow-hidden border border-line bg-surface/95 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md ${
          open ? "fixed inset-x-3 top-3" : "relative"
        }`}
      >
        <motion.div
          layout="position"
          transition={MORPH}
          className={`flex items-center ${open ? "justify-between py-2 pl-5 pr-2" : ""}`}
        >
          {open && (
            <motion.span
              className="text-sm text-muted"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15, duration: 0.3 }}
            >
              Menu
            </motion.span>
          )}
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
            className="flex h-11 items-center gap-3 rounded-full pl-5 pr-4 text-sm font-medium"
          >
            <span aria-hidden="true">{open ? "Close" : "Menu"}</span>
            <span aria-hidden="true" className="relative block h-2.5 w-4">
              <span
                className={`absolute left-0 h-[1.5px] w-full rounded bg-current transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  open ? "top-[4.5px] rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 h-[1.5px] w-full rounded bg-current transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  open ? "top-[4.5px] -rotate-45" : "top-[9px]"
                }`}
              />
            </span>
          </button>
        </motion.div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.nav
              key="menu"
              id={panelId}
              aria-label="Main"
              className="px-5 pb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
            >
              <ul className="border-t border-line pt-2">
                {nav.map((item, i) => {
                  const current = item.href === active;
                  return (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.12 + i * 0.05, duration: 0.45, ease: EASE }}
                    >
                      <Link
                        href={item.href}
                        aria-current={current ? "page" : undefined}
                        onClick={() => setOpen(false)}
                        className={`flex items-center justify-between py-3 text-3xl font-medium tracking-[-0.03em] transition-colors ${
                          current ? "text-text" : "text-text/60 hover:text-text"
                        }`}
                      >
                        {item.label}
                        {current && <span aria-hidden="true" className="h-2 w-2 rounded-full bg-mint" />}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
              <motion.div
                className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 + nav.length * 0.05, duration: 0.45, ease: EASE }}
              >
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className={`${buttonBase} bg-accent px-6 py-3.5 text-white`}
                >
                  <ButtonLabel>Start a Project</ButtonLabel>
                </Link>
                <a
                  href={`mailto:${site.email}`}
                  className="text-sm text-muted underline-offset-4 hover:text-text hover:underline"
                >
                  {site.email}
                </a>
              </motion.div>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
