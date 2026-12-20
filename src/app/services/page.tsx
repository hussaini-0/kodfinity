import type { Metadata } from "next";
import { services } from "@/lib/site";
import { CtaBand, PageIntro } from "@/components/ui";

export const metadata: Metadata = {
  title: "Services",
  description: "Custom software, web applications, CAD tools, QA and testing, automation and support from Kodfinity.",
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Services"
        title="Everything you need to build and run your software."
        text="Pick one service or combine several. Every project is scoped around your business and your budget."
      />
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="divide-y divide-line border-y border-line">
          {services.map((s, i) => (
            <article id={s.slug} key={s.slug} className="grid scroll-mt-24 gap-6 py-12 md:grid-cols-[80px_1fr_1fr]">
              <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-ink">{s.title}</h2>
                <p className="mt-3 leading-7 text-muted">{s.detail}</p>
              </div>
              <ul className="space-y-3 self-center">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 rounded-lg border border-line bg-card px-4 py-3 text-sm text-ink">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
