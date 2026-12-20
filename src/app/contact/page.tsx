import type { Metadata } from "next";
import { Suspense } from "react";
import { site } from "@/lib/site";
import { ContactForm } from "@/components/ContactForm";
import { Accent, ButtonLink, Label } from "@/components/ui";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell Kodfinity about your project.",
};

async function FormWithTopic({ searchParams }: { searchParams: PageProps<"/contact">["searchParams"] }) {
  const { topic } = await searchParams;
  return <ContactForm defaultTopic={typeof topic === "string" ? topic : undefined} />;
}

export default function ContactPage({ searchParams }: PageProps<"/contact">) {
  return (
    <section className="relative min-h-[70vh] overflow-hidden border-b border-line">
      <div className="grid-lines absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <Label>Contact</Label>
          <h1 className="mt-6 text-5xl font-medium leading-[1] tracking-[-0.04em] sm:text-7xl">
            Let&apos;s talk about your <Accent>project.</Accent>
          </h1>
          <p className="mt-6 text-lg leading-8 text-text/70">
            Share a few details and we&apos;ll get back to you with questions, ideas and next steps. No
            commitment needed.
          </p>
          <div className="mt-8 rounded-2xl border border-line bg-surface p-6">
            <p className="text-sm text-muted">Prefer email?</p>
            <p className="mt-1 font-medium text-text">{site.email}</p>
            <div className="mt-4">
              <ButtonLink href={`mailto:${site.email}`}>Email us →</ButtonLink>
            </div>
          </div>
        </div>
        <Suspense fallback={<ContactForm />}>
          <FormWithTopic searchParams={searchParams} />
        </Suspense>
      </div>
    </section>
  );
}
