import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/lib/projects";
import { ButtonLink, CtaBand, Label } from "@/components/ui";
import { ProjectVisual } from "@/components/ProjectVisual";
import { Stack } from "@/components/Work";

// Every project page is prerendered from the list below, so the param shell check is not needed.
export const instant = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return { title: project.name, description: project.summary };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="grid-lines absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-16 sm:px-8 sm:pt-24">
          <Link href="/work" className="font-mono text-xs text-muted hover:text-accent">
            ← All work
          </Link>
          <div className="mt-10">
            <Label>{project.category}</Label>
          </div>
          <h1 className="rise mt-6 text-6xl font-medium leading-[0.95] tracking-[-0.045em] sm:text-8xl">{project.name}</h1>
          <p className="rise mt-8 max-w-2xl text-xl leading-8 text-text/80 [animation-delay:120ms]">{project.summary}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="rounded-3xl border border-line bg-surface p-4 sm:p-10">
          <ProjectVisual project={project} eager showExtra />
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 pb-24 sm:px-8 lg:grid-cols-12">
        <dl className="space-y-8 lg:col-span-4">
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Type</dt>
            <dd className="mt-2 text-lg">{project.category}</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Platforms</dt>
            <dd className="mt-2 text-lg">{project.platforms}</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Stack</dt>
            <dd className="mt-3">
              <Stack items={project.stack} />
            </dd>
          </div>
        </dl>
        <div className="lg:col-span-8">
          <Label>What we built</Label>
          <ol className="mt-8 divide-y divide-line border-y border-line">
            {project.built.map((b, i) => (
              <li key={b} className="flex gap-6 py-6">
                <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-lg leading-7 text-text/90">{b}</span>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/contact">Build something similar</ButtonLink>
            <ButtonLink href={`/work/${next.slug}`} variant="ghost">
              Next: {next.name}
            </ButtonLink>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
