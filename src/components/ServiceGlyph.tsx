import type { ReactNode } from "react";
import type { GlyphKey } from "@/lib/site";

/**
 * Minimal line drawings, one per service. Neutral lines with a single violet element.
 * Parts move slightly when the parent `.group` is hovered.
 */
const S = "stroke-current text-text/25";
const A = "stroke-accent";
const move = "transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)]";

export function ServiceGlyph({ name, className = "" }: { name: GlyphKey; className?: string }) {
  return (
    <svg viewBox="0 0 200 140" fill="none" strokeWidth={1.25} className={className} aria-hidden="true">
      {glyphs[name]}
    </svg>
  );
}

const glyphs: Record<GlyphKey, ReactNode> = {
  web: (
    <>
      <rect x="20" y="18" width="160" height="104" rx="8" className={S} />
      <path d="M20 36h160" className={S} />
      <circle cx="32" cy="27" r="2.5" className={S} />
      <circle cx="42" cy="27" r="2.5" className={S} />
      <rect x="34" y="50" width="62" height="56" rx="4" className={`${A} ${move} group-hover:-translate-y-1`} />
      <path d="M108 54h56M108 66h44M108 78h50" className={`${S} ${move} group-hover:translate-x-1`} />
      <rect x="108" y="90" width="30" height="14" rx="7" className={A} />
    </>
  ),
  mobile: (
    <>
      <rect x="58" y="10" width="56" height="120" rx="12" className={S} />
      <path d="M78 18h16" className={S} />
      <rect x="66" y="32" width="40" height="26" rx="4" className={`${A} ${move} group-hover:-translate-y-1`} />
      <path d="M66 70h40M66 80h28M66 90h34" className={S} />
      <rect x="122" y="30" width="44" height="92" rx="10" className={`${S} ${move} group-hover:translate-x-2`} />
      <rect x="130" y="46" width="28" height="18" rx="3" className={`${S} ${move} group-hover:translate-x-2`} />
    </>
  ),
  custom: (
    <>
      <rect x="24" y="22" width="44" height="44" rx="6" className={S} />
      <rect x="78" y="22" width="44" height="44" rx="6" className={`${A} ${move} group-hover:translate-x-1 group-hover:translate-y-1`} />
      <rect x="132" y="22" width="44" height="44" rx="6" className={S} />
      <rect x="24" y="76" width="98" height="44" rx="6" className={S} />
      <rect x="132" y="76" width="44" height="44" rx="6" className={`${S} ${move} group-hover:-translate-y-1`} />
      <path d="M68 44h10M122 44h10M100 66v10M154 66v10" className={A} />
    </>
  ),
  ai: (
    <>
      {[
        [40, 30], [40, 70], [40, 110],
        [100, 50], [100, 90],
        [160, 70],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === 5 ? 9 : 6} className={i === 5 ? A : S} />
      ))}
      <path
        d="M46 30L94 50M46 30L94 90M46 70L94 50M46 70L94 90M46 110L94 50M46 110L94 90M106 50L151 70M106 90L151 70"
        className={`${S} flow`}
      />
    </>
  ),
  design: (
    <>
      <path d="M20 35h160M20 70h160M20 105h160M55 15v110M100 15v110M145 15v110" className="stroke-current text-text/10" />
      <path d="M30 110C60 110 70 30 100 30S150 70 170 50" className={A} />
      <rect x="96" y="26" width="8" height="8" className={`${S} fill-bg`} />
      <path
        d="M132 82l18 36 5-14 14-5z"
        className={`stroke-current text-text/60 fill-bg ${move} group-hover:-translate-x-3 group-hover:-translate-y-2`}
        strokeLinejoin="round"
      />
    </>
  ),
  cloud: (
    <>
      <path d="M100 18l70 26-70 26-70-26z" className={`${A} ${move} group-hover:-translate-y-2`} strokeLinejoin="round" />
      <path d="M30 70l70 26 70-26" className={S} strokeLinejoin="round" />
      <path d="M30 96l70 26 70-26" className={`${S} ${move} group-hover:translate-y-1`} strokeLinejoin="round" />
    </>
  ),
  qa: (
    <>
      {[30, 62, 94].map((y, i) => (
        <g key={y}>
          <rect x="30" y={y} width="20" height="20" rx="4" className={i === 2 ? S : A} />
          {i < 2 && <path d={`M35 ${y + 10}l4 4 7-8`} className={A} />}
          <path d={`M62 ${y + 10}h${i === 1 ? 70 : 96}`} className={S} />
        </g>
      ))}
      <circle cx="150" cy="104" r="16" className={`${S} ${move} group-hover:-translate-x-2 group-hover:-translate-y-2`} />
      <path d="M161 115l12 12" className={`${S} ${move} group-hover:-translate-x-2 group-hover:-translate-y-2`} />
    </>
  ),
};
