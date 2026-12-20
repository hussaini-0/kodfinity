import Image from "next/image";
import type { Project } from "@/lib/projects";

type Img = NonNullable<Project["image"]>;

function Frame({ img, eager }: { img: Img; eager?: boolean }) {
  if (img.shape === "phone") {
    return (
      <div className="mx-auto w-[46%] min-w-[150px] overflow-hidden rounded-[22px] border-4 border-raise bg-black shadow-2xl">
        <Image
          src={img.src}
          alt={img.alt}
          width={img.width}
          height={img.height}
          loading={eager ? "eager" : "lazy"}
          sizes="(min-width: 1024px) 20vw, 45vw"
          className="h-auto w-full"
        />
      </div>
    );
  }
  return (
    <div className="overflow-hidden rounded-lg border border-white/10 bg-black shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-raise px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
      </div>
      <Image
        src={img.src}
        alt={img.alt}
        width={img.width}
        height={img.height}
        loading={eager ? "eager" : "lazy"}
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="h-auto w-full"
      />
    </div>
  );
}

/** A lesson mock-up for TutorMate, which has no screenshot. */
function TutorMock() {
  return (
    <div className="mx-auto w-full max-w-md rounded-xl border border-white/10 bg-[#f6f4ee] p-6 text-[#151512] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#6b6d64]">
        <span>TutorMate AI</span>
        <span>Mathematics · Algebra</span>
      </div>
      <p className="mt-6 text-xs font-medium text-[#6b6d64]">Guided lesson</p>
      <p className="mt-1 text-xl font-semibold tracking-tight">Let&apos;s solve it step by step</p>
      <p className="mt-5 rounded-lg bg-white px-4 py-4 text-center font-serif text-4xl">2x + 6 = 18</p>
      <p className="mt-5 text-sm">What should we do first?</p>
      <div className="mt-3 flex gap-2 text-sm">
        <span className="rounded-full bg-[#151512] px-4 py-2 text-white">Subtract 6</span>
        <span className="rounded-full border border-[#d7d4c9] px-4 py-2">Divide by 2</span>
      </div>
    </div>
  );
}

export function ProjectVisual({ project, eager, showExtra }: { project: Project; eager?: boolean; showExtra?: boolean }) {
  if (!project.image) return <TutorMock />;
  if (showExtra && project.extraImage) {
    return (
      <div className="flex items-start justify-center gap-4">
        <Frame img={project.image} eager={eager} />
        <Frame img={project.extraImage} />
      </div>
    );
  }
  return <Frame img={project.image} eager={eager} />;
}
