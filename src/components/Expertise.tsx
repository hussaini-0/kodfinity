"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { expertise } from "@/lib/site";
import { ArchDiagram } from "./ArchDiagram";

/** Engineering capabilities: pick one on the left to see its architecture on the right. */
export function Expertise() {
  const [active, setActive] = useState(0);
  const item = expertise[active];

  return (
    <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
      <div role="tablist" aria-label="Engineering capabilities" aria-orientation="vertical" className="flex flex-col border-t border-line">
        {expertise.map((e, i) => {
          const on = i === active;
          return (
            <button
              key={e.title}
              role="tab"
              id={`exp-tab-${i}`}
              aria-selected={on}
              aria-controls="exp-panel"
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              onKeyDown={(ev) => {
                if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
                  ev.preventDefault();
                  const next = (i + (ev.key === "ArrowDown" ? 1 : -1) + expertise.length) % expertise.length;
                  setActive(next);
                  document.getElementById(`exp-tab-${next}`)?.focus();
                }
              }}
              tabIndex={on ? 0 : -1}
              className="group flex items-center gap-5 border-b border-line py-5 text-left"
            >
              <span className={`font-mono text-[11px] transition-colors ${on ? "text-accent-ink" : "text-muted"}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className={`flex-1 text-lg tracking-[-0.015em] transition-colors sm:text-xl ${on ? "text-text" : "text-text/50 group-hover:text-text/80"}`}>
                {e.title}
              </span>
              <span
                aria-hidden="true"
                className={`h-px bg-accent transition-all duration-500 ${on ? "w-10" : "w-0"}`}
              />
            </button>
          );
        })}
      </div>

      <div id="exp-panel" role="tabpanel" aria-labelledby={`exp-tab-${active}`} className="rounded-3xl border border-line bg-surface p-6 sm:p-9">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <ArchDiagram diagram={item.diagram} className="w-full" />
            <div className="mt-8 grid gap-6 sm:grid-cols-[1.2fr_1fr]">
              <p className="leading-7 text-text/75">{item.text}</p>
              <ul className="space-y-2">
                {item.points.map((p) => (
                  <li key={p} className="flex gap-3 text-sm text-muted">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
