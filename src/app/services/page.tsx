import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { CtaBand, PageIntro } from "@/components/ui";
import { ServicesBento } from "@/components/ServicesBento";

export const metadata: Metadata = pageMetadata({
  path: "/services",
  title: "Software Development Services",
  description:
    "Mobile, web, desktop and SaaS development, plus go-to-market services. Kodfinity takes digital products from concept to code, and from code to market.",
});

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        title={
          <>
            Build it.
            <br />
            Then <span className="text-accent">launch</span> it.
          </>
        }
        text="From concept to code. From code to market. Design, quality assurance, integrations, cloud deployment and support are part of every project, not extras."
      />
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <ServicesBento />
      </section>
      <CtaBand />
    </>
  );
}
