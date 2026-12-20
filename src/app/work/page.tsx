import type { Metadata } from "next";
import { featuredProjects, moreProjects } from "@/lib/projects";
import { Accent, CtaBand, Label, PageIntro } from "@/components/ui";
import { FeaturedProject, ProjectCard } from "@/components/Work";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected projects by Kodfinity: logistics, commerce, AI, education, business systems and desktop CAD tools.",
};

export default function WorkPage() {
  return (
    <>
      <PageIntro
        label="Selected work"
        title={
          <>
            Products with <Accent>operational depth.</Accent>
          </>
        }
        text="Logistics, commerce, AI, education, business systems and desktop CAD tools. Each project connects the interface to real data, business rules and a tested release."
      />
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        {featuredProjects.map((p, i) => (
          <FeaturedProject key={p.slug} project={p} index={i} />
        ))}
      </section>
      <section className="mx-auto max-w-7xl px-5 pb-24 pt-10 sm:px-8">
        <div className="border-t border-line pt-14">
          <Label>More shipped work</Label>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {moreProjects.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
