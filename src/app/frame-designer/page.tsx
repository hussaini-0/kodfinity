import type { Metadata } from "next";
import { ButtonLink, CtaBand, Eyebrow, PageIntro } from "@/components/ui";
import { FrameSketch } from "@/components/FrameSketch";

export const metadata: Metadata = {
  title: "Frame Designer",
  description:
    "A frame design tool for window, panel and cabin manufacturers, customised to your profiles, materials and rules.",
};

const features = [
  {
    title: "Your profiles and materials",
    text: "We load your own profile systems, glass, hardware and materials, so designs use the parts you actually make.",
  },
  {
    title: "Your rules built in",
    text: "Size limits, allowed combinations and pricing rules are set up for your products, so mistakes are caught while designing.",
  },
  {
    title: "Cut lists and quantities",
    text: "Turn a design into cutting lists and material quantities for the workshop, without retyping anything.",
  },
  {
    title: "Windows, panels and cabins",
    text: "Design single frames or complete structures. We extend the tool to match the products you build.",
  },
];

const fits = ["Window and door makers", "Aluminium and uPVC fabricators", "Panel and partition manufacturers", "Cabin and modular builders"];

export default function FrameDesignerPage() {
  return (
    <>
      <PageIntro
        eyebrow="Product"
        title="Frame Designer, customised to the way you build."
        text="A design tool for manufacturers of windows, panels and cabins. We set it up around your own products instead of selling you a generic program."
      />

      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-2">
        <FrameSketch />
        <div>
          <Eyebrow>Why customised</Eyebrow>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink">
            Generic CAD doesn&apos;t know your products. This one does.
          </h2>
          <p className="mt-4 leading-7 text-muted">
            Every manufacturer has their own profiles, sizes and rules. Instead of forcing your team to work
            around a general-purpose program, we shape Frame Designer to fit your products and your workflow.
          </p>
        </div>
      </section>

      <section className="border-y border-line bg-card">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <Eyebrow>Features</Eyebrow>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {features.map((f) => (
              <div key={f.title} className="rounded-xl border border-line bg-background p-6">
                <h3 className="font-semibold text-ink">{f.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <Eyebrow>Who it&apos;s for</Eyebrow>
        <div className="mt-6 flex flex-wrap gap-3">
          {fits.map((f) => (
            <span key={f} className="rounded-full border border-line bg-card px-4 py-2 text-sm text-ink">
              {f}
            </span>
          ))}
        </div>
        <div className="mt-10">
          <ButtonLink href="/contact?topic=frame-designer">Request a demo →</ButtonLink>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
