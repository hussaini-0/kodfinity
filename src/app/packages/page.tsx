import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Suspense } from "react";
import { CtaBand, PageIntro } from "@/components/ui";
import { PackagesExplorer } from "@/components/PackagesExplorer";

export const metadata: Metadata = pageMetadata({
  path: "/packages",
  title: "Packages and Pricing",
  description:
    "Kodfinity packages for mobile, web, desktop and SaaS development, and go-to-market services. Clear scope, typical timelines and quotes in writing.",
});

async function WithService({ searchParams }: { searchParams: PageProps<"/packages">["searchParams"] }) {
  const { service } = await searchParams;
  return <PackagesExplorer initial={typeof service === "string" ? service : undefined} />;
}

export default function PackagesPage({ searchParams }: PageProps<"/packages">) {
  return (
    <>
      <PageIntro
        title={
          <>
            Clear packages.
            <br />
            No <span className="text-accent">surprises.</span>
          </>
        }
        text="Pick a service to see three ways we can help. Every quote is confirmed in writing before work starts, and anything outside a package is priced openly."
      />
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <Suspense fallback={<PackagesExplorer />}>
          <WithService searchParams={searchParams} />
        </Suspense>
        <p className="mt-10 max-w-2xl text-sm leading-6 text-muted">
          Need something in between, or a mix of services? Packages are starting points, not limits. Tell us what you
          need and we&apos;ll shape a plan around it.
        </p>
      </section>
      <CtaBand />
    </>
  );
}
