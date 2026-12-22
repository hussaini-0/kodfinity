import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { about, reasons } from "@/lib/site";
import { CtaBand, PageIntro, headingClass } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { LogoMark } from "@/components/Logo";

export const metadata: Metadata = pageMetadata({
  path: "/about",
  title: "About Us",
  description: about.intro,
});

export default function AboutPage() {
  return (
    <>
      <PageIntro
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
          <Reveal
            key={b.label}
            delay={i * 0.08}
            className={`py-6 md:py-0 ${i === 0 ? "md:border-r md:border-line md:pr-12" : "md:pl-12"}`}
          >
            <h2 className="font-medium">{b.label}</h2>
            <p className="mt-3 text-xl leading-8 tracking-[-0.01em] text-text/85">{b.text}</p>
          </Reveal>
        ))}
      </section>

      {/* Philosophy */}
      <section className="border-y border-line bg-surface/40">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 className={headingClass}>How we engineer.</h2>
            <LogoMark className="mt-10 hidden h-24 w-auto opacity-90 lg:block" />
          </Reveal>
          <ol className="divide-y divide-line border-y border-line lg:col-span-8">
            {about.philosophy.map((p, i) => (
              <li key={p.title}>
                <Reveal delay={i * 0.05} className="grid gap-3 py-8 sm:grid-cols-[1fr_1.3fr] sm:gap-8">
                  <h3 className="text-xl font-medium tracking-[-0.02em]">{p.title}</h3>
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
          <h2 className={headingClass}>What we commit to.</h2>
        </Reveal>
        <div className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={(i % 3) * 0.06}>
              <span aria-hidden="true" className="mb-4 block h-px w-8 bg-mint" />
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
