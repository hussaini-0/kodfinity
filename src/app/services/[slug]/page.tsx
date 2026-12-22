import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { approach, capabilities, services, site } from "@/lib/site";
import { breadcrumbs, jsonLd, pageMetadata } from "@/lib/seo";
import { ButtonLink, CtaBand, headingClass } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { ServiceGlyph } from "@/components/ServiceGlyph";

/** Shorten to `max` characters at a word boundary, ending with an ellipsis, for search descriptions. */
function clip(text: string, max: number) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,.;:]$/, "")}…`;
}

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return pageMetadata({
    path: `/services/${service.slug}`,
    title: service.title,
    description: clip(`${service.short} ${service.intro}`, 158),
  });
}

export default function ServicePage({ params }: PageProps<"/services/[slug]">) {
  // URL data is read inside Suspense so navigation can show the page shell instantly.
  return (
    <Suspense fallback={<section className="min-h-[70vh] border-b border-line" aria-busy="true" />}>
      <ServiceContent params={params} />
    </Suspense>
  );
}

async function ServiceContent({ params }: { params: PageProps<"/services/[slug]">["params"] }) {
  const { slug } = await params;
  const index = services.findIndex((s) => s.slug === slug);
  if (index < 0) notFound();
  const service = services[index];
  const next = services[(index + 1) % services.length];

  const path = `/services/${service.slug}`;
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      serviceType: service.title,
      description: service.short,
      url: `${site.url}${path}`,
      provider: { "@type": "Organization", name: site.name, url: site.url },
      areaServed: "Worldwide",
    },
    breadcrumbs([
      ["Services", "/services"],
      [service.title, path],
    ]),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(schema)} />
      {/* Intro */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb" className="rise text-sm text-muted">
              <Link href="/services" className="underline-offset-4 hover:text-text hover:underline">
                Services
              </Link>
              <span className="mx-2" aria-hidden="true">
                /
              </span>
              <span aria-current="page">{service.title}</span>
            </nav>
            <h1 className="rise mt-6 text-5xl font-medium leading-[0.98] tracking-[-0.045em] text-balance [animation-delay:60ms] sm:text-7xl">
              {service.title}
            </h1>
            <p className="rise mt-6 max-w-xl text-xl leading-8 text-text/70 [animation-delay:140ms]">{service.intro}</p>
            <div className="rise mt-8 flex flex-wrap gap-3 [animation-delay:220ms]">
              <ButtonLink href={`/contact?service=${service.slug}`}>Start a Project</ButtonLink>
              <ButtonLink href={`/packages?service=${service.slug}`} variant="ghost">
                See packages
              </ButtonLink>
            </div>
          </div>
          <div className="group rise rounded-3xl border border-line bg-surface p-10 [animation-delay:200ms] lg:col-span-5">
            <ServiceGlyph name={service.glyph} className="mx-auto w-full max-w-[360px]" />
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <h2 className={headingClass}>What you get.</h2>
        </Reveal>
        <div className="mt-10 grid gap-px border-y border-line bg-line md:grid-cols-3">
          {service.outcomes.map((o, i) => (
            <Reveal key={o.title} delay={i * 0.08} className="bg-bg p-7 sm:p-9">
              <span aria-hidden="true" className="mb-4 block h-px w-8 bg-mint" />
              <h3 className="text-xl font-medium tracking-[-0.02em]">{o.title}</h3>
              <p className="mt-3 leading-7 text-muted">{o.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Scope + stack */}
      <section className="border-y border-line bg-surface/40">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2">
          <Reveal>
            <h2 className={headingClass}>What we deliver.</h2>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {service.scope.map((item) => (
                <li key={item} className="flex items-center gap-4 py-4 text-xl tracking-[-0.01em]">
                  <span aria-hidden="true" className="h-px w-4 shrink-0 bg-mint" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className={headingClass}>Typical technology.</h2>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {service.stack.map((t) => (
                <li key={t} className="py-4 text-xl tracking-[-0.01em]">
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-10 max-w-md text-sm leading-6 text-muted">
              Every engagement follows our seven-stage process, from {approach[0].title.toLowerCase()} to{" "}
              {approach[approach.length - 1].title.toLowerCase()}.{" "}
              <Link href="/approach" className="text-text underline decoration-mint underline-offset-4 hover:text-mint">
                See how we work
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      {/* Included capabilities */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <Reveal>
          <h2 className={headingClass}>Included in every project.</h2>
          <p className="mt-4 max-w-xl text-muted">
            These aren&apos;t extras. They&apos;re part of how we deliver every project.
          </p>
        </Reveal>
        <ul className="mt-10 grid gap-px border-y border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {capabilities.map((c, i) => (
            <Reveal key={c.title} delay={(i % 5) * 0.06} className="bg-bg p-6 sm:p-7">
              <li>
                <span aria-hidden="true" className="mb-4 block h-1.5 w-1.5 rounded-full bg-mint" />
                <h3 className="font-medium">{c.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{c.text}</p>
              </li>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Next service */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <Link
          href={`/services/${next.slug}`}
          className="group flex flex-wrap items-end justify-between gap-6 border-b border-line pb-10"
        >
          <div>
            <p className="text-sm text-muted">Next service</p>
            <p className="mt-3 text-3xl font-medium tracking-[-0.035em] transition-colors group-hover:text-text/70 sm:text-5xl">
              {next.title}
            </p>
          </div>
          <span aria-hidden="true" className="text-3xl transition-transform duration-300 group-hover:translate-x-2">
            →
          </span>
        </Link>
      </section>

      <CtaBand />
    </>
  );
}
