import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = pageMetadata({
  path: "/terms",
  title: "Terms & Conditions",
  description: `Terms and conditions for using the ${site.name} website, including how projects, payments and refunds work.`,
});

// Template text: review with a legal adviser before relying on it.
export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions">
      <p>
        These terms apply to your use of the {site.legalName} website. By using the site you agree to them. Project work
        is governed by a separate written agreement signed by both parties.
      </p>
      <div>
        <h2>Use of the website</h2>
        <p>
          You may browse and share this website for lawful purposes. Do not attempt to disrupt, damage or gain
          unauthorised access to it.
        </p>
      </div>
      <div>
        <h2>Services, payments and refunds</h2>
        <p>
          This website does not sell anything or take payments. Every project is quoted individually. Fees, payment
          schedules, cancellation and any refunds are set out in the written proposal or agreement for that project
          before work begins, with no hidden charges.
        </p>
      </div>
      <div>
        <h2>Intellectual property</h2>
        <p>
          The Kodfinity name, logo, emblem, wordmark and website content belong to {site.legalName}. They may not be
          copied, modified or used without written permission.
        </p>
      </div>
      <div>
        <h2>Information on this site</h2>
        <p>
          We aim to keep information accurate and current, but it is provided for general purposes and does not form an
          offer or contract. Scope, pricing and timelines are agreed for each project in writing.
        </p>
      </div>
      <div>
        <h2>Links to other sites</h2>
        <p>We are not responsible for the content or practices of websites we link to.</p>
      </div>
      <div>
        <h2>Liability</h2>
        <p>To the extent permitted by law, we are not liable for any loss arising from use of this website.</p>
      </div>
      <div>
        <h2>Accessibility</h2>
        <p>
          We aim to make this site usable for everyone, including keyboard and screen reader users. If something is hard
          to use, please tell us and we will fix it.
        </p>
      </div>
      <div>
        <h2>Contact</h2>
        <p>
          Questions about these terms can be sent to{" "}
          <a href={`mailto:${site.email}`} className="text-text underline underline-offset-4 hover:text-muted">
            {site.email}
          </a>
          .
        </p>
      </div>
    </LegalPage>
  );
}
