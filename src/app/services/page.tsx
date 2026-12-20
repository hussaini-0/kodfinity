import type { Metadata } from "next";
import { services } from "@/lib/site";
import { Accent, CtaBand, PageIntro } from "@/components/ui";

export const metadata: Metadata = {
  title: "Services",
  description: "Custom software, web applications, CAD and 3D configurators, QA and testing, automation and support from Kodfinity.",
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        label="Services"
        title={
          <>
            Everything you need to build and <Accent>run</Accent> your software.
          </>
        }
        text="Pick one service or combine several. Every project is scoped around your business, your users and your budget."
      />
      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
        {services.map((s, i) => (
          <article
            id={s.slug}
            key={s.slug}
            className="grid scroll-mt-28 gap-8 border-b border-line py-14 last:border-b-0 lg:grid-cols-12"
          >
            <span className="font-serif text-6xl italic text-accent lg:col-span-1">{i + 1}</span>
            <div className="lg:col-span-6">
              <h2 className="text-3xl font-medium tracking-[-0.03em] sm:text-4xl">{s.title}</h2>
              <p className="mt-4 max-w-xl text-lg leading-8 text-text/70">{s.detail}</p>
            </div>
            <ul className="space-y-3 self-center lg:col-span-5">
              {s.points.map((p) => (
                <li key={p} className="flex items-start gap-3 rounded-xl border border-line bg-surface px-5 py-4 text-sm">
                  <span className="font-mono text-accent">→</span>
                  {p}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>
      <CtaBand />
    </>
  );
}
