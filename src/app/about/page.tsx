import type { Metadata } from "next";
import { reasons, site } from "@/lib/site";
import { Accent, ButtonLink, CtaBand, Label, PageIntro } from "@/components/ui";

export const metadata: Metadata = {
  title: "About",
  description: "Kodfinity is a software studio with quality assurance at its core.",
};

export default function AboutPage() {
  return (
    <>
      <PageIntro
        label="About"
        title={
          <>
            Code with no limits. <Accent>Quality with no shortcuts.</Accent>
          </>
        }
        text="Kodfinity was founded by a QA engineer. That shapes how we build: testing is part of every step, not something added at the end."
      />

      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-serif text-[7rem] leading-none text-accent sm:text-[10rem]">∞</p>
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">Kod + infinity</p>
        </div>
        <div className="space-y-6 text-lg leading-8 text-text/75 lg:col-span-7">
          <p>
            The name joins <span className="text-text">code</span> and <span className="text-text">infinity</span>.
            We believe software should grow with your business, not hold it back.
          </p>
          <p>
            Our background is finding bugs in other people&apos;s software. Now we build our own, with the same
            attention to detail: roles, data, permissions, reporting, and what happens when the happy path
            breaks.
          </p>
          <p>
            Today we build logistics platforms, commerce systems, AI assistants, business dashboards and desktop
            CAD tools for businesses that want software made for them.
          </p>
          <div className="flex flex-wrap gap-3 pt-4">
            <ButtonLink href="/work">See our work</ButtonLink>
            <ButtonLink href={site.portfolio} variant="ghost">
              Founder portfolio
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <Label>What we value</Label>
          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
            {reasons.map((r) => (
              <div key={r.title} className="bg-bg p-8">
                <h3 className="text-xl font-medium">{r.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
