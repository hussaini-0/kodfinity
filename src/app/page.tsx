import { about, audiences, buildLaunch, capabilities, reasons, site, stack } from "@/lib/site";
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
          <Label className="rise">Mobile · Web · Desktop · SaaS · Go-to-market</Label>
          <h1 className="rise mt-7 text-[3rem] font-medium leading-[0.95] tracking-[-0.05em] [animation-delay:80ms] sm:text-[5rem] lg:text-[5.8rem]">
            Software that <Accent>holds up</Accent> in the real world.
          </h1>
          <p className="rise mt-7 max-w-xl text-base leading-7 text-text/70 [animation-delay:180ms] sm:text-lg sm:leading-8">
            Kodfinity helps startups and businesses turn ideas into scalable digital products, and bring them to market.
            From concept to code. From code to market.
          </p>
          <div className="rise mt-9 flex flex-wrap justify-center gap-3 [animation-delay:260ms]">
            <ButtonLink href="#services">Explore Our Services</ButtonLink>
            <ButtonLink href="/contact" variant="ghost">
              Start a Project
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* Who we work with */}
      <section className={`${wrap} py-24 sm:py-32`}>
        <SectionHead
          title="Ideas into products. Products into market."
          lead="Kodfinity is a product engineering and launch partner for startups and businesses, from the first idea to the first customers and beyond."
          className="mb-14"
        />
        <ul className="grid gap-px border-y border-line bg-line md:grid-cols-3">
          {audiences.map((item, i) => (
            <li key={item.title} className="bg-bg">
              <Reveal delay={i * 0.08} className="h-full p-7 sm:p-9">
                <h3 className="text-xl font-medium tracking-[-0.02em]">{item.title}</h3>
                <p className="mt-3 leading-7 text-muted">{item.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      {/* Build and launch */}
      <section className="border-y border-line bg-surface/40">
        <div className={`${wrap} grid gap-12 py-24 sm:py-32 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20`}>
          <div>
            <SectionHead
              title={site.positioning}
              lead="Most studios hand over the code and stop. We plan, build and test your product, then help you take it to market."
            />
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/approach">How we work</ButtonLink>
              <ButtonLink href="/packages" variant="ghost">
                See packages
              </ButtonLink>
            </div>
          </div>
          <ol className="divide-y divide-line border-y border-line">
            {buildLaunch.map((step, i) => (
              <li key={step.title}>
                <Reveal delay={i * 0.08} className="py-7 sm:py-8">
                  <h3 className="text-xl font-medium tracking-[-0.02em]">{step.title}</h3>
                  <p className="mt-3 leading-7 text-muted">{step.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Services */}
      <section id="services" className={`${wrap} scroll-mt-24 py-24 sm:py-32`}>
        <SectionHead
          title="Five services. One team, from build to launch."
          lead="Mobile, web, desktop and SaaS development, with go-to-market services to launch and grow what we build."
          className="mb-14"
        />
        <ServicesBento />
        <Reveal className="mt-14 grid gap-8 border-t border-line pt-10 lg:grid-cols-[0.8fr_2.2fr] lg:gap-20">
          <h3 className="text-xl font-medium tracking-[-0.02em]">Included in every project</h3>
          <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((c) => (
              <li key={c.title}>
                <p className="flex items-center gap-2.5 font-medium">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-mint" />
                  {c.title}
                </p>
                <p className="mt-1 text-sm leading-6 text-muted">{c.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Why Kodfinity */}
      <section className={`${wrap} py-24 sm:py-32`}>
        <SectionHead title="What you can expect from working with us." className="mb-14" />
        <ol className="grid gap-px border-y border-line bg-line md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <li key={r.title} className="bg-bg">
              <Reveal delay={(i % 3) * 0.08} className="group h-full p-7 sm:p-9">
                <span aria-hidden="true" className="mb-4 block h-px w-8 bg-mint" />
                <h3 className="text-xl font-medium tracking-[-0.02em]">{r.title}</h3>
                <p className="mt-3 leading-7 text-muted">{r.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* Our approach */}
      <section className="border-y border-line bg-surface/40">
        <div className={`${wrap} py-24 sm:py-32`}>
          <SectionHead
            title="A clear process, with you in the loop at every stage."
            lead="Each stage has a defined purpose and a tangible output, so you always know where the project stands."
            className="mb-16"
          />
          <Lifecycle />
        </div>
      </section>

      {/* Engineering expertise */}
      <section className={`${wrap} py-24 sm:py-32`}>
        <SectionHead
          title="The technical depth behind every product we deliver."
          lead="Capabilities we bring to every engagement, shown as the architectures we design."
          className="mb-14"
        />
        <Expertise />
      </section>

      {/* Technology stack */}
      <section className="border-y border-line">
        <div className={`${wrap} grid gap-12 py-24 sm:py-32 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20`}>
          <SectionHead
            title="Proven tools, chosen for the job."
            lead="We select technology for reliability and long-term maintainability, not trends."
          />
          <Reveal>
            <dl className="divide-y divide-line border-y border-line">
              {stack.map((g) => (
                <div key={g.group} className="grid gap-3 py-6 sm:grid-cols-[200px_1fr] sm:gap-8">
                  <dt className="font-mono text-xs uppercase tracking-[0.18em] text-mint sm:pt-1.5">{g.group}</dt>
                  <dd className="flex flex-wrap gap-x-6 gap-y-2 text-text/85">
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

      {/* About */}
      <section className="border-y border-line bg-surface/40">
        <div className={`${wrap} grid gap-12 py-24 sm:py-32 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <SectionHead title={about.intro} />
            <ButtonLink href="/about" variant="ghost" className="mt-10">
              More about Kodfinity
            </ButtonLink>
          </div>
          <div className="grid gap-10 lg:col-span-6 lg:col-start-7">
            <Reveal>
              <h3 className="font-medium">Mission</h3>
              <p className="mt-2 text-xl leading-8 tracking-[-0.01em] text-text/85">{about.mission}</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h3 className="font-medium">Vision</h3>
              <p className="mt-2 text-xl leading-8 tracking-[-0.01em] text-text/85">{about.vision}</p>
            </Reveal>
            <Reveal delay={0.16}>
              <h3 className="font-medium">Engineering philosophy</h3>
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

      {/* Contact */}
      <section id="contact" className={`${wrap} scroll-mt-24 py-24 sm:py-32`} aria-label={`Contact ${site.name}`}>
        <ContactBlock />
      </section>
    </>
  );
}
