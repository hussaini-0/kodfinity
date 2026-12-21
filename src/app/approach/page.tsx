import type { Metadata } from "next";
import { CtaBand, PageIntro, headingClass } from "@/components/ui";
import { Lifecycle } from "@/components/Lifecycle";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Our Approach",
  description:
    "How Kodfinity works: discovery, strategy, design, development, quality assurance, launch and continuous support, with a clear output at every stage.",
  alternates: { canonical: "/approach" },
};

const principles = [
  { title: "Working software, early", text: "You see real progress within the first iterations, not at the end of the project." },
  { title: "One accountable team", text: "Design, engineering and QA work together, so nothing falls between handovers." },
  { title: "Decisions in the open", text: "Trade-offs, risks and estimates are shared openly so you can decide with full context." },
];

export default function ApproachPage() {
  return (
    <>
      <PageIntro
        title={
          <>
            A transparent process,
            <br />
            from idea to <span className="text-accent">impact.</span>
          </>
        }
        text="Seven stages, each with a clear purpose and a tangible output. You stay informed and in control from the first conversation to long after launch."
      />
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <Lifecycle detailed />
      </section>
      <section className="border-y border-line bg-surface/40">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <Reveal>
            <h2 className={headingClass}>Principles we work by.</h2>
          </Reveal>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08} className="border-t border-line pt-6">
                <h3 className="text-xl font-medium tracking-[-0.02em]">{p.title}</h3>
                <p className="mt-3 leading-7 text-muted">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
