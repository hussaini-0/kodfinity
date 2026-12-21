"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { services } from "@/lib/site";
import { packages } from "@/lib/packages";
import { ButtonLink } from "./ui";
import { ServiceGlyph } from "./ServiceGlyph";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Service tabs on top, that service's three packages below. Arrow keys move between tabs. */
export function PackagesExplorer({ initial }: { initial?: string }) {
  const start = Math.max(
    0,
    services.findIndex((s) => s.slug === initial),
  );
  const [index, setIndex] = useState(start);
  const service = services[index];
  const list = packages[service.slug] ?? [];
  const tabsRef = useRef<HTMLDivElement>(null);

  // On phones the tab row scrolls sideways: keep the selected tab in view (without moving the page).
  useEffect(() => {
    const row = tabsRef.current;
    const tab = document.getElementById(`pkg-tab-${index}`);
    if (!row || !tab || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({ left: tab.offsetLeft - row.offsetLeft - 20, behavior: "smooth" });
  }, [index]);

  const select = (i: number, focus = false) => {
    setIndex(i);
    if (focus) document.getElementById(`pkg-tab-${i}`)?.focus();
    // Keep the address shareable, e.g. /packages?service=web-development, without a page reload.
    const url = new URL(window.location.href);
    url.searchParams.set("service", services[i].slug);
    window.history.replaceState(null, "", url);
  };

  return (
    <div>
      <div
        ref={tabsRef}
        role="tablist"
        aria-label="Choose a service"
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {services.map((s, i) => {
          const on = i === index;
          return (
            <button
              key={s.slug}
              id={`pkg-tab-${i}`}
              role="tab"
              type="button"
              aria-selected={on}
              aria-controls="pkg-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                  e.preventDefault();
                  select((i + (e.key === "ArrowRight" ? 1 : -1) + services.length) % services.length, true);
                }
              }}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm transition-colors duration-300 ${
                on ? "border-text bg-text text-bg" : "border-line text-text/70 hover:border-text/40 hover:text-text"
              }`}
            >
              {s.title}
            </button>
          );
        })}
      </div>

      <div id="pkg-panel" role="tabpanel" aria-labelledby={`pkg-tab-${index}`} className="mt-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={service.slug}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-xl">
                <h2 className="text-3xl font-medium tracking-[-0.035em] sm:text-5xl">{service.title}</h2>
                <p className="mt-4 text-muted">{service.short}</p>
              </div>
              <ServiceGlyph name={service.glyph} className="hidden w-40 sm:block" />
            </div>

            <ul className="mt-10 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3">
              {list.map((p) => (
                <li key={p.name} className={`flex flex-col p-7 sm:p-8 ${p.popular ? "bg-surface" : "bg-bg"}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <h3 className="text-xl font-medium tracking-[-0.02em]">{p.name}</h3>
                    {p.popular && (
                      <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-sm text-mint">
                        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-mint" />
                        Most popular
                      </span>
                    )}
                  </div>
                  <p className="mt-2 min-h-12 text-sm leading-6 text-muted">{p.bestFor}</p>
                  <p className="mt-6 text-3xl font-medium tracking-[-0.03em]">
                    {p.price ? (
                      <>
                        <span className="mr-1.5 align-middle text-sm font-normal tracking-normal text-muted">From</span>
                        {p.price}
                      </>
                    ) : (
                      "Custom quote"
                    )}
                  </p>
                  <p className="mt-1 text-sm text-muted">Typical timeline: {p.timeline}</p>
                  <ul className="mt-6 flex-1 space-y-2.5 border-t border-line pt-6">
                    {p.includes.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-6 text-text/85">
                        <svg viewBox="0 0 16 16" aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-mint">
                          <path
                            d="M3.5 8.5 6.5 11.5 12.5 5"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <ButtonLink
                    href={`/contact?service=${service.slug}&package=${encodeURIComponent(p.name)}`}
                    variant={p.popular ? "primary" : "ghost"}
                    className="mt-8 self-start"
                  >
                    Get a quote
                  </ButtonLink>
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
