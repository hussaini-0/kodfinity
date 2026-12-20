import Link from "next/link";
import { process, reasons, services, site } from "@/lib/site";
import { ButtonLink, CtaBand, Eyebrow } from "@/components/ui";
import { FrameSketch } from "@/components/FrameSketch";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="grid-bg border-b border-line">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:py-28 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Eyebrow>Software company</Eyebrow>
            <h1 className="mt-5 text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl">
              Software built around how <span className="text-accent">your business</span> works.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted">
              Kodfinity builds custom software, web applications and engineering tools, and tests them
              properly before they reach you.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact">Start a project →</ButtonLink>
              <ButtonLink href="/services" variant="secondary">
                See our services
              </ButtonLink>
            </div>
          </div>
          <div className="rounded-2xl border border-line bg-card p-5 shadow-[0_20px_60px_-30px_rgba(15,23,32,0.35)]">
            <div className="mb-4 flex items-center justify-between font-mono text-xs text-muted">
              <span>kodfinity / project.ts</span>
              <span className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-line" />
                <span className="h-2.5 w-2.5 rounded-full bg-line" />
                <span className="h-2.5 w-2.5 rounded-full bg-accent" />
              </span>
            </div>
            <pre className="overflow-x-auto font-mono text-[13px] leading-6 text-ink">
              <code>
                <span className="text-muted">{"// every project starts here"}</span>
                {"\n"}
                <span className="text-accent">const</span> project = {"{"}
                {"\n"}  fitsYourWorkflow: <span className="text-accent">true</span>,
                {"\n"}  testedBeforeLaunch: <span className="text-accent">true</span>,
                {"\n"}  clearQuote: <span className="text-accent">true</span>,
                {"\n"}  support: <span className="text-[#c2410c]">&quot;after launch too&quot;</span>,
                {"\n"}
                {"}"};
              </code>
            </pre>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>What we do</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Services</h2>
          </div>
          <Link href="/services" className="text-sm font-medium text-accent hover:underline">
            All services →
          </Link>
        </div>
        <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Link
              key={s.slug}
              href={`/services#${s.slug}`}
              className="group bg-card p-7 transition hover:bg-background"
            >
              <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-lg font-semibold text-ink group-hover:text-accent">{s.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{s.short}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured product */}
      <section className="border-y border-line bg-card">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-2">
          <div>
            <Eyebrow>Our product</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Frame Designer</h2>
            <p className="mt-4 text-muted">
              A design tool for manufacturers of windows, panels and cabins. We set it up around your own
              profiles, materials and rules, so your team designs faster and makes fewer mistakes.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-ink">
              {["Customised to your product range", "Accurate cut lists and materials", "Built for your team's workflow"].map(
                (t) => (
                  <li key={t} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {t}
                  </li>
                ),
              )}
            </ul>
            <div className="mt-8">
              <ButtonLink href="/frame-designer" variant="secondary">
                Learn about Frame Designer →
              </ButtonLink>
            </div>
          </div>
          <FrameSketch />
        </div>
      </section>

      {/* Why */}
      <section className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
        <Eyebrow>Why {site.name}</Eyebrow>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
          Software that works the first time you open it.
        </h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-3">
          {reasons.map((r) => (
            <div key={r.title} className="border-t-2 border-ink pt-5">
              <h3 className="font-semibold text-ink">{r.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{r.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
          <Eyebrow>How we work</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Simple, clear steps</h2>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <li key={p.title} className="rounded-xl border border-line bg-card p-6">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink font-mono text-xs text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-semibold text-ink">{p.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
