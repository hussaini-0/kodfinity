"use client";

import { animate } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { MARK_PATH, MARK_SEAL, MARK_TRANSFORM, WORD_PATH, WORD_TRANSFORM } from "./Logo";

/** Fired on window when the curtain starts lifting, so the hero can begin its intro. */
export const REVEAL_EVENT = "kf:reveal";

/**
 * Runs before first paint (inline in <head>):
 * - A reload on any page (or with a #section in the URL) goes back to the top of the home page.
 * - The splash plays on every page load, except for visitors who prefer reduced motion
 *   and automated browsers (navigator.webdriver, or a headless / audit / crawler / screenshot user agent),
 *   which get the finished page at once.
 * Without JavaScript nothing here runs and the page simply shows.
 */
export const preloadScript = `try{var n=performance.getEntriesByType("navigation")[0];if(n&&n.type==="reload"&&(location.pathname!=="/"||location.hash)){location.replace("/")}if("scrollRestoration" in history){history.scrollRestoration="manual"}var ua=navigator.userAgent||"";if(navigator.webdriver||/headless|lighthouse|pagespeed|gtmetrix|pingdom|bot\\/|bot;|\\+https?:|crawl|spider|slurp|preview|screenshot|snapshot|puppeteer|playwright|phantom|prerender|render-?tron/i.test(ua)){document.documentElement.classList.add("instant")}else if(!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("preload")}}catch(e){}`;

// Logo height on screen: the full lockup is min(70vw, 440px) wide, at the logo's 1455:327 ratio.
const LOGO_H = "calc(min(70vw, 440px) * 0.2245)";
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
const CURTAIN: [number, number, number, number] = [0.76, 0, 0.24, 1];

// The timeline runs once per page load, even if React mounts the component twice.
let timelineStarted = false;

/**
 * Logo preloader: the ribbon grows in, slides left as the wordmark wipes in beside it,
 * then the dark curtain lifts away (taking the logo with it) to reveal the page.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const logo = useRef<HTMLDivElement>(null);
  const mark = useRef<SVGGElement>(null);
  const word = useRef<SVGGElement>(null);
  const wordBox = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let mounted = true;
    const html = document.documentElement;
    // Not playing this time (the overlay stays display:none via CSS), or already running:
    // React's development mode mounts effects twice, and the timeline must only run once.
    if (!html.classList.contains("preload") || timelineStarted) {
      return () => {
        mounted = false;
      };
    }
    timelineStarted = true;
    window.scrollTo(0, 0);

    let revealed = false;
    const reveal = () => {
      if (revealed) return;
      revealed = true;
      html.classList.remove("preload");
      window.dispatchEvent(new Event(REVEAL_EVENT));
    };
    // Safety net: never keep the page hidden for long, whatever happens below.
    const failsafe = window.setTimeout(reveal, 6000);

    (async () => {
      const r = root.current;
      const l = logo.current;
      const m = mark.current;
      const w = word.current;
      const b = bar.current;
      const g = glow.current;
      const wb = wordBox.current;
      if (!r || !l || !m || !w || !b || !wb) return reveal();
      const fonts = document.fonts?.ready ?? Promise.resolve();

      // 1. The ribbon grows in, centred.
      animate(b, { scaleX: [0, 0.55] }, { duration: 1.1, ease: "easeInOut" });
      if (g) animate(g, { opacity: [0, 1], scale: [0.7, 1] }, { duration: 1.4, ease: EASE_OUT });
      await animate(
        m,
        { opacity: [0, 1], scale: [0.6, 1], rotate: [-14, 0], clipPath: ["inset(100% 0 0 0)", "inset(0% 0 0 0)"] },
        { duration: 0.75, ease: EASE_OUT },
      );

      // 2. The wordmark's space opens beside the mark (a CSS grid transition, so the pair stays
      //    centred the whole time and the mark is pushed left) while the letters wipe in.
      wb.dataset.open = "";
      await animate(
        w,
        { opacity: [0, 1], y: [40, 0], clipPath: ["inset(0 100% 0 0)", "inset(0 0% 0 0)"] },
        { duration: 0.8, delay: 0.08, ease: EASE_OUT },
      );
      await Promise.race([fonts, new Promise((res) => setTimeout(res, 600))]);
      await animate(b, { scaleX: 1 }, { duration: 0.35, ease: "easeOut" });

      // 3. Curtain lifts, logo travels up a little faster, page is revealed underneath.
      reveal();
      window.clearTimeout(failsafe);
      animate(l, { y: ["0%", "-60%"], opacity: [1, 0] }, { duration: 0.8, ease: CURTAIN });
      await animate(r, { y: ["0%", "-100%"] }, { duration: 1, ease: CURTAIN });
      if (mounted) setDone(true);
    })().catch(reveal);

    return () => {
      mounted = false;
    };
  }, []);

  if (done) return null;

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="preloader fixed inset-x-0 top-0 z-[100] h-dvh items-center justify-center bg-bg will-change-transform"
    >
      {/* Soft Electric Mint light behind the logo, fading in with the mark */}
      <div
        ref={glow}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[46vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 bg-[radial-gradient(closest-side,rgba(94,234,212,0.26),rgba(94,234,212,0.08)_50%,rgba(117,69,255,0.06)_70%,transparent)] blur-2xl"
      />
      <div ref={logo} className="relative flex items-center">
        {/* Mark on its own, cropped to the ribbon */}
        <svg viewBox="0 0 455 326.74" className="block w-auto shrink-0 overflow-visible" style={{ height: LOGO_H }}>
          <g ref={mark} style={{ opacity: 0, transformOrigin: "50% 50%", transformBox: "view-box" }}>
            <path fill="var(--accent)" {...MARK_SEAL} fillRule="evenodd" transform={MARK_TRANSFORM} d={MARK_PATH} />
          </g>
        </svg>
        {/* Wordmark (with the gap before it) in a column that grows from 0 to its full width */}
        <div
          ref={wordBox}
          className="grid grid-cols-[0fr] transition-[grid-template-columns] duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] data-[open]:grid-cols-[1fr]"
        >
          <div className="min-w-0 overflow-hidden">
            <svg viewBox="455 0 1000.29 326.74" className="block w-auto max-w-none" style={{ height: LOGO_H }}>
              <g ref={word} style={{ opacity: 0 }}>
                <path fill="var(--text)" fillRule="evenodd" transform={WORD_TRANSFORM} d={WORD_PATH} />
              </g>
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-[2px] bg-line">
        {/* Violet progress with an Electric Mint leading edge (the gradient scales with the bar, so the tip stays mint) */}
        <div
          ref={bar}
          className="h-full origin-left scale-x-0 bg-[linear-gradient(90deg,var(--accent)_0%,var(--accent)_45%,var(--mint)_100%)] shadow-[0_0_14px_rgba(94,234,212,0.6)]"
        />
      </div>
    </div>
  );
}
