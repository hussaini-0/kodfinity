import type { Metadata } from "next";
import { CtaBand, PageIntro } from "@/components/ui";
import { ServicesBento } from "@/components/ServicesBento";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web development, mobile apps, custom software, AI and automation, UI/UX design, cloud and DevOps, and software quality assurance from Kodfinity.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        label="Services"
        title={
          <>
            Seven disciplines.
            <br />
            One engineering <span className="text-accent">standard.</span>
          </>
        }
        text="Strategy, design, development, infrastructure and quality assurance under one roof, so your product moves forward as one coherent piece of work."
      />
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <ServicesBento />
      </section>
      <CtaBand />
    </>
  );
}
