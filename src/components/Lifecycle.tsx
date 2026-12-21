"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { approach } from "@/lib/site";

/**
 * The development lifecycle. A sticky panel on the left tracks progress while the
 * stages scroll past on the right; the active stage is the one nearest the centre.
 */
export function Lifecycle({ detailed = false }: { detailed?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const stageRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    stageRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const stage = approach[active];

  return (
    <div ref={ref} className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
      {/* Sticky progress panel */}
      <div className="hidden lg:block">
        <div className="sticky top-32">
          <div className="flex items-baseline gap-3 font-mono text-sm text-muted">
            <span className="text-7xl font-medium tracking-[-0.04em] text-text tabular-nums">{String(active + 1).padStart(2, "0")}</span>
            <span>/ {String(approach.length).padStart(2, "0")}</span>
          </div>
          <p key={stage.title} className="rise mt-4 text-3xl font-medium tracking-[-0.03em]">
            {stage.title}
          </p>
          <p key={`${stage.title}-b`} className="rise mt-3 max-w-sm text-muted [animation-delay:60ms]">
            {stage.benefit}
          </p>
          {/* Phase map */}
          <div className="mt-10 flex gap-1.5" aria-hidden="true">
            {approach.map((s, i) => (
              <span
                key={s.title}
                className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i <= active ? "bg-accent" : "bg-line"}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Stages */}
      <div className="relative">
        <div className="absolute bottom-0 left-[7px] top-0 w-px bg-line" aria-hidden="true" />
        <motion.div
          className="absolute left-[7px] top-0 w-px origin-top bg-accent"
          style={{ scaleY: progress, height: "100%" }}
          aria-hidden="true"
        />
        <ol className="space-y-4">
          {approach.map((s, i) => (
            <li
              key={s.title}
              ref={(el) => {
                stageRefs.current[i] = el;
              }}
              data-index={i}
              className="relative pl-12"
            >
              <span
                className={`absolute left-0 top-[34px] grid h-[15px] w-[15px] place-items-center rounded-full border transition-colors duration-500 ${
                  i <= active ? "border-accent bg-accent" : "border-line bg-bg"
                }`}
                aria-hidden="true"
              >
                <span className={`h-1 w-1 rounded-full ${i <= active ? "bg-white" : "bg-line"}`} />
              </span>
              <div
                className={`rounded-2xl border p-6 transition-colors duration-500 sm:p-8 ${
                  i === active ? "border-line bg-surface" : "border-transparent"
                }`}
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Stage {String(i + 1).padStart(2, "0")}</p>
                <h3 className={`mt-2 text-2xl font-medium tracking-[-0.025em] transition-colors sm:text-3xl ${i <= active ? "text-text" : "text-text/50"}`}>
                  {s.title}
                </h3>
                <p className="mt-3 leading-7 text-text/70">{s.text}</p>
                <p className="mt-3 flex gap-2 text-sm leading-6 text-accent-ink">
                  <span aria-hidden="true">↳</span>
                  <span className="text-text/80">{s.benefit}</span>
                </p>
                {detailed && (
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {s.outputs.map((o) => (
                      <li key={o} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted">
                        {o}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
