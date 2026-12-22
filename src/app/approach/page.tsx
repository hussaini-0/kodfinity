import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { CtaBand, PageIntro, headingClass } from "@/components/ui";
import { Lifecycle } from "@/components/Lifecycle";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = pageMetadata({
  path: "/approach",
  title: "Our Approach",
  description:
    "How Kodfinity takes products from idea to market: discovery, strategy, design, development, testing, launch and growth, with a clear output at every stage.",
});

const principles = [
  {
    title: "Working software, early",
    text: "You see real progress within the first iterations, not at the end of the project.",
  },
  {
    title: "One team, idea to market",
    text: "Product, design, engineering, testing and go-to-market work together, so nothing falls between handovers.",
  },
  {
    title: "Decisions in the open",
    text: "Trade-offs, risks and estimates are shared openly so you can decide with full context.",
  },
];

export default function ApproachPage() {
  return (
    <>
      <PageIntro
        title={
          <>
            From concept to code.
            <br />
            From code to <span className="text-accent">market.</span>
          </>
        }
        text="Seven stages take your product from first idea to launch and growth. Each has a clear purpose and a tangible output, and you stay in control throughout."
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
