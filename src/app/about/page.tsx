import type { Metadata } from "next";
import { reasons, site } from "@/lib/site";
import { ButtonLink, CtaBand, Eyebrow, PageIntro } from "@/components/ui";

export const metadata: Metadata = {
  title: "About",
  description: "Kodfinity is a software company with quality assurance at its core.",
};

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About"
        title="A software company that started with quality."
        text="Kodfinity was founded by a QA engineer. That shapes how we build: testing is part of every step, not something added at the end."
      />

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <Eyebrow>Our story</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink">
            Code with no limits. Quality with no shortcuts.
          </h2>
        </div>
        <div className="space-y-5 leading-7 text-muted">
          <p>
            The name Kodfinity joins <span className="text-ink">code</span> and{" "}
            <span className="text-ink">infinity</span>. We believe software should grow with your business,
            not hold it back.
          </p>
          <p>
            Our background is finding bugs in other people&apos;s software. Now we build our own, with the
            same attention to detail. Every project gets clear planning, steady communication and
            careful testing before it reaches you.
          </p>
          <p>
            Today we build custom software, web applications and engineering tools like Frame Designer for
            businesses that want software made for them, not adapted from something else.
          </p>
          <div className="pt-2">
            <ButtonLink href={site.portfolio} variant="secondary">
              See the founder&apos;s portfolio ↗
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-card">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <Eyebrow>What we value</Eyebrow>
          <div className="mt-8 grid gap-8 sm:grid-cols-3">
            {reasons.map((r) => (
              <div key={r.title} className="border-t-2 border-accent pt-5">
                <h3 className="font-semibold text-ink">{r.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
