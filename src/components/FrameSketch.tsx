// A simple technical drawing of a window frame, used as an illustration.
export function FrameSketch() {
  return (
    <div className="grid-bg rounded-2xl border border-line bg-background p-6">
      <svg viewBox="0 0 400 300" className="h-auto w-full" role="img" aria-label="Window frame drawing">
        <g fill="none" stroke="var(--ink)" strokeWidth="2">
          <rect x="80" y="40" width="240" height="200" />
          <rect x="92" y="52" width="216" height="176" />
          <line x1="200" y1="52" x2="200" y2="228" />
          <rect x="102" y="62" width="88" height="156" strokeWidth="1.2" />
          <rect x="210" y="62" width="88" height="156" strokeWidth="1.2" />
        </g>
        <g stroke="var(--accent)" strokeWidth="1.2" fill="var(--accent)">
          <line x1="80" y1="262" x2="320" y2="262" />
          <line x1="80" y1="256" x2="80" y2="268" />
          <line x1="320" y1="256" x2="320" y2="268" />
          <line x1="342" y1="40" x2="342" y2="240" />
          <line x1="336" y1="40" x2="348" y2="40" />
          <line x1="336" y1="240" x2="348" y2="240" />
        </g>
        <g fontFamily="var(--font-geist-mono)" fontSize="11" fill="var(--accent)">
          <text x="200" y="282" textAnchor="middle">1200 mm</text>
          <text x="356" y="144" transform="rotate(90 356 144)" textAnchor="middle">
            1000 mm
          </text>
        </g>
        <g fontFamily="var(--font-geist-mono)" fontSize="10" fill="var(--muted)">
          <text x="80" y="28">PROFILE A-70</text>
          <text x="320" y="28" textAnchor="end">2 SASHES</text>
        </g>
      </svg>
    </div>
  );
}
