import Link from "next/link";
import { services } from "@/lib/site";
import { Reveal } from "./Reveal";
import { ServiceGlyph } from "./ServiceGlyph";

// Bento placement on a 12-column grid: [column span, featured]
// Bento placement on a 12-column grid: two featured cards, then three.
const layout: Record<string, { span: string; big?: boolean }> = {
  "mobile-app-development": { span: "lg:col-span-6", big: true },
  "web-development": { span: "lg:col-span-6", big: true },
  "desktop-app-development": { span: "lg:col-span-4" },
  "saas-development": { span: "lg:col-span-4" },
  "go-to-market": { span: "lg:col-span-4" },
};

export function ServicesBento() {
  return (
    <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-12">
      {services.map((s, i) => {
        const l = layout[s.slug];
        return (
          <Reveal
            key={s.slug}
            delay={(i % 3) * 0.06}
            className={`bg-bg ${l.span} ${i === services.length - 1 && services.length % 2 ? "sm:col-span-2" : ""}`}
          >
            <Link
              href={`/services/${s.slug}`}
              className={`group relative flex h-full flex-col justify-between gap-8 p-7 transition-colors duration-500 hover:bg-surface sm:p-9 ${
                l.big ? "lg:min-h-[380px] lg:flex-row lg:items-end" : "min-h-[320px]"
              }`}
            >
              <div className={l.big ? "lg:max-w-sm" : ""}>
                <h3 className="text-3xl font-medium tracking-[-0.03em]">{s.title}</h3>
                <p className="mt-3 leading-7 text-muted">{s.short}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm text-text/80 transition-colors group-hover:text-text">
                  Explore service
                  <span
                    aria-hidden="true"
                    className="transition-[transform,color] duration-300 group-hover:translate-x-1 group-hover:text-mint"
                  >
                    →
                  </span>
                </span>
              </div>
              <ServiceGlyph
                name={s.glyph}
                className={`shrink-0 ${l.big ? "w-full max-w-[300px] self-center lg:self-end" : "w-full max-w-[220px] self-end"}`}
              />
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}
