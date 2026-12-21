import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { approach, services } from "@/lib/site";
import { ButtonLink, CtaBand, Label, bookingHref } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { ServiceGlyph } from "@/components/ServiceGlyph";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: service.title,
    description: `${service.short} ${service.intro}`.slice(0, 158),
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { title: `${service.title} | Kodfinity`, description: service.short },
  };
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

  return (
    <>
      {/* Intro */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="grid-lines absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb" className="rise font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              <Link href="/services" className="hover:text-text">
                Services
              </Link>
              <span className="mx-2">/</span>
              <span className="text-accent-ink">{String(index + 1).padStart(2, "0")}</span>
            </nav>
            <h1 className="rise mt-7 text-5xl font-medium leading-[0.98] tracking-[-0.045em] text-balance [animation-delay:60ms] sm:text-7xl">
              {service.title}
            </h1>
            <p className="rise mt-8 max-w-xl text-lg leading-8 text-text/70 [animation-delay:140ms]">{service.intro}</p>
            <div className="rise mt-10 flex flex-wrap gap-3 [animation-delay:220ms]">
              <ButtonLink href={`/contact?service=${service.slug}`}>Start a Project</ButtonLink>
              <ButtonLink href={bookingHref()} variant="ghost">
                Book a consultation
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
          <Label>What you get</Label>
        </Reveal>
        <div className="mt-10 grid gap-px border-y border-line bg-line md:grid-cols-3">
          {service.outcomes.map((o, i) => (
            <Reveal key={o.title} delay={i * 0.08} className="bg-bg p-7 sm:p-9">
              <span className="font-mono text-[11px] text-accent-ink">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="mt-8 text-2xl font-medium tracking-[-0.025em]">{o.title}</h2>
              <p className="mt-3 leading-7 text-muted">{o.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Scope + stack */}
      <section className="border-y border-line bg-surface/40">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2">
          <Reveal>
            <Label>What we deliver</Label>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {service.scope.map((item) => (
                <li key={item} className="flex items-center justify-between gap-4 py-4 text-lg tracking-[-0.01em]">
                  {item}
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08}>
            <Label>Typical technology</Label>
            <div className="mt-8 flex flex-wrap gap-2">
              {service.stack.map((t) => (
                <span key={t} className="rounded-full border border-line px-4 py-2 text-sm text-text/85">
                  {t}
                </span>
              ))}
            </div>
            <p className="mt-10 max-w-md text-sm leading-6 text-muted">
              Every engagement follows our seven-stage process, from {approach[0].title.toLowerCase()} to{" "}
              {approach[approach.length - 1].title.toLowerCase()}.{" "}
              <Link href="/approach" className="text-text underline underline-offset-4 hover:text-accent-ink">
                See how we work
              </Link>
            </p>
          </Reveal>
        </div>
      </section>

      {/* Next service */}
      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <Link href={`/services/${next.slug}`} className="group flex flex-wrap items-end justify-between gap-6 border-b border-line pb-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Next service</p>
            <p className="mt-4 text-4xl font-medium tracking-[-0.035em] transition-colors group-hover:text-accent-ink sm:text-6xl">
              {next.title}
            </p>
          </div>
          <span aria-hidden="true" className="text-4xl transition-transform duration-300 group-hover:translate-x-2">
            →
          </span>
        </Link>
      </section>

      <CtaBand />
    </>
  );
}
