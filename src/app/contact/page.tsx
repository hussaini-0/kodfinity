import type { Metadata } from "next";
import { Suspense } from "react";
import { site } from "@/lib/site";
import { ContactForm } from "@/components/ContactForm";
import { ButtonLink, Eyebrow } from "@/components/ui";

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
    <section className="grid-bg min-h-[70vh] border-b border-line">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <Eyebrow>Contact</Eyebrow>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">Let&apos;s talk about your project.</h1>
          <p className="mt-5 text-lg text-muted">
            Share a few details and we&apos;ll get back to you with questions, ideas and next steps. No
            commitment needed.
          </p>
          <div className="mt-8 rounded-xl border border-line bg-card p-6">
            <p className="text-sm text-muted">Prefer email?</p>
            <p className="mt-1 font-medium text-ink">{site.email}</p>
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
