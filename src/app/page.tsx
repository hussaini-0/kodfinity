import { about, reasons, site, stack } from "@/lib/site";
import { Accent, ButtonLink, Label, SectionHead } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { SpaceScene } from "@/components/SpaceScene";
import { ServicesBento } from "@/components/ServicesBento";
import { Lifecycle } from "@/components/Lifecycle";
import { Expertise } from "@/components/Expertise";
import { ContactBlock } from "@/components/ContactBlock";

const wrap = "mx-auto max-w-7xl px-5 sm:px-8";

export default function Home() {
  return (
    <>
      {/* 1. Hero: outer-space particle scene */}
      <section className="relative isolate flex min-h-[max(760px,100svh)] flex-col overflow-hidden border-b border-line bg-[#07070b]">
        <SpaceScene lookY={3.25} distance={13} />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-bg to-transparent" />
        <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-5 pt-14 text-center sm:px-8 sm:pt-16">
          <Label className="rise">Software studio · Web · Mobile · Desktop · AI</Label>
          <h1 className="rise mt-7 text-[3rem] font-medium leading-[0.95] tracking-[-0.05em] [animation-delay:80ms] sm:text-[5rem] lg:text-[5.8rem]">
            Software that <Accent>holds up</Accent> in the real world.
          </h1>
          <p className="rise mt-7 max-w-xl text-base leading-7 text-text/70 [animation-delay:180ms] sm:text-lg sm:leading-8">
            Kodfinity designs, builds and tests products for businesses with real operations: logistics,
            commerce, clinics, gyms, manufacturers and more. QA isn&apos;t a final step here. It&apos;s
            where we started.
          </p>
          <div className="rise mt-9 flex flex-wrap justify-center gap-3 [animation-delay:260ms]">
            <ButtonLink href="#services">Explore Our Services</ButtonLink>
            <ButtonLink href="/contact" variant="ghost">
              Start a project
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* 2. Services */}
      <section id="services" className={`${wrap} scroll-mt-24 py-24 sm:py-32`}>
        <SectionHead
          index="01"
          label="Services"
          title="End-to-end engineering, from first idea to long-term support."
          lead="Seven disciplines under one roof, so strategy, design, development and quality move together."
          className="mb-14"
        />
        <ServicesBento />
      </section>

      {/* 3. Our approach */}
      <section className="border-y border-line bg-surface/40">
        <div className={`${wrap} py-24 sm:py-32`}>
          <SectionHead
            index="02"
            label="Our Approach"
            title="A clear process, with you in the loop at every stage."
            lead="Each stage has a defined purpose and a tangible output, so you always know where the project stands."
            className="mb-16"
          />
          <Lifecycle />
        </div>
      </section>

      {/* 4. Engineering expertise */}
      <section className={`${wrap} py-24 sm:py-32`}>
        <SectionHead
          index="03"
          label="Engineering Expertise"
          title="The technical depth behind every product we deliver."
          lead="Capabilities we bring to every engagement, shown as the architectures we design."
          className="mb-14"
        />
        <Expertise />
      </section>

      {/* 5. Technology stack */}
      <section className="border-y border-line">
        <div className={`${wrap} grid gap-12 py-24 sm:py-32 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20`}>
          <SectionHead
            index="04"
            label="Technology"
            title="Proven tools, chosen for the job."
            lead="We select technology for reliability and long-term maintainability, not trends."
          />
          <Reveal>
            <dl className="divide-y divide-line border-y border-line">
              {stack.map((g) => (
                <div key={g.group} className="grid gap-3 py-6 sm:grid-cols-[200px_1fr] sm:gap-8">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted sm:pt-1">{g.group}</dt>
                  <dd className="flex flex-wrap gap-x-6 gap-y-2 text-lg tracking-[-0.01em] text-text/85">
                    {g.items.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* 6. Why Kodfinity */}
      <section className={`${wrap} py-24 sm:py-32`}>
        <SectionHead index="05" label="Why Kodfinity" title="What you can expect from working with us." className="mb-14" />
        <ol className="grid gap-px border-y border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <li key={r.title} className="bg-bg">
              <Reveal delay={(i % 3) * 0.08} className="group h-full p-7 sm:p-9">
                <span className="font-mono text-[11px] text-accent-ink">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-10 text-2xl font-medium tracking-[-0.025em]">{r.title}</h3>
                <p className="mt-3 leading-7 text-muted">{r.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* 7. About */}
      <section className="border-y border-line bg-surface/40">
        <div className={`${wrap} grid gap-12 py-24 sm:py-32 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <SectionHead index="06" label="About Us" title={about.intro} />
            <ButtonLink href="/about" variant="ghost" className="mt-10">
              More about Kodfinity
            </ButtonLink>
          </div>
          <div className="grid gap-10 lg:col-span-6 lg:col-start-7">
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-ink">Mission</p>
              <p className="mt-3 text-xl leading-8 tracking-[-0.01em] text-text/85">{about.mission}</p>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-ink">Vision</p>
              <p className="mt-3 text-xl leading-8 tracking-[-0.01em] text-text/85">{about.vision}</p>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-ink">Engineering philosophy</p>
              <ul className="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {about.philosophy.map((p) => (
                  <li key={p.title}>
                    <p className="font-medium">{p.title}</p>
                    <p className="mt-1 text-sm leading-6 text-muted">{p.text}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 8. Contact */}
      <section id="contact" className={`${wrap} scroll-mt-24 py-24 sm:py-32`} aria-label={`Contact ${site.name}`}>
        <ContactBlock />
      </section>
    </>
  );
}
