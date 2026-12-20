import Link from "next/link";
import { process, services } from "@/lib/site";
import { featuredProjects, moreProjects } from "@/lib/projects";
import { Accent, ButtonLink, CtaBand, Label } from "@/components/ui";
import { FeaturedProject } from "@/components/Work";
import { Infinity3D } from "@/components/Infinity3D";

const stack = [
  "Next.js",
  "React",
  "Flutter",
  "NestJS",
  "Node.js",
  "PostgreSQL",
  "Prisma",
  "Electron",
  "Three.js",
  "OpenAI",
  "WhatsApp API",
  "Firebase",
];

const checklist = [
  "Workflow mapped with the people who use it",
  "Roles, permissions and data rules checked",
  "Edge cases and failure paths tested",
  "Smoke-tested on every release",
  "Handover notes your team can follow",
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="grain relative overflow-hidden border-b border-line">
        <div className="grid-lines absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-12 lg:pb-28">
          <div className="lg:col-span-7">
            <Label className="rise">Software studio · Web · Mobile · Desktop · AI</Label>
            <h1 className="rise mt-8 text-[3.4rem] font-medium leading-[0.95] tracking-[-0.05em] [animation-delay:80ms] sm:text-[5.5rem] lg:text-[6.4rem]">
              Software that <Accent>holds up</Accent> in the real world.
            </h1>
            <p className="rise mt-8 max-w-xl text-lg leading-8 text-text/70 [animation-delay:180ms]">
              Kodfinity designs, builds and tests products for businesses with real operations: logistics,
              commerce, clinics, gyms, manufacturers and more. QA isn&apos;t a final step here. It&apos;s
              where we started.
            </p>
            <div className="rise mt-10 flex flex-wrap gap-3 [animation-delay:260ms]">
              <ButtonLink href="/work">See our work</ButtonLink>
              <ButtonLink href="/contact" variant="ghost">
                Start a project
              </ButtonLink>
            </div>
          </div>
          <div className="rise lg:col-span-5 [animation-delay:300ms]">
            <Infinity3D />
          </div>
        </div>
      </section>

      {/* Stack marquee */}
      <section className="overflow-hidden border-b border-line py-5" aria-label="Technologies we use">
        <div className="marquee flex w-max gap-12 whitespace-nowrap font-mono text-sm text-muted">
          {[...stack, ...stack].map((s, i) => (
            <span key={i} className="flex items-center gap-12">
              {s}
              <span className="text-accent">∞</span>
            </span>
          ))}
        </div>
      </section>

      {/* Selected work */}
      <section className="mx-auto max-w-7xl px-5 pt-24 sm:px-8 sm:pt-32">
        <div className="flex flex-wrap items-end justify-between gap-6 pb-12">
          <div>
            <Label>Selected work</Label>
            <h2 className="mt-5 max-w-3xl text-4xl font-medium leading-[1.02] tracking-[-0.04em] sm:text-6xl">
              Built for the parts of a business that <Accent>can&apos;t be vague.</Accent>
            </h2>
          </div>
          <Link href="/work" className="text-sm text-muted hover:text-accent">
            All {featuredProjects.length + moreProjects.length} projects →
          </Link>
        </div>
        {featuredProjects.map((p, i) => (
          <FeaturedProject key={p.slug} project={p} index={i} />
        ))}
        <div className="flex flex-wrap gap-x-8 gap-y-3 border-t border-line py-10 text-sm">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Also shipped</span>
          {moreProjects.map((p) => (
            <Link key={p.slug} href={`/work/${p.slug}`} className="text-text/80 hover:text-accent">
              {p.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Services on paper */}
      <section className="bg-paper text-paper-ink">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-paper-muted">
                <span className="mr-2 inline-block h-1.5 w-1.5 translate-y-[-1px] rounded-full bg-accent" />
                What we do
              </p>
              <h2 className="mt-5 text-4xl font-medium leading-[1.02] tracking-[-0.04em] sm:text-5xl">
                One team from <em className="font-serif font-normal italic">idea</em> to release.
              </h2>
              <Link href="/services" className="mt-8 inline-block text-sm font-medium underline underline-offset-4 hover:text-accent">
                Service details →
              </Link>
            </div>
            <ol className="lg:col-span-8">
              {services.map((s, i) => (
                <li key={s.slug}>
                  <Link
                    href={`/services#${s.slug}`}
                    className="group grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 border-t border-paper-line py-6 transition-colors hover:text-accent"
                  >
                    <span className="font-mono text-xs text-paper-muted">{String(i + 1).padStart(2, "0")}</span>
                    <span>
                      <span className="block text-2xl font-medium tracking-tight sm:text-3xl">{s.title}</span>
                      <span className="mt-1 block text-sm text-paper-muted">{s.short}</span>
                    </span>
                    <span className="text-xl opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100">→</span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* QA checklist */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-2">
        <div>
          <Label>Quality, built in</Label>
          <h2 className="mt-5 text-4xl font-medium leading-[1.02] tracking-[-0.04em] sm:text-6xl">
            Started in QA. <Accent>Still test everything.</Accent>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-8 text-text/70">
            Kodfinity was founded by a QA engineer. Every project goes through the same release checklist, so
            you get software that works the first time you open it.
          </p>
        </div>
        <div className="rounded-2xl border border-line bg-surface font-mono text-sm">
          <div className="flex items-center justify-between border-b border-line px-5 py-3 text-xs text-muted">
            <span>release-checklist</span>
            <span className="text-accent">● running</span>
          </div>
          <ul className="space-y-4 p-6">
            {checklist.map((c, i) => (
              <li key={c} className="rise flex gap-3" style={{ animationDelay: `${400 + i * 220}ms` }}>
                <span className="text-accent">✓</span>
                <span className="text-text/85">{c}</span>
              </li>
            ))}
            <li className="flex gap-3 text-muted">
              <span>$</span>
              <span>
                ready to ship<span className="blink">_</span>
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Process */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
          <Label>How we work</Label>
          <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <li key={p.title} className="bg-bg p-7">
                <span className="font-serif text-5xl italic text-accent">{i + 1}</span>
                <h3 className="mt-6 text-lg font-medium">{p.title}</h3>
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
