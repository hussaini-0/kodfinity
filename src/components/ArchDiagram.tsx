import type { Diagram } from "@/lib/site";

/** A minimal architecture diagram: labelled nodes joined by connectors with data flowing along them. */
export function ArchDiagram({ diagram, className = "" }: { diagram: Diagram; className?: string }) {
  const byId = Object.fromEntries(diagram.nodes.map((n) => [n.id, n]));
  const W = 400;
  const H = 240;
  const nodeW = (label: string) => Math.max(56, label.length * 6.4 + 22);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={className}
      role="img"
      aria-label={diagram.nodes.map((n) => n.label).join(", ")}
    >
      <defs>
        <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.8" className="fill-text/10" />
        </pattern>
      </defs>
      <rect width={W} height={H} fill="url(#dots)" />
      {diagram.edges.map(([a, b]) => {
        const p = byId[a];
        const q = byId[b];
        const mx = (p.x + q.x) / 2;
        const d = `M${p.x} ${p.y} C${mx} ${p.y} ${mx} ${q.y} ${q.x} ${q.y}`;
        return (
          <g key={`${a}-${b}`}>
            <path d={d} fill="none" className="stroke-text/15" strokeWidth={1} />
            <path d={d} fill="none" className="flow stroke-mint/50" strokeWidth={1.4} />
          </g>
        );
      })}
      {diagram.nodes.map((n) => {
        const w = nodeW(n.label);
        return (
          <g key={n.id} transform={`translate(${n.x - w / 2} ${n.y - 14})`}>
            <rect
              width={w}
              height={28}
              rx={6}
              className={n.accent ? "fill-text stroke-text" : "fill-surface stroke-text/20"}
              strokeWidth={1}
            />
            <text
              x={w / 2}
              y={18}
              textAnchor="middle"
              className={`font-mono text-[10px] ${n.accent ? "fill-bg" : "fill-text/80"}`}
            >
              {n.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
