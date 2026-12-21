"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { nav, services } from "@/lib/site";
import { ServiceGlyph } from "./ServiceGlyph";
import { bookingHref } from "./ui";

// Real width/height tween (no scale transforms, no bounce), so the glass, text and corners never distort.
const MORPH = { duration: 0.42, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] };
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Tablet and desktop menu: a glass pill of links. Hovering "Services" (or using its arrow button)
 * stretches the same pill down into a panel listing every service, then it shrinks back.
 */
export function DesktopNav({ active }: { active: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const focusFirst = useRef(false);
  const rowRef = useRef<HTMLUListElement>(null);
  // Width of the closed pill = the link row's own width, measured (and re-measured once the font loads).
  const [pillW, setPillW] = useState<number | null>(null);
  useEffect(() => {
    const row = rowRef.current;
    if (!row) return undefined;
    const ro = new ResizeObserver(() => setPillW(Math.ceil(row.getBoundingClientRect().width) + 10));
    ro.observe(row);
    return () => ro.disconnect();
  }, []);

  // Close whenever the page changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Open width: up to 940px, but never wider than the space left of the menu's right edge.
  const slotRef = useRef<HTMLDivElement>(null);
  const [openW, setOpenW] = useState(940);
  // Height of the panel content, measured so the box can grow to exactly fit it.
  const panelRef = useRef<HTMLDivElement>(null);
  const [panelH, setPanelH] = useState(0);
  useEffect(() => {
    const el = panelRef.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(() => setPanelH(Math.ceil(el.getBoundingClientRect().height)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const openTimer = useRef<number | undefined>(undefined);
  const measureOpen = () => {
    const right = slotRef.current?.getBoundingClientRect().right ?? 960;
    setOpenW(Math.min(940, Math.floor(right - 20)));
  };
  const show = () => {
    measureOpen();
    window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  // Hover intent: only open if the pointer rests on "Services" briefly, so sweeping across the menu doesn't flicker it.
  const showSoon = () => {
    window.clearTimeout(closeTimer.current);
    window.clearTimeout(openTimer.current);
    openTimer.current = window.setTimeout(show, 90);
  };
  // A short delay so moving the pointer from the link down into the panel doesn't close it.
  const hideSoon = () => {
    window.clearTimeout(openTimer.current);
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), 140);
  };

  useEffect(
    () => () => {
      window.clearTimeout(closeTimer.current);
      window.clearTimeout(openTimer.current);
    },
    [],
  );

  // Keyboard: Escape closes and returns focus to the arrow; opening by keyboard moves focus into the panel.
  useEffect(() => {
    if (!open) return undefined;
    if (focusFirst.current) {
      focusFirst.current = false;
      requestAnimationFrame(() => rootRef.current?.querySelector<HTMLElement>(`[data-panel] a`)?.focus());
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const linkClass = (href: string) =>
    `relative flex h-9 items-center rounded-full px-4 text-sm transition-colors duration-300 ${
      href === active ? "text-text" : "text-text/60 hover:text-text"
    }`;
  const dot = (
    <span aria-hidden="true" className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-mint" />
  );

  return (
    // The slot keeps the closed pill's size in the header; the pill itself grows out of it without moving the layout.
    <div ref={slotRef} className="relative h-11 shrink-0" style={{ width: pillW ?? undefined }}>
      <motion.div
        ref={rootRef}
        initial={false}
        animate={
          pillW
            ? { width: open ? openW : pillW, height: open ? 44 + panelH : 44, borderRadius: open ? 24 : 22 }
            : undefined
        }
        transition={MORPH}
        onPointerLeave={hideSoon}
        onPointerEnter={() => window.clearTimeout(closeTimer.current)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
        }}
        className={`absolute right-0 top-0 z-50 overflow-hidden rounded-[22px] border border-line backdrop-blur-md transition-[background-color,box-shadow] duration-300 ${
          open ? "bg-surface/95 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)]" : "bg-surface/80"
        } ${pillW ? "" : "relative"}`}
      >
        <nav aria-label="Main" className="flex h-[42px] items-center justify-end px-1">
          <ul ref={rowRef} className="flex shrink-0 items-center">
            {nav.map((item) =>
              item.href === "/services" ? (
                <li key={item.href} className="flex items-center" onPointerEnter={showSoon}>
                  <Link
                    href={item.href}
                    aria-current={item.href === active ? "page" : undefined}
                    className={`${linkClass(item.href)} pr-1.5`}
                  >
                    {item.label}
                    {item.href === active && dot}
                  </Link>
                  <button
                    ref={toggleRef}
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    aria-label={open ? "Hide services" : "Show services"}
                    onClick={() => {
                      if (!open) focusFirst.current = true;
                      measureOpen();
                      setOpen((o) => !o);
                    }}
                    className="mr-1 grid h-7 w-7 place-items-center rounded-full text-text/60 transition-colors hover:text-text"
                  >
                    <svg
                      viewBox="0 0 12 12"
                      aria-hidden="true"
                      className={`h-3 w-3 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? "rotate-180" : ""}`}
                    >
                      <path
                        d="M2.5 4.5 6 8l3.5-3.5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </li>
              ) : (
                <li
                  key={item.href}
                  onPointerEnter={hideSoon}
                  className={item.href === "/" ? "max-lg:hidden" : undefined}
                >
                  <Link
                    href={item.href}
                    aria-current={item.href === active ? "page" : undefined}
                    className={linkClass(item.href)}
                  >
                    {item.label}
                    {item.href === active && dot}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        {/* Always mounted at the open width, so it never reflows; the box clips it while it grows or shrinks. */}
        <motion.div
          ref={panelRef}
          id={panelId}
          data-panel
          inert={!open}
          aria-hidden={!open}
          style={{ width: openW - 2 }}
          className="absolute right-0 top-[42px] grid gap-3 border-t border-line p-3 lg:grid-cols-[1fr_230px]"
          initial={false}
          animate={{ opacity: open ? 1 : 0 }}
          transition={{ duration: open ? 0.3 : 0.15, ease: EASE }}
        >
          <ul className="grid gap-1 sm:grid-cols-2">
            {services.map((s, i) => (
              <motion.li
                key={s.slug}
                initial={false}
                animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                transition={open ? { delay: 0.08 + i * 0.03, duration: 0.4, ease: EASE } : { duration: 0.12 }}
              >
                <Link
                  href={`/services/${s.slug}`}
                  onClick={() => setOpen(false)}
                  className="group flex gap-3 rounded-2xl p-3 transition-colors duration-300 hover:bg-raise focus-visible:bg-raise"
                >
                  <span className="grid h-12 w-16 shrink-0 place-items-center rounded-xl border border-line bg-bg">
                    <ServiceGlyph name={s.glyph} className="w-14" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-medium text-text">{s.title}</span>
                    <span className="mt-0.5 block text-sm leading-5 text-muted">{s.short}</span>
                  </span>
                </Link>
              </motion.li>
            ))}
          </ul>
          <motion.div
            className="flex flex-col justify-between gap-6 rounded-2xl bg-bg p-5"
            initial={false}
            animate={open ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={open ? { delay: 0.16, duration: 0.45, ease: EASE } : { duration: 0.12 }}
          >
            <div>
              <p className="text-xl font-medium tracking-[-0.02em]">Not sure where to start?</p>
              <p className="mt-2 text-sm leading-6 text-muted">
                Tell us the problem. We&apos;ll suggest the right mix of services in a free consultation.
              </p>
            </div>
            <div className="space-y-3 text-sm">
              <a href={bookingHref()} className="block font-medium text-text underline-offset-4 hover:underline">
                Book a consultation →
              </a>
              <Link
                href="/services"
                onClick={() => setOpen(false)}
                className="block text-muted underline-offset-4 hover:text-text hover:underline"
              >
                All services →
              </Link>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
