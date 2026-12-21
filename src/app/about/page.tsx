import type { Metadata } from "next";
import { about, reasons } from "@/lib/site";
import { CtaBand, Label, PageIntro } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { LogoMark } from "@/components/Logo";

export const metadata: Metadata = {
  title: "About Us",
  description: about.intro,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageIntro
        label="About Us"
        title={
          <>
            Complex ideas,
            <br />
            engineered to <span className="text-accent">last.</span>
          </>
        }
        text={about.intro}
      />

      {/* Mission & vision */}
      <section className="mx-auto grid max-w-7xl gap-px px-5 py-20 sm:px-8 sm:py-28 md:grid-cols-2">
        {[
          { label: "Mission", text: about.mission },
          { label: "Vision", text: about.vision },
        ].map((b, i) => (
          <Reveal key={b.label} delay={i * 0.08} className={`py-6 md:py-0 ${i === 0 ? "md:border-r md:border-line md:pr-12" : "md:pl-12"}`}>
            <Label>{b.label}</Label>
            <p className="mt-6 text-2xl leading-[1.4] tracking-[-0.02em] text-text/90 sm:text-3xl">{b.text}</p>
          </Reveal>
        ))}
      </section>

      {/* Philosophy */}
      <section className="border-y border-line bg-surface/40">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <Label>Engineering philosophy</Label>
            <LogoMark className="mt-10 hidden h-24 w-auto opacity-90 lg:block" />
          </Reveal>
          <ol className="divide-y divide-line border-y border-line lg:col-span-8">
            {about.philosophy.map((p, i) => (
              <li key={p.title}>
                <Reveal delay={i * 0.05} className="grid gap-3 py-8 sm:grid-cols-[60px_1fr_1.3fr] sm:gap-8">
                  <span className="font-mono text-[11px] text-accent-ink sm:pt-2">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="text-2xl font-medium tracking-[-0.025em]">{p.title}</h2>
                  <p className="leading-7 text-muted">{p.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Commitments */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <Label>What we commit to</Label>
        </Reveal>
        <div className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={(i % 3) * 0.06}>
              <h3 className="text-xl font-medium tracking-[-0.02em]">{r.title}</h3>
              <p className="mt-2 leading-7 text-muted">{r.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
