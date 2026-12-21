import { site } from "@/lib/site";
import { ContactForm } from "./ContactForm";
import { Reveal } from "./Reveal";
import { ButtonLink, Label, bookingHref } from "./ui";

/** The contact section: headline and direct details on the left, the enquiry form on the right. */
export function ContactBlock({ defaultService, as = "h2" }: { defaultService?: string; as?: "h1" | "h2" }) {
  const Heading = as;
  return (
    <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
      <Reveal>
        <Label>Contact</Label>
        <Heading className="mt-6 text-5xl font-medium leading-[0.98] tracking-[-0.045em] sm:text-7xl">
          Let&apos;s build what comes <span className="text-accent">next.</span>
        </Heading>
        <p className="mt-6 max-w-md text-lg leading-8 text-muted">
          Tell us about your idea or the problem you need solved. We&apos;ll respond with questions, an initial approach and
          clear next steps.
        </p>

        <dl className="mt-10 divide-y divide-line border-y border-line">
          <div className="flex flex-wrap items-baseline justify-between gap-2 py-4">
            <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Email</dt>
            <dd>
              <a href={`mailto:${site.email}`} className="hover:text-accent-ink">
                {site.email}
              </a>
            </dd>
          </div>
          {site.phone && (
            <div className="flex flex-wrap items-baseline justify-between gap-2 py-4">
              <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Phone</dt>
              <dd>
                <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-accent-ink">
                  {site.phone}
                </a>
              </dd>
            </div>
          )}
          {site.location && (
            <div className="flex flex-wrap items-baseline justify-between gap-2 py-4">
              <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Location</dt>
              <dd>{site.location}</dd>
            </div>
          )}
          <div className="flex flex-wrap items-baseline justify-between gap-2 py-4">
            <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">Response</dt>
            <dd className="text-text/80">Within 1–2 business days</dd>
          </div>
        </dl>

        <div className="mt-8 rounded-2xl border border-line p-6">
          <p className="font-medium">Prefer to talk it through?</p>
          <p className="mt-1 text-sm text-muted">Book a free 30-minute consultation to discuss your project.</p>
          <ButtonLink href={bookingHref()} variant="ghost" className="mt-5">
            Book a consultation
          </ButtonLink>
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <ContactForm defaultService={defaultService} />
      </Reveal>
    </div>
  );
}
