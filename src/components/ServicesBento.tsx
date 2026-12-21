import Link from "next/link";
import { services } from "@/lib/site";
import { Reveal } from "./Reveal";
import { ServiceGlyph } from "./ServiceGlyph";

// Bento placement on a 12-column grid: [column span, featured]
const layout: Record<string, { span: string; big?: boolean }> = {
  "web-development": { span: "lg:col-span-7", big: true },
  "mobile-app-development": { span: "lg:col-span-5" },
  "custom-software-development": { span: "lg:col-span-4" },
  "ai-automation": { span: "lg:col-span-4" },
  "ui-ux-design": { span: "lg:col-span-4" },
  "cloud-devops": { span: "lg:col-span-5" },
  "software-quality-assurance": { span: "lg:col-span-7", big: true },
};

export function ServicesBento() {
  return (
    <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-12">
      {services.map((s, i) => {
        const l = layout[s.slug];
        return (
          <Reveal key={s.slug} delay={(i % 3) * 0.06} className={`bg-bg ${l.span} ${i === services.length - 1 && services.length % 2 ? "sm:col-span-2" : ""}`}>
            <Link
              href={`/services/${s.slug}`}
              className={`group relative flex h-full flex-col justify-between gap-8 p-7 transition-colors duration-500 hover:bg-surface sm:p-9 ${
                l.big ? "lg:min-h-[380px] lg:flex-row lg:items-end" : "min-h-[320px]"
              }`}
            >
              <div className={l.big ? "lg:max-w-sm" : ""}>
                <span className="font-mono text-[11px] text-muted">0{i + 1}</span>
                <h3 className="mt-3 text-2xl font-medium tracking-[-0.025em] sm:text-[1.7rem]">{s.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{s.short}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm text-text/80 transition-colors group-hover:text-accent-ink">
                  Explore service
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </div>
              <ServiceGlyph name={s.glyph} className={`shrink-0 ${l.big ? "w-full max-w-[300px] self-center lg:self-end" : "w-full max-w-[220px] self-end"}`} />
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}
