import type { ReactNode } from "react";
import type { GlyphKey } from "@/lib/site";

/**
 * Service illustrations: hand-built 2.5D scenes (dark metallic surfaces, fine borders,
 * a restrained violet accent, with
 * small Electric Mint touches for live states and connections). Plain SVG, so they stay sharp and cost almost nothing to load.
 * Shared gradients live once in <GlyphDefs />, rendered in the root layout.
 * Parts lift slightly when the parent `.group` is hovered.
 */

const ID = "kfg";
const url = (name: string) => `url(#${ID}-${name})`;
const lift = "transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)]";

const C = {
  thick: "#0a0a0e",
  rim: "#2a2a34",
  ui: "#24242e",
  uiHi: "#34343f",
  uiLo: "#1b1b23",
  violet: "#7545ff",
  mint: "#5eead4",
};

/** Gradients shared by every illustration. Rendered once in the layout (kept out of view, not display:none). */
export function GlyphDefs() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="pointer-events-none absolute h-0 w-0 overflow-hidden">
      <defs>
        <linearGradient id={`${ID}-metal`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2d2d38" />
          <stop offset="1" stopColor="#17171e" />
        </linearGradient>
        <linearGradient id={`${ID}-edge`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5a5a6c" />
          <stop offset="0.5" stopColor="#30303b" />
          <stop offset="1" stopColor="#22222a" />
        </linearGradient>
        <linearGradient id={`${ID}-screen`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#14141b" />
          <stop offset="1" stopColor="#0c0c11" />
        </linearGradient>
        <linearGradient id={`${ID}-violet`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8d6bff" />
          <stop offset="1" stopColor="#5a2fe6" />
        </linearGradient>
        <linearGradient id={`${ID}-area`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7545ff" stopOpacity="0.32" />
          <stop offset="1" stopColor="#7545ff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${ID}-shadow`}>
          <stop offset="0" stopColor="#000" stopOpacity="0.6" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${ID}-mint-glow`}>
          <stop offset="0" stopColor="#5eead4" stopOpacity="0.09" />
          <stop offset="1" stopColor="#5eead4" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${ID}-glow`}>
          <stop offset="0" stopColor="#7545ff" stopOpacity="0.18" />
          <stop offset="1" stopColor="#7545ff" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

export function ServiceGlyph({ name, className = "" }: { name: GlyphKey; className?: string }) {
  return (
    <svg viewBox="0 0 320 220" fill="none" className={className} aria-hidden="true">
      {glyphs[name]}
    </svg>
  );
}

/** A metallic slab with visible thickness, the base of every device and card. */
function Slab({ x, y, w, h, r, depth = 5 }: { x: number; y: number; w: number; h: number; r: number; depth?: number }) {
  return (
    <>
      <rect x={x + depth} y={y + depth} width={w} height={h} rx={r} fill={C.thick} />
      <rect x={x} y={y} width={w} height={h} rx={r} fill={url("metal")} stroke={url("edge")} strokeWidth="1" />
    </>
  );
}

function Shadow({ cx, cy, rx, ry }: { cx: number; cy: number; rx: number; ry: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={url("shadow")} />;
}

function Phone({ accent = false }: { accent?: boolean }) {
  return (
    <>
      <Slab x={0} y={0} w={86} h={164} r={17} />
      <rect x={6} y={6} width={74} height={152} rx={12} fill={url("screen")} stroke={C.rim} strokeWidth="0.75" />
      <rect x={33} y={11} width={20} height={5} rx={2.5} fill="#050507" />
      <rect x={13} y={25} width={28} height={4} rx={2} fill={C.uiHi} />
      <circle cx={69} cy={27} r={4} fill={C.ui} />
      {accent ? (
        <>
          <rect x={13} y={37} width={60} height={40} rx={8} fill={url("violet")} />
          <path
            d="M19 68l10-8 9 4 11-12 9 5 9-9"
            stroke="#fff"
            strokeOpacity="0.75"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </>
      ) : (
        <rect x={13} y={37} width={60} height={40} rx={8} fill={C.uiLo} stroke={C.rim} strokeWidth="0.75" />
      )}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={13} y={87 + i * 17} width={11} height={11} rx={3} fill={C.ui} />
          <rect x={29} y={89 + i * 17} width={36 - i * 6} height={3} rx={1.5} fill={C.uiHi} />
          <rect x={29} y={95 + i * 17} width={22} height={2.5} rx={1.25} fill={C.ui} />
        </g>
      ))}
      <path d="M12 140h62" stroke={C.rim} strokeWidth="0.75" />
      {[23, 43, 63].map((cx, i) => (
        <circle key={cx} cx={cx} cy={148} r={2.5} fill={accent && i === 0 ? C.violet : C.uiHi} />
      ))}
    </>
  );
}

function BrowserBar({ w, live = false }: { w: number; live?: boolean }) {
  return (
    <>
      <path d={`M0 18h${w}`} stroke={C.rim} strokeWidth="0.75" />
      {[10, 18, 26].map((cx) => (
        <circle key={cx} cx={cx} cy={9} r={2.2} fill={C.uiHi} />
      ))}
      <rect x={w / 2 - 40} y={5} width={80} height={8} rx={4} fill={C.uiLo} stroke={C.rim} strokeWidth="0.5" />
      {live && <circle cx={w / 2 - 34} cy={9} r={1.6} fill={C.mint} />}
    </>
  );
}

const glyphs: Record<GlyphKey, ReactNode> = {
  mobile: (
    <>
      <ellipse cx="170" cy="120" rx="120" ry="80" fill={url("glow")} />
      <Shadow cx={122} cy={200} rx={58} ry={9} />
      <Shadow cx={205} cy={206} rx={60} ry={9} />
      <g transform="translate(64 34) rotate(-9)">
        <g className={`${lift} group-hover:-translate-y-1`}>
          <Phone />
        </g>
      </g>
      <g transform="translate(160 22) rotate(6)">
        <g className={`${lift} group-hover:-translate-y-2`}>
          <Phone accent />
        </g>
      </g>
    </>
  ),

  web: (
    <>
      <ellipse cx="170" cy="110" rx="140" ry="80" fill={url("glow")} />
      <Shadow cx={160} cy={204} rx={130} ry={10} />
      <g transform="translate(78 14)" opacity="0.55">
        <Slab x={0} y={0} w={220} h={136} r={10} />
        <BrowserBar w={220} />
      </g>
      <g transform="translate(22 48)">
        <g className={`${lift} group-hover:-translate-y-1.5`}>
          <Slab x={0} y={0} w={248} h={150} r={10} />
          <BrowserBar w={248} live />
          <rect x={8} y={25} width={232} height={117} rx={6} fill={url("screen")} stroke={C.rim} strokeWidth="0.5" />
          {/* Sidebar */}
          <path d="M54 25v117" stroke={C.rim} strokeWidth="0.75" />
          <rect x={15} y={33} width={30} height={5} rx={2.5} fill={C.uiHi} />
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x={15}
              y={48 + i * 12}
              width={i === 0 ? 32 : 24}
              height={4}
              rx={2}
              fill={i === 0 ? C.violet : C.ui}
            />
          ))}
          {/* KPI cards */}
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect
                x={62 + i * 60}
                y={33}
                width={52}
                height={26}
                rx={4}
                fill={C.uiLo}
                stroke={C.rim}
                strokeWidth="0.5"
              />
              <rect x={68 + i * 60} y={39} width={20} height={3} rx={1.5} fill={C.ui} />
              <rect x={68 + i * 60} y={46} width={30 - i * 4} height={6} rx={2} fill={C.uiHi} />
            </g>
          ))}
          {/* Chart */}
          <rect x={62} y={65} width={172} height={48} rx={4} fill={C.uiLo} stroke={C.rim} strokeWidth="0.5" />
          <path d="M68 104l22-10 20 4 24-16 22 6 26-14 20-6 26-6V108H68z" fill={url("area")} />
          <path
            d="M68 104l22-10 20 4 24-16 22 6 26-14 20-6 26-6"
            stroke={C.violet}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Table */}
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x={62} y={119 + i * 7} width={60} height={3} rx={1.5} fill={C.ui} />
              <rect x={150} y={119 + i * 7} width={30} height={3} rx={1.5} fill={C.ui} />
              <rect x={204} y={119 + i * 7} width={30} height={3} rx={1.5} fill={C.uiHi} />
            </g>
          ))}
        </g>
      </g>
    </>
  ),

  desktop: (
    <>
      <ellipse cx="160" cy="100" rx="140" ry="80" fill={url("glow")} />
      <Shadow cx={160} cy={208} rx={90} ry={8} />
      {/* Stand */}
      <path d="M146 170h28l6 28h-40z" fill={url("metal")} stroke={url("edge")} strokeWidth="1" />
      <rect x={108} y={196} width={104} height={8} rx={4} fill={url("metal")} stroke={url("edge")} strokeWidth="1" />
      {/* Monitor */}
      <Slab x={26} y={10} w={268} h={164} r={10} />
      <rect x={36} y={20} width={248} height={138} rx={5} fill={url("screen")} stroke={C.rim} strokeWidth="0.5" />
      <rect x={156} y={164} width={8} height={3} rx={1.5} fill={C.uiHi} />
      {/* Toolbar */}
      <path d="M36 32h248" stroke={C.rim} strokeWidth="0.75" />
      {[44, 52, 60].map((cx) => (
        <circle key={cx} cx={cx} cy={26} r={2} fill={C.uiHi} />
      ))}
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={120 + i * 18} y={24} width={12} height={4} rx={2} fill={i === 1 ? C.violet : C.ui} />
      ))}
      {/* Layers panel */}
      <path d="M80 32v126" stroke={C.rim} strokeWidth="0.75" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect
          key={i}
          x={i % 3 === 0 ? 44 : 52}
          y={42 + i * 11}
          width={i % 3 === 0 ? 28 : 20}
          height={3.5}
          rx={1.75}
          fill={C.ui}
        />
      ))}
      {/* Inspector */}
      <path d="M240 32v126" stroke={C.rim} strokeWidth="0.75" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={248} y={44 + i * 20} width={18} height={3} rx={1.5} fill={C.ui} />
          <path d={`M248 ${54 + i * 20}h28`} stroke={C.uiHi} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx={254 + ((i * 7) % 20)} cy={54 + i * 20} r={2.5} fill={i === 1 ? C.violet : "#8a8a98"} />
        </g>
      ))}
      {/* Canvas with an isometric part */}
      <path d="M80 70h160M80 110h160M120 32v126M160 32v126M200 32v126" stroke="#ffffff" strokeOpacity="0.035" />
      <g className={`${lift} group-hover:-translate-y-1.5`}>
        <path d="M160 62l34 18-34 18-34-18z" fill={url("violet")} fillOpacity="0.85" />
        <path d="M126 80v34l34 18V98z" fill="#26262f" stroke={C.uiHi} strokeWidth="0.75" strokeLinejoin="round" />
        <path d="M194 80v34l-34 18V98z" fill="#1c1c24" stroke={C.uiHi} strokeWidth="0.75" strokeLinejoin="round" />
        <path d="M160 62l34 18-34 18-34-18z" stroke="#a389ff" strokeWidth="0.75" strokeLinejoin="round" />
      </g>
      <path d="M118 140h84" stroke={C.mint} strokeOpacity="0.55" strokeWidth="0.75" strokeDasharray="2 3" />
      <path d="M118 137v6M202 137v6" stroke={C.mint} strokeOpacity="0.55" strokeWidth="0.75" />
    </>
  ),

  saas: (
    <>
      <ellipse cx="160" cy="110" rx="140" ry="85" fill={url("glow")} />
      <ellipse cx="176" cy="150" rx="110" ry="60" fill={url("mint-glow")} />
      <Shadow cx={160} cy={206} rx={130} ry={9} />
      {/* Connectors */}
      <g stroke={C.mint} strokeOpacity="0.45" strokeWidth="1" strokeDasharray="3 3">
        <path d="M100 110h20" />
        <path d="M216 80h16" />
        <path d="M168 158v14" />
      </g>
      {[
        [110, 110],
        [224, 80],
        [168, 165],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={2.5} fill={C.mint} />
      ))}
      {/* Subscription plans */}
      <g transform="translate(14 66)">
        <Slab x={0} y={0} w={86} h={92} r={9} depth={4} />
        <rect x={10} y={10} width={34} height={4} rx={2} fill={C.uiHi} />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect
              x={8}
              y={22 + i * 22}
              width={70}
              height={17}
              rx={5}
              fill={i === 1 ? "#1f1a33" : C.uiLo}
              stroke={i === 1 ? C.violet : C.rim}
              strokeWidth="0.75"
            />
            <circle cx={18} cy={30.5 + i * 22} r={3.5} stroke={i === 1 ? C.violet : C.uiHi} strokeWidth="1" />
            {i === 1 && <circle cx={18} cy={52.5} r={1.8} fill={C.violet} />}
            <rect x={27} y={29 + i * 22} width={24} height={3} rx={1.5} fill={C.uiHi} />
            <rect x={60} y={29 + i * 22} width={12} height={3} rx={1.5} fill={C.ui} />
          </g>
        ))}
      </g>
      {/* Analytics dashboard */}
      <g transform="translate(120 24)">
        <g className={`${lift} group-hover:-translate-y-1.5`}>
          <Slab x={0} y={0} w={96} h={134} r={10} depth={6} />
          <rect x={10} y={11} width={36} height={4} rx={2} fill={C.uiHi} />
          <circle cx={48} cy={56} r={22} stroke={C.ui} strokeWidth="7" />
          <circle
            cx={48}
            cy={56}
            r={22}
            stroke={url("violet")}
            strokeWidth="7"
            strokeDasharray="88 138"
            transform="rotate(-90 48 56)"
          />
          <rect x={41} y={53} width={14} height={6} rx={2} fill={C.uiHi} />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={i}
              x={14 + i * 14}
              y={122 - [18, 26, 20, 34, 28][i]}
              width={8}
              height={[18, 26, 20, 34, 28][i]}
              rx={2}
              fill={i === 3 ? C.violet : C.ui}
            />
          ))}
        </g>
      </g>
      {/* Modules */}
      <g transform="translate(232 40)">
        <Slab x={0} y={0} w={76} h={80} r={9} depth={4} />
        {[0, 1, 2, 3].map((i) => (
          <rect
            key={i}
            x={9 + (i % 2) * 31}
            y={10 + Math.floor(i / 2) * 31}
            width={27}
            height={27}
            rx={6}
            fill={i === 0 ? url("violet") : C.uiLo}
            stroke={i === 0 ? "none" : C.rim}
            strokeWidth="0.75"
          />
        ))}
      </g>
      {/* Team */}
      <g transform="translate(124 172)">
        <Slab x={0} y={0} w={92} h={30} r={8} depth={3} />
        {[0, 1, 2, 3].map((i) => (
          <circle
            key={i}
            cx={18 + i * 13}
            cy={15}
            r={6}
            fill={i === 0 ? "#3d3d4a" : C.ui}
            stroke="#17171e"
            strokeWidth="1.5"
          />
        ))}
        <rect x={66} y={13} width={16} height={4} rx={2} fill={C.uiHi} />
      </g>
    </>
  ),

  gtm: (
    <>
      <ellipse cx="200" cy="90" rx="130" ry="80" fill={url("glow")} />
      <Shadow cx={160} cy={206} rx={135} ry={9} />
      <Slab x={16} y={14} w={284} h={180} r={12} depth={6} />
      {/* Grid */}
      <path d="M30 54h256M30 94h256M30 134h256M30 174h256" stroke="#ffffff" strokeOpacity="0.04" />
      <path d="M86 26v158M146 26v158M206 26v158M266 26v158" stroke="#ffffff" strokeOpacity="0.03" />
      {/* Positioning target */}
      {[34, 23, 12].map((r) => (
        <circle key={r} cx={76} cy={146} r={r} stroke={r === 12 ? "#6a6a7a" : "#3a3a48"} strokeWidth="1" />
      ))}
      <circle cx={76} cy={146} r={4.5} fill={C.violet} />
      {/* Acquisition bars */}
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={196 + i * 22} y={180 - (i + 1) * 13} width={13} height={(i + 1) * 13} rx={2} fill={C.ui} />
      ))}
      {/* Growth path */}
      <path d="M84 140c34-8 46-34 76-44s44-26 64-44 36-16 54-22V180H84z" fill={url("area")} opacity="0.6" />
      <g className={`${lift} group-hover:-translate-y-1`}>
        <path
          d="M84 140c34-8 46-34 76-44s44-26 64-44 36-16 54-22"
          stroke={url("violet")}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path d="M268 27l12 3-6 10" stroke="#a389ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* Launch milestones */}
      {[
        [120, 124],
        [176, 88],
        [226, 50],
      ].map(([cx, cy]) => (
        <g key={cx}>
          <path d={`M${cx} ${cy - 6}v-20`} stroke="#6a6a7a" strokeWidth="1" />
          <path d={`M${cx} ${cy - 26}h12l-3 4 3 4h-12z`} fill={C.uiHi} />
          <circle cx={cx} cy={cy} r={4} fill="#101014" stroke={cx === 120 ? C.mint : "#8a8a98"} strokeWidth="1" />
          {cx === 120 && <circle cx={cx} cy={cy} r={1.6} fill={C.mint} />}
        </g>
      ))}
    </>
  ),
};
