import Link from "next/link";
import type { Project } from "@/lib/projects";
import { ProjectVisual } from "./ProjectVisual";

function Stack({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((s) => (
        <li key={s} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted">
          {s}
        </li>
      ))}
    </ul>
  );
}

/** Large alternating case-study row. */
export function FeaturedProject({ project, index }: { project: Project; index: number }) {
  const flip = index % 2 === 1;
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group grid items-center gap-10 border-t border-line py-14 lg:grid-cols-12 lg:gap-14 lg:py-20"
    >
      <div className={`lg:col-span-5 ${flip ? "lg:order-2" : ""}`}>
        <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          <span className="text-accent">{String(index + 1).padStart(2, "0")}</span>
          <span>{project.category}</span>
          <span className="hidden h-px flex-1 bg-line sm:block" />
        </div>
        <h3 className="mt-6 text-4xl font-medium tracking-[-0.03em] transition-colors group-hover:text-accent sm:text-5xl">
          {project.name}
        </h3>
        <p className="mt-2 font-mono text-xs text-muted">{project.platforms}</p>
        <p className="mt-6 max-w-md text-base leading-7 text-text/75">{project.summary}</p>
        <div className="mt-7">
          <Stack items={project.stack} />
        </div>
        <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-text">
          View case study
          <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
        </span>
      </div>
      <div className={`relative lg:col-span-7 ${flip ? "lg:order-1" : ""}`}>
        <div className="absolute -inset-6 rounded-3xl bg-accent-soft opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
        <div className="relative rounded-2xl border border-line bg-surface p-4 transition-transform duration-500 group-hover:-translate-y-1 sm:p-8">
          <ProjectVisual project={project} />
        </div>
      </div>
    </Link>
  );
}

/** Compact card used in the grid of other projects. */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition hover:border-text/30"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-raise p-5">
        <div className="transition-transform duration-700 group-hover:scale-[1.03]">
          <ProjectVisual project={project} />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{project.category}</p>
        <h3 className="mt-3 text-2xl font-medium tracking-tight group-hover:text-accent">{project.name}</h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-text/70">{project.summary}</p>
        <div className="mt-5">
          <Stack items={project.stack} />
        </div>
      </div>
    </Link>
  );
}

export { Stack };
