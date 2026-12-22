import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Suspense } from "react";
import { ContactBlock } from "@/components/ContactBlock";

export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title: "Contact",
  description: "Start a project with Kodfinity. Tell us about your idea, or book a free consultation.",
});

async function WithService({ searchParams }: { searchParams: PageProps<"/contact">["searchParams"] }) {
  const { service, package: pkg } = await searchParams;
  return (
    <ContactBlock
      as="h1"
      defaultService={typeof service === "string" ? service : undefined}
      defaultPackage={typeof pkg === "string" ? pkg : undefined}
    />
  );
}

export default function ContactPage({ searchParams }: PageProps<"/contact">) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <Suspense fallback={<ContactBlock as="h1" />}>
          <WithService searchParams={searchParams} />
        </Suspense>
      </div>
    </section>
  );
}
